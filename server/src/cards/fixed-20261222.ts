// @ts-nocheck
// nda-christa-20261222: player spec 2026-12-22
// クリスタ・レンズ + ヒストリア・レイス覚醒 exact.
import type { GeneratedCard } from "../card-core";
function base(o): GeneratedCard {
  const appearance = { form: "humanoid", skin: "#ffe0d0", hairStyle: 0, hair: "#f6d92e",
    primary: "#8a5a34", secondary: "#ffffff", accent: "#7cc7ff",
    headgear: "none", weapon: "none", back: "none", eye: "#2a6ad9", ...o.appearance };
  return { classId: "hero", intel: 36, def: 34,
    scene: { bgTop: "#7a9ac8", bgBottom: "#3a4a3a", pattern: "rays", effect: "sparkles", effectColor: "#cfe8ff" },
    ...o, appearance };
}
export const CHRISTA2026_NAMES = ["クリスタ・レンズ", "クリスタ", "ヒストリア", "ヒストリア・レイス", "クリスタ・レンズ（進撃の巨人）", "進撃の巨人のクリスタ", "くりすた", "ひすとりあ", "Christa Lenz", "Historia Reiss"];
export function christa2026Card(): GeneratedCard {
  return base({ name: "クリスタ・レンズ", epithet: "女神", elementId: "lovely", subElementId: "brave",
    rarity: "sr", hp: 900, atk: 34, spd: 38,
    skill1Name: "立体機動斬撃（りったいきどうざんげき）", skill1Power: 240, skill1Element: "brave",
    skill1Desc: "立体機動装置で飛び回りながら敵1体を近距離から斬りつける。30%の確率ですくみを付与する。",
    skill2Name: "兵糧配給（ひょうろうはいきゅう）", skill2Power: 200, skill2Element: "lovely",
    skill2Desc: "水と食料を届ける単体回復。味方1人のHPを200回復する。",
    abilityName: "あなたといればどんな世界でも怖くないや！！",
    abilityDesc: "自身のHPが50%以下になった時、ヒストリア・レイスに覚醒する。1試合に1回。",
    appearance: { species: "christa2026" } });
}
export const HISTORIA2026_NAMES = ["ヒストリア・レイス（覚醒）", "覚醒ヒストリア", "壁内の女王ヒストリア"];
export function historia2026Card(): GeneratedCard {
  return base({ name: "ヒストリア・レイス", epithet: "壁内の女王", elementId: "lovely", subElementId: "light",
    rarity: "ultra", hp: 900, atk: 42, spd: 40,
    skill1Name: "とどめの一撃（とどめのいちげき）", skill1Power: 270, skill1Element: "brave",
    skill1Desc: "巨人のうなじを狙って敵1体へ近距離から渾身の一撃を放つ。30%の確率でクリティカルとなる。使用後は1ターン休む。",
    skill2Name: "吹っ切れる（ふっきれる）", skill2Power: 0, skill2Element: "light",
    skill2Desc: "吹っ切れて自身のこうげきを3段階アップさせる。このターンに受けるダメージを50%軽減する。使用後は2ターン休む。",
    abilityName: "胸を張って生きる（むねをはっていきる）",
    abilityDesc: "覚醒した時、自身の状態異常を解除し、こうげきを1段階上昇させる。ターン終了時、味方全体のHPを5%回復する。",
    appearance: { species: "historia2026" } });
}
export const MIKASA2026_NAMES = ["ミカサ・アッカーマン", "ミカサ", "ミカサ・アッカーマン（進撃の巨人）", "進撃の巨人のミカサ", "みかさ", "Mikasa Ackerman", "Mikasa"];
export function mikasa2026Card(): GeneratedCard {
  return base({ name: "ミカサ・アッカーマン", epithet: "第104期首席", elementId: "brave", subElementId: "wind",
    rarity: "ultra", hp: 980, atk: 45, spd: 48,
    skill1Name: "超硬質ブレード（ちょうこうしつブレード）", skill1Power: 90, skill1Element: "brave",
    skill1Desc: "立体機動装置で高速移動しながら敵1体を近距離から3回斬りつける。ヒットした相手に10%の確率ですくみを与える。",
    skill2Name: "回転斬り（かいてんぎり）", skill2Power: 140, skill2Element: "wind",
    skill2Desc: "立体機動装置で回転しながら近距離の相手全員を薙ぎ払う。ヒットした相手に30%の確率ですばやさを1段階低下させる。使用後は2ターン休む。",
    abilityName: "エレンへの想い（エレンへのおもい）",
    abilityDesc: "自身のHPが50%以下の時、与ダメが20%アップし、被ダメが10%ダウンする。",
    appearance: { species: "mikasa2026", hair: "#1a1a22", primary: "#8a5a34", secondary: "#ffffff", accent: "#d92b3a", eye: "#2a4a6a" } });
}
export const ARMIN2026_NAMES = ["アルミン・アルレルト", "アルミン", "アルミン・アルレルト（進撃の巨人）", "進撃の巨人のアルミン", "あるみん", "Armin Arlert", "Armin"];
export function armin2026Card(): GeneratedCard {
  return base({ name: "アルミン・アルレルト", epithet: "知将", elementId: "psycho", subElementId: "brave",
    rarity: "sr", hp: 880, atk: 32, spd: 36,
    skill1Name: "立体機動斬撃（りったいきどうざんげき）", skill1Power: 230, skill1Element: "brave",
    skill1Desc: "立体機動装置で飛び回りながら敵1体を近距離から斬りつける。30%の確率ですばやさを1段階低下させる。",
    skill2Name: "撹乱作戦（かくらんさくせん）", skill2Power: 0, skill2Element: "psycho",
    skill2Desc: "作戦で相手全体を撹乱し、幻状態にして能力上昇を解除する。使用後は2ターン休む。",
    abilityName: "戦略眼（せんりゃくがん）",
    abilityDesc: "バトル開始時、相手全体のこうげきを1段階低下させる。",
    appearance: { species: "armin2026", hair: "#f6d92e", primary: "#8a5a34", secondary: "#ffffff", accent: "#7cc7ff", eye: "#2a6ad9" } });
}
export const SMARTFALCON2026_NAMES = ["スマートファルコン", "スマートファルコン（ウマ娘 プリティーダービー）", "ウマ娘のスマートファルコン", "すまーとふぁるこん", "ファル子", "Smart Falcon"];
export function smartFalcon2026Card(): GeneratedCard {
  return base({ name: "スマートファルコン", epithet: "ウマドル", elementId: "lovely", subElementId: "earth",
    rarity: "sr", hp: 900, atk: 36, spd: 46,
    skill1Name: "ウマドルパワー急上昇↑↑（うまどるぱわーきゅうじょうしょう）", skill1Power: 240, skill1Element: "lovely",
    skill1Desc: "ダートを駆け抜けて敵1体へ近距離から体当たりする。ヒットした時、自身のHPを最大HPの5%回復する。",
    skill2Name: "目を逸らしちゃダメだよ☆（めをそらしちゃだめだよ）", skill2Power: 130, skill2Element: "lovely",
    skill2Desc: "ライブで相手全員を遠距離から魅了する。ヒットした相手に30%の確率で興奮を与える。使用後は2ターン休む。",
    abilityName: "キラキラ☆STARDOM",
    abilityDesc: "ターン終了時、自身のすばやさを1段階上昇させる。最大3段階まで。",
    appearance: { species: "smartfalcon2026", hair: "#8a5a34", primary: "#f06aa8", secondary: "#ffffff", accent: "#d92b3a", eye: "#b06a1a" } });
}

export const EISHINFLASH2026_NAMES = ["エイシンフラッシュ", "エイシンフラッシュ（ウマ娘 プリティーダービー）", "ウマ娘のエイシンフラッシュ", "えいしんふらっしゅ", "Eishin Flash"];
export function eishinFlash2026Card(): GeneratedCard {
  return base({ name: "エイシンフラッシュ", epithet: "黒い剣", elementId: "dark", subElementId: "brave",
    rarity: "sr", hp: 910, atk: 38, spd: 44,
    skill1Name: "迅速果断（じんそくかだん）", skill1Power: 250, skill1Element: "brave",
    skill1Desc: "計画通りの差し脚で敵1体へ近距離から一気に駆け抜ける。ヒットした相手に30%の確率ですくみを与える。",
    skill2Name: "乗り換え上手（のりかえじょうず）", skill2Power: 130, skill2Element: "dark",
    skill2Desc: "進路を切り替えて近距離の相手全員を抜き去る。ヒットした相手に30%の確率ですばやさを1段階低下させる。使用後は2ターン休む。",
    abilityName: "Schwarze Schwert（シュヴァルツェ・シュヴェルト）",
    abilityDesc: "自身のHPが50%以下の時、与ダメが20%アップする。",
    appearance: { species: "eishinflash2026", hair: "#1a1a2e", primary: "#ffffff", secondary: "#2a2a3a", accent: "#7a1a2e", eye: "#3a9ad9" } });
}
export const SAKURALAUREL2026_NAMES = ["サクラローレル", "サクラローレル（ウマ娘 プリティーダービー）", "ウマ娘のサクラローレル", "さくらろーれる", "Sakura Laurel"];
export function sakuraLaurel2026Card(): GeneratedCard {
  return base({ name: "サクラローレル", epithet: "遅咲きの桜", elementId: "leaf", subElementId: "lovely",
    rarity: "sr", hp: 920, atk: 36, spd: 42,
    skill1Name: "勇往邁進（ゆうおうまいしん）", skill1Power: 240, skill1Element: "leaf",
    skill1Desc: "中団から敵1体へ近距離から一気に駆け上がる。ヒットした相手に30%の確率ですくみを与える。",
    skill2Name: "一気呵成（いっきかせい）", skill2Power: 140, skill2Element: "lovely",
    skill2Desc: "終盤に余力を残して近距離の相手全員を抜き去る。ヒットした相手に30%の確率ですばやさを1段階低下させる。使用後は2ターン休む。",
    abilityName: "花開き、世界（はなひらき、せかい）",
    abilityDesc: "自身のHPが50%以下になった時、HPを最大HPの10%回復し、与ダメが10%アップする。1試合に1回。",
    appearance: { species: "sakuralaurel2026", hair: "#8a5a34", primary: "#3aa84a", secondary: "#ffffff", accent: "#f06aa8", eye: "#c83a7a" } });
}

export const NARITATOPROAD2026_NAMES = ["ナリタトップロード", "ナリタトップロード（ウマ娘 プリティーダービー）", "ウマ娘のナリタトップロード", "なりたとっぷろーど", "Narita Top Road"];
export function naritaTopRoad2026Card(): GeneratedCard {
  return base({ name: "ナリタトップロード", epithet: "頂点への道", elementId: "brave", subElementId: "light",
    rarity: "sr", hp: 930, atk: 37, spd: 43,
    skill1Name: "真打（しんうち）", skill1Power: 250, skill1Element: "brave",
    skill1Desc: "好位置から敵1体へ近距離から鋭く抜け出す。30%の確率でクリティカルとなる。",
    skill2Name: "先陣の心得（せんじんのこころえ）", skill2Power: 130, skill2Element: "light",
    skill2Desc: "先行して近距離の相手全員を置き去りにする。ヒットした相手に30%の確率ですばやさを1段階低下させる。使用後は2ターン休む。",
    abilityName: "Road to Glory（ロード・トゥ・グローリー）",
    abilityDesc: "自身のHPが50%以下の時、与ダメが20%アップする。",
    appearance: { species: "naritatoproad2026", hair: "#d9b380", primary: "#7a3aa8", secondary: "#ffffff", accent: "#f06aa8", eye: "#c83a7a" } });
}
export const MEJIROARDAN2026_NAMES = ["メジロアルダン", "メジロアルダン（ウマ娘 プリティーダービー）", "ウマ娘のメジロアルダン", "めじろあるだん", "Mejiro Ardan"];
export function mejiroArdan2026Card(): GeneratedCard {
  return base({ name: "メジロアルダン", epithet: "ガラスの脚", elementId: "light", subElementId: "wind",
    rarity: "sr", hp: 880, atk: 37, spd: 44,
    skill1Name: "決死の覚悟（けっしのかくご）", skill1Power: 250, skill1Element: "light",
    skill1Desc: "この瞬間にすべてを懸けて敵1体へ近距離から駆け抜ける。30%の確率でクリティカルとなる。",
    skill2Name: "レースプランナー", skill2Power: 200, skill2Element: "wind",
    skill2Desc: "計画通りの走りで持久力を取り戻す単体回復。味方1人のHPを200回復する。",
    abilityName: "一期の夢、刹那の飛翔（いちごのゆめ、せつなのひしょう）",
    abilityDesc: "自身のHPが50%以下の時、与ダメが20%アップする。",
    appearance: { species: "mejiroardan2026", hair: "#bfe8f2", primary: "#2a2a3a", secondary: "#ffffff", accent: "#3ac8d9", eye: "#c83a9a" } });
}
export const KITASANBLACK2026_NAMES = ["キタサンブラック", "キタサンブラック（ウマ娘 プリティーダービー）", "ウマ娘のキタサンブラック", "きたさんぶらっく", "Kitasan Black"];
export function kitasanBlack2026Card(): GeneratedCard {
  return base({ name: "キタサンブラック", epithet: "祭りの主役", elementId: "brave", subElementId: "flame",
    rarity: "ultra", hp: 990, atk: 42, spd: 46,
    skill1Name: "先手必勝（せんてひっしょう）", skill1Power: 260, skill1Element: "brave",
    skill1Desc: "スタートから敵1体へ近距離から一気にハナを奪う。ヒットした相手に30%の確率ですくみを与える。",
    skill2Name: "烈風一閃（れっぷういっせん）", skill2Power: 140, skill2Element: "wind",
    skill2Desc: "烈風のように近距離の相手全員を置き去りにする。ヒットした相手に30%の確率ですばやさを1段階低下させる。使用後は2ターン休む。",
    abilityName: "勝ち鬨ワッショイ！（かちどきわっしょい）",
    abilityDesc: "ターン終了時、味方全体のこうげきを1段階上昇させる。最大3段階まで。",
    appearance: { species: "kitasanblack2026", hair: "#2a2a2a", primary: "#c83a2e", secondary: "#ffffff", accent: "#e8a83a", eye: "#c82e3a" } });
}
export function fixed20261222Card(name: string): GeneratedCard | null {
  if (NARITATOPROAD2026_NAMES.includes(name)) return naritaTopRoad2026Card(); // nda-narita-20261222
  if (MEJIROARDAN2026_NAMES.includes(name)) return mejiroArdan2026Card(); // nda-ardan-20261222
  if (KITASANBLACK2026_NAMES.includes(name)) return kitasanBlack2026Card(); // nda-kitasan-20261222
  if (EISHINFLASH2026_NAMES.includes(name)) return eishinFlash2026Card(); // nda-eishin-20261222
  if (SAKURALAUREL2026_NAMES.includes(name)) return sakuraLaurel2026Card(); // nda-sakura-20261222
  if (SMARTFALCON2026_NAMES.includes(name)) return smartFalcon2026Card(); // nda-falcon-20261222
  if (ARMIN2026_NAMES.includes(name)) return armin2026Card(); // nda-armin-20261222
  if (MIKASA2026_NAMES.includes(name)) return mikasa2026Card(); // nda-mikasa-20261222
  if (HISTORIA2026_NAMES.includes(name)) return historia2026Card();
  if (CHRISTA2026_NAMES.includes(name)) return christa2026Card();
  return null;
}
