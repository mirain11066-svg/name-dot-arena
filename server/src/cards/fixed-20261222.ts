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

export const GHISLAINE2026_NAMES = ["ギレーヌ・デドルディア", "ギレーヌ", "ギレーヌ・デドルディア（無職転生）", "無職転生のギレーヌ", "ぎれーぬ", "Ghislaine Dedoldia", "Ghislaine"];
export function ghislaine2026Card(): GeneratedCard {
  return base({ name: "ギレーヌ・デドルディア", epithet: "剣王", elementId: "brave", subElementId: "wind",
    rarity: "ultra", hp: 1010, atk: 45, spd: 47,
    skill1Name: "ニンブル・スラッシュ", skill1Power: 270, skill1Element: "brave",
    skill1Desc: "剣王の太刀筋で敵1体を近距離から斬りつける。ヒットした相手に30%の確率ですくみを与える。",
    skill2Name: "光の太刀（ひかりのたち）", skill2Power: 150, skill2Element: "wind",
    skill2Desc: "光速の太刀で近距離の相手全員を薙ぎ払う。ヒットした相手に30%の確率ですばやさを1段階低下させる。使用後は2ターン休む。",
    abilityName: "魔力眼（まりょくがん）",
    abilityDesc: "バトル開始時、相手全体の能力上昇を解除する。攻撃が命中した時、30%の確率でクリティカルとなる。",
    appearance: { species: "ghislaine2026", hair: "#3a3f4a", primary: "#23232e", secondary: "#5d4037", accent: "#f4c92f", eye: "#c83a2e" } });
}
export const ROXY2026_NAMES = ["ロキシー・ミグルディア", "ロキシー", "ロキシー・ミグルディア（無職転生）", "無職転生のロキシー", "ろきしー", "Roxy Migurdia", "Roxy"];
export function roxy2026Card(): GeneratedCard {
  return base({ name: "ロキシー・ミグルディア", epithet: "水王級魔術師", elementId: "water", subElementId: "psycho",
    rarity: "ultra", hp: 950, atk: 43, spd: 38,
    skill1Name: "アイススマッシュ", skill1Power: 260, skill1Element: "ice",
    skill1Desc: "巨大な氷塊を敵1体へ遠距離から叩きつける。ヒットした相手に30%の確率で凍結を与える。",
    skill2Name: "豪雷積層雲（キュムロニンバス）", skill2Power: 150, skill2Element: "water",
    skill2Desc: "積乱雲を呼び、豪雨と雷で遠距離の相手全員を打つ。ヒットした相手に30%の確率ですばやさを1段階低下させる。使用後は2ターン休む。",
    abilityName: "水王級魔術師（すいおうきゅうまじゅつし）",
    abilityDesc: "状態異常の相手への与ダメが20%アップする。",
    appearance: { species: "roxy2026", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7fd4e8", eye: "#2a6ad9" } });
}
export const MADARA2026_NAMES = ["うちはマダラ", "マダラ", "うちはマダラ（NARUTO）", "NARUTOのマダラ", "うちはまだら", "まだら", "Madara Uchiha", "Madara"];
export function madara2026Card(): GeneratedCard {
  return base({ name: "うちはマダラ", epithet: "伝説のうちは一族", elementId: "dark", subElementId: null,
    rarity: "lr", hp: 1250, atk: 48, spd: 43,
    skill1Name: "火遁・豪火滅却（かとん・ごうかめっきゃく）", skill1Power: 150, skill1Element: "flame",
    skill1Desc: "広範囲に巨大な炎を放ち、遠距離から敵全体を攻撃する。",
    skill2Name: "須佐能乎・八坂ノ勾玉（すさのお・やさかのまがたま）", skill2Power: 280, skill2Element: "dark",
    skill2Desc: "須佐能乎から巨大な勾玉を投げつけ、遠距離から敵1体を攻撃する。",
    abilityName: "うちはの伝説",
    abilityDesc: "初めてHPが50%以下になった時、うちはマダラ（六道）に変身し、こうげきが1段階上昇する。そのターンに受けるダメージを20%軽減する。",
    appearance: { species: "madara2026", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#2a6ad9", eye: "#c83a2e" } });
}
export const MADARARIKUDO2026_NAMES = ["うちはマダラ（六道）", "六道マダラ", "マダラ（六道）", "うちはまだらりくどう", "Madara Rikudo"];
export function madaraRikudo2026Card(): GeneratedCard {
  return base({ name: "うちはマダラ（六道）", epithet: "六道の力を得し者", elementId: "dark", subElementId: "psycho",
    rarity: "lr", hp: 1250, atk: 50, spd: 46,
    skill1Name: "輪墓・辺獄（りんぼ・へんごく）", skill1Power: 300, skill1Element: "psycho",
    skill1Desc: "見えざる世界の分身が近距離から敵1体を攻撃する。ヒットした相手に30%の確率で恐怖を与える。使用後は1ターン休む。",
    skill2Name: "地爆天星（ちばくてんせい）", skill2Power: 150, skill2Element: "earth",
    skill2Desc: "引力で岩を引き寄せ、遠距離から相手全体を封殺する。ヒットした相手に30%の確率で拘束を与える。使用後は2ターン休む。",
    abilityName: "六道の力（りくどうのちから）",
    abilityDesc: "HPが50%以下になった時、うちはマダラ（六道）の姿になる。与ダメが30%アップし、被ダメが20%ダウンする。",
    appearance: { species: "madararikudo2026", hair: "#dfe6f5", primary: "#ffffff", secondary: "#23232e", accent: "#9a5cf0", eye: "#9a5cf0" } });
}
export const SHINO2026_NAMES = ["油女シノ", "シノ", "油女シノ（NARUTO）", "NARUTOのシノ", "あぶらめしの", "しの", "Shino Aburame", "Shino"];
export function shino2026Card(): GeneratedCard {
  return base({ name: "油女シノ", epithet: "蟲使い", elementId: "creepy", subElementId: "dark",
    rarity: "sr", hp: 900, atk: 36, spd: 38,
    skill1Name: "寄壊蟲の術（きかいちゅうのじゅつ）", skill1Power: 240, skill1Element: "creepy",
    skill1Desc: "寄壊蟲を放ち、遠距離から敵1体のチャクラを食わせる。ヒットした相手に30%の確率でこうげきを1段階低下させる。",
    skill2Name: "蟲の壁（むしのかべ）", skill2Power: 0, skill2Element: "creepy",
    skill2Desc: "蟲の壁で味方全体を守る。次のターン終了時まで味方全体の被ダメが20%ダウンする。使用後は2ターン休む。",
    abilityName: "蟲分身（むしぶんしん）",
    abilityDesc: "攻撃を受けた時、30%の確率で蟲分身と入れ替わり、ダメージを受けない。",
    appearance: { species: "shino2026", hair: "#2a2018", primary: "#3a4a3a", secondary: "#ffffff", accent: "#23232e", eye: "#23232e" } });
}

// nda-kjhgrk-20261223: 小南/十尾/ホシノ/臨戦/ゲンティアナ/ケニー/リン exact
export const KONAN2026_NAMES = ["小南", "小南（NARUTO）", "NARUTOの小南", "こなん", "Konan"];
export function konan2026Card(): GeneratedCard {
  return base({ name: "小南", epithet: "暁の天使", elementId: "wind", subElementId: "light",
    rarity: "ultra", hp: 970, atk: 43, spd: 44,
    skill1Name: "紙手裏剣（かみしゅりけん）", skill1Power: 90, skill1Element: "wind",
    skill1Desc: "紙の手裏剣を3回放ち、遠距離から敵1体を攻撃する。ヒットした相手に10%の確率ですくみを与える。",
    skill2Name: "神の紙者の術（かみのししゃのじゅつ）", skill2Power: 150, skill2Element: "flame",
    skill2Desc: "起爆札の海で遠距離から相手全体を攻撃する。ヒットした相手に30%の確率でやけどを与える。使用後は3ターン休む。",
    abilityName: "式紙の舞（しきがみのまい）",
    abilityDesc: "被ダメが20%ダウンする。攻撃を受けた時、30%の確率で威力80の反撃をする。",
    appearance: { species: "konan2026", hair: "#7a86c8", primary: "#23232e", secondary: "#ffffff", accent: "#c83a2e", eye: "#e8a33d" } });
}
export const JUUBI2026_NAMES = ["十尾", "十尾（NARUTO）", "NARUTOの十尾", "じゅうび", "Juubi"];
export function juubi2026Card(): GeneratedCard {
  return base({ name: "十尾", epithet: "国造りの神", elementId: "dark", subElementId: "creepy",
    rarity: "lr", hp: 1300, atk: 50, spd: 30,
    skill1Name: "尾獣玉（びじゅうだま）", skill1Power: 300, skill1Element: "dark",
    skill1Desc: "巨大な尾獣玉を放ち、遠距離から敵1体を攻撃する。ヒットした相手に30%の確率で恐怖を与える。使用後は1ターン休む。",
    skill2Name: "天変地異（てんぺんちい）", skill2Power: 150, skill2Element: "earth",
    skill2Desc: "自然の猛威で遠距離から相手全体を攻撃する。ヒットした相手に30%の確率ですばやさを1段階低下させる。使用後は2ターン休む。",
    abilityName: "自然エネルギーそのもの（しぜんえねるぎーそのもの）",
    abilityDesc: "被ダメが20%ダウンし、状態異常にならない。",
    appearance: { species: "juubi2026", hair: "#8a7a5a", primary: "#6a5a44", secondary: "#3a3226", accent: "#c83a2e", eye: "#c83a2e" } });
}
export const HOSHINO2026_NAMES = ["小鳥遊ホシノ", "ホシノ", "小鳥遊ホシノ（ブルーアーカイブ）", "ブルーアーカイブのホシノ", "ブルアカのホシノ", "たかなしほしの", "Takanashi Hoshino"];
export function hoshino2026Card(): GeneratedCard {
  return base({ name: "小鳥遊ホシノ", epithet: "アビドスのおじさん", elementId: "brave", subElementId: "light",
    rarity: "ultra", hp: 1020, atk: 40, spd: 36,
    skill1Name: "Eye of Horus（あい・おぶ・ほるす）", skill1Power: 260, skill1Element: "brave",
    skill1Desc: "ショットガンで近距離から敵1体を攻撃する。ヒットした相手に30%の確率ですくみを与える。",
    skill2Name: "防御姿勢強化（ぼうぎょしせいきょうか）", skill2Power: 0, skill2Element: "light",
    skill2Desc: "盾で味方全体を守る。次のターン終了時まで味方全体の被ダメが20%ダウンする。使用後は2ターン休む。",
    abilityName: "臨戦（りんせん）",
    abilityDesc: "HPが50%以下になった時、小鳥遊ホシノ（臨戦）に変身する。1試合に1回だけ。",
    appearance: { species: "hoshino2026", hair: "#f2a8c8", primary: "#2a3a5a", secondary: "#ffffff", accent: "#7fd4e8", eye: "#3a6ad9" } });
}
export const HOSHINORINSEN2026_NAMES = ["小鳥遊ホシノ（臨戦）", "臨戦ホシノ", "たかなしほしのりんせん", "りんせんほしの"];
export function hoshinoRinsen2026Card(): GeneratedCard {
  return base({ name: "小鳥遊ホシノ（臨戦）", epithet: "キヴォトス最高の神秘", elementId: "brave", subElementId: "dark",
    rarity: "legend", hp: 1020, atk: 48, spd: 42,
    skill1Name: "ファストローディング", skill1Power: 280, skill1Element: "brave",
    skill1Desc: "素早い装填から近距離で敵1体を攻撃する。30%の確率でクリティカルになる。使用後は1ターン休む。",
    skill2Name: "制圧射撃（せいあつしゃげき）", skill2Power: 150, skill2Element: "dark",
    skill2Desc: "制圧射撃で遠距離から相手全体を攻撃する。ヒットした相手に30%の確率でこうげきを1段階低下させる。使用後は2ターン休む。",
    abilityName: "防御無視（ぼうぎょむし）",
    abilityDesc: "与ダメが20%アップし、相手の能力上昇を無効化する。",
    appearance: { species: "hoshinorinsen2026", hair: "#f2a8c8", primary: "#23232e", secondary: "#3a3f4a", accent: "#f472b6", eye: "#3a6ad9" } });
}
export const GENTIANA2026_NAMES = ["ゲンティアナ", "ゲンティアナ（FINAL FANTASY XV）", "FFXVのゲンティアナ", "FF15のゲンティアナ", "げんてぃあな", "Gentiana"];
export function gentiana2026Card(): GeneratedCard {
  return base({ name: "ゲンティアナ", epithet: "神凪の使者", elementId: "ice", subElementId: "light",
    rarity: "legend", hp: 1040, atk: 47, spd: 40,
    skill1Name: "氷のくちづけ（こおりのくちづけ）", skill1Power: 280, skill1Element: "ice",
    skill1Desc: "氷のくちづけで近距離から敵1体を攻撃する。ヒットした相手に30%の確率で凍結を与える。使用後は1ターン休む。",
    skill2Name: "氷晶繚乱（ひょうしょうりょうらん）", skill2Power: 150, skill2Element: "ice",
    skill2Desc: "氷晶を舞わせ、遠距離から相手全体を攻撃する。ヒットした相手に30%の確率ですばやさを1段階低下させる。使用後は2ターン休む。",
    abilityName: "氷神シヴァ（ひょうじんしゔぁ）",
    abilityDesc: "アイスの与ダメが20%アップし、ファイアを無効化する。",
    appearance: { species: "gentiana2026", hair: "#1a1a22", primary: "#23232e", secondary: "#dfe6f5", accent: "#7fd4e8", eye: "#3a6ad9" } });
}
export const KENNY2026_NAMES = ["ケニー・アッカーマン", "ケニー", "ケニー・アッカーマン（進撃の巨人）", "進撃の巨人のケニー", "けにー", "Kenny Ackerman", "Kenny"];
export function kenny2026Card(): GeneratedCard {
  return base({ name: "ケニー・アッカーマン", epithet: "切り裂きケニー", elementId: "dark", subElementId: "brave",
    rarity: "ultra", hp: 990, atk: 45, spd: 46,
    skill1Name: "散弾銃射撃（さんだんじゅうしゃげき）", skill1Power: 90, skill1Element: "brave",
    skill1Desc: "散弾銃を3回撃ち、遠距離から敵1体を攻撃する。ヒットした相手に10%の確率ですくみを与える。",
    skill2Name: "喉切り裂き（のどきりさき）", skill2Power: 280, skill2Element: "dark",
    skill2Desc: "近距離から敵1体の喉を切り裂く。ヒットした相手に30%の確率で恐怖を与える。使用後は1ターン休む。",
    abilityName: "人の親にはなれねえよ",
    abilityDesc: "攻撃がヒットした時、30%の確率で威力80の追撃をする。",
    appearance: { species: "kenny2026", hair: "#3a3226", primary: "#3a3226", secondary: "#ffffff", accent: "#8a7a5a", eye: "#5a4a3a" } });
}
export const RIN2026_NAMES = ["のはらリン", "NARUTOのリン", "リン（NARUTO）", "のはらりん", "Rin Nohara"];
export function rin2026Card(): GeneratedCard {
  return base({ name: "のはらリン", epithet: "ミナト班の医療忍者", elementId: "light", subElementId: "water",
    rarity: "sr", hp: 890, atk: 33, spd: 38,
    skill1Name: "クナイ投げ（くないなげ）", skill1Power: 230, skill1Element: "brave",
    skill1Desc: "クナイを投げ、遠距離から敵1体を攻撃する。ヒットした相手に30%の確率ですくみを与える。",
    skill2Name: "掌仙術（しょうせんじゅつ）", skill2Power: 220, skill2Element: "light",
    skill2Desc: "掌仙術で味方1体のHPを220回復する単体回復。",
    abilityName: "医療忍者（いりょうにんじゃ）",
    abilityDesc: "ターン終了時、味方全体のHPを最大HPの5%回復する。",
    appearance: { species: "rin2026", hair: "#6a4a2a", primary: "#3a2a4a", secondary: "#ffffff", accent: "#f2a8c8", eye: "#5a3a2a" } });
}

export function fixed20261222Card(name: string): GeneratedCard | null {
  if (KONAN2026_NAMES.includes(name)) return konan2026Card(); // nda-kjhgrk-20261223
  if (JUUBI2026_NAMES.includes(name)) return juubi2026Card(); // nda-kjhgrk-20261223
  if (HOSHINORINSEN2026_NAMES.includes(name)) return hoshinoRinsen2026Card(); // nda-kjhgrk-20261223
  if (HOSHINO2026_NAMES.includes(name)) return hoshino2026Card(); // nda-kjhgrk-20261223
  if (GENTIANA2026_NAMES.includes(name)) return gentiana2026Card(); // nda-kjhgrk-20261223
  if (KENNY2026_NAMES.includes(name)) return kenny2026Card(); // nda-kjhgrk-20261223
  if (RIN2026_NAMES.includes(name)) return rin2026Card(); // nda-kjhgrk-20261223
  if (GHISLAINE2026_NAMES.includes(name)) return ghislaine2026Card(); // nda-grms-20261223
  if (ROXY2026_NAMES.includes(name)) return roxy2026Card(); // nda-grms-20261223
  if (MADARARIKUDO2026_NAMES.includes(name)) return madaraRikudo2026Card(); // nda-grms-20261223
  if (MADARA2026_NAMES.includes(name)) return madara2026Card(); // nda-grms-20261223
  if (SHINO2026_NAMES.includes(name)) return shino2026Card(); // nda-grms-20261223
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
