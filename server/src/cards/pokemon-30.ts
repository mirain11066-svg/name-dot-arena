// @ts-nocheck
// ポケモン・固定カード（続き）
// カードデータ（作品別ファイル。旧 generate.ts L57833-L58776）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import type { GeneratedCard } from "../card-core";

// The Terrakion names always summon Terrakion: ブレイブ
// element, with a dedicated pixel sprite drawn from the official
// art (gray quadruped, tan face and chest fur, dark sweeping
// horns, orange shoulder pads). せいなるつるぎ (melee, power
// 240) stamps its front legs, lowers its head and charges in.
// いわなだれ (ranged, all-target, power 85) shakes the ground
// and rains giant rocks over every opponent. His ability
// せいぎのこころ wakes when a ダークネス attack hits him: his
// attack rises x1.5 until the battle ends, wrapped in golden
// light.
export const TERRAKION_NAMES = ["テラキオン", "テラキオン（ポケットモンスター）"];

export function terrakionCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "大地の聖剣士",
    classId: "monster",
    elementId: "brave",
    rarity: "ultra",
    hp: 150,
    atk: 33,
    intel: 22,
    def: 24,
    spd: 26,
    skill1Name: "せいなるつるぎ",
    skill1Power: 240,
    skill1Desc: "頭を低くして一気に突撃する",
    skill1Element: "brave",
    skill2Name: "いわなだれ",
    skill2Power: 85,
    skill2Desc: "巨大な岩を全体に降り注がせる",
    skill2Element: "brave",
    abilityName: "せいぎのこころ",
    abilityDesc: "相手からダークネスの攻撃を受けると発動。身体が黄金色の光に包まれ、こうげきが1.5倍になる。効果は戦闘終了まで継続する",
    subElementId: null,
    appearance: {
      species: "terrakion",
      form: "beast",
      skin: "#cbb59a",
      hairStyle: 0,
      hair: "#4a3826",
      primary: "#9aa0a8",
      secondary: "#d8cfc0",
      accent: "#e8862a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#d97a26",
    },
    scene: { bgTop: "#4a3016", bgBottom: "#170d04", pattern: "rays", effect: "embers", effectColor: "#e8862a" },
  };
}

// The Duo names (デュオ and every alias / search name the user
// listed for him) always summon Duo: ホラー element, with a
// dedicated pixel sprite drawn from the supplied figure photo
// (round green owl, light-green face mask, huge white eyes,
// orange beak and feet). 深夜の通知 (ranged, power 210) blacks
// out the screen and slams his face into close-up; it has a
// medium chance to leave the target in 恐怖状態 for 2 turns —
// while frightened, a fighter cannot use attack skills.
// 学習の催促 (melee, power 175) stares the target down in
// silence while a giant green shadow looms behind him.
export const DUO_NAMES = [
  "デュオ",
  "デュオリンゴ",
  "Duolingo",
  "Duo",
  "緑のフクロウ",
  "デュオリンゴのフクロウ",
  "語学アプリのフクロウ",
  "学習の催促",
  "Duolingo Owl",
  "Duo the Owl",
  "デュオ（Duolingo）",
];

export function duoCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "学習を強制する緑の怪鳥",
    classId: "monster",
    elementId: "horror",
    rarity: "ultra",
    hp: 124,
    atk: 28,
    intel: 26,
    def: 15,
    spd: 30,
    skill1Name: "深夜の通知",
    skill1Power: 210,
    skill1Desc: "深夜に現れ、学習を催促する通知を送りつける。中確率で2ターン恐怖状態にする",
    skill1Element: "horror",
    skill2Name: "学習の催促",
    skill2Power: 175,
    skill2Desc: "目の前に現れ、圧迫感のある視線で追い詰める",
    skill2Element: "horror",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "duo",
      form: "bird",
      skin: "#a5ed6e",
      hairStyle: 0,
      hair: "#58cc02",
      primary: "#58cc02",
      secondary: "#a5ed6e",
      accent: "#ff9600",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#12351c", bgBottom: "#04120a", pattern: "stars", effect: "motes", effectColor: "#58cc02" },
  };
}

// The Jibanyan names (ジバニャン and every alias / search
// name the user listed for him) always summon Jibanyan:
// ラブリー element, with a dedicated cute pixel sprite drawn
// from the official art the user supplied. ひゃくれつ肉球
// (melee, power 240) is a flurry of red-glowing paw punches;
// 火炎の術 (ファイア, ranged, power 195) breathes a huge
// flame and always leaves the target やけど状態 for 2 turns.
// When ウィスパー is in the same party, the two fuse into
// ブチニャン at battle start (handled in the battle view).
export const JIBANYAN_NAMES = [
  "ジバニャン",
  "アカマル",
  "地縛霊ネコ",
  "妖怪ウォッチのジバニャン",
  "ひゃくれつ肉球",
  "車にひかれたネコ",
  "地縛猫",
  "ジバニャン（妖怪ウォッチ）",
  "Jibanyan",
  "Yo-kai Watch Jibanyan",
];

export function jibanyanCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "車にひかれた地縛霊ネコ",
    classId: "monster",
    elementId: "lovely",
    rarity: "ultra",
    hp: 128,
    atk: 30,
    intel: 24,
    def: 14,
    spd: 32,
    skill1Name: "ひゃくれつ肉球",
    skill1Power: 240,
    skill1Desc: "両手の肉球で猛烈な連続パンチを浴びせる。",
    skill1Element: "lovely",
    skill2Name: "火炎の術",
    skill2Power: 195,
    skill2Desc: "口から巨大な炎を吐いて攻撃する。2ターンやけど状態にする。",
    skill2Element: "flame",
    abilityName: "妖怪フュージョン",
    abilityDesc: "同じパーティにウィスパーがいると発動。ウィスパーと合体してブチニャンになる",
    subElementId: null,
    appearance: {
      species: "jibanyan",
      form: "cat",
      skin: "#ffffff",
      hairStyle: 0,
      hair: "#d63c1e",
      primary: "#f0532a",
      secondary: "#f7d154",
      accent: "#8fd8d2",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#1e1a18",
    },
    scene: { bgTop: "#5c1f10", bgBottom: "#200a04", pattern: "stars", effect: "embers", effectColor: "#ffb37c" },
  };
}

// The Whisper names (ウィスパー and every alias / search
// name the user listed for him) always summon Whisper: the
// new クリーピー element, with a dedicated ghost pixel
// sprite drawn from the official art the user supplied.
// 口からでまかせブレス (クリーピー, ranged, all-target,
// power 80) puffs him up with know-it-all bluster and
// engulfs every enemy in purple smoke; 妖怪パッド攻撃
// (melee, power 215) flails his glowing Yokai Pad. His
// ability 妖怪フュージョン (shared with ジバニャン) fuses
// the two into ブチニャン when both are in the same party.
export const WHISPER_NAMES = [
  "ウィスパー",
  "妖怪執事",
  "自称・妖怪執事",
  "妖怪ウォッチのウィスパー",
  "白い妖怪",
  "妖怪パッド",
  "ウィスパー（妖怪ウォッチ）",
  "Whisper",
  "Yo-kai Watch Whisper",
  "ブチニャンの合体素材",
];

export function whisperCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "自称・妖怪執事",
    classId: "monster",
    elementId: "creepy",
    rarity: "ultra",
    hp: 108,
    atk: 22,
    intel: 30,
    def: 12,
    spd: 26,
    skill1Name: "口からでまかせブレス",
    skill1Power: 80,
    skill1Desc: "知ったかぶりの知識を並べ立て、謎のエネルギーを飛ばす。",
    skill1Element: "creepy",
    skill2Name: "妖怪パッド攻撃",
    skill2Power: 215,
    skill2Desc: "妖怪パッドを取り出し、相手に勢いよく叩きつける。",
    skill2Element: "creepy",
    abilityName: "妖怪フュージョン",
    abilityDesc: "同じパーティにジバニャンがいると発動。ジバニャンと合体してブチニャンになる",
    subElementId: null,
    appearance: {
      species: "whisper",
      form: "ghost",
      skin: "#ffffff",
      hairStyle: 0,
      hair: "#e8ecf2",
      primary: "#f4f6f8",
      secondary: "#d6dce6",
      accent: "#3a6fd8",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#1c1a22",
    },
    scene: { bgTop: "#2e2140", bgBottom: "#0d0818", pattern: "vortex", effect: "motes", effectColor: "#b39ddb" },
  };
}

// The Buchinyan names (ブチニャン and his aliases) always
// summon Buchinyan as his own card (he also appears through
// the 妖怪フュージョン fusion in battle): HP 520,
// ラブリー・クリーピー, epithet ニャウィッス. 百万倍返し肉球
// (ラブリー, melee, power 270) flashes Jibanyan and Whisper
// afterimages as his pink paws blur; 口からでまかせブレス
// (クリーピー, ranged, all-target, power 75) floods every
// enemy with purple smoke and has a medium chance to leave
// each target in 幻状態 for 2 turns. His 妖怪フュージョン
// ability (the fused form's own version) raises his attack
// x1.3 and cuts damage taken by 20% for the first 2 turns.
// The user's list also named ジバニャン and ウィスパー, but
// those two names summon their own cards, so they stay with
// Jibanyan and Whisper.
export const BUCHINYAN_NAMES = [
  "ブチニャン",
  "妖怪フュージョン",
  "ジバニャンとウィスパーの合体",
  "ジバニャン＆ウィスパー",
  "合体妖怪",
  "妖怪ウォッチのブチニャン",
  "ブチニャン（妖怪ウォッチ）",
  "Buchinyan",
  "Yo-kai Watch Buchinyan",
];

export function buchinyanCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "ニャウィッス",
    classId: "monster",
    elementId: "lovely",
    rarity: "ultra",
    hp: 520,
    atk: 34,
    intel: 28,
    def: 18,
    spd: 30,
    skill1Name: "百万倍返し肉球",
    skill1Power: 270,
    skill1Desc: "高速で飛びかかり、両手で連続パンチを浴びせる。",
    skill1Element: "lovely",
    skill2Name: "口からでまかせブレス",
    skill2Power: 75,
    skill2Desc: "知ったかぶりパワーを解放し、紫色の煙を全体に吹きつける。中確率で2ターン幻状態にする。",
    skill2Element: "creepy",
    abilityName: "妖怪フュージョン",
    abilityDesc: "ジバニャンとウィスパーの合体によって誕生した特殊な妖怪。こうげきが1.3倍になる。2ターンの間、ぼうぎょが上がって受けるダメージを20%減らす",
    subElementId: "creepy",
    appearance: {
      species: "buchinyan",
      form: "cat",
      skin: "#ffffff",
      hairStyle: 0,
      hair: "#d63c1e",
      primary: "#f0532a",
      secondary: "#f7d154",
      accent: "#8fd8d2",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#1e1a18",
    },
    scene: { bgTop: "#4a2140", bgBottom: "#160a20", pattern: "vortex", effect: "motes", effectColor: "#f2a0c0" },
  };
}

// The Keita Amano names (天野ケータ and his aliases) always
// summon Keita from Yo-kai Watch: ノーン element carrying
// ホラー as a sub element, with a dedicated pixel sprite
// (brown hair, red jacket, the Yo-kai Watch on his wrist).
// 妖怪召喚・ジバニャン (melee, ラブリー, power 230) sets a
// medal in the glowing watch, calls Jibanyan out of a
// summoning circle and lets him loose with ひゃくれつ肉球.
// 妖怪メダル連続召喚 (ranged, all-target, ホラー, power 80)
// opens summoning circles one after another and floods
// every opponent with youkai. His ability 固い絆 lets him
// endure one lethal hit at 1 HP while ジバニャン and
// ウィスパー — or the fused ブチニャン — stand in his party.
export const KEITA_NAMES = [
  "天野ケータ",
  "ケータ",
  "ケータくん",
  "天野景太",
  "妖怪ウォッチ主人公",
  "妖怪ウォッチのケータ",
  "妖怪ウォッチの主人公",
  "妖怪ウォッチ使い",
  "妖怪メダルの持ち主",
  "天野ケータ（妖怪ウォッチ）",
  "Keita Amano",
  "Nate Adams",
];

export function keitaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "伝説のウォッチ使い",
    classId: "trainer",
    elementId: "normal",
    rarity: "ultra",
    hp: 122,
    atk: 27,
    intel: 26,
    def: 15,
    spd: 29,
    skill1Name: "妖怪召喚・ジバニャン",
    skill1Power: 230,
    skill1Desc: "妖怪ウォッチでジバニャンを召喚し、ひゃくれつ肉球で攻撃させる",
    skill1Element: "lovely",
    skill2Name: "妖怪メダル連続召喚",
    skill2Power: 80,
    skill2Desc: "複数の妖怪を一斉に召喚し、相手全体を攻撃する",
    skill2Element: "horror",
    abilityName: "固い絆",
    abilityDesc: "同じパーティにジバニャンとウィスパー、またはブチニャンがいるとき、一度だけHP1で耐える",
    subElementId: "horror",
    appearance: {
      species: "keita",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 0,
      hair: "#5a3a22",
      primary: "#d63c2e",
      secondary: "#2a3a6b",
      accent: "#f4f6f8",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#3a2415",
    },
    scene: { bgTop: "#2a2140", bgBottom: "#0d0a1a", pattern: "stars", effect: "motes", effectColor: "#b39ddb" },
  };
}

// The Futon-chan names (布団ちゃん and every alias / search
// name the user listed for him) always summon Futon-chan:
// HP 170, ノーン element carrying ファイア as a sub element,
// epithet 支配の魔神. His illustration is the bead-style dot
// picture the user sent, used as-is in sprite.tsx (species
// "futon"). 魔神流フルパワークッキング (melee,
// ファイア, power 245) slams a flaming pan-ful of food into
// the target; 怒涛の講釈 (ranged, all-target, ノーン, power
// 75) floods every opponent with an endless lecture and has
// a medium chance to leave each in 幻状態 for 2 turns. His
// ability 生まれもエリート、育ちもエリート fires once when
// his HP falls to half or below: attack x1.3 for 2 turns.
export const FUTON_NAMES = [
  "布団ちゃん",
  "魔神",
  "魔神の食卓",
  "魔神の戯れ",
  "布団ちゃんと申します",
  "エリート",
  "ワキガ",
  "バブルヘッド",
  "松本匡生",
  "食卓",
  "ショウポンキョウセイ",
  "まさお",
  "まっちゃん",
  "メニュちん",
  "梨民総大将",
  "平等院ラクシュミ",
  "黒布団",
  "テリーさん",
  "マチャーオ",
  "マニャーオ",
  "魔聖王",
  "濡れネズミ",
  "講釈",
  "布団ちゃん（配信者）",
  "Futon-chan",
];

export function futonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "支配の魔神",
    classId: "hero",
    elementId: "normal",
    rarity: "ultra",
    hp: 170,
    atk: 30,
    intel: 24,
    def: 16,
    spd: 24,
    skill1Name: "魔神流フルパワークッキング",
    skill1Power: 245,
    skill1Desc: "熱々の料理をフライパンごと相手に叩きつける",
    skill1Element: "flame",
    skill2Name: "怒涛の講釈",
    skill2Power: 75,
    skill2Desc: "講釈を延々と語り続け、相手全体を圧倒する。中確率で2ターン幻状態にする",
    skill2Element: "normal",
    abilityName: "生まれもエリート、育ちもエリート",
    abilityDesc: "HPが50%以下になると発動。一度だけ、2ターンの間こうげきが1.3倍になる",
    subElementId: "flame",
    appearance: {
      species: "futon",
      form: "humanoid",
      skin: "#f0c8a0",
      hairStyle: 0,
      hair: "#1c1a20",
      primary: "#23232b",
      secondary: "#3a3f4a",
      accent: "#f4532a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#3d1408", bgBottom: "#120402", pattern: "flames", effect: "embers", effectColor: "#fb8500" },
  };
}

// The Mokou names (もこう and his aliases) always summon
// Mokou: ファイア element carrying ノーン as a sub element,
// with a dedicated pixel sprite drawn from the photo the user
// sent (messy black hair, black sunglasses, a white shirt
// with dark piping, arms crossed). マンダは初手竜舞や！
// (ranged, ドラゴン, power 250) has him shout the order while
// Salamence is summoned, glows red through りゅうのまい,
// soars up and rains りゅうせいぐん down on the target.
// これはなぁ……勇気の切断だ！ (ranged, all-target, ホラー,
// power 75) slams his desk and floods the whole field with
// connection-error noise that blows every opponent away.
// His ability キレなきゃむしろ人間じゃねえ fires once when
// his HP falls to half or below: attack x1.3 for 2 turns
// (the same once-per-battle rage engine as 布団ちゃん's
// elite blood, keyed on the ability name in battle.tsx).
export const MOKOU_NAMES = [
  "もこう",
  "もこう先生",
  "先生",
  "もこたん",
  "馬場豊",
  "厨ポケ狩り講座",
  "もこう（実況者）",
  "Mokou",
  "Mokou-sensei",
  "まかう",
  "マーモット",
  "マンダは初手竜舞や！",
  "マンダのりゅうせいぐんはつよい",
  "これはなぁ……勇気の切断だ！",
  "何やこの厨パァ！",
  "キレなきゃむしろ人間じゃねえ",
  "（⌒,_ゝ⌒）",
  "(⌒,_ゝ⌒)",
  "オワコンの向こう側",
  "俺はボーマンダ",
  "最後の餃子か",
  "痴漢界隈",
  "158",
  "158cm",
  "うおｗ",
  "んん〜まかｧｧウｯｯ!!!!🤏😎",
];

export function mokouCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "マーモット",
    classId: "trainer",
    elementId: "flame",
    rarity: "ultra",
    hp: 132,
    atk: 30,
    intel: 24,
    def: 15,
    spd: 27,
    skill1Name: "マンダは初手竜舞や！",
    skill1Power: 250,
    skill1Desc: "ボーマンダを召喚し、りゅうのまいで勢いをつけてからりゅうせいぐんを放つ",
    skill1Element: "dragon",
    skill2Name: "これはなぁ……勇気の切断だ！",
    skill2Power: 75,
    skill2Desc: "怒りのあまり試合そのものを強制終了させる勢いで、相手全体に衝撃を与える",
    skill2Element: "horror",
    abilityName: "キレなきゃむしろ人間じゃねえ",
    abilityDesc: "HPが50%以下になると怒りが爆発する。一度だけ、2ターンの間こうげきが1.3倍になる",
    subElementId: "normal",
    appearance: {
      species: "mokou",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 0,
      hair: "#1a1a1e",
      primary: "#f4f6f8",
      secondary: "#23283a",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#33104d", bgBottom: "#0e0416", pattern: "flames", effect: "embers", effectColor: "#f4532a" },
  };
}

// The Hanjou names (はんじょう and the summon names the
// user listed for him) always summon Hanjou: HP 420, ホラー
// element. His illustration is the bead-style dot picture
// the user sent, used as-is in sprite.tsx (species
// "hanjou") — a tight face shot screwed up in a terrifying
// scream. He fights
// ALONE: the battle party selection never lets him team up
// (handled in battle.tsx). 格の違い (melee, ホラー, power
// 85) is a desk slam (台パン) while screaming
// 「ぶっ殺されてぇのかゴルァ！」 that shakes the earth;
// 諭吉スプラッシュ (ranged, all-target, ホラー, power 80)
// showers every opponent with a storm of glowing ¥10,000
// bills. His ability は、んげき counters any melee hit he
// takes, shaving 1/8 of the attacker's HP.
export const HANJOU_NAMES = [
  "はんじょう",
  "ぶっ殺されてぇのかゴルァ！",
  "つぼかつ",
  "坪池勝史",
];

export function hanjouCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "理由は怖いから",
    classId: "trainer",
    elementId: "horror",
    rarity: "lr",
    hp: 420,
    atk: 30,
    intel: 22,
    def: 20,
    spd: 24,
    skill1Name: "格の違い",
    skill1Power: 85,
    skill1Desc: "ぶっ殺されてぇのかゴルァ！と叫びながら台パンをし、大地を揺るがす",
    skill1Element: "horror",
    skill2Name: "諭吉スプラッシュ",
    skill2Power: 80,
    skill2Desc: "大量の諭吉を放ち、敵全体に浴びせる",
    skill2Element: "horror",
    abilityName: "は、んげき",
    abilityDesc: "近距離攻撃を受けると反撃し、攻撃したカードのHPを1/8削る",
    subElementId: null,
    appearance: {
      species: "hanjou",
      form: "humanoid",
      skin: "#eec39a",
      hairStyle: 0,
      hair: "#14161a",
      primary: "#20503c",
      secondary: "#17181c",
      accent: "#d8dce8",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2e2140", bgBottom: "#0d0716", pattern: "stars", effect: "motes", effectColor: "#b8a6e0" },
  };
}

// The Takada Kenshi names (高田健志 and every alias / search
// name the user listed for him) always summon Takada Kenshi:
// HP 400, LR (一枚のみ出撃 — he fights alone, handled in
// battle.tsx like はんじょう), ホーリー element, epithet 神.
// His illustration is the bead-style dot picture the user
// sent, used as-is in sprite.tsx (species "takada"). 神の裁き (ranged, all-target, ホーリー, power 85)
// calls a giant sun up behind him and rains pillars of light
// over every opponent as the whole screen turns gold.
// 高田健志伝説 (ranged, ノーン, power 280) makes legends real
// while he simply stands there and the space around him
// collapses. His ability てーん hides its effect: after he is
// obtained, tapping the ability opens the YouTube link
// (handled in card.tsx / battle.tsx).
export const TAKADA_NAMES = [
  "高田健志",
  "高田",
  "太陽神",
  "神",
  "高田健志の伝説",
  "高田健志伝説",
  "高田村",
  "どんもー",
  "確かにカニカニ",
  "てぇつ学",
  "てーん",
  "ザナルカンドにて",
  "タコ田",
  "ぱちょん",
  "高田健志（配信者）",
  "Takada Kenshi",
  "TKD",
  "たかだけんし",
  "タカダケンシ",
  "たかだ",
  "タカダ",
  "たいようしん",
  "タイヨウシン",
];

export function takadaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "神",
    classId: "hero",
    elementId: "light",
    rarity: "lr",
    hp: 400,
    atk: 34,
    intel: 26,
    def: 22,
    spd: 28,
    skill1Name: "神の裁き",
    skill1Power: 85,
    skill1Desc: "太陽の光で相手全体を焼き尽くす",
    skill1Element: "light",
    skill2Name: "高田健志伝説",
    skill2Power: 280,
    skill2Desc: "ありとあらゆる伝説を現実にする。あまりのスケールに相手は理解が追いつかない",
    skill2Element: "normal",
    abilityName: "てーん",
    abilityDesc: "神はどこであろうと現れる",
    subElementId: null,
    appearance: {
      species: "takada",
      form: "humanoid",
      skin: "#ffcc99",
      hairStyle: 0,
      hair: "#333333",
      primary: "#e3e6b3",
      secondary: "#7979d2",
      accent: "#f4c92f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4d3d10", bgBottom: "#171106", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8" },
  };
}

// The Ender Dragon names always summon the Ender Dragon
// (Minecraft): LR, HP 340 — the LR tier is exempt from
// the 200 HP cap. ドラゴン element carrying ホラー as a sub
// element. ドラゴンブレス (ranged, all-target, ドラゴン,
// power 80) rains purple breath over every opponent and has
// a low chance to leave them all 毒状態 for 2 turns; 奇襲
// (melee, ドラゴン, power 270) is a soaring dive attack. Its
// ability エンドクリスタルの加護 spawns 3 End Crystals on
// its side of the field: while at least one crystal stands,
// it heals 10% of its max HP every turn, and the crystals
// themselves can be attacked and destroyed (battle.tsx).
// Its illustration is the code-drawn ENDERDRAGON pixel map
// in sprite.tsx (species "enderdragon").
export const ENDERDRAGON_NAMES = [
  "エンダードラゴン",
  "エンドラ",
  "エンドのドラゴン",
  "エンダー・ドラゴン",
  "Ender Dragon",
  "Enderdragon",
  "Minecraft Ender Dragon",
  "エンダードラゴン（Minecraft）",
  "エンダードラゴン（マインクラフト）",
  "マインクラフトのエンダードラゴン",
  "Minecraftのボス",
  "マインクラフトのボス",
  "ジ・エンドの支配者",
  "ジ・エンドのボス",
];

export function enderDragonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "ジ・エンドの支配者",
    classId: "dragoon",
    elementId: "dragon",
    rarity: "lr",
    hp: 340,
    atk: 38,
    intel: 26,
    def: 20,
    spd: 26,
    skill1Name: "ドラゴンブレス",
    skill1Power: 80,
    skill1Desc: "紫色のドラゴンブレスを吐き出し、地面に残る毒のようなエネルギーで相手全体を攻撃する。低確率で相手全体を2ターンの間毒状態にする",
    skill1Element: "dragon",
    skill2Name: "奇襲",
    skill2Power: 270,
    skill2Desc: "空高く舞い上がった後、凄まじい速度で急降下し、巨体で相手に突撃する",
    skill2Element: "dragon",
    abilityName: "エンドクリスタルの加護",
    abilityDesc: "フィールド上にエンドクリスタルが存在する間、毎ターンHPを最大HPの10%回復する。エンドクリスタルは3つ生成され、攻撃対象となる",
    subElementId: "horror",
    appearance: {
      species: "enderdragon",
      form: "dragon",
      skin: "#5b5772",
      hairStyle: 0,
      hair: "#2a2739",
      primary: "#4b4763",
      secondary: "#6f6a88",
      accent: "#c05cf0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#e08aff",
    },
    scene: { bgTop: "#1d0b2e", bgBottom: "#050208", pattern: "vortex", effect: "motes", effectColor: "#b45cf0" },
  };
}

// The Kakyoin names always summon 花京院典明: SP, ウィンド.
// エメラルドスプラッシュ (ranged, ウィンド, power 200) and
// ハイエロファントの結界 (ranged, ウィンド, power 130). He is
// the partner Jotaro's soul-bet skill stakes: while a living
// Kakyoin stands in Jotaro's party, 花京院の魂を賭けるぜ can
// be used (see jotaroCard below and useCoinBet in battle.tsx).
export const KAKYOIN_NAMES = [
  "花京院典明",
  "花京院",
  "典明",
  "Kakyoin",
  "Noriaki Kakyoin",
];

export function kakyoinCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "エメラルドの策士",
    classId: "mage",
    elementId: "wind",
    rarity: "ultra",
    hp: 150,
    atk: 28,
    intel: 30,
    def: 16,
    spd: 29,
    skill1Name: "エメラルドスプラッシュ",
    skill1Power: 200,
    skill1Desc: "ハイエロファントグリーンがエメラルドの弾丸を連射する",
    skill1Element: "wind",
    skill2Name: "ハイエロファントの結界",
    skill2Power: 130,
    skill2Desc: "半径20mの結界に触れた相手を糸で攻撃する",
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "kakyoin",
      form: "humanoid",
      skin: "#f6d3ac",
      hairStyle: 3,
      hair: "#d94f6a",
      primary: "#2f5d3a",
      secondary: "#24482c",
      accent: "#3ecf5a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#7a4fd0",
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  };
}

// The Jotaro names always summon 空条承太郎: SP, HP 160,
// epithet その血の運命, バトル carrying ブレイブ as a sub
// element. スタープラチナ (melee, single, バトル, power 230)
// summons Star Platinum for a dedicated barrage presentation.
// 花京院の魂を賭けるぜ (ブレイブ, power -) is usable only
// while 花京院典明 stands in his party: a coin toss — the
// player calls heads or tails, the opponent wins on the
// opposite call. Win: a random enemy takes a power-300 hit.
// Lose: Kakyoin's HP becomes 0. Once used, it cannot be used
// again in that battle. Kakyoin's soul turns into a chip for
// the toss (battle.tsx's useCoinBet runs the presentation).
export const JOTARO_NAMES = [
  "空条承太郎",
  "承太郎",
  "ジョータロ",
  "Jotaro",
  "Jotaro Kujo",
  "空条承太郎（ジョジョ）",
  "スタープラチナ",
  "ジョジョ3部",
  "くうじょう",
  "くうじょうじょうたろう",
];

export function jotaroCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "その血の運命",
    classId: "hero",
    elementId: "brave",
    rarity: "ultra",
    hp: 160,
    atk: 32,
    intel: 20,
    def: 18,
    spd: 30,
    skill1Name: "スタープラチナ",
    skill1Power: 230,
    skill1Desc: "スタープラチナを召喚して敵のあらゆる部位に拳をぶち込む",
    skill1Element: "brave",
    skill2Name: "花京院の魂を賭けるぜ",
    skill2Power: 0,
    skill2Desc: "花京院典明がパーティにいる時のみ使用可能。コイントスで表か裏かを予想し、勝てばランダムな敵一体に威力300のダメージ、負ければ花京院のHPが0になる。バトル中一度だけ使用可能",
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: "brave",
    appearance: {
      species: "jotaro",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 1,
      hair: "#14161a",
      primary: "#23232b",
      secondary: "#3a3f4a",
      accent: "#f4c92f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2b2118", bgBottom: "#0d0906", pattern: "rays", effect: "embers", effectColor: "#d98a3a" },
  };
}

// The Gon names always summon ゴン＝フリークス: SP, HP 130,
// epithet 若干サイコパス, バトル carrying ブレイブ as a sub
// element. ジャジャン拳 (バトル, melee, single, power 140)
// rolls its hand as it fires: グー strikes at +20 power,
// チョキ first takes the target's counter and strikes back
// at +50 (with nothing to counter, it never fires), パー
// becomes a ranged strike and for that turn only ranged
// attacks can reach Gon. もうこれで終わってもいい...
// (ホラー, single, power 285, once only) turns him into
// ゴンさん, lands a ジャンケングー on one enemy, and leaves
// Gon himself unable to battle (battle.tsx's useJajanken /
// useGonFinal run both). 「ハンターハンター」 summons him
// too, as the user asked.
export const GON_NAMES = [
  "ゴン",
  "ごん",
  "ゴン＝フリークス",
  "ゴンフリークス",
  "Gon",
  "Gon Freecss",
  "ハンターハンター",
  "ハンター×ハンター",
  "ハンターハンターのゴン",
];

export function gonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "若干サイコパス",
    classId: "hero",
    elementId: "brave",
    rarity: "ultra",
    hp: 130,
    atk: 29,
    intel: 24,
    def: 12,
    spd: 34,
    skill1Name: "ジャジャン拳",
    skill1Power: 140,
    skill1Desc: "ランダムな手が出る技。グーは威力+20、チョキは反撃を受けて威力+50（反撃なしなら不発）、パーは遠距離攻撃になりこのターン遠距離攻撃しか当たらなくなる",
    skill1Element: "brave",
    skill2Name: "もうこれで終わってもいい...",
    skill2Power: 285,
    skill2Desc: "一度だけ使用可能。ゴンさんに変身して威力285のジャンケングーを敵単体にお見舞いし、自分は戦闘不能になる",
    skill2Element: "horror",
    abilityName: null,
    abilityDesc: null,
    subElementId: "brave",
    appearance: {
      species: "gon",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 2,
      hair: "#2e7d32",
      primary: "#3f9e4d",
      secondary: "#2c6e35",
      accent: "#f4f6fb",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#4a2c14",
    },
    scene: { bgTop: "#1d4028", bgBottom: "#08170d", pattern: "rays", effect: "leaves", effectColor: "#7ed491" },
  };
}
