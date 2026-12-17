// @ts-nocheck
// メルタン・メルメタル (player spec 2026-12-11)
// カードデータ（作品別ファイル。旧 generate.ts L25686-L25803）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- メルタン・メルメタル (player spec 2026-12-11) ----
// 添付画像参考（金色の六角ナットの頭・銀色の液体金属の体・
// 赤いしっぽ／巨大な六角ボルトの腕）。生成ドット絵
// （背景あり・顔可視）を sprite.tsx FULL_CARD_ART に所有。
export const MELTAN_NAMES = ["メルタン", "めるたん", "Meltan"];
export function meltanCard(name: string): GeneratedCard {
  // 【SP】メルタン (player spec 2026-12-11): 二つ名
  // 幻のポケモン, メタル, HP800 (pinned in
  // remapHpForBalance), こうげき24, すばやさ12.
  // じりょく lowers a メタル foe's speed a stage
  // while Meltan stands (battle.tsx effSpd).
  return extraFixedCard(name, { epithet: "幻のポケモン", classId: "monster", elementId: "metal", subElementId: null, hp: 80, atk: 24, spd: 12, form: "slime", species: "meltan", skin: "#c0c8d4", hair: "#f4c92f", primary: "#c0c8d4", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ラスターカノン", 220, "metal"], d1: "体内に集めたエネルギーを光線にして敵1体を遠距離から撃ち出す。", s2: ["でんきショック", 160, "thunder"], d2: "電気の刺激で敵1体を遠距離から攻撃する。30%の確率で相手を麻痺状態にする。", ab: ["じりょく", "相手がメタル属性の場合、その相手のすばやさを1段階低下させる。"] });
}
export const MELMETAL_NAMES = ["メルメタル", "めるめたる", "Melmetal"];
export const MELMETAL_GMAX_NAMES = ["メルメタル（キョダイマックス）", "めるめたる（きょだいまっくす）", "Gigantamax Melmetal"];
// メルメタル（キョダイマックス） (fixed SSR, player spec
// 2026-12-17): ナットポケモン, メタル, HP1220 (pinned in
// remapHpForBalance), こうげき45, すばやさ22. Ability
// てつのこぶし: close-range skills +15% (battle.tsx
// yorPowerLifts, species-checked; base メルメタル
// keeps x1.2). キョダイユウゲキ 270 近単 メタル,
// すくみ20%; ダイスチール 140 近全 メタル CT2,
// こうげき-1 30%. Also reached by item ダイキノコ on
// メルメタル (form in game.ts melmetalGigantamaxForm,
// remaining HP carries over). Art
// embedded-art/melmetal-gigantamax-art.webp.
export function melmetalGigantamaxCard(name: string): GeneratedCard {
  const base = melmetalCard(name);
  return {
    ...base,
    name: "メルメタル（キョダイマックス）",
    epithet: "ナットポケモン",
    elementId: "metal",
    subElementId: null,
    hp: 1220,
    atk: 45,
    spd: 22,
    skill1Name: "キョダイユウゲキ",
    skill1Power: 270,
    skill1Desc: "巨大な拳で近距離の相手1体を叩きつける。命中した相手に20%の確率ですくみ状態にする。",
    skill1Element: "metal",
    skill2Name: "ダイスチール",
    skill2Power: 140,
    skill2Desc: "鋼の体で近距離の敵全体を薙ぎ払う。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "metal",
    abilityName: "てつのこぶし",
    abilityDesc: "近距離のわざの与ダメが15%アップする。",
    appearance: { ...base.appearance, species: "melmetal-gigantamax" },
  };
}
export function melmetalCard(name: string): GeneratedCard {
  // 【SP】メルメタル (player spec 2026-12-11): 二つ名
  // 幻のポケモン, メタル, HP1080 (pinned in
  // remapHpForBalance), こうげき48, すばやさ10.
  // てつのこぶし lifts his close-range power x1.2
  // (battle.tsx yorPowerLifts); ダブルパンツァー is
  // 125x2 (250 total) with a 10% すくみ rider
  // (battle.tsx melmetalOnHit).
  return extraFixedCard(name, { epithet: "幻のポケモン", classId: "monster", elementId: "metal", subElementId: null, hp: 379, atk: 48, spd: 10, form: "golem", species: "melmetal", skin: "#c0c8d4", hair: "#f4c92f", primary: "#c0c8d4", secondary: "#5a5a72", accent: "#f4c92f", s1: ["ダブルパンツァー", 125, "metal"], d1: "鋼の両腕を激しく回転させて敵1体を近距離から2回攻撃する。10%の確率で相手をすくみ状態にする。", s2: ["ヘビーボンバー", 220, "metal"], d2: "重量のある鋼の拳で敵1体を近距離から叩きつける。", ab: ["てつのこぶし", "自分の近距離攻撃の威力が1.2倍になる。"] });
}
export const ARAICHU_NAMES = ["ライチュウ（アローラのすがた）", "アローラライチュウ", "あろーららいちゅう", "アローラのライチュウ", "らいちゅう（あろーらのすがた）", "ライチュウ(アローラのすがた)", "Alolan Raichu"];
export function araichuCard(name: string): GeneratedCard {
  // 【SP】ライチュウ（アローラのすがた） (player spec
  // 2026-12-11): 二つ名 波乗りポケモン, エレキ/サイコ,
  // HP900 (pinned in remapHpForBalance), こうげき36,
  // すばやさ48. サーフテール raises his すばやさ a stage
  // when his エレキ skill lands (once per round, battle.tsx
  // araichuOnHit); サイコキネシス can drop the foe's
  // すばやさ a stage at 20%, and his 10まんボルト is
  // 遠・全 (game.ts skillScopeMarkFor) with 20% 麻痺.
  // Art regenerated from the player's attached reference
  // (茶色い体・黄色い丸い耳・しっぽのサーフボード) as
  // ultra-dense dot art with an Alola sea background,
  // face visible, owned in sprite.tsx FULL_CARD_ART.
  return extraFixedCard(name, { epithet: "波乗りポケモン", classId: "monster", elementId: "thunder", subElementId: "psycho", hp: 200, atk: 36, spd: 48, form: "beast", species: "araichu", skin: "#d98a4a", hair: "#f4e04a", primary: "#d98a4a", secondary: "#fff3d6", accent: "#f4e04a", s1: ["サイコキネシス", 230, "psycho"], d1: "念力で敵1体を遠距離から攻撃する。20%の確率で相手のすばやさを1段階低下させる。", s2: ["10まんボルト", 130, "thunder"], d2: "強力な電撃を放ち敵全体を遠距離から攻撃する。20%の確率で相手を麻痺状態にする。", ab: ["サーフテール", "自分がエレキタイプのわざを使用したとき、すばやさが1段階アップする。"] });
}
export const CARNIVINE_NAMES = ["マスキッパ", "ますきっぱ", "マスキッパ（ポケモン）", "Carnivine"];
export function carnivineCard(name: string): GeneratedCard {
  // 【SP】マスキッパ (player request 2026-12-13): 二つ名
  // 虫とりポケモン, リーフ, HP920 (pinned in
  // remapHpForBalance), こうげき38, すばやさ22.
  // パワーウィップ is 近・単 with a 20% すくみ rider and
  // しびれごな is 遠・全 (game.ts skillRangeMarkFor /
  // skillScopeMarkFor) with 30% 麻痺 (battle.tsx
  // carnivineOnHit); ふゆう nullifies グラウンド damage
  // (battle.tsx megaChimechoGroundNullify). Art generated
  // from the player's attached reference (薄緑の楕円の頭・
  // まん丸い白目・赤い大口と牙・葉の腕・黄色い鈴の体・
  // 緑と赤のつる) as ultra-dense dot art with an original
  // swamp-jungle background, face visible, whole head in
  // frame, owned in sprite.tsx FULL_CARD_ART.
  return extraFixedCard(name, { epithet: "虫とりポケモン", classId: "monster", elementId: "leaf", subElementId: null, hp: 240, atk: 38, spd: 22, form: "plant", species: "carnivine", skin: "#b8d97a", hair: "#5a9a3a", primary: "#b8d97a", secondary: "#5a9a3a", accent: "#e8c83a", s1: ["パワーウィップ", 240, "leaf"], d1: "太いつるを叩きつけて敵1体を近距離から攻撃する。20%の確率で相手をすくみ状態にする。", s2: ["しびれごな", 130, "leaf"], d2: "しびれる粉を撒き散らして敵全体を遠距離から攻撃する。30%の確率で相手を麻痺状態にする。", ab: ["ふゆう", "グラウンドタイプのわざのダメージを受けない。"] });
}
export const YAKUMOREISO_NAMES = ["ヤクモ（巫女姫霊装）", "やくも（みこひめれいそう）", "ヤクモ", "やくも", "巫女姫霊装ヤクモ", "みこひめれいそうやくも", "モンストのヤクモ", "Yakumo (Miko Hime Reisou)"];
export function yakumoreisoCard(_name: string): GeneratedCard {
  // 【SP】ヤクモ（巫女姫霊装） (player spec 2026-12-13,
  // strict): 二つ名 世界を紡ぐ者, ホーリー, HP950 (pinned
  // in remapHpForBalance), こうげき43, すばやさ42.
  // 「ヤクモ」でも召喚ヒットし、モンスト batch の旧
  // ヤクモ定義より先に解決する (recentFixedCard).
  // 巫女姫の霊力: her attacks ignore type-match damage
  // reduction (battle.tsx calcDamage floors the element
  // multiplier at 1). ルミナス・レイ 220 is 遠・単 and
  // strips one of the target's buffs (battle.tsx
  // yakumoreisoOnHit). 霊妙なる祈り has no power: heals
  // every ally exactly 100 and cures one status ailment
  // per ally (battle.tsx useBehoma via ALL_HEAL_SKILLS).
  // Art generated from the player's attached reference
  // (青緑の髪・橙の瞳・半透明の傘飾り・赤橙の巫女ドレス・
  // 祈りのポーズ・両脇の緑龍) as ultra-dense dot art with
  // an original starry cloud-sea shrine background, face
  // visible, whole head in frame, owned in sprite.tsx.
  return extraFixedCard("ヤクモ（巫女姫霊装）", { epithet: "世界を紡ぐ者", classId: "priest", elementId: "light", subElementId: null, hp: 300, atk: 40, spd: 42, form: "humanoid", species: "mstyakumoreiso", skin: "#ffe3d0", hair: "#2a8a9a", primary: "#d83a2a", secondary: "#f28a3a", accent: "#57d8c8", s1: ["ルミナス・レイ", 220, "light"], d1: "光の光線で敵1体を遠距離から攻撃する。相手の強化効果を1つ解除する。", s2: ["霊妙なる祈り", 0, "light"], d2: "味方全体のHPを100回復する。", ab: ["大荒神武装", "バトル中1回、自分の行動時に発動できる。大荒神武装にモードチェンジし、HPを最大HPの10%回復する。変身後は能力値・属性・わざ・アビリティが変化し、バトル終了まで元の姿に戻れない。"] });
}
export const MRFMARIA_NAMES = ["マリア（メタファー：リファンタジオ）", "マリア（メタファー）", "メタファーのマリア", "グリウスの娘マリア", "ヒーラーのマリア", "Maria (Metaphor)"];
export function mrfmariaCard(name: string): GeneratedCard {
  // マリア（メタファー：リファンタジオ） (fixed SP,
  // player spec 2026-12-10): 二つ名 心優しき少女,
  // ラブリー/ホーリー, HP 300 (pinned in
  // remapHpForBalance), こうげき 18, すばやさ 32.
  // This fixed definition is dispatched before the
  // Metaphor series batch entry of the same
  // character (species mrfmaria), so it wins and the
  // regenerated smile art applies. みんなを笑顔に
  // deepens heals her allies receive by a further
  // 20% at a 20% chance (battle.tsx useSuture /
  // useBehoma); 優しい励まし lifts the whole side's
  // こうげき a stage (SS3_SUPPORT_SKILLS).
  return extraFixedCard(name, { epithet: "心優しき少女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 300, atk: 18, spd: 32, form: "humanoid", species: "mrfmaria", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#d94f70", secondary: "#ffffff", accent: "#7cc7ff", s1: ["お手伝い", 180, "lovely"], d1: "味方1体のHPを回復する。", s2: ["優しい励まし", 0, "light"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["みんなを笑顔に", "自分以外の味方が回復を受けたとき、20%の確率でその回復量をさらに20%増加させる。"] });
}
export const BEHEMOTH_NAMES = ["ベヒーモス", "Behemoth"];
export function behemothCard(name: string): GeneratedCard {
  // ベヒーモス (fixed SP, player spec 2026-12-10):
  // 二つ名 魔界の猛獣, グラウンド/ダークネス,
  // HP 300 (pinned in remapHpForBalance), こうげき
  // 44, すばやさ 28. This fixed definition is
  // dispatched before the FF series catalog entry
  // of the same name, so it wins. 強靭な肉体 cuts
  // all damage he takes by 20% and can leave a
  // close-range attacker すくみ at 20% (battle.tsx
  // behemothDefenseMult / megaDefenderStatusReactions).
  // しゃくりあげ gores one foe up close; メテオ
  // drops a meteor on the whole foe side from afar.
  return extraFixedCard(name, { epithet: "魔界の猛獣", classId: "monster", elementId: "earth", subElementId: "dark", hp: 300, atk: 44, spd: 28, form: "beast", species: "ffbehemoth", skin: "#f2c79b", hair: "#5e2a8a", primary: "#5e2a8a", secondary: "#2a1a3a", accent: "#f4c92f", s1: ["しゃくりあげ", 230, "battle"], d1: "巨大な角で敵1体を近距離から激しく突き上げる。", s2: ["メテオ", 140, "dark"], d2: "巨大な隕石を呼び寄せ、敵全体に遠距離から落とす。", ab: ["強靭な肉体", "ぼうぎょが上がって受けるダメージを20%減らす。また、近距離攻撃を受けたとき、20%の確率で相手をすくみ状態にする。"] });
}
export const VERGO_NAMES = ["ヴェルゴ", "Vergo"];
export function vergoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼竹のヴェルゴ", classId: "hero", elementId: "battle", subElementId: "metal", hp: 175, atk: 32, spd: 26, form: "humanoid", species: "vergo", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["鬼竹・竹の連撃", 240, "battle"], s2: ["全身武装硬化", 220, "metal"] });
}
export const FUJITORA_NAMES = ["イッショウ", "藤虎", "Issho", "Fujitora"];
export function fujitoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大将藤虎", classId: "swordsman", elementId: "earth", subElementId: "dark", hp: 180, atk: 34, spd: 26, form: "humanoid", species: "fujitora", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["重力刀・猛虎", 270, "earth"], s2: ["隕石落下", 250, "earth"] });
}
