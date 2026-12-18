// @ts-nocheck
// 固定カード追加 (player specs 2026-12-18):
// サザンドラ / うちはイズナ / 窪谷須亜蓮 / シュバルゴ /
// ワナイダー / ソウブレイズ / ハラバリー / 布団ちゃん /
// フィンクス / プロンプト / シトロン / ゾロアーク。
// HP・レアリティは仕様通り固定 (HP は generate.ts
// remapHpForBalance、レアリティは actions.ts
// strengthRarity にピン)。絵は生成ドット絵
// (背景あり・顔可視・文字なし) を art/fixed-20261218.ts
// に所有。わざ・アビリティ効果は battle.tsx の
// species フックで実装。
import type { GeneratedCard } from "../card-core";

function fixed20261218(name, c) {
  return {
    name,
    epithet: c.epithet,
    classId: c.classId,
    elementId: c.elementId,
    rarity: "sp",
    hp: c.hp,
    atk: c.atk,
    intel: Math.max(10, c.atk - 4),
    def: c.def,
    spd: c.spd,
    skill1Name: c.s1[0],
    skill1Power: c.s1[1],
    skill1Desc: c.d1,
    skill1Element: c.s1[2],
    skill2Name: c.s2[0],
    skill2Power: c.s2[1],
    skill2Desc: c.d2,
    skill2Element: c.s2[2],
    abilityName: c.ab[0],
    abilityDesc: c.ab[1],
    subElementId: c.subElementId,
    appearance: {
      species: c.species,
      form: c.form,
      skin: c.skin,
      hairStyle: 0,
      hair: c.hair,
      primary: c.primary,
      secondary: c.secondary,
      accent: c.accent,
      headgear: "none",
      weapon: "none",
      back: c.back ?? "none",
      eye: "#20242e",
    },
    scene: c.scene,
  };
}

// サザンドラ【SSR】きょうぼうポケモン、ドラゴン・
// ダークネス、HP1010・こうげき44・すばやさ40。
// ふゆう: グラウンド無効 (megaChimechoGroundNullify)。
// りゅうのはどう260遠単30%恐怖、あくのはどう240遠単
// 30%すくみCT1 (zetsuOnHit / skillCooldownTurnsFor)。
export const HYDREIGON_NAMES = ["サザンドラ", "さざんどら", "Hydreigon"];
export function hydreigonCard(name: string): GeneratedCard {
  return fixed20261218("サザンドラ", {
    epithet: "きょうぼうポケモン", classId: "monster",
    elementId: "dragon", subElementId: "dark",
    hp: 1010, atk: 44, def: 36, spd: 40,
    form: "dragon", species: "hydreigon", back: "wings",
    skin: "#3a4a8a", hair: "#2a2a3a", primary: "#3a4a8a",
    secondary: "#8a2a5a", accent: "#c94f7a",
    s1: ["りゅうのはどう", 260, "dragon"],
    d1: "3つの頭から衝撃波を放って遠距離から相手1体を攻撃する。命中した相手に30%の確率で恐怖を付与する。",
    s2: ["あくのはどう", 240, "dark"],
    d2: "悪意に満ちたオーラを放って遠距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
    ab: ["ふゆう", "グラウンドタイプのわざのダメージを受けない。"],
    scene: { bgTop: "#2a1a4a", bgBottom: "#0d0820", pattern: "vortex", effect: "embers", effectColor: "#9a6aff" },
  });
}

// うちはイズナ【SSR】マダラの弟、ダークネス・ファイア、
// HP960・こうげき42・すばやさ46。万華鏡写輪眼:
// 30%回避 (rkEvadeChance)、回避時に相手こうげき-1
// (evade branches)。火遁・豪火球の術250遠単30%やけど、
// 須佐能乎130近全30%恐怖CT2。
export const IZUNA_NAMES = ["うちはイズナ", "イズナ", "うちはいずな", "Izuna Uchiha"];
export function izunaCard(name: string): GeneratedCard {
  return fixed20261218("うちはイズナ", {
    epithet: "マダラの弟", classId: "hero",
    elementId: "dark", subElementId: "fire",
    hp: 960, atk: 42, def: 32, spd: 46,
    form: "humanoid", species: "izuna",
    skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a2a4a",
    secondary: "#8a2a2a", accent: "#d92b3a",
    s1: ["火遁・豪火球の術", 250, "fire"],
    d1: "巨大な火の玉を放って遠距離から相手1体を攻撃する。命中した相手に30%の確率でやけどを付与する。",
    s2: ["須佐能乎", 130, "dark"],
    d2: "須佐能乎の腕で近距離の相手全員を薙ぎ払う。命中した相手に30%の確率で恐怖を付与する。使った後は2ターン使えない。",
    ab: ["万華鏡写輪眼", "攻撃を受けた時、30%の確率で回避する。回避した時、相手のこうげきを1段階低下させる。"],
    scene: { bgTop: "#3a0d1a", bgBottom: "#14050a", pattern: "rays", effect: "embers", effectColor: "#ff5a3c" },
  });
}

// 窪谷須亜蓮【SR】元ヤンキー、バトル・ブレイブ、
// HP920・こうげき38・すばやさ42。旧カード
// (species kuboyasu) を仕様・絵とも上書き。
// 元ヤンキー: HP50%以下で与ダメ25%アップ
// (rikyuDamageMult)。喧嘩パンチ240近単30%すくみ、
// 威圧120近全ダークネス30%恐怖CT1。
export const KUBOYASU2026_NAMES = ["窪谷須亜蓮", "窪谷須", "亜蓮", "くぼやすあれん", "Aren Kuboyasu", "Kuboyasu"];
export function kuboyasu2026Card(name: string): GeneratedCard {
  return fixed20261218("窪谷須亜蓮", {
    epithet: "元ヤンキー", classId: "hero",
    elementId: "battle", subElementId: "brave",
    hp: 920, atk: 38, def: 34, spd: 42,
    form: "humanoid", species: "kuboyasu",
    skin: "#f2c79b", hair: "#5e2a8a", primary: "#2e7d32",
    secondary: "#ffffff", accent: "#c0c8d4",
    s1: ["喧嘩パンチ", 240, "battle"],
    d1: "鍛え抜かれた拳を叩き込んで近距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。",
    s2: ["威圧", 120, "dark"],
    d2: "鋭い眼光で近距離の相手全員を睨みつける。命中した相手に30%の確率で恐怖を付与する。使った後は1ターン使えない。",
    ab: ["元ヤンキー", "HP50%以下の時、与ダメが25%アップする。"],
    scene: { bgTop: "#1a3a2a", bgBottom: "#08140d", pattern: "rays", effect: "sparks", effectColor: "#7aff9a" },
  });
}

// シュバルゴ【SR】きしポケモン、メタル・リーフ、
// HP930・こうげき39・すばやさ28、背景セッカシティ。
// シェルアーマー: クリティカルを受けない (calcDamage)、
// 被ダメ15%軽減 (rikyuDamageMult)。メガホーン250近単
// リーフ30%能力上昇解除、アイアンヘッド240近単
// メタル30%すくみCT1。
export const ESCAVALIER_NAMES = ["シュバルゴ", "しゅばるご", "Escavalier"];
export function escavalierCard(name: string): GeneratedCard {
  return fixed20261218("シュバルゴ", {
    epithet: "きしポケモン", classId: "monster",
    elementId: "metal", subElementId: "leaf",
    hp: 930, atk: 39, def: 42, spd: 28,
    form: "golem", species: "escavalier",
    skin: "#c0c8d4", hair: "#e86a2a", primary: "#8a94a4",
    secondary: "#c94f2a", accent: "#e8c83a",
    s1: ["メガホーン", 250, "leaf"],
    d1: "硬い角を突き刺して近距離から相手1体を攻撃する。命中した相手の能力上昇を30%の確率で解除する。",
    s2: ["アイアンヘッド", 240, "metal"],
    d2: "鋼の頭で突進して近距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
    ab: ["シェルアーマー", "クリティカルを受けない。被ダメを15%軽減する。"],
    scene: { bgTop: "#cfe8f7", bgBottom: "#7ab8d9", pattern: "waves", effect: "snow", effectColor: "#ffffff" },
  });
}

// ワナイダー【R】わなポケモン、リーフ・クリーピー、
// HP830・こうげき29・すばやさ34。はりこみ: 最初の
// 攻撃は必ず先制し与ダメ20%アップ (priorityOf /
// rikyuDamageMult / zetsuOnHit)。とびかかる190近単
// リーフ30%すばやさ-1、糸を吐く100遠全リーフ
// 30%拘束CT1。
export const SPIDOPS_NAMES = ["ワナイダー", "わないだー", "Spidops"];
export function spidopsCard(name: string): GeneratedCard {
  return fixed20261218("ワナイダー", {
    epithet: "わなポケモン", classId: "monster",
    elementId: "leaf", subElementId: "creepy",
    hp: 830, atk: 29, def: 30, spd: 34,
    form: "beast", species: "spidops",
    skin: "#5a7a3a", hair: "#2a3a1a", primary: "#5a7a3a",
    secondary: "#e8e0c8", accent: "#c94f2a",
    s1: ["とびかかる", 190, "leaf"],
    d1: "糸の罠から飛びかかって近距離から相手1体を攻撃する。命中した相手のすばやさを30%の確率で1段階低下させる。",
    s2: ["糸を吐く", 100, "leaf"],
    d2: "粘る糸を相手全員に絡ませて遠距離から攻撃する。命中した相手に30%の確率で拘束を付与する。使った後は1ターン使えない。",
    ab: ["はりこみ", "バトル開始後、最初に攻撃する時、必ず相手より先に行動でき、与ダメが20%アップする。"],
    scene: { bgTop: "#1a3a1a", bgBottom: "#081408", pattern: "vortex", effect: "sparks", effectColor: "#b8e87a" },
  });
}

// ソウブレイズ【SSR】ひのけんポケモン、ファイア・
// ホラー、HP950・こうげき41・すばやさ40。旧定義
// (species ceruledge) を仕様・絵とも上書き。
// もらいび: ファイア無効+こうげき+1
// (ceruledgeFlashFire)。むねんのつるぎ240近単
// 与ダメ20%回復、かげうち220近単ホラー先制CT1。
export const CERULEDGE2026_NAMES = ["ソウブレイズ", "そうぶれいず", "Ceruledge"];
export function ceruledge2026Card(name: string): GeneratedCard {
  return fixed20261218("ソウブレイズ", {
    epithet: "ひのけんポケモン", classId: "monster",
    elementId: "fire", subElementId: "horror",
    hp: 950, atk: 41, def: 32, spd: 40,
    form: "humanoid", species: "ceruledge",
    skin: "#5e35b1", hair: "#4fc3f7", primary: "#5e35b1",
    secondary: "#4fc3f7", accent: "#ff7a3c",
    s1: ["むねんのつるぎ", 240, "fire"],
    d1: "怨念の炎を纏った剣で近距離から相手1体を斬る。命中した時、与えたダメージの20%分HPを回復する。",
    s2: ["かげうち", 220, "horror"],
    d2: "影に潜んで相手の背後から近距離で斬る。必ず相手より先に行動できる。使った後は1ターン使えない。",
    ab: ["もらいび", "ファイアの攻撃を受けた時、ダメージを受けずにこうげきを1段階上昇する。"],
    scene: { bgTop: "#571f06", bgBottom: "#1c0802", pattern: "vortex", effect: "embers", effectColor: "#ffb74d" },
  });
}

// ハラバリー【SR】でんきカエルポケモン、エレキ・
// ウォータ、HP920・こうげき36・すばやさ28。
// でんきにかえる: 攻撃を受けた時こうげき+1
// (zetsuOnHit)。10まんボルト240遠単30%麻痺、
// アシッドボム220遠単クリーピー30%こうげき-1 CT1。
export const BELLIBOLT_NAMES = ["ハラバリー", "はらばりー", "Bellibolt"];
export function belliboltCard(name: string): GeneratedCard {
  return fixed20261218("ハラバリー", {
    epithet: "でんきカエルポケモン", classId: "monster",
    elementId: "thunder", subElementId: "water",
    hp: 920, atk: 36, def: 34, spd: 28,
    form: "slime", species: "bellibolt",
    skin: "#2a9a8a", hair: "#e8c83a", primary: "#2a9a8a",
    secondary: "#e8a83a", accent: "#f4e04a",
    s1: ["10まんボルト", 240, "thunder"],
    d1: "強い電撃を浴びせて遠距離から相手1体を攻撃する。命中した相手に30%の確率で麻痺を付与する。",
    s2: ["アシッドボム", 220, "creepy"],
    d2: "酸の液体を投げつけて遠距離から相手1体を攻撃する。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    ab: ["でんきにかえる", "攻撃を受けた時、こうげきを1段階上昇する。"],
    scene: { bgTop: "#0d2a3a", bgBottom: "#05141c", pattern: "waves", effect: "sparks", effectColor: "#ffe94a" },
  });
}

// 布団ちゃん【SR】魔神、ノーン・フェイカー、HP850・
// こうげき31・すばやさ34。旧カード (species futon、
// 支配の魔神・HP170) を仕様・絵とも上書き。
// てめぇじゃできない大ノンデリ: 攻撃命中時30%恐怖
// (zetsuOnHit)。講釈ハリケーン200遠単ウィンド30%幻、
// わ、ざと-遠全ノーン相手全体30%興奮CT1
// (useWazato)。
export const FUTON2026_NAMES = ["布団ちゃん", "ふとんちゃん", "Futon-chan"];
export function futon2026Card(name: string): GeneratedCard {
  return fixed20261218("布団ちゃん", {
    epithet: "魔神", classId: "hero",
    elementId: "normal", subElementId: "faker",
    hp: 850, atk: 31, def: 30, spd: 34,
    form: "humanoid", species: "futon2026",
    skin: "#f0c8a0", hair: "#1a1a22", primary: "#9aa0a8",
    secondary: "#e8e0d0", accent: "#c94f7a",
    s1: ["講釈ハリケーン", 200, "wind"],
    d1: "誰も求めていない講釈をまくし立てて遠距離から相手1体を攻撃する。命中した相手に30%の確率で幻を付与する。",
    s2: ["わ、ざと", 0, "normal"],
    d2: "わざとらしく相手全員の気を引く。相手全体に30%の確率で興奮を付与する。使った後は1ターン使えない。",
    ab: ["てめぇじゃできない大ノンデリ", "攻撃が命中した時、30%の確率で相手に恐怖を付与する。"],
    scene: { bgTop: "#f2e6d0", bgBottom: "#c9b18a", pattern: "waves", effect: "motes", effectColor: "#ffffff" },
  });
}

// フィンクス＝マグカブ【SSR】幻影旅団、ブレイブ
// (バトルはすべてブレイブに統一)、HP1000・
// こうげき44・すばやさ38。廻天: ターンごとに
// わざ1威力+20 (最大+60、battle.tsx)。廻天240近単
// ブレイブ30%すくみ、旅団の拳130近全ブレイブ
// 30%こうげき-1 CT2。
export const PHINKS_NAMES = ["フィンクス", "フィンクス＝マグカブ", "ふぃんくす", "Phinks", "Phinks Magcub"];
export function phinksCard(name: string): GeneratedCard {
  return fixed20261218("フィンクス＝マグカブ", {
    epithet: "幻影旅団", classId: "hero",
    elementId: "brave", subElementId: null,
    hp: 1000, atk: 44, def: 36, spd: 38,
    form: "humanoid", species: "phinks",
    skin: "#e8b08a", hair: "#d9b23a", primary: "#e8e4da",
    secondary: "#7a8a4a", accent: "#f5821f",
    s1: ["廻天（リッパー・サイクロトロン）", 240, "brave"],
    d1: "腕を回してオーラを溜め、拳を叩き込んで近距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。",
    s2: ["旅団の拳", 130, "brave"],
    d2: "力任せに近距離の相手全員を薙ぎ払う。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    ab: ["廻天（リッパー・サイクロトロン）", "ターンが進むごとに、わざ1の威力が20アップする（最大60まで）。"],
    scene: { bgTop: "#4a1408", bgBottom: "#180602", pattern: "rays", effect: "embers", effectColor: "#ffb74d" },
  });
}

// プロンプト・アージェンタム【SR】王子の親友、
// メタル・ラブリー、HP880・こうげき35・すばやさ44。
// スナップショット: 攻撃命中時30%すばやさ+1
// (zetsuOnHit)。ペネトレイト240遠単メタル
// 30%すばやさ-1、スターシェル120遠全メタル30%幻CT1。
export const PROMPTO_NAMES = ["プロンプト", "プロンプト・アージェンタム", "ぷろんぷと", "Prompto", "Prompto Argentum"];
export function promptoCard(name: string): GeneratedCard {
  return fixed20261218("プロンプト・アージェンタム", {
    epithet: "王子の親友", classId: "hero",
    elementId: "metal", subElementId: "lovely",
    hp: 880, atk: 35, def: 30, spd: 44,
    form: "humanoid", species: "prompto",
    skin: "#f2c79b", hair: "#f4d24a", primary: "#4a5a3a",
    secondary: "#2a2a2a", accent: "#e8c83a",
    s1: ["ペネトレイト", 240, "metal"],
    d1: "銃で素早く撃ち抜いて遠距離から相手1体を攻撃する。命中した相手のすばやさを30%の確率で1段階低下させる。",
    s2: ["スターシェル", 120, "metal"],
    d2: "閃光弾を撃ち込んで遠距離から相手全員を攻撃する。命中した相手に30%の確率で幻を付与する。使った後は1ターン使えない。",
    ab: ["スナップショット", "攻撃が命中した時、30%の確率で自身のすばやさを1段階上昇する。"],
    scene: { bgTop: "#7ac7f0", bgBottom: "#3a7ab8", pattern: "rays", effect: "sparks", effectColor: "#ffffff" },
  });
}

// ゲンスルー【SSR】爆弾魔、ファイア・フェイカー、
// HP960・こうげき42・すばやさ40。旧カード
// (species genthru) を仕様・絵とも上書き。
// 命の音（リト・ル・フラワー）: 攻撃命中時30%爆弾
// (3ターン後威力150、battle.tsx genthruBomb)。
// リト・ル・フラワー260近単ファイア30%やけど、
// カウントダウン-遠単ファイア拘束+3ターン後威力250
// CT3 (useCountdown)。爆弾UI・リミットゲージ表示。
export const GENTHRU2026_NAMES = ["ゲンスルー", "げんするー", "Genthru"];
export function genthru2026Card(name: string): GeneratedCard {
  return fixed20261218("ゲンスルー", {
    epithet: "爆弾魔", classId: "hero",
    elementId: "fire", subElementId: "faker",
    hp: 960, atk: 42, def: 34, spd: 40,
    form: "humanoid", species: "genthru",
    skin: "#f0c8a0", hair: "#e8c83a", primary: "#e8e0c8",
    secondary: "#2a7ab8", accent: "#f5821f",
    s1: ["リト・ル・フラワー", 260, "fire"],
    d1: "手のひらの火薬を爆発させて近距離から相手1体を攻撃する。命中した相手に30%の確率でやけどを付与する。",
    s2: ["カウントダウン", 0, "fire"],
    d2: "相手に爆弾を付け、解除条件を告げる。相手に拘束を付与し、3ターン後に威力250のダメージを与える。使った後は3ターン使えない。",
    ab: ["命の音（リト・ル・フラワー）", "攻撃が命中した時、30%の確率で相手に爆弾を付ける。爆弾は3ターン後に爆発し、威力150のダメージを与える。"],
    scene: { bgTop: "#4a0d1a", bgBottom: "#18050a", pattern: "rays", effect: "embers", effectColor: "#ff7a3c" },
  });
}

// クロロ＝ルシルフル【UR】幻影旅団団長、
// ダークネス・フェイカー、HP1040・こうげき47・
// すばやさ44。旧カード (species chrollo) を仕様・絵
// とも上書き。盗賊の極意（スキルハンター）: 攻撃
// 命中時30%相手アビリティを盗み試合中自分のものに
// する、変身系は盗んでも発動できない
// (battle.tsx chrolloSteal)。盗賊の極意260近単
// ダークネス30%封印、栞のテーマ140遠全ダークネス
// 30%恐怖CT2。
export const CHROLLO2026_NAMES = ["クロロ＝ルシルフル", "クロロ・ルシルフル", "クロロ", "くろろ", "Chrollo", "Chrollo Lucilfer"];
export function chrollo2026Card(name: string): GeneratedCard {
  return fixed20261218("クロロ＝ルシルフル", {
    epithet: "幻影旅団団長", classId: "hero",
    elementId: "dark", subElementId: "faker",
    hp: 1040, atk: 47, def: 36, spd: 44,
    form: "humanoid", species: "chrollo",
    skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a1a5e",
    secondary: "#e8e4f4", accent: "#c9a227",
    s1: ["盗賊の極意（スキルハンター）", 260, "dark"],
    d1: "本に能力を盗み取って近距離から相手1体を攻撃する。命中した相手に30%の確率で封印を付与する。",
    s2: ["栞のテーマ", 140, "dark"],
    d2: "盗んだ能力を組み合わせて遠距離から相手全員を攻撃する。命中した相手に30%の確率で恐怖を付与する。使った後は2ターン使えない。",
    ab: ["盗賊の極意（スキルハンター）", "攻撃が命中した時、30%の確率で相手のアビリティを盗み、試合中自分のものにする。変身系のアビリティは盗んでも発動できない。"],
    scene: { bgTop: "#241040", bgBottom: "#0a0518", pattern: "vortex", effect: "motes", effectColor: "#b39ddb" },
  });
}

// シトロン【SR】ミアレジムリーダー、エレキ・メタル、
// HP890・こうげき36・すばやさ36。シトロニックギア:
// ターン終了時30%で味方全体を最大HPの3%回復
// (applyGenericTurnEndRegen)。かみなり250遠単エレキ
// 30%麻痺、じしん120近全グラウンド30%すばやさ-1 CT1
// (zetsuOnHit / skillCooldownTurnsFor)。
export const CITRON_NAMES = ["シトロン", "しとろん", "Citron", "Clemont"];
export function citronCard(name: string): GeneratedCard {
  return fixed20261218("シトロン", {
    epithet: "ミアレジムリーダー", classId: "hero",
    elementId: "thunder", subElementId: "metal",
    hp: 890, atk: 36, def: 32, spd: 36,
    form: "humanoid", species: "citron",
    skin: "#f6cfa5", hair: "#f7d94c", primary: "#3a6fd8",
    secondary: "#f7d94c", accent: "#ffe94a",
    s1: ["かみなり", 250, "thunder"],
    d1: "レントラーを繰り出し、雷を落として遠距離から相手1体を攻撃する。命中した相手に30%の確率で麻痺を付与する。",
    s2: ["じしん", 120, "earth"],
    d2: "ホルードを繰り出し、大地を揺らして近距離から相手全員を攻撃する。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    ab: ["シトロニックギア", "ターン終了時、30%の確率で味方全体のHPを最大HPの3%回復する。"],
    scene: { bgTop: "#0d2a4a", bgBottom: "#06182e", pattern: "waves", effect: "sparks", effectColor: "#ffe94a" },
  });
}

// ゾロアーク【SSR】ばけぎつねポケモン、ダークネス・
// フェイカー、HP960・こうげき43・すばやさ46。
// イリュージョン: バトル開始後、攻撃を受けるまで
// 自分のコレクション内ランダム別カードの姿になる
// (battle.tsx illusionDisguise、能力はそのまま)。
// ナイトバースト260遠単ダークネス30%恐怖、
// シャドークロー240近単ホラー30%クリティカルCT1
// (zetsuOnHit / calcDamage / skillCooldownTurnsFor)。
export const ZOROARK2026_NAMES = ["ゾロアーク", "ぞろあーく", "Zoroark"];
export function zoroark2026Card(name: string): GeneratedCard {
  return fixed20261218("ゾロアーク", {
    epithet: "ばけぎつねポケモン", classId: "monster",
    elementId: "dark", subElementId: "faker",
    hp: 960, atk: 43, def: 34, spd: 46,
    form: "beast", species: "zoroark2026",
    skin: "#5a3a4a", hair: "#c81e3a", primary: "#2a2a3a",
    secondary: "#c81e3a", accent: "#3ad8d8",
    s1: ["ナイトバースト", 260, "dark"],
    d1: "闇の衝撃波を放って遠距離から相手1体を攻撃する。命中した相手に30%の確率で恐怖を付与する。",
    s2: ["シャドークロー", 240, "horror"],
    d2: "影の爪で切り裂いて近距離から相手1体を攻撃する。30%の確率でクリティカルになる。使った後は1ターン使えない。",
    ab: ["イリュージョン", "バトル開始後、攻撃を受けるまで自分のコレクション内のランダムな別のカードに姿を変える。見た目だけ変わるので、能力はそのまま。"],
    scene: { bgTop: "#27124d", bgBottom: "#090514", pattern: "vortex", effect: "motes", effectColor: "#c81e3a" },
  });
}
