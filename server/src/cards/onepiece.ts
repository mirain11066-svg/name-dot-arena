// @ts-nocheck
// ワンピース
// カードデータ（作品別ファイル。旧 generate.ts L9106-L10013）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ワンピース -----------------------------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
export const LUFFY_NAMES = ["モンキー・D・ルフィ", "ルフィ", "もんきー・でぃー・るふぃ", "麦わら", "Luffy", "Monkey D. Luffy"];
export function luffyCard(name: string): GeneratedCard {
  // モンキー・D・ルフィ (fixed SP, player spec
  // 2026-12-09): 二つ名 麦わらのルフィ, バトル/ブレイブ,
  // HP 360 (pinned in remapHpForBalance), こうげき 34,
  // すばやさ 40. ゴムゴムのバズーカ can leave the foe
  // すくみ at 30% (luffyOnHit); ゴムゴムの実 cuts the
  // damage he takes from バトル skills by 20%
  // (luffyDefenseMult) and turns him into ギア5ルフィ
  // at HP 1/2 or below (luffyTransformCheck).
  return extraFixedCard(name, { epithet: "麦わらのルフィ", classId: "hero", elementId: "battle", subElementId: "brave", hp: 360, atk: 34, spd: 40, form: "humanoid", species: "luffy", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ゴムゴムのガトリング", 170, "battle"], d1: "ゴムの腕を嵐のように連打し、敵1体を近距離から叩きのめす。", s2: ["ゴムゴムのバズーカ", 190, "battle"], d2: "両腕を後ろへ伸ばしてから一気に打ち出し、敵1体を近距離から吹き飛ばす。30%の確率で相手をすくみ状態にする。", ab: ["ゴムゴムの実", "バトル属性のわざでぼうぎょが上がって受けるダメージを20%減らす。HPが1/2以下になったとき、ギア5ルフィに変身する。"] });
}
export const ZORO_NAMES = ["ロロノア・ゾロ", "ゾロ", "ろろのあ・ぞろ", "Zoro", "Roronoa Zoro"];
export function zoroCard(name: string): GeneratedCard {
  // ロロノア・ゾロ (fixed SP, player spec 2026-12-09):
  // 二つ名 海賊狩りのゾロ, バトル/ブレイブ, HP 360
  // (pinned in remapHpForBalance), こうげき 40,
  // すばやさ 35. 三刀流 lifts his close-range skill
  // power x1.2 (battle.tsx yorPowerLifts); 虎狩り hits
  // the whole foe side (game.ts ALL_TARGET_SKILL_NAMES)
  // and can drop each foe's すばやさ a stage at 30%
  // (battle.tsx strawHatOnHit).
  return extraFixedCard(name, { epithet: "海賊狩りのゾロ", classId: "swordsman", elementId: "battle", subElementId: "brave", hp: 360, atk: 40, spd: 35, form: "humanoid", species: "zoro", skin: "#ffe0d0", hair: "#3fae5a", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["鬼斬り", 190, "battle"], d1: "三本の刀を交差させ、敵1体を近距離から一気に斬り裂く。", s2: ["虎狩り", 120, "battle"], d2: "虎のごとき斬撃で敵全体を近距離から薙ぎ払う。30%の確率で相手のすばやさが1段階下がる。", ab: ["三刀流", "近距離わざの威力が×1.2になる。"] });
}
export const NAMI_NAMES = ["ナミ", "なみ", "Nami"];
export function namiCard(name: string): GeneratedCard {
  // ナミ (fixed SP, player spec 2026-12-09): 二つ名 泥棒猫,
  // ウィンド/エレキ, HP 320 (pinned in remapHpForBalance),
  // こうげき 30, すばやさ 40. 天候を読む reveals each foe's
  // chosen skill range (近距離/遠距離) at selection time
  // while she stands (battle.tsx forecast chip).
  // サンダーボルト＝テンポ can paralyze the foe side at 30%
  // and ミラージュ＝テンポ wraps its target in 幻 on a hit
  // (both via STATUS_ON_HIT).
  return extraFixedCard(name, { epithet: "泥棒猫", classId: "mage", elementId: "wind", subElementId: "thunder", hp: 320, atk: 30, spd: 40, form: "humanoid", species: "nami", skin: "#ffe0d0", hair: "#e8862a", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["サンダーボルト＝テンポ", 120, "thunder"], d1: "天候棒で雷雲を呼び、敵全体を遠距離から打ち据える。30%の確率で相手を麻痺状態にする。", s2: ["ミラージュ＝テンポ", 150, "wind"], d2: "蜃気楼の霧で敵1体を遠距離から包み込む。命中すると相手を幻状態にする。", ab: ["天候を読む", "場にいる間、毎ターンの最初に、相手の次の行動のわざの種類（近距離/遠距離）がわかる。"] });
}
export const USOPP_NAMES = ["ウソップ", "Usopp"];
export function usoppCard(name: string): GeneratedCard {
  // ウソップ (fixed SP, player spec 2026-12-10):
  // 二つ名 狙撃の王様, リーフ/バトル, HP 320
  // (pinned in remapHpForBalance), こうげき 35,
  // すばやさ 42. 見聞色の覇気 ignores the foe's
  // evasion effects entirely and his ranged skills
  // never miss (battle.tsx jjk4EvasionIgnored and
  // the sure-hit gates). 緑星・ドクロ爆発草 sweeps
  // the whole foe side from afar and can burn at 20%
  // (STATUS_ON_HIT); 緑星・デビル can bind its target
  // at 30% (battle.tsx strawHatOnHit).
  return extraFixedCard(name, { epithet: "狙撃の王様", classId: "assassin", elementId: "leaf", subElementId: "battle", hp: 320, atk: 35, spd: 42, form: "humanoid", species: "usopp", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["緑星・ドクロ爆発草", 120, "leaf"], d1: "着弾地点で爆発する植物を発射し、敵全体を遠距離から攻撃する。20%の確率で相手をやけど状態にする。", s2: ["緑星・デビル", 190, "leaf"], d2: "巨大な食虫植物を出現させ、敵1体を遠距離から捕らえる。30%の確率で相手を拘束状態にする。", ab: ["見聞色の覇気", "相手の回避効果を無視して攻撃できる。また、遠距離わざが必ず命中する。"] });
}
export const SANJI_NAMES = ["サンジ", "Sanji", "ヴィンスモーク・サンジ"];
export function sanjiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒足のコック", classId: "hero", elementId: "flame", subElementId: "battle", hp: 170, atk: 33, spd: 34, form: "humanoid", species: "sanji", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["悪魔風脚", 250, "flame"], s2: ["空歩・月歩", 220, "wind"] });
}
export const CHOPPER_NAMES = ["トニートニー・チョッパー", "チョッパー", "Chopper", "Tony Tony Chopper"];
export function chopperCard(name: string): GeneratedCard {
  // トニートニー・チョッパー (fixed SP, player spec
  // 2026-12-10): 二つ名 麦わらの一味の船医,
  // ラブリー/リーフ, HP 340 (pinned in
  // remapHpForBalance), こうげき 32, すばやさ 38.
  // ランブルボール opens the battle with his
  // こうげき a stage up, and once, when his HP falls
  // to half or below, mends a quarter of his max HP
  // (battle.tsx battle-start grant and
  // applyChopperRumbleHeal). 怪物強化（モンスターポイント）
  // sweeps the whole foe side at close range and can
  // leave each foe すくみ at 25% (battle.tsx
  // strawHatOnHit).
  return extraFixedCard(name, { epithet: "麦わらの一味の船医", classId: "monster", elementId: "lovely", subElementId: "leaf", hp: 340, atk: 32, spd: 38, form: "beast", species: "chopper", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["刻蹄・桜", 220, "leaf"], d1: "巨大化した腕で敵1体に強烈な一撃を近距離から放つ。", s2: ["怪物強化（モンスターポイント）", 130, "battle"], d2: "巨大な怪物の姿に変身し、敵全体を近距離から攻撃する。25%の確率で相手をすくみ状態にする。", ab: ["ランブルボール", "登場時、自身のこうげきが1段階アップする。さらに、HPが1/2以下になると、1度だけHPを最大HPの1/4回復する。"] });
}
export const ROBIN_NAMES = ["ニコ・ロビン", "ロビン", "にこ・ろびん", "Robin", "Nico Robin"];
export function robinCard(name: string): GeneratedCard {
  // ニコ・ロビン (fixed SP, player spec 2026-12-09):
  // 二つ名 悪魔の子, フェイカー/ダークネス, HP 320
  // (pinned in remapHpForBalance), こうげき 35,
  // すばやさ 35. ハナハナの実 can leave a foe she hits
  // with a close-range skill すくみ at 30%; クラッチ
  // can drop the foe's こうげき a stage at 30% and
  // 十二輪咲き (ruby ドーセフルール, game.ts
  // SKILL_RUBY) hits the whole foe side (game.ts
  // ALL_TARGET_SKILL_NAMES) and can drop each foe's
  // すばやさ a stage at 30% (all battle.tsx
  // strawHatOnHit).
  return extraFixedCard(name, { epithet: "悪魔の子", classId: "mage", elementId: "faker", subElementId: "dark", hp: 320, atk: 35, spd: 35, form: "humanoid", species: "robin", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["クラッチ", 170, "faker"], d1: "咲かせた腕で敵1体を近距離から締め上げる。30%の確率で相手のこうげきが1段階下がる。", s2: ["十二輪咲き", 110, "dark"], d2: "十二本の腕を咲かせ、敵全体を近距離から打ち据える。30%の確率で相手のすばやさが1段階下がる。", ab: ["ハナハナの実", "近距離わざで攻撃した相手を、30%ですくみにする。"] });
}
export const FRANKY_NAMES = ["フランキー", "Franky", "カティ・フラム"];
export function frankyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄人の船大工", classId: "hero", elementId: "metal", subElementId: "flame", hp: 185, atk: 34, spd: 22, form: "humanoid", species: "franky", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ラディカルビーム", 250, "metal"], s2: ["フランキー大砲", 230, "flame"] });
}
export const BROOK_NAMES = ["ブルック", "Brook"];
export function brookCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ソウルキング", classId: "monster", elementId: "ice", subElementId: "dark", hp: 165, atk: 30, spd: 33, form: "beast", species: "brook", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["鼻唄三丁・矢筈斬り", 240, "ice"], s2: ["ソウルソリッド", 210, "dark"] });
}
export const JINBE_NAMES = ["ジンベエ", "Jinbe", "海侠のジンベエ"];
export function jinbeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海侠", classId: "hero", elementId: "water", subElementId: "battle", hp: 190, atk: 35, spd: 24, form: "humanoid", species: "jinbe", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["魚人空手・唐草瓦正拳", 250, "water"], s2: ["槍波", 230, "water"] });
}
export const ACE_NAMES = ["ポートガス・D・エース", "エース", "Ace", "Portgas D. Ace"];
export function aceCard(name: string): GeneratedCard {
  // ポートガス・D・エース (fixed SP, player spec
  // 2026-12-10): 二つ名 火拳のエース,
  // ファイア/バトル, HP 340 (pinned in
  // remapHpForBalance), こうげき 38, すばやさ 36.
  // メラメラの実 nullifies ファイア damage against
  // him, and close-range hits on him can burn the
  // attacker at 20% (battle.tsx enelImmuneHit —
  // shared with ゴロゴロの実 — and
  // megaDefenderStatusReactions). 大炎戒・炎帝
  // sweeps the whole foe side from afar.
  return extraFixedCard(name, { epithet: "火拳のエース", classId: "hero", elementId: "flame", subElementId: "battle", hp: 340, atk: 38, spd: 36, form: "humanoid", species: "ace", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["火拳", 210, "flame"], d1: "巨大な炎の拳を飛ばし、敵1体を遠距離から攻撃する。", s2: ["大炎戒・炎帝", 140, "flame"], d2: "巨大な火球を作り出し、敵全体を遠距離から焼き尽くす。", ab: ["メラメラの実", "自身が受けるファイアタイプのわざのダメージを無効化する。また、近距離攻撃を受けたとき、20%の確率で相手を火傷にする。"] });
}
export const SABO_NAMES = ["サボ", "Sabo"];
export function saboCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "革命軍参謀総長", classId: "hero", elementId: "flame", subElementId: "battle", hp: 172, atk: 33, spd: 31, form: "humanoid", species: "sabo", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["竜の鉤爪", 250, "battle"], s2: ["火拳", 240, "flame"] });
}
export const LAW_NAMES = ["トラファルガー・ロー", "とらふぁるがーろー", "トラファルガーロー", "ロー（ONE PIECE）", "ロー", "Law", "Trafalgar Law"];
export function lawCard(name: string): GeneratedCard {
  // トラファルガー・ロー (fixed SSR, player spec
  // 2026-12-17): 死の外科医, サイコ・メタル, HP 970
  // (pinned), こうげき42, すばやさ44. Ability
  // オペオペの実・覚醒: each hit gains 解析, at 3 he
  // transforms into 覚醒形態 once (battle.tsx; form in
  // game.ts lawAwakenedForm). Art embedded-art/law-art.webp.
  return extraFixedCard("トラファルガー・ロー", { epithet: "死の外科医", classId: "swordsman", elementId: "psycho", subElementId: "metal", hp: 970, atk: 42, spd: 44, form: "humanoid", species: "law", skin: "#e8b88a", hair: "#1a1a22", primary: "#3a2a1a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ガンマナイフ", 250, "psycho"], d1: "ROOMの中でガンマナイフを近距離から相手1体に突き立てる。30%の確率で相手を封印状態にする。", s2: ["シャンブルズ", 0, "psycho"], d2: "ROOMの中で位置を入れ替え、遠距離から相手1体のすばやさを1段階低下させて拘束状態にする。使った後は2ターン使えない。", ab: ["オペオペの実・覚醒", "攻撃が命中するごとに「解析」を1つ得る。解析が3つ溜まると、1試合に1回だけ覚醒形態に変身する。残りHPを引き継ぎ、戻ることはできない。"] });
}
export const KIDOP_NAMES = ["ユースタス・キッド", "キッド", "Eustass Kid", "Kid"];
export function kidopCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "南の海の荒くれ者", classId: "hero", elementId: "metal", subElementId: "battle", hp: 180, atk: 34, spd: 26, form: "humanoid", species: "kidop", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["磁力魔人", 260, "metal"], s2: ["電磁砲", 250, "metal"] });
}
export const HANCOCK_NAMES = ["ボア・ハンコック", "ハンコック", "ぼあ・はんこっく", "Hancock", "Boa Hancock"];
export function hancockCard(name: string): GeneratedCard {
  // ボア・ハンコック (fixed SP, player spec
  // 2026-12-09): 二つ名 海賊女帝, ラブリー/ブレイブ,
  // HP 340 (pinned in remapHpForBalance), こうげき 34,
  // すばやさ 31. 覇王色の覇気 drops every foe's
  // すばやさ a stage when she takes the field
  // (battle.tsx openingHaoshokuDebuff). Both skills
  // can petrify at 30% (battle.tsx hancockOnHit; the
  // new 石化 ailment). Petrifying a foe twice with her
  // own attacks awakens her mid-battle (覇王色の覇気's
  // added rider, player spec 2026-12-09): she becomes
  // ボア・ハンコック(覚醒) (game.ts hancockAwakenedForm)
  // and both skills petrify at 40% instead. メロメロ甘風 (ruby
  // メロメロメロウ, game.ts SKILL_RUBY; ranged,
  // game.ts RANGED_SKILL_NAMES) never works on a foe
  // whose こうげき is raised, and 芳香脚 (ruby
  // パフュームフェムル) is a close-range kick.
  return extraFixedCard(name, { epithet: "海賊女帝", classId: "hero", elementId: "lovely", subElementId: "brave", hp: 340, atk: 34, spd: 31, form: "humanoid", species: "hancock", skin: "#ffe0d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["メロメロ甘風", 150, "lovely"], d1: "メロメロの実の甘い風を敵1体へ遠距離から放つ。30%の確率で相手を石化にする。相手がこうげきアップ中のときは効果なし。", s2: ["芳香脚", 190, "battle"], d2: "香り立つ脚で敵1体を近距離から蹴りつける。30%の確率で相手を石化にする。", ab: ["覇王色の覇気", "場に出たとき、相手のカード全体のすばやさが1段階下がる。バトル中に自分の攻撃で相手を2回石化させると覚醒状態になり、石化させる確率が40%になる。"] });
}
export const YUKARI_TAKEBA_NAMES = ["岳羽ゆかり", "たけば ゆかり", "たけばゆかり", "Yukari Takeba", "ペルソナ3の岳羽ゆかり"];
export function yukariTakebaCard(name: string): GeneratedCard {
  // 岳羽ゆかり (fixed SP, player spec 2026-12-09):
  // 二つ名 イオの使い手, ウィンド/ホーリー, HP 320
  // (pinned in remapHpForBalance), こうげき 30,
  // すばやさ 35. This fixed card supersedes the older
  // SMT-batch 岳羽ゆかり (species smtyukari) for her
  // names. アムリタシャワー is an all-ally heal that
  // also cures ailments (battle.tsx ALL_HEAL_SKILLS +
  // useBehoma), and her ability 回復役 lifts the
  // こうげき of every ally she actually heals a stage
  // (useBehoma). サイクロンアロー is a plain ranged
  // wind shot (game.ts RANGED_SKILL_NAMES).
  return extraFixedCard(name, { epithet: "イオの使い手", classId: "hero", elementId: "wind", subElementId: "light", hp: 320, atk: 30, spd: 35, form: "humanoid", species: "yukari", skin: "#ffe0d0", hair: "#8a5a3b", primary: "#e88bb0", secondary: "#ffffff", accent: "#43c465", s1: ["サイクロンアロー", 230, "wind"], d1: "イオの力を込めた風の矢を、敵1体へ遠距離から放つ。", s2: ["アムリタシャワー", 100, "light"], d2: "癒しの雨で味方全体のHPを回復し、状態異常を治す。", ab: ["回復役", "自分が味方を回復したとき、その味方のこうげきが1段階上がる。"] });
}
export const JUNPEI_IORI_NAMES = ["伊織順平", "いおり じゅんぺい", "いおりじゅんぺい", "Junpei Iori", "ペルソナ3の伊織順平"];
export function junpeiIoriCard(name: string): GeneratedCard {
  // 伊織順平 (fixed SP, player spec 2026-12-09):
  // 二つ名 ヘルメスの使い手, バトル/ファイア, HP 340
  // (pinned in remapHpForBalance), こうげき 40,
  // すばやさ 30. This fixed card supersedes the older
  // SMT-batch 伊織順平 (species smtjunpei) for his
  // names; the illustration is the refreshed dot art
  // under the new species junpei. クリティカル makes
  // his close-range skills strike a weak point 30% of
  // the time for x1.5 power (battle.tsx yorPowerLifts,
  // beside 三刀流). アギラオ is a ranged flame shot
  // that can burn (game.ts RANGED_SKILL_NAMES,
  // battle.tsx STATUS_ON_HIT); パワースラッシュ is a
  // plain close-range sword blow.
  return extraFixedCard(name, { epithet: "ヘルメスの使い手", classId: "hero", elementId: "battle", subElementId: "flame", hp: 340, atk: 40, spd: 30, form: "humanoid", species: "junpei", skin: "#ffe0d0", hair: "#26355e", primary: "#2a4a9c", secondary: "#8c2f39", accent: "#f2c230", s1: ["パワースラッシュ", 180, "battle"], d1: "大剣を渾身の力で振り下ろす、近距離の一撃。", s2: ["アギラオ", 170, "flame"], d2: "ヘルメスの炎で敵1体を遠距離から焼く。命中すると中確率で敵をやけど状態にする。", ab: ["クリティカル", "近距離わざが30%の確率で急所に当たり、威力が1.5倍になる。"] });
}
export const FUUKA_YAMAGISHI_NAMES = ["山岸風花", "やまぎし ふうか", "やまぎしふうか", "Fuuka Yamagishi", "ペルソナ3の山岸風花"];
export function fuukaYamagishiCard(name: string): GeneratedCard {
  // 山岸風花 (fixed SP, player spec 2026-12-09):
  // 二つ名 S.E.E.S.のナビゲーター, ウィンド/ホーリー,
  // HP 300 (pinned in remapHpForBalance), こうげき
  // 10, すばやさ 40. This fixed card supersedes the
  // older SMT-batch 山岸風花 (species smtfuuka) for
  // her names. ナビ lifts every ally's すばやさ a
  // stage when she takes the field (battle.tsx
  // openingFuukaNavi). Both skills are power-0
  // all-ally support (battle.tsx FUUKA_SUPPORT_SKILLS
  // + useFuukaSupport): オラクル rolls one of three
  // blessings for the whole side, and アナライズ cuts
  // the damage her side takes by 20% during the next
  // turn (battle.tsx fuukaGuardDmg).
  return extraFixedCard(name, { epithet: "S.E.E.S.のナビゲーター", classId: "hero", elementId: "wind", subElementId: "light", hp: 300, atk: 10, spd: 40, form: "humanoid", species: "fuuka", skin: "#ffe0d0", hair: "#3fa08c", primary: "#2e3a46", secondary: "#e8f2f0", accent: "#57c7a3", s1: ["オラクル", 0, "light"], d1: "ルキアの神託で味方全体を導く。ランダムで、味方全体のこうげき1段階アップ、すばやさ1段階アップ、最大HPの1/8回復のいずれかが起こる。", s2: ["アナライズ", 0, "wind"], d2: "相手を解析して弱点を見抜く。次のターンの間、味方全体のぼうぎょが上がって受けるダメージを20%減らす。", ab: ["ナビ", "場に出たとき、味方全体のすばやさが1段階上がる。"] });
}
export const MITSURU_KIRIJO_NAMES = ["桐条美鶴", "きりじょう みつる", "きりじょうみつる", "Mitsuru Kirijo", "ペルソナ3の桐条美鶴"];
export function mitsuruKirijoCard(name: string): GeneratedCard {
  // 桐条美鶴 (fixed SP, player spec 2026-12-09):
  // 二つ名 ブリリアントォ!!, アイス/ブレイブ, HP 320
  // (pinned in remapHpForBalance), こうげき 35,
  // すばやさ 35. This fixed card supersedes the older
  // SMT-batch 桐条美鶴 (species smtmitsuru) for her
  // names. コンセントレイト makes the first ranged
  // skill she uses in a battle run at x1.5 power
  // (battle.tsx yorPowerLifts). ブフダイン is a ranged
  // ice strike that can freeze and テンタラフー a
  // ranged all-foe faker wave that can confuse
  // (game.ts RANGED_SKILL_NAMES / ALL_TARGET_SKILL_NAMES,
  // battle.tsx STATUS_ON_HIT).
  return extraFixedCard(name, { epithet: "ブリリアントォ!!", classId: "hero", elementId: "ice", subElementId: "brave", hp: 320, atk: 35, spd: 35, form: "humanoid", species: "mitsuru", skin: "#ffe0d0", hair: "#a41230", primary: "#23202b", secondary: "#ffffff", accent: "#57b7e8", s1: ["ブフダイン", 200, "ice"], d1: "ペンテシレアの氷で敵1体を遠距離から凍らせる。命中すると中確率で敵を凍結状態にする。", s2: ["テンタラフー", 90, "faker"], d2: "惑わしの波動で敵全体を遠距離から包む。命中すると中確率で敵を混乱状態にする。", ab: ["コンセントレイト", "最初に使う遠距離わざの威力が1.5倍になる。"] });
}
export const AKIHIKO_SANADA_NAMES = ["真田明彦", "さなだ あきひこ", "さなだあきひこ", "Akihiko Sanada", "ペルソナ3の真田明彦"];
export function akihikoSanadaCard(name: string): GeneratedCard {
  // 真田明彦 (fixed SP, player spec 2026-12-09):
  // 二つ名 バトルマニア, バトル/エレキ, HP 340
  // (pinned in remapHpForBalance), こうげき 40,
  // すばやさ 35. This fixed card supersedes the older
  // SMT-batch 真田明彦 (species smtakihiko) for his
  // names; the illustration is the new dot art under
  // the species akihiko. カジャブースタ adds one
  // extra stage whenever his own こうげき rises
  // (battle.tsx changeStage). ジオンガ is a ranged
  // lightning strike that can paralyze (game.ts
  // RANGED_SKILL_NAMES, battle.tsx STATUS_ON_HIT);
  // ボクシングラッシュ is a plain close-range rush.
  return extraFixedCard(name, { epithet: "バトルマニア", classId: "hero", elementId: "battle", subElementId: "thunder", hp: 340, atk: 40, spd: 35, form: "humanoid", species: "akihiko", skin: "#ffe0d0", hair: "#c8ccd4", primary: "#c22430", secondary: "#2a2d38", accent: "#f6cf2e", s1: ["タルンダ", 0, "faker"], d1: "ポリデューカスの力で敵1体を遠距離から弱らせる。相手のこうげきを2段階下げる。", s2: ["ジオンガ", 170, "thunder"], d2: "ポリデューカスの雷で敵1体を遠距離から打つ。命中すると中確率で敵を麻痺状態にする。", ab: ["カジャブースタ", "自分のこうげきがアップするとき、アップする段階が1多くなる。"] });
}
export const SHINJIRO_ARAGAKI_NAMES = ["荒垣真次郎", "あらがき しんじろう", "あらがきしんじろう", "Shinjiro Aragaki", "ペルソナ3の荒垣真次郎"];
export function shinjiroAragakiCard(name: string): GeneratedCard {
  // 荒垣真次郎 (fixed SP, player spec 2026-12-09;
  // epithet corrected to 運命の生贄 by the follow-up
  // spec): バトル/ブレイブ, HP 350 (pinned in
  // remapHpForBalance), こうげき 40, すばやさ 30.
  // This fixed card supersedes the older SMT-batch
  // 荒垣真次郎 (species smtshinjiro) for his names;
  // the illustration is the new dot art under the
  // species shinjiro. 物理特化 runs his バトル
  // skills at x1.2 power (battle.tsx yorPowerLifts).
  // ブラッディチャージ is a power-0 self support:
  // his こうげき rises 3 stages while he takes
  // 1/6 of his max HP as recoil (battle.tsx
  // SHINJIRO_SUPPORT_SKILLS + useShinjiroSupport;
  // the 遠/全体 marks live in game.ts
  // RANGED_SKILL_NAMES / ALL_TARGET_SKILL_NAMES).
  return extraFixedCard(name, { epithet: "運命の生贄", classId: "hero", elementId: "battle", subElementId: "brave", hp: 350, atk: 40, spd: 30, form: "humanoid", species: "shinjiro", skin: "#ffe0d0", hair: "#4a3428", primary: "#b01e28", secondary: "#1c1c22", accent: "#c8ccd4", s1: ["ブレイブザッパー", 180, "battle"], d1: "渾身の力で斧を振り下ろす、近距離の一撃。", s2: ["ブラッディチャージ", 0, "battle"], d2: "血走った突撃の勢いで自分のこうげきを3段階上げるが、最大HPの1/6のダメージを受ける。", ab: ["物理特化", "バトルのわざの威力が1.2倍になる。"] });
}
export const AIGIS_NAMES = ["アイギス", "あいぎす", "Aigis", "ペルソナ3のアイギス"];
export function aigisCard(name: string): GeneratedCard {
  // アイギス (fixed SP, player spec 2026-12-09):
  // 二つ名 対シャドウ兵器, メタル/バトル, HP 350
  // (pinned in remapHpForBalance), こうげき 32,
  // すばやさ 30. This fixed card supersedes the older
  // SMT-batch アイギス (species smtaigis) for her
  // names; the illustration is the refreshed glossy
  // dot art under the new species aigis, drawn from
  // the player's reference (white bodysuit, red bow,
  // Palladion behind her). 兵装 runs her ranged
  // skills at x1.2 power (battle.tsx yorPowerLifts),
  // and at HP 1/2 or below she transforms into
  // アイギス（オルギアモード） (game.ts orgiaAigisForm,
  // battle.tsx aigisTransformCheck). 銃撃 is a plain
  // ranged single shot and ミサイル a ranged
  // all-foe barrage (game.ts RANGED_SKILL_NAMES /
  // ALL_TARGET_SKILL_NAMES).
  return extraFixedCard(name, { epithet: "対シャドウ兵器", classId: "hero", elementId: "metal", subElementId: "battle", hp: 350, atk: 32, spd: 30, form: "humanoid", species: "aigis", skin: "#ffe0d0", hair: "#e8c85a", primary: "#ffffff", secondary: "#d92b3a", accent: "#f2c230", s1: ["銃撃", 170, "metal"], d1: "内蔵の銃で敵1体を遠距離から撃つ。", s2: ["ミサイル", 100, "metal"], d2: "ミサイルを敵全体へ遠距離から撃ち込む。", ab: ["兵装", "遠距離わざの威力が1.2倍になる。HPが半分以下になったとき、オルギアモードに変身する。"] });
}
export const SUNSUN_NAMES = ["スンスン", "すんすん", "Sunsun", "パペットスンスン"];
export function sunsunCard(name: string): GeneratedCard {
  // スンスン (fixed SP, player spec 2026-12-09):
  // 二つ名 パンになりたいパペット, ラブリー/フェイカー,
  // HP 300 (pinned in remapHpForBalance), こうげき
  // 15, すばやさ 25. The illustration is the glossy
  // dot art under species sunsun, drawn from the
  // player's photo of the fluffy blue puppet (long
  // black arms, googly eyes) in a bakery. ふわあっ
  // heals every ally for 1/16 of their max HP at
  // the end of every round (battle.tsx
  // applySunsunHeal). とてと is a ranged all-foe
  // lovely tap that can drop the foe's こうげき a
  // stage at 30%, and コッペパンかじり is a close
  // single bite that drains half the damage dealt
  // (both riders in battle.tsx sunsunOnHit; the
  // 遠/全体 marks live in game.ts
  // RANGED_SKILL_NAMES / ALL_TARGET_SKILL_NAMES).
  return extraFixedCard(name, { epithet: "パンになりたいパペット", classId: "monster", elementId: "lovely", subElementId: "faker", hp: 300, atk: 15, spd: 25, form: "humanoid", species: "sunsun", skin: "#bfe3ff", hair: "#7cc7ff", primary: "#7cc7ff", secondary: "#1a1a22", accent: "#ffffff", s1: ["とてと", 90, "lovely"], d1: "とてと歩いて放つやさしい衝撃で、敵全体を遠距離から打つ。30%の確率で相手のこうげきが1段階下がる。", s2: ["コッペパンかじり", 150, "lovely"], d2: "コッペパンのように敵1体を近距離からかじる。与えたダメージの半分だけHPを回復する。", ab: ["ふわあっ", "毎ターン、味方全体のHPが最大HPの16分の1回復する。"] });
}
export const KEN_AMADA_NAMES = ["天田乾", "あまだ けん", "Ken Amada", "ペルソナ3の天田乾"];
export function kenAmadaCard(name: string): GeneratedCard {
  // 天田乾 (fixed SP, player spec 2026-12-09):
  // 二つ名 最年少のペルソナ使い, ホーリー/エレキ,
  // HP 330 (pinned in remapHpForBalance), こうげき
  // 35, すばやさ 35. This fixed card supersedes the
  // older SMT-batch 天田乾 (species smtken) for his
  // names; the illustration is the refreshed dot art
  // under the new species ken (Nemesis looming
  // behind him, from the player's reference). 光耐性
  // cuts the damage he takes from ホーリー skills by
  // 35% (battle.tsx kenDefenseMult). 天誅 is a plain
  // ranged holy strike (game.ts RANGED_SKILL_NAMES)
  // and メディアラハン is an all-ally heal with no
  // extra effect (battle.tsx ALL_HEAL_SKILLS /
  // useBehoma; game.ts isHealSkill).
  return extraFixedCard(name, { epithet: "最年少のペルソナ使い", classId: "hero", elementId: "light", subElementId: "thunder", hp: 330, atk: 35, spd: 35, form: "humanoid", species: "ken", skin: "#ffe0d0", hair: "#7a4a2b", primary: "#e8862a", secondary: "#23232e", accent: "#f6cf2e", s1: ["天誅", 230, "light"], d1: "天の裁きの光で敵1体を遠距離から貫く。", s2: ["メディアラハン", 150, "light"], d2: "癒しの光で味方全体のHPを回復する。", ab: ["光耐性", "ホーリーのわざでぼうぎょが上がって受けるダメージを35%減らす。"] });
}
export const KOROMARU_NAMES = ["コロマル", "ころまる", "Koromaru", "ペルソナ3のコロマル"];
export function koromaruCard(name: string): GeneratedCard {
  // コロマル (fixed SP, player spec 2026-12-09):
  // 二つ名 長鳴神社の忠犬, ダークネス/ファイア,
  // HP 330 (pinned in remapHpForBalance), こうげき
  // 34, すばやさ 40. This fixed card supersedes the
  // SMT-batch コロマル (species smtkoromaru) for his
  // names; the illustration is the refreshed dot art
  // under the new species koromaru (Cerberus looming
  // behind him, from the player's reference). 火と
  // 闇の耐性 cuts the damage he takes from ファイア
  // and ダークネス skills by 20% (battle.tsx
  // koromaruDefenseMult). 月影 is a plain close-range
  // dark strike, and ランダマイザ is a power-0
  // ranged all-foe support with CT1 that drops every
  // foe's こうげき and すばやさ a stage (battle.tsx
  // KOROMARU_SUPPORT_SKILLS + useKoromaruSupport;
  // game.ts SKILL_COOLDOWN_TURNS).
  return extraFixedCard(name, { epithet: "長鳴神社の忠犬", classId: "hero", elementId: "dark", subElementId: "flame", hp: 330, atk: 34, spd: 40, form: "beast", species: "koromaru", skin: "#ffffff", hair: "#ffffff", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["月影", 230, "dark"], d1: "月明かりに紛れて敵1体を近距離から斬る。", s2: ["ランダマイザ", 0, "dark"], d2: "相手全体のこうげきとすばやさを1段階ずつ下げる。", ab: ["火と闇の耐性", "ファイアとダークネスのわざでぼうぎょが上がって受けるダメージを20%減らす。"] });
}
export const VIVI_NAMES = ["ネフェルタリ・ビビ", "ビビ", "Vivi", "Nefertari Vivi"];
export function viviCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アラバスタの王女", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 148, atk: 25, spd: 26, form: "humanoid", species: "vivi", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["孔雀スラッシャー", 220, "wind"], s2: ["王女の祈り", 190, "lovely"] });
}
export const REBECCA_NAMES = ["レベッカ（ONE PIECE）", "レベッカ", "Rebecca"];
export function rebeccaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幻の王女", classId: "swordsman", elementId: "battle", subElementId: "lovely", hp: 150, atk: 27, spd: 30, form: "humanoid", species: "rebecca", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["背水の剣舞", 230, "battle"], s2: ["コロシアムの舞", 200, "battle"] });
}
export const SHIRAHOSHI_NAMES = ["しらほし", "Shirahoshi"];
export function shirahoshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人魚姫", classId: "mage", elementId: "water", subElementId: "lovely", hp: 155, atk: 24, spd: 20, form: "humanoid", species: "shirahoshi", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["海王類の呼び声", 240, "water"], s2: ["涙の祈り", 190, "lovely"] });
}
export const YAMATO_NAMES = ["ヤマト", "ヤマト（ONE PIECE）", "やまと（ONE PIECE）", "Yamato"];
export function yamatoCard(name: string): GeneratedCard {
// ヤマト (fixed SSR, player spec 2026-12-17): 鬼姫,
// アイス・バトル, HP 1020 (pinned), こうげき43,
// すばやさ42. Ability 幻獣種・大口真神: transforms
// into 人獣型 once at/below half HP (battle.tsx; form
// in game.ts yamatoHumanBeastForm). Art
// embedded-art/yamato-art.webp.
return extraFixedCard("ヤマト", { epithet: "鬼姫", classId: "hero", elementId: "ice", subElementId: "battle", hp: 1020, atk: 43, spd: 42, form: "humanoid", species: "yamato", skin: "#ffe0d0", hair: "#b8c4e8", primary: "#ffffff", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["雷鳴八卦", 260, "thunder"], d1: "金棒に覇気を纏わせ、近距離から相手1体を打ち据える。30%の確率で相手を麻痺状態にする。", s2: ["無侍氷牙", 120, "ice"], d2: "冷気を遠距離から敵全体へ放つ。30%の確率で相手を凍結状態にする。使った後は1ターン使えない。", ab: ["幻獣種・大口真神", "HPが50%以下になった時、1試合に1回だけ人獣型に変身する。残りHPを引き継ぎ、戻ることはできない。"]});
}
export const MOMONOSUKE_NAMES = ["光月モモの助", "モモの助", "Momonosuke", "Kozuki Momonosuke"];
export function momonosukeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワノ国の将軍", classId: "hero", elementId: "dragon", subElementId: "flame", hp: 140, atk: 26, spd: 24, form: "humanoid", species: "momonosuke", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["龍の威厳", 230, "dragon"], s2: ["将軍の一喝", 190, "battle"] });
}
export const ODEN_NAMES = ["光月おでん", "おでん", "Oden", "Kozuki Oden"];
export function odenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワノ国の大名", classId: "swordsman", elementId: "battle", subElementId: "flame", hp: 185, atk: 36, spd: 28, form: "humanoid", species: "oden", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["おでん二刀流・桃源十拳", 270, "battle"], s2: ["煮えてなんぼのおでん", 230, "flame"] });
}
export const KINEMON_NAMES = ["錦えもん", "Kinemon", "狐火の錦えもん"];
export function kinemonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狐火の侍", classId: "swordsman", elementId: "flame", subElementId: "battle", hp: 170, atk: 30, spd: 25, form: "humanoid", species: "kinemon", skin: "#ffe0d0", hair: "#2a2018", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["狐火流・焔斬り", 240, "flame"], s2: ["残雪鎌之助", 200, "battle"] });
}
export const DENJIRO_NAMES = ["傳ジロー", "Denjiro"];
export function denjiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "居眠り狂死郎", classId: "swordsman", elementId: "battle", subElementId: "dark", hp: 172, atk: 31, spd: 27, form: "humanoid", species: "denjiro", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["狂死郎の太刀", 240, "battle"], s2: ["居眠り斬り", 210, "dark"] });
}
export const CARROT_NAMES = ["キャロット", "Carrot"];
export function carrotCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミンク族の戦士", classId: "monster", elementId: "thunder", subElementId: "lovely", hp: 145, atk: 27, spd: 34, form: "beast", species: "carrot", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["エレ爪", 230, "thunder"], s2: ["スーロン・月獅子", 250, "thunder"] });
}
export const PEDRO_NAMES = ["ペドロ", "Pedro"];
export function pedroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "木の上の番人", classId: "swordsman", elementId: "thunder", subElementId: "battle", hp: 168, atk: 30, spd: 32, form: "humanoid", species: "pedro", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["樹上の剣", 230, "battle"], s2: ["スーロン斬撃", 240, "thunder"] });
}
export const PUDDING_NAMES = ["シャーロット・プリン", "プリン", "Pudding", "Charlotte Pudding"];
export function puddingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三つ目の演技派", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 148, atk: 26, spd: 24, form: "humanoid", species: "pudding", skin: "#ffe0d0", hair: "#2a2018", primary: "#c89a62", secondary: "#ffffff", accent: "#c89a62", s1: ["メモメモの編集", 230, "faker"], s2: ["演技派スマイル", 190, "lovely"] });
}
export const KATAKURI_NAMES = ["シャーロット・カタクリ", "カタクリ", "Katakuri", "Charlotte Katakuri"];
export function katakuriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の将星", classId: "hero", elementId: "battle", subElementId: "faker", hp: 180, atk: 35, spd: 30, form: "humanoid", species: "katakuri", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["モチ突き", 260, "battle"], s2: ["見聞色の先読み", 230, "faker"] });
}
export const RAYLEIGH_NAMES = ["シルバーズ・レイリー", "レイリー", "Rayleigh", "Silvers Rayleigh"];
export function rayleighCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冥王", classId: "swordsman", elementId: "battle", subElementId: "dark", hp: 178, atk: 35, spd: 27, form: "humanoid", species: "rayleigh", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["覇王色の覇気", 260, "battle"], s2: ["冥王の一閃", 250, "battle"] });
}
export const SHAKKY_NAMES = ["シャッキー", "Shakky", "シャクヤク"];
export function shakkyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "酒場の女主人", classId: "hero", elementId: "normal", subElementId: "battle", hp: 155, atk: 26, spd: 26, form: "humanoid", species: "shakky", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["情報屋のキック", 210, "normal"], s2: ["酒場の采配", 180, "battle"] });
}
export const CAMIE_NAMES = ["ケイミー", "Camie"];
export function camieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人魚のウェイトレス", classId: "mage", elementId: "water", subElementId: "lovely", hp: 140, atk: 22, spd: 25, form: "humanoid", species: "camie", skin: "#ffe0d0", hair: "#2a2018", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["人魚の歌声", 200, "water"], s2: ["タコ焼きアタック", 170, "lovely"] });
}
export const HACHIOP_NAMES = ["はっちゃん", "ハチ", "Hachi"];
export function hachiopCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "たこの魚人", classId: "monster", elementId: "water", subElementId: "battle", hp: 165, atk: 28, spd: 24, form: "beast", species: "hachiop", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["六刀流・たこ焼きパンチ", 220, "battle"], s2: ["たこ鍋アタック", 190, "water"] });
}
export const COBY_NAMES = ["コビー", "Coby"];
export function cobyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海軍の大佐", classId: "hero", elementId: "battle", subElementId: "brave", hp: 160, atk: 28, spd: 28, form: "humanoid", species: "coby", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["六式・剃", 230, "battle"], s2: ["正義の拳", 210, "brave"] });
}
export const HELMEPPO_NAMES = ["ヘルメッポ", "Helmeppo"];
export function helmeppoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海軍少佐", classId: "swordsman", elementId: "battle", subElementId: "normal", hp: 158, atk: 26, spd: 27, form: "humanoid", species: "helmeppo", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["ククリ刀連撃", 220, "battle"], s2: ["特訓の成果", 190, "normal"] });
}
export const GARP_NAMES = ["モンキー・D・ガープ", "ガープ", "Garp", "Monkey D. Garp"];
export function garpCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海軍の英雄", classId: "hero", elementId: "battle", subElementId: "brave", hp: 190, atk: 37, spd: 26, form: "humanoid", species: "garp", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["拳骨流星", 270, "battle"], s2: ["愛ある拳骨", 240, "battle"] });
}
export const SENGOKU_NAMES = ["センゴク", "Sengoku"];
export function sengokuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元帥の智将", classId: "hero", elementId: "light", subElementId: "battle", hp: 185, atk: 34, spd: 22, form: "humanoid", species: "sengoku", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["大仏の衝撃波", 260, "light"], s2: ["智将の采配", 200, "normal"] });
}
export const TSURUOP_NAMES = ["ツル", "Tsuru"];
export function tsuruopCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大参謀", classId: "mage", elementId: "water", subElementId: "faker", hp: 160, atk: 27, spd: 20, form: "humanoid", species: "tsuruop", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["ウォッシュの洗濯", 220, "water"], s2: ["参謀の知略", 190, "faker"] });
}
export const SMOKER_NAMES = ["スモーカー", "Smoker"];
export function smokerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白猟のスモーカー", classId: "hero", elementId: "wind", subElementId: "battle", hp: 175, atk: 32, spd: 27, form: "humanoid", species: "smoker", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["ホワイトブロー", 240, "wind"], s2: ["十手の一撃", 220, "battle"] });
}
export const TASHIGI_NAMES = ["たしぎ", "Tashigi"];
export function tashigiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女剣士", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 158, atk: 28, spd: 28, form: "humanoid", species: "tashigi", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["時雨の一閃", 230, "battle"], s2: ["斬・舞", 200, "wind"] });
}
export const HINA_NAMES = ["ヒナ", "Hina"];
export function hinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "檻のヒナ", classId: "hero", elementId: "metal", subElementId: "dark", hp: 162, atk: 28, spd: 25, form: "humanoid", species: "hina", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["檻の拘束", 230, "metal"], s2: ["黒檻部隊", 200, "dark"] });
}
export const DRAKE_NAMES = ["X・ドレーク", "ドレーク", "Drake", "Diez Drake"];
export function drakeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤旗ドレーク", classId: "hero", elementId: "battle", subElementId: "dragon", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "drake", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["恐竜の顎", 250, "dragon"], s2: ["四刃斧", 220, "battle"] });
}
export const HAWKINS_NAMES = ["バジル・ホーキンス", "ホーキンス", "Hawkins", "Basil Hawkins"];
export function hawkinsCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔術師ホーキンス", classId: "mage", elementId: "faker", subElementId: "dark", hp: 172, atk: 30, spd: 24, form: "humanoid", species: "hawkins", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["藁人形の呪い", 240, "faker"], s2: ["カード占い", 210, "dark"] });
}
export const APOO_NAMES = ["スクラッチメン・アプー", "アプー", "Apoo", "Scratchmen Apoo"];
export function apooCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海鳴りアプー", classId: "mage", elementId: "wind", subElementId: "battle", hp: 170, atk: 29, spd: 27, form: "humanoid", species: "apoo", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["戦う音楽・斬", 240, "wind"], s2: ["ドン！爆発音", 230, "flame"] });
}
export const BONNEY_NAMES = ["ジュエリー・ボニー", "ボニー", "Bonney", "Jewelry Bonney"];
export function bonneyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大食いボニー", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 155, atk: 28, spd: 29, form: "humanoid", species: "bonney", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["歳歳の実・未来変身", 240, "faker"], s2: ["ピザパンチ", 200, "normal"] });
}
export const UROUGE_NAMES = ["ウルージ", "Urouge"];
export function urougeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怪僧ウルージ", classId: "hero", elementId: "battle", subElementId: "normal", hp: 180, atk: 33, spd: 22, form: "humanoid", species: "urouge", skin: "#ffe0d0", hair: "#2a2018", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["因果晒し", 240, "battle"], s2: ["巨大柱の一撃", 230, "battle"] });
}
export const CAPONE_NAMES = ["カポネ・ベッジ", "カポネ", "Capone Bege", "Bege"];
export function caponeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "城の男", classId: "hero", elementId: "metal", subElementId: "battle", hp: 175, atk: 31, spd: 21, form: "humanoid", species: "capone", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["城・フル要塞", 250, "metal"], s2: ["城内砲撃", 220, "flame"] });
}
export const KILLER_NAMES = ["キラー", "Killer"];
export function killerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "殺戮武人", classId: "assassin", elementId: "battle", subElementId: "metal", hp: 168, atk: 31, spd: 33, form: "humanoid", species: "killer", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["パニッシャー旋風", 250, "battle"], s2: ["音速斬", 220, "metal"] });
}
export const BARTOLOMEO_NAMES = ["バルトロメオ", "Bartolomeo"];
export function bartolomeoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人食いのバルトロメオ", classId: "hero", elementId: "faker", subElementId: "battle", hp: 170, atk: 29, spd: 26, form: "humanoid", species: "bartolomeo", skin: "#ffe0d0", hair: "#2a2018", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["バリア突進", 240, "faker"], s2: ["バリバリの銃", 210, "battle"] });
}
export const CAVENDISH_NAMES = ["キャベンディッシュ", "Cavendish"];
export function cavendishCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白馬のキャベンディッシュ", classId: "swordsman", elementId: "battle", subElementId: "lovely", hp: 168, atk: 30, spd: 30, form: "humanoid", species: "cavendish", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["美剣・青い鳥", 240, "battle"], s2: ["ハクバ覚醒", 250, "dark"] });
}
export const BELLAMY_NAMES = ["ベラミー", "Bellamy"];
export function bellamyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハイエナのベラミー", classId: "hero", elementId: "battle", subElementId: "normal", hp: 170, atk: 29, spd: 28, form: "humanoid", species: "bellamy", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["スプリング・スナイパー", 230, "battle"], s2: ["バネ跳躍", 200, "battle"] });
}
export const CORAZON_NAMES = ["ドンキホーテ・ロシナンテ", "コラソン", "Corazon", "Rosinante"];
export function corazonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "静寂の男", classId: "mage", elementId: "faker", subElementId: "normal", hp: 172, atk: 27, spd: 23, form: "humanoid", species: "corazon", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["凪の世界", 220, "faker"], s2: ["静かな愛情", 190, "lovely"] });
}
export const CROCODILE_NAMES = ["サー・クロコダイル", "クロコダイル", "Crocodile", "Sir Crocodile"];
export function crocodileCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "砂漠の王", classId: "mage", elementId: "earth", subElementId: "dark", hp: 180, atk: 33, spd: 24, form: "humanoid", species: "crocodile", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["砂嵐", 250, "earth"], s2: ["デザート・スパーダ", 240, "earth"] });
}
export const DOFLAMINGO_NAMES = ["ドンキホーテ・ドフラミンゴ", "ドフラミンゴ", "Doflamingo", "Donquixote Doflamingo"];
export function doflamingoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天夜叉", classId: "mage", elementId: "faker", subElementId: "dark", hp: 182, atk: 34, spd: 27, form: "humanoid", species: "doflamingo", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["鳥カゴ", 260, "faker"], s2: ["糸の傀儡", 240, "dark"] });
}
export const MIHAWK_NAMES = ["ジュラキュール・ミホーク", "ミホーク", "Mihawk", "Dracule Mihawk"];
export function mihawkCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鷹の目の剣豪", classId: "swordsman", elementId: "dark", subElementId: "battle", hp: 178, atk: 37, spd: 29, form: "humanoid", species: "mihawk", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["黒刀・夜の一閃", 280, "dark"], s2: ["世界最強の斬撃", 260, "battle"] });
}
export const KUMA_NAMES = ["バーソロミュー・くま", "くま", "Kuma", "Bartholomew Kuma"];
export function kumaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴君くま", classId: "hero", elementId: "faker", subElementId: "battle", hp: 190, atk: 34, spd: 20, form: "humanoid", species: "kuma", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["肉球の衝撃", 250, "faker"], s2: ["ウルススショック", 260, "battle"] });
}
export const MORIA_NAMES = ["ゲッコー・モリア", "モリア", "Moria", "Gecko Moria"];
export function moriaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の支配者", classId: "mage", elementId: "dark", subElementId: "horror", hp: 185, atk: 31, spd: 19, form: "humanoid", species: "moria", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["影の箱", 240, "dark"], s2: ["影革命", 230, "horror"] });
}
export const PERONA_NAMES = ["ペローナ", "Perona"];
export function peronaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴーストプリンセス", classId: "mage", elementId: "horror", subElementId: "faker", hp: 150, atk: 27, spd: 27, form: "humanoid", species: "perona", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["ネガティブホロウ", 240, "horror"], s2: ["特攻ホロウ", 220, "flame"] });
}
export const BUGGY_NAMES = ["バギー", "Buggy"];
export function buggyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "千両道化", classId: "assassin", elementId: "faker", subElementId: "battle", hp: 170, atk: 28, spd: 26, form: "humanoid", species: "buggy", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["バラバラ祭り", 230, "faker"], s2: ["特製バギー玉", 240, "flame"] });
}
export const ALVIDA_NAMES = ["アルビダ", "Alvida"];
export function alvidaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金棒のアルビダ", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 160, atk: 27, spd: 23, form: "humanoid", species: "alvida", skin: "#ffe0d0", hair: "#2a2018", primary: "#f06292", secondary: "#ffffff", accent: "#f06292", s1: ["スベスベの実", 210, "lovely"], s2: ["金棒一閃", 220, "battle"] });
}
export const ARLONG_NAMES = ["アーロン", "Arlong"];
export function arlongCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魚人の支配者", classId: "monster", elementId: "water", subElementId: "battle", hp: 175, atk: 32, spd: 26, form: "humanoid", species: "arlong", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["歯牙攻・鮫", 240, "water"], s2: ["キリバチ斬撃", 230, "battle"] });
}
export const KUROOP_NAMES = ["キャプテン・クロ", "クロ", "Kuro"];
export function kuroopCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "百計のクロ", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 168, atk: 30, spd: 34, form: "humanoid", species: "kuroop", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["猫の爪・杓死", 250, "dark"], s2: ["百計の策", 210, "faker"] });
}
export const KRIEG_NAMES = ["ドン・クリーク", "クリーク", "Krieg", "Don Krieg"];
export function kriegCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海賊艦隊提督", classId: "hero", elementId: "metal", subElementId: "flame", hp: 180, atk: 31, spd: 20, form: "humanoid", species: "krieg", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["ダイヤモンドの拳", 230, "metal"], s2: ["MH5毒ガス弾", 240, "horror"] });
}
export const GINOP_NAMES = ["ギン", "Gin"];
export function ginopCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼人のギン", classId: "hero", elementId: "battle", subElementId: "normal", hp: 168, atk: 29, spd: 27, form: "humanoid", species: "ginop", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["鉄球棍棒", 230, "battle"], s2: ["鬼人の意地", 200, "battle"] });
}
export const ZEFF_NAMES = ["赤足のゼフ", "ゼフ", "Zeff"];
export function zeffCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バラティエのオーナー", classId: "hero", elementId: "flame", subElementId: "battle", hp: 172, atk: 31, spd: 24, form: "humanoid", species: "zeff", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["料理長の蹴り", 240, "battle"], s2: ["赤足の旋風", 220, "flame"] });
}
export const ENEL_NAMES = ["エネル", "Enel"];
export function enelCard(name: string): GeneratedCard {
  // エネル (fixed SP, player spec 2026-12-10):
  // 二つ名 スカイピアの唯一神, エレキ/ホーリー,
  // HP 350 (pinned in remapHpForBalance),
  // こうげき 40, すばやさ 40. ゴロゴロの実
  // nullifies エレキ skill damage against him, and
  // close-range hits on him can paralyze the attacker
  // at 20% (battle.tsx damage chains and
  // megaDefenderStatusReactions). 神の裁き（エル・トール）
  // can paralyze at 30% (STATUS_ON_HIT); 万雷（ママラガン）
  // rains on the whole foe side from afar.
  return extraFixedCard(name, { epithet: "スカイピアの唯一神", classId: "mage", elementId: "thunder", subElementId: "holy", hp: 350, atk: 40, spd: 40, form: "humanoid", species: "enel", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["神の裁き（エル・トール）", 260, "thunder"], d1: "天から強烈な雷を落とし、敵1体を遠距離から攻撃する。30%の確率で相手を麻痺状態にする。", s2: ["万雷（ママラガン）", 130, "thunder"], d2: "無数の雷を降らせ、敵全体を遠距離から攻撃する。", ab: ["ゴロゴロの実", "自身が受けるエレキタイプのわざのダメージを無効化する。また、近距離攻撃を受けたとき、20%の確率で相手を麻痺させる。"] });
}
export const WIPER_NAMES = ["ワイパー", "Wiper"];
export function wiperCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦鬼ワイパー", classId: "hero", elementId: "flame", subElementId: "battle", hp: 172, atk: 31, spd: 29, form: "humanoid", species: "wiper", skin: "#ffe0d0", hair: "#2a2018", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["燃焼バズーカ", 250, "flame"], s2: ["排撃貝", 240, "battle"] });
}
export const LUCCI_NAMES = ["ロブ・ルッチ", "ルッチ", "Lucci", "Rob Lucci"];
export function lucciCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "CP9最強の男", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "lucci", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["六式・指銃", 250, "dark"], s2: ["豹変・最大輪", 260, "battle"] });
}
export const KAKU_NAMES = ["カク", "Kaku"];
export function kakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山風カク", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 172, atk: 30, spd: 30, form: "humanoid", species: "kaku", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["嵐脚・周断", 240, "wind"], s2: ["麒麟の首斬り", 230, "battle"] });
}
export const KALIFA_NAMES = ["カリファ", "Kalifa"];
export function kalifaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "泡の秘書", classId: "mage", elementId: "water", subElementId: "faker", hp: 160, atk: 28, spd: 29, form: "humanoid", species: "kalifa", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["泡の羊雲", 230, "water"], s2: ["鞭の薔薇", 210, "battle"] });
}
export const BRUNO_NAMES = ["ブルーノ", "Bruno"];
export function brunoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "扉の男", classId: "hero", elementId: "faker", subElementId: "battle", hp: 175, atk: 30, spd: 22, form: "humanoid", species: "bruno", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["ドア・開扉", 230, "faker"], s2: ["鉄塊・砕", 220, "battle"] });
}
export const SPANDAM_NAMES = ["スパンダム", "Spandam"];
export function spandamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "CP9司令官", classId: "hero", elementId: "metal", subElementId: "normal", hp: 160, atk: 22, spd: 18, form: "humanoid", species: "spandam", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["象剣・ファンクフリード", 210, "metal"], s2: ["小物の策謀", 180, "faker"] });
}
export const MAGELLAN_NAMES = ["マゼラン", "Magellan"];
export function magellanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "監獄の毒人", classId: "mage", elementId: "horror", subElementId: "dark", hp: 185, atk: 34, spd: 23, form: "humanoid", species: "magellan", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["毒の巨兵", 260, "horror"], s2: ["ハイドラ", 240, "dark"] });
}
export const HANNYABAL_NAMES = ["ハンニャバル", "Hannyabal"];
export function hannyabalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "野望の副署長", classId: "hero", elementId: "flame", subElementId: "battle", hp: 180, atk: 30, spd: 22, form: "humanoid", species: "hannyabal", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["ハンニャ・炎の輪舞", 230, "flame"], s2: ["野望の一撃", 210, "battle"] });
}
export const BONKURE_NAMES = ["ボン・クレー", "Bonkure", "Mr.2", "ベンサム"];
export function bonkureCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人妖の友情", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 168, atk: 29, spd: 30, form: "humanoid", species: "bonkure", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["オカマ拳法・華麗な舞", 240, "battle"], s2: ["マネマネ変身", 220, "faker"] });
}
export const IVANKOV_NAMES = ["エンポリオ・イワンコフ", "イワンコフ", "Ivankov", "Emporio Ivankov"];
export function ivankovCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人妖王", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 175, atk: 31, spd: 26, form: "humanoid", species: "ivankov", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["ホルホル・治療ホルモン", 230, "faker"], s2: ["デスウィンク", 240, "battle"] });
}
export const INAZUMA_NAMES = ["イナズマ", "Inazuma"];
export function inazumaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "革命軍の戦士", classId: "assassin", elementId: "metal", subElementId: "battle", hp: 165, atk: 28, spd: 30, form: "humanoid", species: "inazuma", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["チョキチョキ・大剪断", 240, "metal"], s2: ["カニの鋏", 210, "battle"] });
}
export const DAZ_NAMES = ["ダズ・ボーネス", "ダズ", "Mr.1", "Daz Bonez"];
export function dazCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "斬人のダズ", classId: "assassin", elementId: "metal", subElementId: "battle", hp: 175, atk: 32, spd: 26, form: "humanoid", species: "daz", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["スパイラル・ホロウ", 250, "metal"], s2: ["滅裂斬", 230, "metal"] });
}
export const TEACH_NAMES = ["マーシャル・D・ティーチ", "ティーチ", "黒ひげ", "Teach", "Marshall D. Teach"];
export function teachCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒ひげ", classId: "mage", elementId: "dark", subElementId: "earth", hp: 185, atk: 36, spd: 22, form: "humanoid", species: "teach", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["闇穴道", 260, "dark"], s2: ["震破", 270, "earth"] });
}
export const BURGESS_NAMES = ["ジーザス・バージェス", "バージェス", "Burgess", "Jesus Burgess"];
export function burgessCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チャンピオン", classId: "hero", elementId: "battle", subElementId: "normal", hp: 180, atk: 33, spd: 23, form: "humanoid", species: "burgess", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["波動エルボー", 240, "battle"], s2: ["チャンピオン投げ", 220, "battle"] });
}
export const SHIRYU_NAMES = ["シリュウ", "Shiryu"];
export function shiryuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雨のシリュウ", classId: "swordsman", elementId: "dark", subElementId: "battle", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "shiryu", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["透明化斬撃", 250, "dark"], s2: ["血走る剣", 240, "battle"] });
}
export const LAFITTE_NAMES = ["ラフィット", "Lafitte"];
export function lafitteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼保安官", classId: "mage", elementId: "faker", subElementId: "wind", hp: 172, atk: 29, spd: 27, form: "humanoid", species: "lafitte", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["催眠の舞", 230, "faker"], s2: ["白翼の銃撃", 210, "battle"] });
}
export const WHITEBEARD_NAMES = ["エドワード・ニューゲート", "白ひげ", "Whitebeard", "Edward Newgate"];
export function whitebeardCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "世界最強の男", classId: "hero", elementId: "earth", subElementId: "battle", hp: 195, atk: 38, spd: 20, form: "humanoid", species: "whitebeard", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["震撃・薙刀", 280, "earth"], s2: ["海震", 260, "earth"] });
}
export const MARCO_NAMES = ["マルコ", "Marco"];
export function marcoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不死鳥マルコ", classId: "monster", elementId: "flame", subElementId: "ice", hp: 175, atk: 33, spd: 30, form: "beast", species: "marco", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["不死鳥の炎", 250, "flame"], s2: ["鳳凰印", 230, "battle"] });
}
export const JOZU_NAMES = ["ジョズ", "Jozu"];
export function jozuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダイヤモンド・ジョズ", classId: "hero", elementId: "metal", subElementId: "battle", hp: 185, atk: 34, spd: 22, form: "humanoid", species: "jozu", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["ブリリアント・パンク", 250, "metal"], s2: ["ダイヤの体当たり", 240, "battle"] });
}
export const VISTA_NAMES = ["ビスタ", "Vista"];
export function vistaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花剣のビスタ", classId: "swordsman", elementId: "battle", subElementId: "lovely", hp: 175, atk: 32, spd: 28, form: "humanoid", species: "vista", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["薔薇の舞", 240, "battle"], s2: ["花剣・双剣", 230, "battle"] });
}
export const SHANKS_NAMES = ["赤髪のシャンクス", "シャンクス", "Shanks"];
export function shanksCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤髪の皇帝", classId: "swordsman", elementId: "battle", subElementId: "brave", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "shanks", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["神避", 280, "battle"], s2: ["覇王色の覇気", 260, "brave"] });
}
export const BECKMAN_NAMES = ["ベン・ベックマン", "ベックマン", "Benn Beckman", "Beckman"];
export function beckmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤髪の副船長", classId: "hero", elementId: "battle", subElementId: "normal", hp: 175, atk: 33, spd: 26, form: "humanoid", species: "beckman", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["ライフルの一撃", 240, "battle"], s2: ["副船長の威圧", 210, "battle"] });
}
export const YASOPP_NAMES = ["ヤソップ", "Yasopp"];
export function yasoppCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "追撃者ヤソップ", classId: "assassin", elementId: "battle", subElementId: "normal", hp: 170, atk: 30, spd: 28, form: "humanoid", species: "yasopp", skin: "#ffe0d0", hair: "#2a2018", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["百発百中の狙撃", 250, "battle"], s2: ["追撃の弾丸", 220, "battle"] });
}
export const KAIDO_NAMES = ["カイドウ", "かいどう", "Kaido"];
export function kaidoCard(name: string): GeneratedCard {
  // カイドウ (fixed LR, player spec 2026-12-17):
  // 百獣のカイドウ, ドラゴン・バトル, HP 2800 (pinned),
  // こうげき50, すばやさ38. Ability 世界最強の生物:
  // transforms into 青龍形態 once at/below half HP
  // (battle.tsx; form in game.ts kaidoSeiryuForm).
  // Art embedded-art/kaido-art.webp (dot4).
  return extraFixedCard("カイドウ", { epithet: "百獣のカイドウ", classId: "monster", elementId: "dragon", subElementId: "battle", hp: 2800, atk: 50, spd: 38, form: "dragon", species: "kaido", skin: "#c98a5e", hair: "#2a1a3a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["雷鳴八卦", 290, "thunder"], d1: "金棒に覇気と雷を纏わせ、近距離から相手1体を打ち据える。30%の確率で相手を麻痺状態にする。使った後は1ターン使えない。", s2: ["熱息", 150, "flame"], d2: "灼熱の息を遠距離から敵全体へ吐き出す。30%の確率で相手をやけど状態にする。使った後は3ターン使えない。", ab: ["世界最強の生物", "HPが50%以下になった時、1試合に1回だけ青龍形態に変身する。残りHPを引き継ぎ、戻ることはできない。"] });
}
export const BIGMOM_NAMES = ["シャーロット・リンリン", "ビッグ・マム", "Big Mom", "Charlotte Linlin"];
export function bigmomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ビッグ・マム", classId: "mage", elementId: "thunder", subElementId: "flame", hp: 190, atk: 36, spd: 21, form: "humanoid", species: "bigmom", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["天満大自在天神", 270, "thunder"], s2: ["威国", 260, "battle"] });
}
export const OPKING_NAMES = ["キング（ワンピース）", "キング（百獣海賊団）", "Alber"];
export function opkingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "火災のキング", classId: "monster", elementId: "flame", subElementId: "dark", hp: 185, atk: 35, spd: 28, form: "humanoid", species: "opking", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["火龍皇", 260, "flame"], s2: ["翼竜の斬撃", 240, "dark"] });
}
export const OPQUEEN_NAMES = ["クイーン", "Queen"];
export function opqueenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "疫災のクイーン", classId: "monster", elementId: "metal", subElementId: "horror", hp: 180, atk: 33, spd: 22, form: "beast", species: "opqueen", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ブラキオスネーク", 240, "metal"], s2: ["疫災弾", 230, "horror"] });
}
export const OPJACK_NAMES = ["ジャック（ワンピース）", "ジャック（百獣海賊団）", "Jack the Drought"];
export function opjackCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旱害のジャック", classId: "monster", elementId: "earth", subElementId: "battle", hp: 185, atk: 34, spd: 23, form: "beast", species: "opjack", skin: "#ffe0d0", hair: "#2a2018", primary: "#c89a62", secondary: "#ffffff", accent: "#c89a62", s1: ["マンモスの踏み潰し", 250, "earth"], s2: ["大看板の突進", 230, "battle"] });
}
export const SMOOTHIE_NAMES = ["シャーロット・スムージー", "スムージー", "Smoothie", "Charlotte Smoothie"];
export function smoothieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "将星スムージー", classId: "swordsman", elementId: "water", subElementId: "battle", hp: 172, atk: 31, spd: 25, form: "humanoid", species: "smoothie", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["水分剣", 240, "water"], s2: ["絞り取り", 220, "dark"] });
}
export const CRACKER_NAMES = ["シャーロット・クラッカー", "クラッカー", "Cracker", "Charlotte Cracker"];
export function crackerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "将星クラッカー", classId: "swordsman", elementId: "metal", subElementId: "battle", hp: 175, atk: 32, spd: 24, form: "humanoid", species: "cracker", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["ビスケット兵団", 250, "metal"], s2: ["プレッツェル斬", 230, "battle"] });
}
export const PEROSPERO_NAMES = ["シャーロット・ペロスペロー", "ペロスペロー", "Perospero", "Charlotte Perospero"];
export function perosperoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "長男の策士", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 175, atk: 30, spd: 24, form: "humanoid", species: "perospero", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["キャンディ・メイデン", 240, "lovely"], s2: ["ペロペロの罠", 220, "faker"] });
}
export const SAKAZUKI_NAMES = ["サカズキ", "赤犬", "アカイヌ", "サカズキ（赤犬）", "Sakazuki", "Akainu"];
export function sakazukiCard(name: string): GeneratedCard {
  // サカズキ (fixed SP, player spec 2026-12-10):
  // 二つ名 赤犬, ファイア/グラウンド, HP 390
  // (pinned in remapHpForBalance), こうげき 41,
  // すばやさ 35. マグマグの実 lifts his ファイア
  // skills x1.2 and close-range hits on him can burn
  // the attacker at 20% (battle.tsx power lifts and
  // megaDefenderStatusReactions). 大噴火 carries CT2
  // (game.ts SKILL_COOLDOWN_TURNS); 流星火山 sweeps
  // the whole foe side from afar and can burn at 20%
  // (STATUS_ON_HIT). Summoning by 赤犬 resolves to
  // him via SAKAZUKI_NAMES / ALIAS_CANONICAL.
  return extraFixedCard(name, { epithet: "赤犬", classId: "mage", elementId: "flame", subElementId: "earth", hp: 390, atk: 41, spd: 35, form: "humanoid", species: "sakazuki", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["大噴火", 220, "flame"], d1: "巨大なマグマの拳を飛ばし、敵1体を遠距離から攻撃する。クールタイム2ターン。", s2: ["流星火山", 140, "earth"], d2: "無数のマグマの拳を上空に放ち、隕石のように敵全体へ遠距離から降り注がせる。20%の確率で相手をやけど状態にする。", ab: ["マグマグの実", "ファイアタイプのわざの威力が×1.2になる。また、相手の近距離攻撃を受けたとき、20%の確率で相手を火傷にする。"] });
}
export const KUZAN_NAMES = ["クザン", "くざん", "青雉", "青キジ", "Kuzan", "Aokiji"];
export function kuzanCard(name: string): GeneratedCard {
  // クザン (fixed SP, player spec 2026-12-09): 二つ名 青雉,
  // アイス/ブレイブ, HP 360 (pinned in remapHpForBalance),
  // こうげき 38, すばやさ 30. アイスタイム （近・単・アイス,
  // 150) freezes at 50% via STATUS_ON_HIT; 氷河時代
  // （遠・全体・アイス, 110) drops the foe's すばやさ a
  // stage at 30% via kuzanOnHit; ヒエヒエの実 freezes a
  // close-range attacker at 30% via kuzanOnHit.
  return extraFixedCard(name, { epithet: "青雉", classId: "mage", elementId: "ice", subElementId: "brave", hp: 360, atk: 38, spd: 30, form: "humanoid", species: "kuzan", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["アイスタイム", 150, "ice"], d1: "触れた相手を凍らせる一撃で敵1体を近距離から打つ。50%の確率で相手を凍結状態にする。", s2: ["氷河時代", 110, "ice"], d2: "氷河時代の寒気で敵全体を遠距離から襲う。30%の確率で相手のすばやさが1段階下がる。", ab: ["ヒエヒエの実", "近距離わざで自分を攻撃した相手を、30%の確率で凍結状態にする。"] });
}
export const KIZARU_NAMES = ["ボルサリーノ", "黄猿", "キザル", "ボルサリーノ（黄猿）", "Borsalino", "Kizaru"];
export function kizaruCard(name: string): GeneratedCard {
  // ボルサリーノ (fixed SP, player spec 2026-12-10):
  // 二つ名 黄猿, ホーリー/エレキ, HP 360 (pinned
  // in remapHpForBalance), こうげき 36,
  // すばやさ 50. ピカピカの実 nullifies ホーリー
  // damage against him, and ranged attacks against
  // him can be evaded at 20% (battle.tsx
  // enelImmuneHit — shared Logia hook — and
  // kizaruLightEvades). 八尺瓊勾玉 rains light on
  // the whole foe side from afar; 天叢雲剣 can
  // paralyze at 20% (STATUS_ON_HIT). Summoning by
  // 黄猿 resolves to him via KIZARU_NAMES /
  // ALIAS_CANONICAL.
  return extraFixedCard(name, { epithet: "黄猿", classId: "mage", elementId: "light", subElementId: "thunder", hp: 360, atk: 36, spd: 50, form: "humanoid", species: "kizaru", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["八尺瓊勾玉", 130, "light"], d1: "無数の光弾を放ち、敵全体を遠距離から攻撃する。", s2: ["天叢雲剣", 215, "thunder"], d2: "光を剣の形に変えて敵1体を近距離から斬りつける。20%の確率で相手を麻痺状態にする。", ab: ["ピカピカの実", "自身が受けるホーリータイプのわざのダメージを無効化する。また、遠距離攻撃を受けたとき、20%の確率で回避する。"] });
}
export const GAIMON_NAMES = ["ガイモン", "Gaimon"];
export function gaimonCard(name: string): GeneratedCard {
  // ガイモン (fixed SP, player spec 2026-12-10):
  // 二つ名 珍獣島の森の番人, グラウンド/ブレイブ,
  // HP 340 (pinned in remapHpForBalance), こうげき
  // 25, すばやさ 15. 宝箱フィット cuts close-range
  // damage he takes by 30% and starts his すばやさ
  // a stage down (battle.tsx gaimonChestDefenseMult
  // and the battle-start grant). 森の裁き snipes
  // from afar; 珍獣たちの援護 calls the island's
  // rare beasts down on the whole foe side.
  return extraFixedCard(name, { epithet: "珍獣島の森の番人", classId: "hero", elementId: "earth", subElementId: "brave", hp: 340, atk: 25, spd: 15, form: "humanoid", species: "gaimon", skin: "#f2c79b", hair: "#2e7d32", primary: "#8a6a3a", secondary: "#5d4037", accent: "#2e7d32", s1: ["森の裁き", 190, "battle"], d1: "拳銃を取り出して敵1体を遠距離から狙撃する。", s2: ["珍獣たちの援護", 100, "leaf"], d2: "珍獣島の仲間たちを呼び出し、敵全体を遠距離から一斉に攻撃させる。", ab: ["宝箱フィット", "宝箱に身体がはまっているため、近距離攻撃からぼうぎょが上がって受けるダメージを30%減らす。ただし、すばやさが1段階低下する。"] });
}
export const SHIMARIN_NAMES = ["志摩リン", "しまりん", "リン（ゆるキャン）", "Rin Shima", "Shima Rin"];
export function shimarinCard(name: string): GeneratedCard {
  // 志摩リン (fixed SP, player spec 2026-12-10):
  // 二つ名 孤高のソロキャンパー, アイス/リーフ,
  // HP 300 (pinned in remapHpForBalance), こうげき
  // 25, すばやさ 40. This fixed definition is
  // dispatched before the ゆるキャン△ series batch
  // entry of the same name, so it wins; しまりん
  // summons her too. ソロキャンプ shakes off an
  // ailment at 20% and mends 1/6 of her max HP when
  // it does (battle.tsx applyStatusKind). 焚き火
  // warms the whole foe side from afar and can burn
  // at 20% (STATUS_ON_HIT); キャンプ飯 mends one
  // ally.
  return extraFixedCard(name, { epithet: "孤高のソロキャンパー", classId: "ranger", elementId: "ice", subElementId: "leaf", hp: 300, atk: 25, spd: 40, form: "humanoid", species: "ycrin", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#7cc7ff", secondary: "#f6e3c0", accent: "#d92b3a", s1: ["焚き火", 100, "flame"], d1: "焚き火の温かな炎で敵全体を遠距離から攻撃する。20%の確率で相手を火傷状態にする。", s2: ["キャンプ飯", 200, "leaf"], d2: "温かいキャンプ料理を作り、味方1体のHPを回復する。", ab: ["ソロキャンプ", "状態異常になったとき、20%の確率で解除する。解除に成功するとHPが最大HPの1/6回復する。"] });
}
export const KAMOSHIDA_NAMES = ["鴨志田卓", "鴨志田", "かもしだすぐる", "Suguru Kamoshida", "Kamoshida"];
export function kamoshidaCard(name: string): GeneratedCard {
  // 鴨志田卓 (fixed SP, player spec 2026-12-10):
  // 二つ名 秀尽学園の王, バトル/ダークネス,
  // HP 350 (pinned in remapHpForBalance), こうげき
  // 42, すばやさ 28. 権力による支配 lifts his
  // skill power 1.2x against foes slower than him
  // (battle.tsx kamoshidaPowerLift). ここにいる
  // 全員退学にしてやる can leave the foe すくみ at
  // 30%, and 俺に奪われて終わりってわけ drops the
  // foe's こうげき a stage after it lands
  // (battle.tsx kamoshidaOnHit).
  return extraFixedCard(name, { epithet: "秀尽学園の王", classId: "trainer", elementId: "battle", subElementId: "dark", hp: 350, atk: 42, spd: 28, form: "humanoid", species: "smtkamoshida", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ここにいる全員退学にしてやる", 120, "dark"], d1: "恐怖の権力で敵全体を遠距離から脅迫する。30%の確率で相手をすくみ状態にする。", s2: ["俺に奪われて終わりってわけ", 220, "dark"], d2: "相手の将来と希望を奪う暴言攻撃で敵1体を遠距離から攻撃する。攻撃後、相手のこうげきが1段階下がる。", ab: ["権力による支配", "自身よりすばやさが低い相手に対して、わざの威力が1.2倍になる。"] });
}
export const KAMOSHIDAMAN_NAMES = ["カモシダーマン", "カモシダマン", "Kamoshidaman"];
export function kamoshidamanCard(name: string): GeneratedCard {
  // カモシダーマン (fixed SP, player spec
  // 2026-12-10): 二つ名 正義のヒーロー, バトル/
  // ホーリー, HP 360 (pinned in remapHpForBalance),
  // こうげき 35, すばやさ 38. 絶対権力 seals one
  // random skill of every foe at battle start for
  // 2 rounds (battle.tsx grant + the executeRound
  // fizzle check). ヒーローソニック shockwaves the
  // whole foe side up close; マハスクカジャ lifts the
  // whole side's すばやさ a stage (battle.tsx
  // useSukaja).
  return extraFixedCard(name, { epithet: "正義のヒーロー", classId: "hero", elementId: "battle", subElementId: "light", hp: 360, atk: 35, spd: 38, form: "humanoid", species: "smtkamoshidaman", skin: "#f2c79b", hair: "#1a1a22", primary: "#d92b3a", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["ヒーローソニック", 110, "battle"], d1: "ヒーローの力を込めた衝撃波で敵全体を近距離から攻撃する。", s2: ["マハスクカジャ", 0, "light"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["絶対権力", "登場時、相手全体を封印状態にする。封印される能力はランダムで1種類。"] });
}
export const YALDABAOTH_NAMES = ["ヤルダバオト", "Yaldabaoth"];
export function yaldabaothCard(name: string): GeneratedCard {
  // ヤルダバオト (fixed SPLR, player spec
  // 2026-12-10): 二つ名 統制の神, ホーリー/
  // ダークネス, HP 790 (pinned in
  // remapHpForBalance), こうげき 48, すばやさ
  // 35. 人々の願望 dispels every foe's raised
  // stages on entry, and once his HP falls to
  // half or below the 四つの戒具 manifest as his
  // SPLR-only third skill (battle.tsx thirdSkillOf
  // + the regalia picker): 処刑の銃 charms
  // (confusion) at 30%, 宣告の鐘 seals at 30%,
  // 信念の剣 drops the foe's こうげき a stage.
  return { ...extraFixedCard(name, { epithet: "統制の神", classId: "monster", elementId: "light", subElementId: "dark", hp: 790, atk: 48, spd: 35, form: "humanoid", species: "smtyaldabaoth", skin: "#e8ecf2", hair: "#c0c6d4", primary: "#e8ecf2", secondary: "#f4c92f", accent: "#f4c92f", s1: ["光の矢（アロー・オブ・ライト）", 250, "light"], d1: "強烈な光の矢を放ち、敵1体を遠距離から攻撃する。", s2: ["支配の光線（レイズ・オブ・コントロール）", 140, "light"], d2: "神々しい光線を放ち、敵全体を遠距離から攻撃する。", ab: ["人々の願望", "登場時、相手全体の能力アップを解除する。HPが最大HPの1/2以下になったとき、1度だけ四つの戒具をすべて具現化する。"] }), rarity: "splr" };
}
export const NYXCORE_NAMES = ["ニュクス・コア", "ニュクスコア", "ニュクス", "Nyx Core", "Nyx Avatar Core", "ペルソナ3のニュクス・コア"];
export function nyxcoreCard(name: string): GeneratedCard {
  // ニュクス・コア (fixed SPLR, player spec
  // 2026-12-10): 二つ名 死の母星, ダークネス/
  // ホラー, HP 1500 (pinned in remapHpForBalance),
  // こうげき 50, すばやさ 50. DEATH (遠・全体,
  // 威力-) brands every foe with 死の宣告 —
  // ignoring status immunity and evasion — and a
  // branded foe's HP falls to 0 once 7 turns have
  // passed (battle.tsx useDeathSentence /
  // applyDeathSentenceTicks). 死への導き (近・全,
  // 威力-) gives every foe a 35% chance of 幻状態
  // (battle.tsx useDeathGuide). Its ability
  // 死の化身 doubles the damage it takes from
  // ノーン and ホーリー skills, while cutting the
  // damage it takes from ホラー and ダークネス
  // skills by 30% (battle.tsx calcDamage).
  return { ...extraFixedCard(name, { epithet: "死の母星", classId: "monster", elementId: "dark", subElementId: "horror", hp: 1500, atk: 50, spd: 50, form: "golem", species: "nyxcore", skin: "#f4c92f", hair: "#1a1a22", primary: "#f4c92f", secondary: "#8a1420", accent: "#d92b3a", s1: ["DEATH", 0, "dark"], d1: "敵全体に死の宣告を付与する。状態異常無効や回避などを無視する。死の宣告を受けた相手は、7ターン経過でHPが0になる。", s2: ["死への導き", 0, "dark"], d2: "敵全体に死の幻影を見せる。35%の確率で相手を幻状態にする。", ab: ["死の化身", "ノーンとホーリーから受けるダメージがさらに2倍になる。その代わりにホラー、ダークネスからぼうぎょが上がって受けるダメージが30%減る。"] }), rarity: "splr" };
}
export const HEAVYPOKEY_NAMES = ["じゅうそうびポーキー", "重装備ポーキー", "重装備のポーキー", "じゅうそうび", "Heavily Armed Pokey"];
export function heavypokeyCard(name: string): GeneratedCard {
  // じゅうそうびポーキー (fixed SPLR, player spec
  // 2026-12-10): 二つ名 ギーグの手先, クリーピー/
  // ダークネス, HP 1300 (pinned in FINAL_HP_PIN),
  // こうげき 40, すばやさ 30. Ability じゅうそうび
  // sheds 20% of the damage he takes (battle.tsx's
  // damage chains). 突進 (ダークネス, 近・単, 威力
  // 220) ignores the foe's ability effects — the
  // かたやぶり treatment keyed to his species +
  // skill name (battle.tsx jjk4EvasionIgnored /
  // megaDefenderStatusReactions / the RK_TOUGH
  // guards). とても臭いガス (クリーピー, 遠・全体,
  // 威力130) drops a hit foe's すばやさ a stage at
  // 30% (battle.tsx heavypokeyGasOnHit).
  return { ...extraFixedCard(name, { epithet: "ギーグの手先", classId: "monster", elementId: "creepy", subElementId: "dark", hp: 1300, atk: 40, spd: 30, form: "golem", species: "heavypokey", skin: "#f2c79b", hair: "#f6c945", primary: "#3a3f4a", secondary: "#8a1420", accent: "#d92b3a", s1: ["突進", 220, "dark"], d1: "スパイダーメカで敵1体へ近距離から突進する。相手のアビリティの効果を無視して攻撃する。", s2: ["とても臭いガス", 130, "creepy"], d2: "とても臭いガスを遠距離から敵全体に放つ。30%の確率で命中した敵のすばやさを1段階下げる。", ab: ["じゅうそうび", "ぼうぎょが上がって受けるダメージを20%減らす。"] }), rarity: "splr" };
}
export const ELESA_NAMES = ["カミツレ", "かみつれ", "Elesa", "イッシュのカミツレ"];
export function elesaCard(name: string): GeneratedCard {
  // カミツレ (fixed SP, player spec 2026-12-10):
  // 二つ名 ライモンシティのジムリーダー, エレキ,
  // HP 400 (pinned in FINAL_HP_PIN), こうげき 32,
  // すばやさ 45. This fixed definition is dispatched
  // before the poke-human batch-5 catalog entry of
  // the same character (species pkhuelesa), so it
  // wins and the regenerated art applies. アクロ
  // バット hits at 220 while her trainer has not
  // spent an item yet (battle.tsx pk2PowerLifts,
  // keyed on the PSide trainerItemUsed stamp);
  // スパーク paralyzes at 30% (STATUS_ON_HIT);
  // ボルトバッジ raises her すばやさ a stage
  // whenever her own エレキ skill paralyzes a foe
  // (battle.tsx applyGenericOnHit).
  return extraFixedCard(name, { epithet: "ライモンシティのジムリーダー", classId: "trainer", elementId: "thunder", subElementId: null, hp: 400, atk: 32, spd: 45, form: "humanoid", species: "pkhuelesa", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f4c92f", secondary: "#38bdf8", accent: "#f4c92f", s1: ["アクロバット", 170, "wind"], d1: "エモンガを繰り出して敵1体を近距離から攻撃する。まだ自分がアイテムを使用していなければ威力が220になる。", s2: ["スパーク", 150, "thunder"], d2: "ゼブライカを繰り出して敵1体を近距離から攻撃する。30%の確率で相手を麻痺にする。", ab: ["ボルトバッジ", "自分のエレキのわざで相手を麻痺にしたとき、自分のすばやさが1段階アップする。"] });
}
export const VOLCANION_SP_NAMES = ["ボルケニオン", "ぼるけにおん", "Volcanion"];
export function volcanionSpCard(name: string): GeneratedCard {
  // ボルケニオン (fixed SP, player spec 2026-12-10):
  // 二つ名 スチームポケモン, ファイア/ウォータ,
  // HP 450 (pinned in FINAL_HP_PIN), こうげき 40,
  // すばやさ 30. This fixed definition is dispatched
  // before the Pokémon catalog entry of the same
  // species, so it wins and the regenerated art
  // applies. ちょすい turns a ウォータ hit into a
  // quarter-max-HP heal (battle.tsx chosuiHit, inside
  // adaptHook). オーバーヒート (遠・単, 270) drops
  // his own こうげき 2 stages on use (the use-stamp
  // blocks). スチームバースト (遠・単, 170) burns at
  // 30% (STATUS_ON_HIT) and can be fired while
  // frozen, thawing him (the frozen checks in the
  // attack resolvers).
  return extraFixedCard(name, { epithet: "スチームポケモン", classId: "monster", elementId: "flame", subElementId: "water", hp: 450, atk: 40, spd: 30, form: "beast", species: "volcanion", skin: "#f2c79b", hair: "#d92b3a", primary: "#d92b3a", secondary: "#38bdf8", accent: "#f4c92f", s1: ["オーバーヒート", 270, "flame"], d1: "蒸気の爆発で敵1体を遠距離から攻撃する。使うと自分のこうげきが2段階低下する。", s2: ["スチームバースト", 170, "water"], d2: "蒸気を爆発させ敵1体を遠距離から攻撃する。30%の確率で相手をやけど状態にする。凍結状態を解除して繰り出せる。", ab: ["ちょすい", "自分がウォータのわざを受けたとき、ダメージを受けず、最大HPの1/4回復する。"] });
}
export const RIKYU_NAMES = ["ダイナマイト利休", "だいなまいとりきゅう", "利休（FGO）", "千利休（FGO）", "Dynamite Rikyu"];
export function rikyuCard(name: string): GeneratedCard {
  // ダイナマイト利休 (fixed SP, player spec
  // 2026-12-10): 二つ名 ダイナマイトにして
  // キューティ, ホラー/ファイア, HP 420 (pinned in
  // FINAL_HP_PIN), こうげき 45, すばやさ 30.
  // 悠遠なる黒 brands a foe she hits with 呪い at 35%,
  // and her damage against cursed foes grows x1.1
  // per cursed foe (battle.tsx rikyuCurseOnHit +
  // the damage chains). 涅槃寂静・万物一如 (遠・単,
  // 280) strips the foe's raised stages before it
  // lands (the resolvers' pre-damage dispel).
  // セクシー＆ビューティ (補助・自身, 威力-) lifts
  // her こうげき a stage and sheds 20% of damage
  // taken for 3 turns (battle.tsx useRikyuSupport +
  // rikyuBuffActive).
  return extraFixedCard(name, { epithet: "ダイナマイトにしてキューティ", classId: "mage", elementId: "horror", subElementId: "flame", hp: 420, atk: 45, spd: 30, form: "humanoid", species: "fgorikyu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#f4c92f", accent: "#d92b3a", s1: ["涅槃寂静・万物一如", 280, "horror"], d1: "黒の力で敵1体を遠距離から攻撃する。相手の防御強化効果を解除してから攻撃する。", s2: ["セクシー＆ビューティ", 0, "flame"], d2: "3ターンの間、自分のこうげきが1段階アップし、ぼうぎょが上がって受けるダメージを20%減らす。", ab: ["悠遠なる黒", "攻撃を命中させた相手に35%の確率で呪い状態を付与する。呪い状態の相手に与えるダメージが、1体につき×1.1になる。"] });
}
export const MYAKUMYAKU_NAMES = ["ミャクミャク", "みゃくみゃく", "Myakumyaku", "ミャクミャク様"];
export function myakumyakuCard(name: string): GeneratedCard {
  // ミャクミャク (fixed SP, player spec 2026-12-10):
  // 二つ名 人間を真似し者, ウォータ/クリーピー, HP 520
  // (pinned in FINAL_HP_PIN), こうげき 35, すばやさ 40.
  // 脈々変幻 mends 1/16 of his max HP every time he is
  // hit (battle.tsx megaRidersOnHit). Both skills can
  // leave foes すくみ at 30% (myakumyakuOnHit).
  return extraFixedCard(name, { epithet: "人間を真似し者", classId: "monster", elementId: "water", subElementId: "creepy", hp: 520, atk: 35, spd: 40, form: "beast", species: "myakumyaku", skin: "#2e6ae8", hair: "#e60012", primary: "#2e6ae8", secondary: "#e60012", accent: "#ffffff", s1: ["ミャクミャクふえる！", 120, "creepy"], d1: "赤い細胞を分裂・増殖させて相手全体に近距離からまとわりつく。30%の確率で相手をすくみ状態にする。", s2: ["清い水にへんしん！", 230, "water"], d2: "青い身体を水のように変形させ、遠距離から相手を包み込んで攻撃する。30%の確率で相手をすくみ状態にする。", ab: ["脈々変幻", "自分が攻撃を受けるたび、赤い細胞が分裂して最大HPの1/16を回復する。"] });
}
export const ATLUSCU_NAMES = ["クー・フーリン（アトラス）", "クー・フーリン", "アトラスのクー・フーリン", "アトラスゲームのクー・フーリン", "女神転生のクー・フーリン", "真・女神転生のクー・フーリン", "ペルソナのクー・フーリン", "幻魔クー・フーリン"];
export function atluscuchulainnCard(name: string): GeneratedCard {
  // クー・フーリン（アトラス） (fixed SP, player spec
  // 2026-12-10): 二つ名 幻魔の英雄, ウィンド/ブレイブ,
  // HP 540 (pinned in FINAL_HP_PIN), こうげき 42,
  // すばやさ 48. The plain name クー・フーリン summons
  // this Atlus design too (player steer 2026-12-10); the
  // Fate card moved to its work-qualified names / ランサー.
  // 幻魔の猛将 nullifies a
  // close-range hit at 20% (battle.tsx genmaNullifyHook).
  return extraFixedCard(name, { epithet: "幻魔の英雄", classId: "hero", elementId: "wind", subElementId: "brave", hp: 540, atk: 42, spd: 48, form: "humanoid", species: "atluscuchulainn", skin: "#ffe0d0", hair: "#d8dee8", primary: "#1a8a8a", secondary: "#f0f0f0", accent: "#2ad9c9", s1: ["ゲイボルグ", 280, "brave"], d1: "魔槍ゲイボルグを突き刺して敵1体に近距離から強烈な一撃を与える。", s2: ["マハザンダイン", 130, "wind"], d2: "強力な衝撃波で敵全体を遠距離から攻撃する。", ab: ["幻魔の猛将", "近距離攻撃を受けた時、20%の確率でダメージを無効化する。"] });
}
export const SKYLA_NAMES = ["フウロ", "ふうろ", "Skyla", "イッシュのフウロ"];
export function skylaCard(name: string): GeneratedCard {
  // フウロ (fixed SP, player spec 2026-12-10): 二つ名
  // 大空のぶっとびガール, ウィンド, HP 460 (pinned in
  // FINAL_HP_PIN), こうげき 34, すばやさ 48. Dispatched
  // before the poke-human catalog entry (species
  // pkhuskyla) so the regenerated art applies.
  // アクロバット hits at 220 while her trainer has not
  // spent an item yet (battle.tsx pk2PowerLifts);
  // ぼうふう leaves foes すくみ at 30%, and each すくみ
  // her ウィンド skill inflicts raises her すばやさ a
  // stage via ジェットバッジ (battle.tsx skylaOnHit).
  return extraFixedCard(name, { epithet: "大空のぶっとびガール", classId: "trainer", elementId: "wind", subElementId: null, hp: 460, atk: 34, spd: 48, form: "humanoid", species: "pkhuskyla", skin: "#ffe0d0", hair: "#d92b3a", primary: "#2e6ae8", secondary: "#ffffff", accent: "#7cc7ff", s1: ["アクロバット", 180, "wind"], d1: "ココロモリを繰り出して敵1体を近距離から攻撃する。自分がアイテムを使用していなければ威力220になる。", s2: ["ぼうふう", 130, "wind"], d2: "スワンナを繰り出して強烈な風を巻き起こし、敵全体を遠距離から攻撃する。30%の確率で相手をすくみ状態にする。", ab: ["ジェットバッジ", "自分のウィンドのわざで相手をすくみ状態にしたとき、自分のすばやさが1段階アップする。"] });
}
export const EN_NAMES = ["N", "エヌ", "えぬ", "イッシュのN", "プラズマ団のN"];
export function enCard(name: string): GeneratedCard {
  // N (fixed SP, player spec 2026-12-10): 二つ名
  // プラズマ団の王, サイコ/ブレイブ, HP 500 (pinned in
  // FINAL_HP_PIN), こうげき 38, すばやさ 45. Dispatched
  // before the poke-human catalog entry (species
  // pkhuen) so the regenerated art applies.
  // ポケモンとの対話 heals every ally Pokémon 1/6 of
  // max HP once when his HP falls to half or below
  // (battle.tsx enDialogueOnHit). クロスサンダー /
  // クロスフレイム hit x1.2 when the target's previous
  // hit was not エレキ / ファイア (battle.tsx
  // pk2PowerLifts + lastHitElement stamp).
  return extraFixedCard(name, { epithet: "プラズマ団の王", classId: "trainer", elementId: "psycho", subElementId: "brave", hp: 500, atk: 38, spd: 45, form: "humanoid", species: "pkhuen", skin: "#ffe0d0", hair: "#5aa832", primary: "#ffffff", secondary: "#1a1a22", accent: "#5aa832", s1: ["クロスサンダー", 250, "thunder"], d1: "ゼクロムを呼び出して敵1体に遠距離から雷撃を放つ。相手が直前にエレキ以外の攻撃を受けていた場合、威力が×1.2になる。", s2: ["クロスフレイム", 130, "flame"], d2: "レシラムを呼び出して敵全体に遠距離から炎を放つ。相手が直前にファイア以外の攻撃を受けていた場合、威力が×1.2になる。", ab: ["ポケモンとの対話", "自分のHPが半分以下になったとき、味方ポケモン全員のHPを最大HPの1/6回復する。バトル中1回のみ。"] });
}

export const PICA_NAMES = ["ピーカ", "ピーカ（巨大石像）", "ぴーか", "Pica"];
export function picaCard(name: string): GeneratedCard {
  // ピーカ（巨大石像） (fixed SSR, player spec
  // 2026-12-17): 石の巨人, グラウンド・メタル, HP 1050
  // (pinned), こうげき45, すばやさ20. Ability 石の体:
  // damage taken -20%, 30% status nullify (battle.tsx).
  // Art embedded-art/pica-art.webp (dot2).
  return extraFixedCard("ピーカ（巨大石像）", { epithet: "石の巨人", classId: "monster", elementId: "earth", subElementId: "metal", hp: 1050, atk: 45, spd: 20, form: "humanoid", species: "pica", skin: "#c8b8a8", hair: "#5a4a3a", primary: "#8a8a92", secondary: "#ffffff", accent: "#5a4a3a", s1: ["巨人の拳", 270, "earth"], d1: "巨大石像の拳で近距離から相手1体を叩き潰す。30%の確率で相手をすくみ状態にする。", s2: ["地形操作", 140, "earth"], d2: "地形を操って近距離の敵全体を押し潰す。30%の確率で相手を拘束状態にする。使った後は3ターン使えない。", ab: ["石の体", "石の体で受けるダメージが20%軽減され、状態異常を30%の確率で無効化する。"] });
}
