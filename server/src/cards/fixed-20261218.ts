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
    rarity: "ultra",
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
    elementId: "brave", subElementId: "brave",
    hp: 920, atk: 38, def: 34, spd: 42,
    form: "humanoid", species: "kuboyasu",
    skin: "#f2c79b", hair: "#5e2a8a", primary: "#2e7d32",
    secondary: "#ffffff", accent: "#c0c8d4",
    s1: ["喧嘩パンチ", 240, "brave"],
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
export const PHINKS_NAMES = ["フィンクス", "フィンクス＝マグカブ", "フィンクス・マグカブ", "ふぃんくす", "Phinks", "Phinks Magcub"];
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

// ---- 未反映21枚の反映 (2026-12-18 15:54) ----
// ムク【SR】シャンデラ使い、ホラー・ファイア、HP880。
export const MUKU2026_NAMES = ["ムク", "むく", "Muku"];
export function muku2026Card(name: string): GeneratedCard {
  return fixed20261218("ムク", {
    epithet: "シャンデラ使い", classId: "hero",
    elementId: "horror", subElementId: "fire",
    hp: 880, atk: 36, def: 30, spd: 38,
    form: "humanoid", species: "muku2026",
    skin: "#f6cfa5", hair: "#7a4a8a", primary: "#3a2a5e",
    secondary: "#e8e4f4", accent: "#b18cff",
    s1: ["シャドーボール", 240, "horror"],
    d1: "シャンデラを繰り出し、影の球を放って遠距離から相手1体を攻撃する。命中した相手のこうげきを30%の確率で1段階低下させる。",
    s2: ["かえんほうしゃ", 220, "fire"],
    d2: "シャンデラを繰り出し、炎を放って遠距離から相手1体を攻撃する。命中した相手に30%の確率でやけどを付与する。使った後は1ターン使えない。",
    ab: ["ジャスティス", "攻撃が命中した時、20%の確率で相手にやけどを付与する。"],
    scene: { bgTop: "#241040", bgBottom: "#0a0518", pattern: "vortex", effect: "embers", effectColor: "#b18cff" },
  });
}
// メガミミロップ【SSR】(仕様未着のためミミロップ既存
// 仕様をメガ化した暫定) ノーン・ブレイブ、HP980。
export const MEGALOPUNNY_NAMES = ["メガミミロップ", "めがみみろっぷ", "Mega Lopunny"];
export function megalopunnyCard(name: string): GeneratedCard {
  return fixed20261218("メガミミロップ", {
    epithet: "月下の淑女兎", classId: "monster",
    elementId: "normal", subElementId: "brave",
    hp: 980, atk: 43, def: 32, spd: 48,
    form: "humanoid", species: "megalopunny",
    skin: "#a87c48", hair: "#7a5626", primary: "#7a5626",
    secondary: "#f2e4cc", accent: "#e8c85a",
    s1: ["とびひざげり", 260, "brave"],
    d1: "跳び上がって膝を叩き込み、近距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。",
    s2: ["でんこうせっか", 220, "normal"],
    d2: "目にも止まらぬ速さで近距離から相手1体を攻撃する。必ず相手より先に行動できる。使った後は1ターン使えない。",
    ab: ["きもったま", "攻撃が命中した時、30%の確率で自身のすばやさを1段階上昇する。"],
    scene: { bgTop: "#2b3040", bgBottom: "#0c0f16", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" },
  });
}
// ゾロアーク（ヒスイのすがた）【SSR】ばけぎつね
// ポケモン、ホラー・ノーン、HP970、背景雪原。
export const HISUIZOROARK_NAMES = ["ゾロアーク（ヒスイのすがた）", "ヒスイゾロアーク", "ひすいぞろあーく", "Hisuian Zoroark"];
export function hisuizoroarkCard(name: string): GeneratedCard {
  return fixed20261218("ゾロアーク（ヒスイのすがた）", {
    epithet: "ばけぎつねポケモン", classId: "monster",
    elementId: "horror", subElementId: "normal",
    hp: 970, atk: 43, def: 32, spd: 46,
    form: "beast", species: "hisuizoroark",
    skin: "#e8e4da", hair: "#c81e3a", primary: "#e8e4da",
    secondary: "#8a94a4", accent: "#c81e3a",
    s1: ["ひゃっきやこう", 260, "horror"],
    d1: "怨念の行列を呼び出して遠距離から相手1体を攻撃する。命中した相手に30%の確率で恐怖を付与する。",
    s2: ["シャドークロー", 240, "horror"],
    d2: "影の爪で切り裂いて近距離から相手1体を攻撃する。30%の確率でクリティカルになる。使った後は1ターン使えない。",
    ab: ["イリュージョン", "バトル開始後、攻撃を受けるまで自分のコレクション内のランダムな別のカードに姿を変える。見た目だけ変わるので、能力はそのまま。"],
    scene: { bgTop: "#cfe8f7", bgBottom: "#7ab8d9", pattern: "waves", effect: "snow", effectColor: "#ffffff" },
  });
}
// ドドゲザン【SR】刃の覇王、ダークネス・メタル、
// HP960、背景戦国の原。仕様は既存のまま+生成絵。
export const KINGAMBIT2026_NAMES = ["ドドゲザン", "どどげざん", "Kingambit"];
export function kingambit2026Card(name: string): GeneratedCard {
  return fixed20261218("ドドゲザン", {
    epithet: "刃の覇王", classId: "monster",
    elementId: "dark", subElementId: "metal",
    hp: 960, atk: 36, def: 40, spd: 18,
    form: "humanoid", species: "kingambit",
    skin: "#6a2a3a", hair: "#2e3440", primary: "#6a2a3a",
    secondary: "#2e3440", accent: "#c9a227",
    s1: ["ドゲザン", 240, "dark"],
    d1: "頭の刃を振り下ろして近距離から相手1体を斬る。命中した相手に30%の確率ですくみを付与する。",
    s2: ["アイアンヘッド", 230, "metal"],
    d2: "鋼の頭で突進して近距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
    ab: ["そうだいしょう", "自分が最後の1枚になると、こうげきが2倍になる。"],
    scene: { bgTop: "#f7d9a0", bgBottom: "#b87a3a", pattern: "rays", effect: "embers", effectColor: "#ffb74d" },
  });
}
// アーデン・イズニア【UR】帝国宰相、ダークネス・
// フェイカー、HP1070。
export const ARDYN_NAMES = ["アーデン・イズニア", "アーデンイズニア", "あーでんいずにあ", "アーデン＝イズニア", "アーデン", "あーでん", "Ardyn", "Ardyn Izunia"];
export function ardynCard(name: string): GeneratedCard {
  return fixed20261218("アーデン・イズニア", {
    epithet: "帝国宰相", classId: "hero",
    elementId: "dark", subElementId: "faker",
    hp: 1070, atk: 48, def: 36, spd: 42,
    form: "humanoid", species: "ardyn",
    skin: "#f0c8a0", hair: "#8a2a3a", primary: "#2a2a3a",
    secondary: "#e8e4da", accent: "#c9a227",
    s1: ["闇の力（やみのちから）", 280, "dark"],
    d1: "闇の力を纏って近距離から相手1体を斬りつける。命中した相手の能力上昇を解除する。使った後は1ターン使えない。",
    s2: ["星の病（ほしのやまい）", 150, "dark"],
    d2: "闇を広げて遠距離から相手全員を蝕む。命中した相手に30%の確率で呪いを付与する。使った後は3ターン使えない。",
    ab: ["シガイの力（シガイのちから）", "攻撃を受けた時、30%の確率で相手に呪いを付与する。HP50%以下では与ダメが20%アップする。"],
    scene: { bgTop: "#241040", bgBottom: "#0a0518", pattern: "vortex", effect: "motes", effectColor: "#c81e3a" },
  });
}
// キルア＝ゾルディック【SR】暗殺一家の三男、
// エレキ・ブレイブ、HP900。神速（カンムル）で
// HP50%以下に神速形態へ変身 (game.ts killuaKannmuruForm)。
export const KILLUA2026_NAMES = ["キルア＝ゾルディック", "キルア・ゾルディック", "キルア", "きるあ", "Killua", "Killua Zoldyck"];
export function killua2026Card(name: string): GeneratedCard {
  return fixed20261218("キルア＝ゾルディック", {
    epithet: "暗殺一家の三男", classId: "hero",
    elementId: "thunder", subElementId: "brave",
    hp: 900, atk: 37, def: 30, spd: 48,
    form: "humanoid", species: "killua2026",
    skin: "#ffe0d0", hair: "#e8ecf2", primary: "#3a4a8a",
    secondary: "#e8ecf2", accent: "#7ad8f7",
    s1: ["雷掌（イズツシ）", 240, "thunder"],
    d1: "掌に電気を集めて近距離から相手1体を攻撃する。命中した相手に30%の確率で麻痺を付与する。",
    s2: ["落雷（ナルカミ）", 220, "thunder"],
    d2: "頭上から雷を落として遠距離から相手1体を攻撃する。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    ab: ["神速（カンムル）", "HP50%以下になると、神速形態に変身する。1回のみ。"],
    scene: { bgTop: "#0d2a4a", bgBottom: "#06182e", pattern: "rays", effect: "sparks", effectColor: "#7ad8f7" },
  });
}
// ヒソカ【SR】奇術師、フェイカー、HP165固定のまま。
export const HISOKA2026_NAMES = ["ヒソカ・モロウ", "ヒソカ", "ひそか", "Hisoka"];
export function hisoka2026Card(name: string): GeneratedCard {
  return fixed20261218("ヒソカ", {
    epithet: "奇術師", classId: "monster",
    elementId: "faker", subElementId: null,
    hp: 165, atk: 34, def: 24, spd: 33,
    form: "humanoid", species: "hisoka",
    skin: "#ffe0d0", hair: "#c03a2a", primary: "#ffffff",
    secondary: "#ffffff", accent: "#c81e3a",
    s1: ["バンジーガム", 270, "faker"],
    d1: "ゴムとオーラの性質を持つ念をまとう構え。攻撃を受けると、近・遠を問わずその敵に反撃ダメージを与える。",
    s2: ["トランプアサルト", 100, "faker"],
    d2: "念を込めたトランプを遠距離から敵全体へ投げつける。",
    ab: ["ドッキリテクスチャー", "攻撃してきた敵を1度だけ2ターンの間、幻状態にする。"],
    scene: { bgTop: "#3a0d2a", bgBottom: "#14050f", pattern: "vortex", effect: "sparkles", effectColor: "#c81e3a" },
  });
}
// ガメノデス【SR】岩の集合体、グラウンド・ウォータ、
// HP920。仕様は既存のまま+生成絵。
export const BARBARACLE2026_NAMES = ["ガメノデス", "がめのです", "Barbaracle"];
export function barbaracle2026Card(name: string): GeneratedCard {
  return fixed20261218("ガメノデス", {
    epithet: "岩の集合体", classId: "monster",
    elementId: "earth", subElementId: "water",
    hp: 920, atk: 32, def: 42, spd: 20,
    form: "golem", species: "barbaracle",
    skin: "#8a7a5c", hair: "#6a5a44", primary: "#9a8a6a",
    secondary: "#7a6a50", accent: "#f4e542",
    s1: ["シェルブレード", 200, "water"],
    d1: "貝の刃で近距離から相手1体を斬る。命中した相手のぼうぎょを30%の確率で1段階低下させる。",
    s2: ["ストーンエッジ", 210, "earth"],
    d2: "尖った岩を突き上げて近距離から相手1体を攻撃する。30%の確率でクリティカルになる。使った後は1ターン使えない。",
    ab: ["かたいツメ", "近距離わざの与ダメが20%アップする。"],
    scene: { bgTop: "#3d2c08", bgBottom: "#171004", pattern: "grid", effect: "motes", effectColor: "#d8b25c" },
  });
}
// シャンデラ【SR】魂を吊るす燭台、ホラー・ファイア、
// HP900、背景タワーオブヘブン内部。仕様は既存+生成絵。
export const CHANDELURE2026_NAMES = ["シャンデラ", "しゃんでら", "Chandelure"];
export function chandelure2026Card(name: string): GeneratedCard {
  return fixed20261218("シャンデラ", {
    epithet: "魂を吊るす燭台", classId: "monster",
    elementId: "horror", subElementId: "fire",
    hp: 900, atk: 36, def: 30, spd: 28,
    form: "ghost", species: "chandelure",
    skin: "#3a3a5a", hair: "#2e2438", primary: "#3a3a5a",
    secondary: "#2e2438", accent: "#b18cff",
    s1: ["オーバーヒート", 250, "fire"],
    d1: "燃え盛る炎を放って遠距離から相手1体を攻撃する。命中した相手に30%の確率でやけどを付与する。",
    s2: ["シャドーボール", 230, "horror"],
    d2: "影の球を放って遠距離から相手1体を攻撃する。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    ab: ["もらいび", "ファイアの攻撃を受けた時、ダメージを受けずにこうげきを1段階上昇する。"],
    scene: { bgTop: "#1e1038", bgBottom: "#07040f", pattern: "stars", effect: "motes", effectColor: "#8a6ac8" },
  });
}
// ピッピ【N】ようせいポケモン、ラブリー、HP800。
export const PIPPI2026_NAMES = ["ピッピ", "ぴっぴ", "Clefairy"];
export function pippi2026Card(name: string): GeneratedCard {
  return fixed20261218("ピッピ", {
    epithet: "ようせいポケモン", classId: "monster",
    elementId: "lovely", subElementId: null,
    hp: 800, atk: 24, def: 28, spd: 30,
    form: "beast", species: "pippi2026",
    skin: "#f7c8d8", hair: "#f7c8d8", primary: "#f7c8d8",
    secondary: "#ffffff", accent: "#c94f7a",
    s1: ["ゆびをふる", 180, "normal"],
    d1: "指を振って不思議な力を呼び、遠距離から相手1体を攻撃する。命中した相手に30%の確率で幻を付与する。",
    s2: ["つきのひかり", 150, "light"],
    d2: "月の光で味方1人のHPを150回復する単体回復。使った後は1ターン使えない。",
    ab: ["フレンドガード", "味方全体の被ダメを10%軽減する。"],
    scene: { bgTop: "#2b3040", bgBottom: "#0c0f16", pattern: "stars", effect: "sparkles", effectColor: "#f7c8d8" },
  });
}
// トドロクツキ【SSR】パラドックスポケモン、ドラゴン・
// ダークネス、HP1000、背景エリアゼロ。
export const ROARINGMOON2026_NAMES = ["トドロクツキ", "とどろくつき", "Roaring Moon"];
export function roaringmoon2026Card(name: string): GeneratedCard {
  return fixed20261218("トドロクツキ", {
    epithet: "パラドックスポケモン", classId: "monster",
    elementId: "dragon", subElementId: "dark",
    hp: 1000, atk: 45, def: 34, spd: 44,
    form: "dragon", species: "roaringmoon",
    skin: "#5e35b1", hair: "#ef5350", primary: "#5e35b1",
    secondary: "#ef5350", accent: "#4527a0",
    s1: ["ドラゴンクロー", 260, "dragon"],
    d1: "鋭い爪で近距離から相手1体を斬り裂く。命中した相手の能力上昇を30%の確率で解除する。",
    s2: ["あくのはどう", 240, "dark"],
    d2: "悪意に満ちたオーラを放って遠距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
    ab: ["こだいかっせい", "バトル開始時、こうげきを1段階上昇する。"],
    scene: { bgTop: "#2a1450", bgBottom: "#0c0618", pattern: "rays", effect: "embers", effectColor: "#9a7bff" },
  });
}
// チリ【SR】パルデア四天王、グラウンド・ブレイブ、HP900。
export const CHILI2026_NAMES = ["チリ", "ちり", "Rika"];
export function chili2026Card(name: string): GeneratedCard {
  return fixed20261218("チリ", {
    epithet: "パルデア四天王", classId: "hero",
    elementId: "earth", subElementId: "brave",
    hp: 900, atk: 37, def: 36, spd: 36,
    form: "humanoid", species: "chili2026",
    skin: "#f0c8a0", hair: "#2a7a4a", primary: "#3a3a3a",
    secondary: "#e8e4da", accent: "#7ac74a",
    s1: ["どくづき", 240, "creepy"],
    d1: "ドオーを繰り出し、毒の指で近距離から相手1体を突く。命中した相手に30%の確率で毒を付与する。",
    s2: ["じしん", 120, "earth"],
    d2: "ナマズンを繰り出し、大地を揺らして近距離から相手全員を攻撃する。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    ab: ["四天王の貫禄（してんのうのかんろく）", "被ダメを15%軽減する。"],
    scene: { bgTop: "#3d2c08", bgBottom: "#171004", pattern: "grid", effect: "motes", effectColor: "#d8b25c" },
  });
}
// フラダリ【SSR】フレア団ボス、ファイア・ダークネス、HP980。
export const FURADARI_NAMES = ["フラダリ", "ふらだり", "Lysandre"];
export function furadariCard(name: string): GeneratedCard {
  return fixed20261218("フラダリ", {
    epithet: "フレア団ボス", classId: "hero",
    elementId: "fire", subElementId: "dark",
    hp: 980, atk: 42, def: 34, spd: 38,
    form: "humanoid", species: "furadari",
    skin: "#f0c8a0", hair: "#c81e3a", primary: "#1a1a22",
    secondary: "#c81e3a", accent: "#f5821f",
    s1: ["ハイドロポンプ", 260, "water"],
    d1: "ギャラドスを繰り出し、水を勢いよく噴射して遠距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。",
    s2: ["ブレイブバード", 240, "wind"],
    d2: "ファイアローを繰り出し、炎を纏って近距離から相手1体に突進する。反動で最大HPの10%のダメージを受ける。使った後は1ターン使えない。",
    ab: ["美しい世界（うつくしいせかい）", "HP50%以下の時、与ダメが20%アップする。"],
    scene: { bgTop: "#4a0d1a", bgBottom: "#18050a", pattern: "rays", effect: "embers", effectColor: "#ff7a3c" },
  });
}
// ナンジャモ【SR】エレキ配信者、エレキ・ラブリー、HP880。
export const NANJAMO_NAMES = ["ナンジャモ", "なんじゃも", "Iono"];
export function nanjamoCard(name: string): GeneratedCard {
  return fixed20261218("ナンジャモ", {
    epithet: "エレキ配信者", classId: "hero",
    elementId: "thunder", subElementId: "lovely",
    hp: 880, atk: 34, def: 28, spd: 44,
    form: "humanoid", species: "nanjamo",
    skin: "#ffe0d0", hair: "#7ad8f7", primary: "#f7c8d8",
    secondary: "#7ad8f7", accent: "#ffe94a",
    s1: ["でんじほう", 240, "thunder"],
    d1: "ハラバリーを繰り出し、電磁砲を放って遠距離から相手1体を攻撃する。命中した相手に30%の確率で麻痺を付与する。",
    s2: ["エレキネット", 110, "thunder"],
    d2: "電気の網を広げて遠距離から相手全員を攻撃する。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    ab: ["エレキ配信（エレキはいしん）", "攻撃が命中した時、30%の確率で自身のすばやさを1段階上昇する。"],
    scene: { bgTop: "#0d2a4a", bgBottom: "#06182e", pattern: "waves", effect: "sparks", effectColor: "#ffe94a" },
  });
}
// マーシャドー【SSR】かげすみポケモン、ブレイブ・ホラー、
// HP980・こうげき44・すばやさ46 (player spec 2026-12-18)。
// テクニシャン: 威力200以下のわざ与ダメ20%アップ
// (genericDamageAdjust)。シャドースチール260近単ホラー:
// 命中相手の能力上昇を解除し自分の能力を同じだけ上昇。
// インファイト240近単ブレイブCT1: 命中後1ターン被ダメ
// 20%アップ (ぼうぎょ計算後の倍率)。
export const MARSHADOW2026_NAMES = ["マーシャドー", "まーしゃどー", "Marshadow"];
export function marshadow2026Card(name: string): GeneratedCard {
  return fixed20261218("マーシャドー", {
    epithet: "かげすみポケモン", classId: "monster",
    elementId: "brave", subElementId: "horror",
    hp: 980, atk: 44, def: 36, spd: 46,
    form: "ghost", species: "marshadow2026",
    skin: "#37474f", hair: "#66bb6a", primary: "#37474f",
    secondary: "#263238", accent: "#66bb6a",
    s1: ["シャドースチール", 260, "horror"],
    d1: "影の拳で近距離から相手1体を攻撃する。命中した相手の能力上昇を解除し、自分の能力を同じだけ上昇させる。",
    s2: ["インファイト", 240, "brave"],
    d2: "捨て身で近距離から相手1体に突っ込む。命中後、1ターンの間被ダメが20%アップする。使った後は1ターン使えない。",
    ab: ["テクニシャン", "威力200以下のわざの与ダメが20%アップする。"],
    scene: { bgTop: "#1a237e", bgBottom: "#050818", pattern: "rays", effect: "sparkles", effectColor: "#66bb6a" },
  });
}
// フェローチェ【SSR】うつろポケモン、リーフ・ブレイブ、
// HP940・こうげき45・すばやさ50 (player spec 2026-12-18)。
// ビーストブースト: 相手を倒した時すばやさ1段階上昇。
// とびひざげり270近単ブレイブ: 外れた時自身も最大HP
// 10%ダメージ。トリプルアクセル80×3近単アイスCT1:
// 命中時10%凍結。
export const PHEROMOSA2026_NAMES = ["フェローチェ", "ふぇろーちぇ", "Pheromosa"];
export function pheromosa2026Card(name: string): GeneratedCard {
  return fixed20261218("フェローチェ", {
    epithet: "うつろポケモン", classId: "monster",
    elementId: "leaf", subElementId: "brave",
    hp: 940, atk: 45, def: 28, spd: 50,
    form: "beast", species: "pheromosa2026", back: "wings",
    skin: "#eceff1", hair: "#f5f5f5", primary: "#f5f5f5",
    secondary: "#e0e0e0", accent: "#b39ddb",
    s1: ["とびひざげり", 270, "brave"],
    d1: "跳び上がって近距離から相手1体に膝蹴りを放つ。外れた時は自身も最大HPの10%のダメージを受ける。",
    s2: ["トリプルアクセル", 80, "ice"],
    d2: "氷を纏って近距離から相手1体を3回蹴り上げる。命中した相手に10%の確率で凍結を付与する。使った後は1ターン使えない。",
    ab: ["ビーストブースト", "相手を倒した時、すばやさが1段階上昇する。"],
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  });
}

// メルエム UR キメラアントの王、リーフ・ブレイブ
// (バトルはすべてブレイブに統一)、HP1090・
// こうげき49・すばやさ47。旧カード (species meruem)
// を仕様・絵とも上書き。王の資質（おうのししつ）:
// 相手を倒した時こうげき+1・最大HP10%回復
// (battle.tsx KO hooks)。尻尾の一撃280近単ブレイブ
// 能力上昇解除CT1、王のオーラ150遠全ホーリー
// 30%恐怖CT3 (zetsuOnHit)。
export const MERUEM2026_NAMES = ["メルエム", "めるえむ", "Meruem"];
export function meruem2026Card(name: string): GeneratedCard {
  return fixed20261218("メルエム", {
    epithet: "キメラアントの王", classId: "monster",
    elementId: "leaf", subElementId: "brave",
    hp: 1090, atk: 49, def: 38, spd: 47,
    form: "humanoid", species: "meruem",
    skin: "#9ab86a", hair: "#2e5a3a", primary: "#3a4a3a",
    secondary: "#5e35b1", accent: "#c9a227",
    s1: ["尻尾の一撃（しっぽのいちげき）", 280, "brave"],
    d1: "硬い尻尾を振り抜いて近距離から相手1体を攻撃する。命中した相手の能力上昇を解除する。使った後は1ターン使えない。",
    s2: ["王のオーラ（おうのオーラ）", 150, "light"],
    d2: "圧倒的なオーラを放って遠距離から相手全員を圧倒する。命中した相手に30%の確率で恐怖を付与する。使った後は3ターン使えない。",
    ab: ["王の資質（おうのししつ）", "相手を倒した時、こうげきを1段階上昇し、HPを最大HPの10%回復する。"],
    scene: { bgTop: "#1a2a1a", bgBottom: "#081208", pattern: "rays", effect: "motes", effectColor: "#b8e87a" },
  });
}

// ビスケット＝クルーガー【SR】魔法美容師、
// ラブリー・ブレイブ、HP900・こうげき36・すばやさ40。
// 真の姿（しんのすがた）: HP50%以下で真の姿へ変身
// 1回 (battle.tsx / game.ts biscuitTrueForm)。
// 魔法美容師（マジカルエステ）200単体回復・回復量は
// 威力と同じ・状態異常1つ解除 (useSuture)。
// パンチ240近単ブレイブ30%すくみCT1。
export const BISCUIT2026_NAMES = ["ビスケット＝クルーガー", "ビスケット・クルーガー", "ビスケ", "びすけ", "Biscuit Krueger", "Bisky"];
export function biscuit2026Card(name: string): GeneratedCard {
  return fixed20261218("ビスケット＝クルーガー", {
    epithet: "魔法美容師", classId: "hero",
    elementId: "lovely", subElementId: "brave",
    hp: 900, atk: 36, def: 30, spd: 40,
    form: "humanoid", species: "biscuit2026",
    skin: "#ffe0d0", hair: "#f6d94c", primary: "#8a1a3a",
    secondary: "#f2a0b5", accent: "#ff7ab8",
    s1: ["魔法美容師（マジカルエステ）", 200, "lovely"],
    d1: "念能力で味方1体の疲れを癒やす単体回復。回復量は威力と同じで、状態異常も1つ解除する。",
    s2: ["パンチ", 240, "brave"],
    d2: "見た目に反した重い拳を近距離から相手1体に叩き込む。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
    ab: ["真の姿（しんのすがた）", "HP50%以下になった時、真の姿に変身する。1試合に1回。"],
    scene: { bgTop: "#3a0d2a", bgBottom: "#14050f", pattern: "stars", effect: "sparkles", effectColor: "#ff7ab8" },
  });
}

// アイザック＝ネテロ UR ハンター協会会長、
// ホーリー・ブレイブ (バトルはすべてブレイブに統一)、
// HP1060・こうげき48・すばやさ46。旧カード
// (species netero) を仕様・絵とも上書き。
// 百式観音（ひゃくしきかんのん）: 攻撃を受けた時
// 30%で威力120反撃 (zetsuOnHit)。
// 百式観音・壱乃掌280近単ホーリー30%すくみCT1、
// 百式観音・零の掌150遠全ホーリー能力上昇解除CT3。
export const NETERO2026_NAMES = ["アイザック＝ネテロ", "アイザック・ネテロ", "アイザックネテロ", "あいざっくねてろ", "ネテロ", "ねてろ", "ネテロ会長", "Netero", "Isaac Netero"];
export function netero2026Card(name: string): GeneratedCard {
  return fixed20261218("アイザック＝ネテロ", {
    epithet: "ハンター協会会長", classId: "hero",
    elementId: "light", subElementId: "brave",
    hp: 1060, atk: 48, def: 38, spd: 46,
    form: "humanoid", species: "netero",
    skin: "#f2c79b", hair: "#e8e2d0", primary: "#2456a8",
    secondary: "#ffffff", accent: "#e94a6a",
    s1: ["百式観音・壱乃掌（ひゃくしきかんのん・いちのて）", 280, "light"],
    d1: "観音像の掌で近距離から相手1体を打つ。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
    s2: ["百式観音・零の掌（ひゃくしきかんのん・ゼロのて）", 150, "light"],
    d2: "観音像の全ての掌で遠距離から相手全員を打つ。命中した相手の能力上昇を解除する。使った後は3ターン使えない。",
    ab: ["百式観音（ひゃくしきかんのん）", "攻撃を受けた時、30%の確率で威力120の反撃をする。"],
    scene: { bgTop: "#2a2410", bgBottom: "#0d0a04", pattern: "rays", effect: "sparkles", effectColor: "#f4c92f" },
  });
}

// モラウ＝マッカーナーシ【SSR】海洋ハンター、
// ウィンド・ウォータ、HP1010・こうげき43・
// すばやさ36。旧カード (species morau) を仕様・絵とも
// 上書き。紫煙機兵隊（ディープパープル）: ターン終了時
// 30%で相手1体に拘束 (battle.tsx turn-end hooks)。
// 煙の兵隊260近単ウィンド30%幻 (zetsuOnHit)、
// スモーキージャイル-遠全ウィンド相手全体30%拘束CT2
// (useSmokyJail)。
export const MORAU2026_NAMES = ["モラウ＝マッカーナーシ", "モラウ・マッカーナーシ", "モラウマッカーナーシ", "モラウ", "もらう", "Morel"];
export function morau2026Card(name: string): GeneratedCard {
  return fixed20261218("モラウ＝マッカーナーシ", {
    epithet: "海洋ハンター", classId: "hero",
    elementId: "wind", subElementId: "water",
    hp: 1010, atk: 43, def: 40, spd: 36,
    form: "humanoid", species: "morau",
    skin: "#c98a5e", hair: "#cfd8dc", primary: "#546e7a",
    secondary: "#263238", accent: "#b388ff",
    s1: ["煙の兵隊（けむりのへいたい）", 260, "wind"],
    d1: "煙で作った兵隊に攻撃させて近距離から相手1体を攻撃する。命中した相手に30%の確率で幻を付与する。",
    s2: ["スモーキージャイル", 0, "wind"],
    d2: "煙の檻で相手全員を閉じ込める。相手全体に30%の確率で拘束を付与する。使った後は2ターン使えない。",
    ab: ["紫煙機兵隊（ディープパープル）", "ターン終了時、30%の確率で相手1体に拘束を付与する。"],
    scene: { bgTop: "#311b5e", bgBottom: "#120826", pattern: "waves", effect: "motes", effectColor: "#b388ff" },
  });
}

// ゼノ＝ゾルディック【UR】暗殺一家の前当主、ドラゴン・
// ダークネス、HP1000・こうげき44・すばやさ42
// (player spec 2026-12-18)。旧カード (species zenohxh)
// を仕様・絵とも上書き。変化系の念: 命中時30%で
// すばやさ+1。龍頭戯画270遠単ドラゴン30%拘束、
// 龍星群140遠全ドラゴン30%すばやさ-1 CT2。
export const ZENO2026_NAMES = ["ゼノ＝ゾルディック", "ゼノ・ゾルディック", "ゼノゾルディック", "ゼノ", "ぜの", "ぜのぞるでぃっく", "Zeno Zoldyck"];
export function zeno2026Card(name: string): GeneratedCard {
  return fixed20261218("ゼノ＝ゾルディック", {
    epithet: "暗殺一家の前当主", classId: "hero",
    elementId: "dragon", subElementId: "dark",
    hp: 1000, atk: 44, def: 34, spd: 42,
    form: "humanoid", species: "zenohxh",
    skin: "#f2c79b", hair: "#e8e2d0", primary: "#3a4a2a",
    secondary: "#8a6a4a", accent: "#c9a227",
    s1: ["龍頭戯画（ドラゴンヘッド）", 270, "dragon"],
    d1: "龍の形のオーラを放って遠距離から相手1体を攻撃する。命中した相手に30%の確率で拘束を付与する。",
    s2: ["龍星群（ドラゴンダイブ）", 140, "dragon"],
    d2: "無数の龍の矢を降らせて遠距離から相手全員を攻撃する。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    ab: ["変化系の念（へんかけいのねん）", "攻撃が命中した時、30%の確率で自身のすばやさを1段階上昇する。"],
    scene: { bgTop: "#2a1a3a", bgBottom: "#0d0618", pattern: "rays", effect: "embers", effectColor: "#b89aff" },
  });
}
// シルバ＝ゾルディック【UR】暗殺一家の当主、ダークネス・
// ブレイブ、HP1020・こうげき45・すばやさ40
// (player spec 2026-12-18)。旧カード (species silva)
// を仕様・絵とも上書き。暗殺者: 命中時30%クリティカル
// (calcDamage)。念弾270遠単ダークネス30%恐怖、
// オーラ爆発140遠全ダークネス30%こうげき-1 CT2。
export const SILVA2026_NAMES = ["シルバ＝ゾルディック", "シルバ・ゾルディック", "シルバゾルディック", "シルバ", "しるば", "しるばぞるでぃっく", "Silva Zoldyck", "Silva"];
export function silva2026Card(name: string): GeneratedCard {
  return fixed20261218("シルバ＝ゾルディック", {
    epithet: "暗殺一家の当主", classId: "hero",
    elementId: "dark", subElementId: "brave",
    hp: 1020, atk: 45, def: 36, spd: 40,
    form: "humanoid", species: "silva",
    skin: "#f2c79b", hair: "#e8ecf2", primary: "#2a2a3a",
    secondary: "#5a3a6a", accent: "#9a6aff",
    s1: ["念弾（ねんだん）", 270, "dark"],
    d1: "念の弾を放って遠距離から相手1体を攻撃する。命中した相手に30%の確率で恐怖を付与する。",
    s2: ["オーラ爆発（オーラばくはつ）", 140, "dark"],
    d2: "オーラを爆発させて遠距離から相手全員を攻撃する。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    ab: ["暗殺者（あんさつしゃ）", "攻撃が命中した時、30%の確率でクリティカルになる。"],
    scene: { bgTop: "#1a0d2a", bgBottom: "#07030f", pattern: "rays", effect: "motes", effectColor: "#9a6aff" },
  });
}
// ネフェルピトー【SSR】王直属護衛軍、ブレイブ・
// クリーピー、HP1000・こうげき44・すばやさ45
// (player spec 2026-12-18)。旧カード (species pitou)
// を仕様・絵とも上書き。玩具修理者: ターン終了時
// HPが最も低い味方を最大HP5%回復。黒子無想260近単
// クリーピー30%すくみ、円-遠全サイコ 相手全体
// すばやさ-1 CT1。
export const PITOU2026_NAMES = ["ネフェルピトー", "ネフェルピト", "ピトー", "ねふぇるぴとー", "Neferpitou", "Pitou"];
export function pitou2026Card(name: string): GeneratedCard {
  return fixed20261218("ネフェルピトー", {
    epithet: "王直属護衛軍", classId: "monster",
    elementId: "brave", subElementId: "creepy",
    hp: 1000, atk: 44, def: 32, spd: 45,
    form: "humanoid", species: "pitou",
    skin: "#ffe0d0", hair: "#e8e2d0", primary: "#2a4a6a",
    secondary: "#f4c92f", accent: "#e85a7a",
    s1: ["黒子無想（テレプシコーラ）", 260, "creepy"],
    d1: "黒子の糸に操られて近距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。",
    s2: ["円（えん）", 0, "psycho"],
    d2: "円を広げて遠距離の相手全員のすばやさを1段階低下させる。使った後は1ターン使えない。",
    ab: ["玩具修理者（ドクターブライス）", "ターン終了時、HPが最も低い味方を最大HPの5%回復する。"],
    scene: { bgTop: "#0d1a2a", bgBottom: "#04080f", pattern: "waves", effect: "motes", effectColor: "#7ac8e8" },
  });
}

// フェイタン＝ポートオ【SSR】幻影旅団、ダークネス・
// ブレイブ (バトルはすべてブレイブに統一)、HP950・
// こうげき43・すばやさ48 (player spec 2026-12-18)。
// 旧カード (species feitan) を仕様・絵とも上書き。
// 許されざる者（ライジングサン）: HP50%以下で
// ライジングサン形態へ変身1回 (battle.tsx / game.ts
// feitanRisingForm)。傘剣240近単メタル30%恐怖、
// 拷問220近単ダークネス30%こうげき-1 CT1。
export const FEITAN2026_NAMES = ["フェイタン＝ポートオ", "フェイタン・ポートオ", "フェイタンポートオ", "フェイタン", "ふぇいたん", "ふぇいたんぽーとお", "Feitan Portor", "Feitan"];
export function feitan2026Card(name: string): GeneratedCard {
  return fixed20261218("フェイタン＝ポートオ", {
    epithet: "幻影旅団", classId: "monster",
    elementId: "dark", subElementId: "brave",
    hp: 950, atk: 43, def: 32, spd: 48,
    form: "humanoid", species: "feitan",
    skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e",
    secondary: "#5a2a6a", accent: "#c9a227",
    s1: ["傘剣（かさけん）", 240, "metal"],
    d1: "傘に仕込んだ剣で近距離から相手1体を斬りつける。命中した相手に30%の確率で恐怖を付与する。",
    s2: ["拷問（ごうもん）", 220, "dark"],
    d2: "相手を痛めつけて近距離から攻撃する。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    ab: ["許されざる者（ライジングサン）", "HP50%以下になった時、ライジングサン形態に変身する。1試合に1回。"],
    scene: { bgTop: "#1a0d2a", bgBottom: "#07030f", pattern: "rays", effect: "embers", effectColor: "#9a6aff" },
  });
}
// ノヴ【SSR】ハンター協会、フェイカー・サイコ、
// HP940・こうげき42・すばやさ44 (player spec
// 2026-12-18)。旧カード (species knov) を仕様・絵とも
// 上書き。四次元マンション（ハイドアンドシーク）:
// 攻撃を受けた時30%回避 (rkEvadeChance)。窓を開く者
// 260近単フェイカー30%能力上昇解除、四次元マンション
// への誘い30遠全サイコ相手全体30%封印 CT2。
// ジャハガロス【SSR】闇の王、ダークネス・ドラゴン、
// HP1020・こうげき44・すばやさ38 (player spec
// 2026-12-18)。闇の王: 被ダメ15%軽減・HP50%以下で
// 与ダメ20%アップ (rikyuDamageMult)。はげしい
// いなずま140遠全エレキ30%麻痺CT2、闇の斬撃270
// 近単ダークネス30%呪いCT1。
export const JAHAGAROS_NAMES = ["ジャハガロス", "じゃはがろす", "Jahagaros"];
export function jahagarosCard(name: string): GeneratedCard {
  return fixed20261218("ジャハガロス", {
    epithet: "闇の王", classId: "monster",
    elementId: "dark", subElementId: "dragon",
    hp: 1020, atk: 44, def: 38, spd: 38,
    form: "dragon", species: "jahagaros", back: "wings",
    skin: "#3a4a6a", hair: "#1a1a2a", primary: "#2a2a4a",
    secondary: "#5a2a6a", accent: "#9a6aff",
    s1: ["はげしいいなずま", 140, "thunder"],
    d1: "激しい稲妻を落として遠距離から相手全員を攻撃する。命中した相手に30%の確率で麻痺を付与する。使った後は2ターン使えない。",
    s2: ["闇の斬撃（やみのざんげき）", 270, "dark"],
    d2: "闇を纏った爪で近距離から相手1体を切り裂く。命中した相手に30%の確率で呪いを付与する。使った後は1ターン使えない。",
    ab: ["闇の王（やみのおう）", "被ダメを15%軽減する。HP50%以下では与ダメが20%アップする。"],
    scene: { bgTop: "#1a0d2a", bgBottom: "#07030f", pattern: "rays", effect: "embers", effectColor: "#9a6aff" },
  });
}
// レティス【UR】闇のレティシアの主、ウィンド・
// ブレイブ (バトルはすべてブレイブに統一)、HP990・
// こうげき43・すばやさ42 (player spec 2026-12-18)。
// 2回行動: 攻撃命中時30%で威力100追撃
// (zetsuOnHit)。わしづかみ260近単ブレイブ30%拘束、
// いてつく波動-遠全ウィンド 相手全体の能力上昇と
// 特殊効果を解除CT2 (useRetisWave)。
export const RETIS_NAMES = ["レティス", "れてぃす", "Retis"];
export function retisCard(name: string): GeneratedCard {
  return fixed20261218("レティス", {
    epithet: "闇のレティシアの主", classId: "monster",
    elementId: "wind", subElementId: "brave",
    hp: 990, atk: 43, def: 34, spd: 42,
    form: "beast", species: "retis", back: "wings",
    skin: "#b39ddb", hair: "#5e2a8a", primary: "#7a5aa8",
    secondary: "#d8e8f2", accent: "#f4c92f",
    s1: ["わしづかみ", 260, "brave"],
    d1: "大きな爪で近距離から相手1体を掴み上げる。命中した相手に30%の確率で拘束を付与する。",
    s2: ["いてつく波動（いてつくはどう）", 0, "wind"],
    d2: "凍てつく波動を放ち、相手全体の能力上昇と特殊効果を解除する。使った後は2ターン使えない。",
    ab: ["2回行動（にかいこうどう）", "攻撃が命中した時、30%の確率で威力100の追撃をする。"],
    scene: { bgTop: "#2a2a3a", bgBottom: "#0d0d18", pattern: "waves", effect: "motes", effectColor: "#b39ddb" },
  });
}
export const KNOV2026_NAMES = ["ノヴ", "のヴ", "ノブ", "のぶ", "Knov"];
export function knov2026Card(name: string): GeneratedCard {
  return fixed20261218("ノヴ", {
    epithet: "ハンター協会", classId: "hero",
    elementId: "faker", subElementId: "psycho",
    hp: 940, atk: 42, def: 34, spd: 44,
    form: "humanoid", species: "knov",
    skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e",
    secondary: "#3a5a8a", accent: "#7ac8e8",
    s1: ["窓を開く者（スクリーム）", 260, "faker"],
    d1: "四次元マンションの窓を開いて近距離から相手1体を攻撃する。命中した相手の能力上昇を30%の確率で解除する。",
    s2: ["四次元マンションへの誘い（ハイドアンドシークへのいざない）", 30, "psycho"],
    d2: "相手全員を四次元マンションへ誘い込む。命中した相手全体に30%の確率で封印を付与する。使った後は2ターン使えない。",
    ab: ["四次元マンション（ハイドアンドシーク）", "攻撃を受けた時、30%の確率で回避する。"],
    scene: { bgTop: "#0d1a2a", bgBottom: "#04080f", pattern: "waves", effect: "motes", effectColor: "#7ac8e8" },
  });
}

// ロブ・ルッチ【SSR】CP0、ブレイブ・ダークネス
// (バトルはすべてブレイブに統一)、HP980・こうげき44・
// すばやさ46 (player spec 2026-12-18)。旧カード
// (species lucci) を仕様・絵とも上書き。
// ネコネコの実・モデル豹（レオパルド）: HP50%以下で
// 覚醒1回 (battle.tsx / game.ts lucciAwakenedForm)。
// 指銃・黄連90×3近単ブレイブ10%すくみ、六王銃270
// 近単ブレイブ能力上昇解除CT1。
export const LUCCI2026_NAMES = ["ロブ・ルッチ", "ロブルッチ", "ルッチ", "ろぶ・るっち", "Rob Lucci", "Lucci"];
export function lucci2026Card(name: string): GeneratedCard {
  return fixed20261218("ロブ・ルッチ", {
    epithet: "CP0", classId: "assassin",
    elementId: "brave", subElementId: "dark",
    hp: 980, atk: 44, def: 34, spd: 46,
    form: "humanoid", species: "lucci",
    skin: "#ffe0d0", hair: "#1a1a22", primary: "#e8eef4",
    secondary: "#3a2a6a", accent: "#c94f7a",
    s1: ["指銃・黄連（しがん・おうれん）", 90, "brave"],
    d1: "指銃を連射して近距離から相手1体を蜂の巣にする。3回攻撃し、命中した相手に10%の確率ですくみを付与する。",
    s2: ["六王銃（ロクオウガン）", 270, "brave"],
    d2: "両拳から衝撃を体内へ送り込んで近距離から相手1体を攻撃する。命中した相手の能力上昇を解除する。使った後は1ターン使えない。",
    ab: ["ネコネコの実・モデル豹（レオパルド）", "HP50%以下になった時、覚醒する。1試合に1回。"],
    scene: { bgTop: "#1a0d2a", bgBottom: "#07030f", pattern: "vortex", effect: "embers", effectColor: "#9a6aff" },
  });
}
// ドルマゲス【SSR】暗黒の道化師、ダークネス・
// フェイカー、HP970・こうげき43・すばやさ40 (player
// spec 2026-12-18)。旧カード (species dhoulmagus) を
// 仕様・絵とも上書き。暗黒神ラプソーンの杖:
// HP50%以下で魔鳥形態へ変身1回 (battle.tsx / game.ts
// dhoulmagusBirdForm)。ドルモーア260遠単ダークネス
// 30%呪い、まばゆい光-遠全ホーリー相手全体30%幻CT2
// (useDhoulmagusLight)。
export const DHOULMAGUS2026_NAMES = ["ドルマゲス", "どるまげす", "Dhoulmagus"];
export function dhoulmagus2026Card(name: string): GeneratedCard {
  return fixed20261218("ドルマゲス", {
    epithet: "暗黒の道化師", classId: "mage",
    elementId: "dark", subElementId: "faker",
    hp: 970, atk: 43, def: 34, spd: 40,
    form: "humanoid", species: "dhoulmagus",
    skin: "#7ac87a", hair: "#1a1a22", primary: "#a83a4a",
    secondary: "#5a2a6a", accent: "#f4c92f",
    s1: ["ドルモーア", 260, "dark"],
    d1: "闇の呪文を放って遠距離から相手1体を攻撃する。命中した相手に30%の確率で呪いを付与する。",
    s2: ["まばゆい光（まばゆいひかり）", 0, "light"],
    d2: "眩い光で相手全員の目を眩ませ、30%の確率で幻を付与する。使った後は2ターン使えない。",
    ab: ["暗黒神ラプソーンの杖（あんこくしんラプソーンのつえ）", "HP50%以下になった時、魔鳥形態に変身する。1試合に1回。"],
    scene: { bgTop: "#2a1a4a", bgBottom: "#0d0820", pattern: "vortex", effect: "motes", effectColor: "#9a6aff" },
  });
}

// 魔犬レオパルド【SSR】魔犬、ダークネス・ウィンド、
// HP990・こうげき44・すばやさ42 (player spec
// 2026-12-18)。高く飛びあがる: 被ダメ20%軽減
// (rikyuDamageMult)＋攻撃を受けた時30%で相手に
// すくみ。つうこん270近単ブレイブ30%クリティカル
// (calcDamage)、翼刃の豪雨140遠全ウィンド30%恐怖
// CT2。
export const LEOPARDO2026_NAMES = ["魔犬レオパルド", "まけんレオパルド", "レオパルド", "れおぱるど", "Leopardo"];
export function leopardo2026Card(name: string): GeneratedCard {
  return fixed20261218("魔犬レオパルド（まけんレオパルド）", {
    epithet: "魔犬", classId: "monster",
    elementId: "dark", subElementId: "wind",
    hp: 990, atk: 44, def: 34, spd: 42,
    form: "beast", species: "leopardo", back: "wings",
    skin: "#3a6ac8", hair: "#3a2a22", primary: "#4a3428",
    secondary: "#a83a22", accent: "#f4a92f",
    s1: ["つうこん", 270, "brave"],
    d1: "痛恨の一撃を近距離から相手1体に叩き込む。30%の確率でクリティカルになる。",
    s2: ["翼刃の豪雨（よくじんのごうう）", 140, "wind"],
    d2: "翼の刃を雨のように降らせて遠距離から相手全員を攻撃する。命中した相手に30%の確率で恐怖を付与する。使った後は2ターン使えない。",
    ab: ["高く飛びあがる（たかくとびあがる）", "バトル開始時、被ダメを20%軽減する状態になる。攻撃を受けた時、30%の確率で相手にすくみを付与する。"],
    scene: { bgTop: "#2a1a5a", bgBottom: "#0d0820", pattern: "rays", effect: "motes", effectColor: "#7a9aff" },
  });
}

// ハッサン【SR】旅の武闘家、ブレイブ (バトルはすべて
// ブレイブに統一)、HP950・こうげき40・すばやさ28
// (player spec 2026-12-18)。におうだち: 味方が攻撃を
// 受ける時30%で代わりに受ける (battle.tsx 両方向)。
// せいけんづき260近単ブレイブ30%すくみCT1、すてみ
// 240近単ブレイブ命中後1ターン被ダメ20%アップ
// (inFightVulnUntilRound)。
export const HASSAN2026_NAMES = ["ハッサン", "はっさん", "Hassan"];
export function hassan2026Card(name: string): GeneratedCard {
  return fixed20261218("ハッサン", {
    epithet: "旅の武闘家", classId: "hero",
    elementId: "brave", subElementId: null,
    hp: 950, atk: 40, def: 38, spd: 28,
    form: "humanoid", species: "hassan2026",
    skin: "#c88a5a", hair: "#1a1a22", primary: "#3a5a8a",
    secondary: "#e8d8b0", accent: "#c94f2a",
    s1: ["せいけんづき", 260, "brave"],
    d1: "力を込めて拳を突き、近距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
    s2: ["すてみ", 240, "brave"],
    d2: "守りを忘れて近距離から相手1体を攻撃する。命中した後、自身の被ダメが1ターンの間20%アップする。",
    ab: ["におうだち", "味方が攻撃を受ける時、30%の確率で代わりに受ける。"],
    scene: { bgTop: "#7ab8e8", bgBottom: "#e8d8a0", pattern: "rays", effect: "motes", effectColor: "#f4c92f" },
  });
}
// ミレーユ【SR】占い師、ホーリー・ラブリー、HP880・
// こうげき34・すばやさ44 (player spec 2026-12-18)。
// 旧カード (species dqmireyu) を仕様・絵とも上書き。
// 占い（うらない）: バトル開始時味方全体すばやさ
// 1段階上昇。ベホイミ220単体回復ホーリー回復量=威力・
// 状態異常1つ解除CT1、スクルト-全体補助ホーリー
// 1ターン味方全体被ダメ20%軽減CT2 (useMireyuSukurut)。
export const MIREYU2026_NAMES = ["ミレーユ", "みれーゆ", "Mireille", "Mireyu"];
export function mireyu2026Card(name: string): GeneratedCard {
  return fixed20261218("ミレーユ", {
    epithet: "占い師", classId: "mage",
    elementId: "light", subElementId: "lovely",
    hp: 880, atk: 34, def: 30, spd: 44,
    form: "humanoid", species: "mireyu2026",
    skin: "#ffe0d0", hair: "#d8c8a8", primary: "#3a5ab8",
    secondary: "#f2f2f2", accent: "#f4c92f",
    s1: ["ベホイミ", 220, "light"],
    d1: "味方1体のHPを220回復する。状態異常も1つ解除する。使った後は1ターン使えない。",
    s2: ["スクルト", 0, "light"],
    d2: "味方全体の守備力を上げる。1ターンの間、味方全体の被ダメを20%軽減する。使った後は2ターン使えない。",
    ab: ["占い（うらない）", "バトル開始時、味方全体のすばやさを1段階上昇する。"],
    scene: { bgTop: "#a8d8f2", bgBottom: "#e8f2ff", pattern: "motes", effect: "motes", effectColor: "#ffffff" },
  });
}

// チャモロ【SR】ゲント族の大僧侶、ホーリー・ウィンド、
// HP900・こうげき34・すばやさ34 (player spec
// 2026-12-18)。癒しの力: ターン終了時HPが最も低い
// 味方を最大HP5%回復 (battle.tsx 玩具修理者と同枠)。
// ベホマ250単体回復ホーリー・回復量=威力・状態異常
// 1つ解除CT1、バギマ120遠全ウィンド30%すばやさ-1
// CT1。
export const CHAMORO_NAMES = ["チャモロ", "ちゃもろ", "Chamoro"];
export function chamoroCard(name: string): GeneratedCard {
  return fixed20261218("チャモロ", {
    epithet: "ゲント族の大僧侶", classId: "monster",
    elementId: "light", subElementId: "wind",
    hp: 900, atk: 34, def: 32, spd: 34,
    form: "humanoid", species: "chamoro",
    skin: "#ffe0d0", hair: "#e86a9a", primary: "#f4c92f",
    secondary: "#e85a8a", accent: "#7ac8e8",
    s1: ["ベホマ", 250, "light"],
    d1: "味方1体のHPを250回復する。状態異常も1つ解除する。使った後は1ターン使えない。",
    s2: ["バギマ", 120, "wind"],
    d2: "竜巻で遠距離から相手全員を攻撃する。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    ab: ["癒しの力（いやしのちから）", "ターン終了時、HPが最も低い味方を最大HPの5%回復する。"],
    scene: { bgTop: "#1a2a5a", bgBottom: "#0d1430", pattern: "rays", effect: "motes", effectColor: "#ffe98a" },
  });
}

// テリー【SSR】バトルマスター、ブレイブ・ウィンド、
// HP970・こうげき43・すばやさ46 (player spec
// 2026-12-18)。バトルマスター: 攻撃命中時30%で
// 自身すばやさ1段階上昇。はやぶさぎり130×2近単
// ブレイブ10%すくみ、らいめいのけん140遠全エレキ
// 30%麻痺CT2。旧テリー (dragonquest.ts) より先に解決。
export const TERRY2026_NAMES = ["テリー", "てりー", "Terry"];
export function terry2026Card(name: string): GeneratedCard {
  return fixed20261218("テリー", {
    epithet: "バトルマスター", classId: "hero",
    elementId: "brave", subElementId: "wind",
    hp: 970, atk: 43, def: 34, spd: 46,
    form: "humanoid", species: "terry2026",
    skin: "#ffe0d0", hair: "#e8e8f0", primary: "#1a9ab8",
    secondary: "#8a5a34", accent: "#f4c92f",
    s1: ["はやぶさぎり", 130, "brave"],
    d1: "素早い斬撃を近距離から相手1体に2回放つ。命中した相手に10%の確率ですくみを付与する。",
    s2: ["らいめいのけん", 140, "thunder"],
    d2: "雷をまとった剣で遠距離から相手全員を攻撃する。命中した相手に30%の確率で麻痺を付与する。使った後は2ターン使えない。",
    ab: ["バトルマスター", "攻撃が命中した時、30%の確率で自身のすばやさが1段階上昇する。"],
    scene: { bgTop: "#2a5a9a", bgBottom: "#7ab85a", pattern: "rays", effect: "motes", effectColor: "#ffe98a" },
  });
}

// バーバラカルベローナの魔法使い、ファイア・
// サイコ、HP860・こうげき36・すばやさ40 (player spec
// 2026-12-18, ドラゴンクエストVI)。高い魔力: わざの
// 与ダメ10%アップ (rikyuDamageMult)。ベギラマ120遠全
// ファイア30%やけどCT1、マダンテ150遠全ファイア・
// 使用後自身こうげき1段階低下CT3。シャドーハウス／
// 約束のネバーランドのバーバラとは召喚候補で区別。
export const BARBARA2026_NAMES = ["バーバラ", "ばーばら", "バーバラ（ドラゴンクエストVI）", "Barbara (Dragon Quest VI)"];
export function barbara2026Card(name: string): GeneratedCard {
return fixed20261218("バーバラ", {
epithet: "カルベローナの魔法使い", classId: "mage",
elementId: "flame", subElementId: "psycho",
hp: 860, atk: 36, def: 30, spd: 40,
form: "humanoid", species: "barbara2026",
skin: "#ffe0d0", hair: "#c97a3a", primary: "#2a7ac9",
secondary: "#d92b3a", accent: "#9a5cf0",
s1: ["ベギラマ", 120, "flame"],
d1: "炎の渦で遠距離から相手全員を攻撃する。命中した相手に30%の確率でやけどを付与する。使った後は1ターン使えない。",
s2: ["マダンテ", 150, "flame"],
d2: "魔力の全てを爆発させ、遠距離から相手全員を攻撃する。使った後、自身のこうげきが1段階低下する。使った後は3ターン使えない。",
ab: ["高い魔力（たかいまりょく）", "わざで与えるダメージが10%アップする。"],
scene: { bgTop: "#3a3f5a", bgBottom: "#141824", pattern: "rays", effect: "embers", effectColor: "#ff9a3c"},
});
}
// 猫猫後宮の薬師、リーフ・クリーピー、HP880・
// こうげき33・すばやさ38 (player spec 2026-12-18,
// 薬屋のひとりごと)。毒耐性: 毒を受けず、状態異常は
// ターン終了時に解除。毒薬240遠単クリーピー30%毒、
// 薬の調合220単体回復・回復量=威力・状態異常1つ解除
// CT1。旧猫猫 (kusuriya.ts) より先に解決。
export const MAOMAO2026_NAMES = ["猫猫", "マオマオ", "まおまお", "Maomao"];
export function maomao2026Card(name: string): GeneratedCard {
return fixed20261218("猫猫", {
epithet: "後宮の薬師", classId: "mage",
elementId: "leaf", subElementId: "creepy",
hp: 880, atk: 33, def: 28, spd: 38,
form: "humanoid", species: "maomao2026",
skin: "#ffe0d0", hair: "#1e4a3a", primary: "#5aa86e",
secondary: "#7a2a4a", accent: "#f4c92f",
s1: ["毒薬（どくやく）", 240, "creepy"],
d1: "調合した毒薬で遠距離から相手1体を攻撃する。命中した相手に30%の確率で毒を付与する。",
s2: ["薬の調合（くすりのちょうごう）", 220, "leaf"],
d2: "味方1体のHPを220回復する。状態異常も1つ解除する。使った後は1ターン使えない。",
ab: ["毒耐性（どくたいせい）", "毒状態にならない。状態異常を受けた時、ターン終了時に解除される。"],
scene: { bgTop: "#bfe3c8", bgBottom: "#5a8a5e", pattern: "motes", effect: "leaves", effectColor: "#8ad28a"},
});
}
// 壬氏後宮の管理人、ラブリー・ホーリー、HP900・
// こうげき35・すばやさ40 (player spec 2026-12-18,
// 薬屋のひとりごと)。絶世の美貌: 攻撃を受けた時30%で
// 相手が興奮。剣術240近単メタル30%すばやさ1段階低下、
// 月の君-遠全ホーリー・相手全体こうげき1段階低下CT2。
// 旧壬氏 (kusuriya.ts) より先に解決。
export const JINSHI2026_NAMES = ["壬氏", "ジンシ", "じんし", "Jinshi"];
export function jinshi2026Card(name: string): GeneratedCard {
return fixed20261218("壬氏", {
epithet: "後宮の管理人", classId: "hero",
elementId: "lovely", subElementId: "light",
hp: 900, atk: 35, def: 30, spd: 40,
form: "humanoid", species: "jinshi2026",
skin: "#ffe8e0", hair: "#4a2a6e", primary: "#2a2f6e",
secondary: "#f4c92f", accent: "#ffd7ec",
s1: ["剣術（けんじゅつ）", 240, "metal"],
d1: "剣で近距離から相手1体を攻撃する。命中した相手のすばやさを30%の確率で1段階低下させる。",
s2: ["月の君（つきのきみ）", 0, "light"],
d2: "月の君の威光で相手全体のこうげきを1段階低下させる。使った後は2ターン使えない。",
ab: ["絶世の美貌（ぜっせいのびぼう）", "攻撃を受けた時、30%の確率で攻撃した相手が興奮状態になる。"],
scene: { bgTop: "#2a2f6e", bgBottom: "#141824", pattern: "motes", effect: "sparkles", effectColor: "#ffe98a"},
});
}
// ピサロ魔族の王、ダークネス・ホーリー、
// HP1000・こうげき44・すばやさ40 (player spec
// 2026-12-18, ドラゴンクエストIV)。アイテム進化の秘宝
// 使用時デスピサロへ進化 (プレビュー切替あり)。
// 魔族の王: 被ダメ15%軽減。イオナズン140遠全ホーリー
// 30%すくみCT2、ベホマラー180全体回復・回復量=威力
// CT2。旧ピサロ (dragonquest.ts) より先に解決。
export const PISARO2026_NAMES = ["ピサロ", "ぴさろ", "Psaro"];
export function pisaro2026Card(name: string): GeneratedCard {
return fixed20261218("ピサロ", {
epithet: "魔族の王", classId: "swordsman",
elementId: "dark", subElementId: "light",
hp: 1000, atk: 44, def: 36, spd: 40,
form: "humanoid", species: "pisaro2026",
skin: "#ffe0d0", hair: "#d8dce8", primary: "#2a2f4a",
secondary: "#d92b3a", accent: "#f4c92f",
s1: ["イオナズン", 140, "light"],
d1: "爆発の呪文で遠距離から相手全員を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は2ターン使えない。",
s2: ["ベホマラー", 180, "light"],
d2: "味方全体のHPを180回復する。使った後は2ターン使えない。",
ab: ["魔族の王（まぞくのおう）", "受けるダメージが15%軽減される。アイテム「進化の秘宝」を使うとデスピサロに進化する。"],
scene: { bgTop: "#1a1a3a", bgBottom: "#0d0d24", pattern: "rays", effect: "motes", effectColor: "#b39ddb"},
});
}
// デスピサロ進化した魔族の王、ダークネス・
// ドラゴン、HPは変身前の残りを引き継ぎ・こうげき48・
// すばやさ38 (player spec 2026-12-18)。進化の秘宝:
// ターン終了時最大HP5%回復、HP50%以下で与ダメ20%
// アップ。魔族の爪280近単ダークネス・能力上昇解除
// CT1、かがやくいき150遠全アイス30%凍結CT3。
export const DESPISARO2026_NAMES = ["デスピサロ", "ですぴさろ", "Death Psaro"];
export function despisaro2026Card(name: string): GeneratedCard {
return fixed20261218("デスピサロ", {
epithet: "進化した魔族の王", classId: "monster",
elementId: "dark", subElementId: "dragon",
hp: 1000, atk: 48, def: 38, spd: 38,
form: "beast", species: "despisaro2026",
skin: "#3a9a3a", hair: "#2a6e2a", primary: "#3a9a3a",
secondary: "#1e4a1e", accent: "#d92b3a",
s1: ["魔族の爪（まぞくのつめ）", 280, "dark"],
d1: "魔族の爪で近距離から相手1体を攻撃する。相手の能力上昇を解除する。使った後は1ターン使えない。",
s2: ["かがやくいき", 150, "ice"],
d2: "輝く息で遠距離から相手全員を攻撃する。命中した相手に30%の確率で凍結を付与する。使った後は3ターン使えない。",
ab: ["進化の秘宝（しんかのひほう）", "ターン終了時、最大HPの5%回復する。HPが50%以下の間、与えるダメージが20%アップする。"],
scene: { bgTop: "#4a1414", bgBottom: "#1a0808", pattern: "vortex", effect: "embers", effectColor: "#ff6a3c"},
});
}
// エビルプリースト【SSR】邪教司祭、ダークネス・
// ホーリー、HP1000・こうげき45・すばやさ40 (player
// spec 2026-12-18, ドラゴンクエストIV)。アイテム
// 進化の秘宝使用時、究極エビルプリーストへ進化
// (プレビュー切替あり)。魔力強化の秘法: 攻撃命中時
// 30%で自身こうげき1段階上昇 (battle.tsx)。
// ドルマドン270遠単ダークネス30%呪いCT1、
// イオグランデ140遠全ホーリー30%幻CT2。
// 旧エビルプリースト (dragonquest-add.ts) より先に解決。
export const EVILPRIEST2026_NAMES = ["エビルプリースト", "えびるぷりーすと", "エビルプリースト（ドラゴンクエストIV）", "Evil Priest"];
export function evilpriest2026Card(name: string): GeneratedCard {
return fixed20261218("エビルプリースト", {
epithet: "邪教司祭", classId: "mage",
elementId: "dark", subElementId: "light",
hp: 1000, atk: 45, def: 36, spd: 40,
form: "beast", species: "evilpriest2026", back: "wings",
skin: "#b07fe8", hair: "#e86a1c", primary: "#f2f2f2",
secondary: "#e86a1c", accent: "#2a6ae8",
s1: ["ドルマドン", 270, "dark"],
d1: "闇の魔力を凝縮して遠距離から相手1体を攻撃する。命中した相手に30%の確率で呪いを付与する。使った後は1ターン使えない。",
s2: ["イオグランデ", 140, "light"],
d2: "光の爆発で遠距離から相手全体を攻撃する。命中した相手に30%の確率で幻を付与する。使った後は2ターン使えない。",
ab: ["魔力強化の秘法（まりょくきょうかのひほう）", "攻撃が命中した時、30%の確率で自身のこうげきが1段階上昇する。アイテム「進化の秘宝」を使うと究極エビルプリーストに進化する。"],
scene: { bgTop: "#3a2a5a", bgBottom: "#140d2a", pattern: "rays", effect: "embers", effectColor: "#b39ddb"},
});
}
// 究極エビルプリースト【UR】邪教司祭、ダークネス・
// ドラゴン、HP1000・こうげき49・すばやさ42 (player
// spec 2026-12-18)。進化の秘宝: ターン終了時最大
// HP5%回復、HP50%以下で与ダメ20%アップ。
// 連続ドルマドン280遠単ダークネス30%呪いCT1、
// マダンテ150遠全ホーリー30%恐怖CT3。
export const ULTIMATEEVILPRIEST2026_NAMES = ["究極エビルプリースト", "きゅうきょくえびるぷりーすと", "Ultimate Evil Priest"];
export function ultimateevilpriest2026Card(name: string): GeneratedCard {
return fixed20261218("究極エビルプリースト", {
epithet: "邪教司祭", classId: "monster",
elementId: "dark", subElementId: "dragon",
hp: 1000, atk: 49, def: 40, spd: 42,
form: "beast", species: "ultimateevilpriest2026",
skin: "#e8e8f0", hair: "#d92b3a", primary: "#e8e8f0",
secondary: "#8a3aff", accent: "#d92b3a",
s1: ["連続ドルマドン（れんぞくドルマドン）", 280, "dark"],
d1: "闇の魔力を連続で放ち、遠距離から相手1体を攻撃する。命中した相手に30%の確率で呪いを付与する。使った後は1ターン使えない。",
s2: ["マダンテ", 150, "light"],
d2: "魔力の全てを爆発させ、遠距離から相手全体を攻撃する。命中した相手に30%の確率で恐怖を付与する。使った後は3ターン使えない。",
ab: ["進化の秘宝（しんかのひほう）", "ターン終了時、最大HPの5%回復する。HPが50%以下の間、与えるダメージが20%アップする。"],
scene: { bgTop: "#2a1a4a", bgBottom: "#0d0820", pattern: "vortex", effect: "embers", effectColor: "#ff5ac8"},
});
}
// ファム・スールお酒の悪魔、ダークネス・
// ラブリー、HP900・こうげき36・すばやさ40 (player
// spec 2026-12-18, PUKEY GODDESS SHOT TRICK)。
// ファムトリック: 3ターンごとに場のルールを変更し、
// 自身こうげき・すばやさ1段階上昇。悪魔のお酒240
// 遠単ダークネス30%興奮、ピューキーキス-近単
// ラブリー・拘束+興奮CT2。
export const FAMSUL_NAMES = ["ファム・スール", "ふぁむ・すーる", "ファムスール", "Fam Sul"];
export function famsulCard(name: string): GeneratedCard {
return fixed20261218("ファム・スール", {
epithet: "お酒の悪魔", classId: "mage",
elementId: "dark", subElementId: "lovely",
hp: 900, atk: 36, def: 30, spd: 40,
form: "humanoid", species: "famsul",
skin: "#ffe0e8", hair: "#f2a0c0", primary: "#2a2a3a",
secondary: "#f2a0c0", accent: "#ff5a8a",
s1: ["悪魔のお酒（あくまのおさけ）", 240, "dark"],
d1: "悪魔のお酒で遠距離から相手1体を攻撃する。命中した相手に30%の確率で興奮を付与する。",
s2: ["ピューキーキス", 0, "lovely"],
d2: "近距離の相手1体にキスをし、拘束と興奮状態にする。使った後は2ターン使えない。",
ab: ["ファムトリック", "3ターンごとに場のルールを変更し、自身のこうげきとすばやさが1段階上昇する。"],
scene: { bgTop: "#3a1a3a", bgBottom: "#180818", pattern: "motes", effect: "sparkles", effectColor: "#ff9ac0"},
});
}
// 加藤純一インターネットヒーロー、ノーン・
// ブレイブ、HP960・こうげき40・すばやさ42 (player
// spec 2026-12-18)。インターネットヒーロー: 命中時
// 30%で味方全体こうげき+1段階。マシンガントーク
// 240遠単ノーン30%幻、とてつもない大声120遠全
// ノーン30%すくみCT2。旧加藤純一 (zelda-2.ts) より
// 先に解決。絵は写真参考の生成ドット絵・配信部屋。
export const KATOJUN2026_NAMES = ["加藤純一", "かとうじゅんいち", "うんこちゃん", "Kato Junichi"];
export function katojun2026Card(name: string): GeneratedCard {
return fixed20261218("加藤純一", {
epithet: "インターネットヒーロー", classId: "hero",
elementId: "normal", subElementId: "brave",
hp: 960, atk: 40, def: 34, spd: 42,
form: "humanoid", species: "katojun2026",
skin: "#ffe0d0", hair: "#1a1a22", primary: "#f2f2f2",
secondary: "#3a3f4a", accent: "#f4c92f",
s1: ["マシンガントーク", 240, "normal"],
d1: "止まらないトークで遠距離から相手1体を攻撃する。命中した相手に30%の確率で幻を付与する。",
s2: ["とてつもない大声（とてつもないおおごえ）", 120, "normal"],
d2: "とてつもない大声で遠距離から相手全員を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は2ターン使えない。",
ab: ["インターネットヒーロー", "攻撃が命中した時、30%の確率で味方全体のこうげきが1段階上昇する。"],
scene: { bgTop: "#5a3a2a", bgBottom: "#2a1a12", pattern: "motes", effect: "sparkles", effectColor: "#ffe98a"},
});
}

// よしなま【SR】子孫繁栄ガチ勢、ブレイブ・ラブリー、
// HP910・こうげき37・すばやさ42 (player spec
// 2026-12-18、バトルはブレイブ統一)。善なま: 攻撃した
// 相手を20%で混乱。全部...全部出す。240近単ブレイブ、
// 運命の歯車（うんめいのはしゃ）110遠全ラブリー
// 30%興奮CT1。旧よしなまより先に解決。
export const YOSHINAMA2026_NAMES = ["よしなま", "ヨシナマ", "Yoshinama"];
export function yoshinama2026Card(name: string): GeneratedCard {
  return fixed20261218("よしなま", {
    epithet: "子孫繁栄ガチ勢", classId: "hero",
    elementId: "brave", subElementId: "lovely",
    hp: 910, atk: 37, def: 32, spd: 42,
    form: "humanoid", species: "yoshinama2026",
    skin: "#ffe0d0", hair: "#6a4a2a", primary: "#6a7a4a",
    secondary: "#3a3a4a", accent: "#e85a8a",
    s1: ["全部...全部出す。", 240, "brave"],
    d1: "何かは分からないが、全部出すらしい。近距離から相手1体を攻撃する。",
    s2: ["運命の歯車（うんめいのはしゃ）", 110, "lovely"],
    d2: "とんでもない漢字間違いで、視聴者を爆笑の渦で包む。遠距離から相手全員を攻撃し、命中した相手に30%の確率で興奮を付与する。使った後は1ターン使えない。",
    ab: ["善なま", "悪意なき行動で、攻撃した相手を20%の確率で混乱させる。"],
    scene: { bgTop: "#2a2a4a", bgBottom: "#141428", pattern: "rays", effect: "motes", effectColor: "#ffb8d8" },
  });
}

// ガルマッゾ【SSR】魔界の門の主、ダークネス・
// クリーピー、HP1020・こうげき43・すばやさ30
// (player spec 2026-12-18, ドラゴンクエストVII)。
// 魔界の門: 倒された時、相手全体のこうげき・
// すばやさ1段階低下 (両側、battle.tsx
// genericAfterAttack + ターン終了時 sweep)。
// ドルマドン270遠単ダークネス30%呪い、イオナズン
// 140遠全ホーリー30%すくみCT2。
export const GARUMAZZO2026_NAMES = ["ガルマッゾ", "がるまっぞ", "Galmazzo", "Garumazzo"];
export function garumazzo2026Card(name: string): GeneratedCard {
return fixed20261218("ガルマッゾ", {
epithet: "魔界の門の主", classId: "monster",
elementId: "dark", subElementId: "creepy",
hp: 1020, atk: 43, def: 36, spd: 30,
form: "beast", species: "garumazzo2026",
skin: "#e88bb0", hair: "#2a1a3a", primary: "#c95a8a",
secondary: "#3a1a5a", accent: "#9a3aff",
s1: ["ドルマドン", 270, "dark"],
d1: "闇の魔力を凝縮して遠距離から相手1体を攻撃する。命中した相手に30%の確率で呪いを付与する。",
s2: ["イオナズン", 140, "light"],
d2: "爆発の呪文で遠距離から相手全員を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は2ターン使えない。",
ab: ["魔界の門（まかいもん）", "倒された時、相手全体のこうげきとすばやさが1段階低下する。"],
scene: { bgTop: "#1a0d2e", bgBottom: "#07030f", pattern: "vortex", effect: "embers", effectColor: "#c95aff" },
});
}

// メガカイリュー【UR】ドラゴンポケモン、ドラゴン・
// ウィンド、HP1060・こうげき47・すばやさ42
// (player spec 2026-12-18)。カイリュナイトで
// カイリューからメガシンカ、プレビュー切替付き。
// マルチスケイル: HP満タン時被ダメ30%軽減
// (battle.tsx)。りゅうせいぐん280遠単ドラゴン
// 命中後こうげき1段階低下CT1、ぼうふう140遠全
// ウィンド30%幻CT2。
export const MEGADRAGONITE_NAMES = ["メガカイリュー", "めがかいりゅー", "Mega Dragonite"];
export function megadragoniteCard(name: string): GeneratedCard {
  return fixed20261218("メガカイリュー", {
    epithet: "ドラゴンポケモン", classId: "monster",
    elementId: "dragon", subElementId: "wind",
    hp: 1060, atk: 47, def: 38, spd: 42,
    form: "dragon", species: "megadragonite", back: "wings",
    skin: "#e8a04a", hair: "#f2e8d8", primary: "#e8a04a",
    secondary: "#f7ead0", accent: "#2a9a8a",
    s1: ["りゅうせいぐん", 280, "dragon"],
    d1: "隕石を降らせて遠距離から相手1体を攻撃する。命中した後、自身のこうげきが1段階低下する。使った後は1ターン使えない。",
    s2: ["ぼうふう", 140, "wind"],
    d2: "激しい風で遠距離から相手全員を攻撃する。命中した相手に30%の確率で幻を付与する。使った後は2ターン使えない。",
    ab: ["マルチスケイル", "HPが満タンの時、受けるダメージが30%軽減される。"],
    scene: { bgTop: "#a8d8f0", bgBottom: "#5a9ac8", pattern: "waves", effect: "sparkles", effectColor: "#ffffff" },
  });
}

// ハチワレ【R】ちいかわの親友、ラブリー・ノーン、
// HP850・こうげき32・すばやさ40 (player spec
// 2026-12-18)。チャリメラ: HP50%以下で最大HP15%
// 回復1回。さすまた210近単メタル30%拘束、
// なんとかなれーッ200近単ラブリー30%能力上昇
// 解除CT1。旧ハチワレより先に解決。
export const HACHIWARE2026_NAMES = ["ハチワレ", "はちわれ", "Hachiware"];
export function hachiware2026Card(name: string): GeneratedCard {
  return fixed20261218("ハチワレ", {
    epithet: "ちいかわの親友", classId: "monster",
    elementId: "lovely", subElementId: "normal",
    hp: 850, atk: 32, def: 28, spd: 40,
    form: "beast", species: "hachiware2026",
    skin: "#ffffff", hair: "#5a7ba6", primary: "#ffffff",
    secondary: "#7aa2c9", accent: "#f49ac1",
    s1: ["さすまた", 210, "metal"],
    d1: "水色のさすまたで近距離から相手1体を突く。命中した相手に30%の確率で拘束を付与する。",
    s2: ["なんとかなれーッ", 200, "lovely"],
    d2: "勢いのままさすまたで近距離から相手1体を押し切る。命中した相手の能力上昇を30%の確率で解除する。使った後は1ターン使えない。",
    ab: ["チャリメラ", "HPが50%以下になった時、HPを最大HPの15%回復する。1試合に1回だけ発動する。"],
    scene: { bgTop: "#f7b955", bgBottom: "#fff3c4", pattern: "rays", effect: "sparkles", effectColor: "#ffffff" },
  });
}

// キング怠惰の罪、リーフ・ラブリー、
// HP940・こうげき43・すばやさ44 (player spec
// 2026-12-18、七つの大罪)。災厄（ディザスター）:
// 状態異常の相手への与ダメ20%アップ
// (rikyuDamageMult)。霊槍シャスティフォル260遠単
// リーフ30%石化、光華（サンフラワー）140遠全
// ファイア30%やけどCT2。裸名キングは候補選択
// (ワンパンマン／七つの大罪)。
export const KING2026_NAMES = ["キング（七つの大罪）", "七つの大罪のキング", "ハーレクイン", "はーれくいん", "きんぐ（ななつのたいざい）", "King (Seven Deadly Sins)", "Harlequin"];
export function king2026Card(name: string): GeneratedCard {
return fixed20261218("キング（七つの大罪）", {
epithet: "怠惰の罪", classId: "mage",
elementId: "leaf", subElementId: "lovely",
hp: 940, atk: 43, def: 34, spd: 44,
form: "humanoid", species: "king2026",
skin: "#ffe0d0", hair: "#c96a2a", primary: "#26355e",
secondary: "#e8862a", accent: "#3ecf8a",
s1: ["霊槍シャスティフォル（れいそうシャスティフォル）", 260, "leaf"],
d1: "霊槍シャスティフォルで遠距離から相手1体を貫く。命中した相手に30%の確率で石化を付与する。",
s2: ["光華（サンフラワー）", 140, "flame"],
d2: "光華の光線で遠距離から相手全員を焼く。命中した相手に30%の確率でやけどを付与する。使った後は2ターン使えない。",
ab: ["災厄（ディザスター）", "状態異常の相手への与ダメが20%アップする。"],
scene: { bgTop: "#2a5a3a", bgBottom: "#122a1a", pattern: "motes", effect: "sparkles", effectColor: "#a8e8b8"},
});
}

// スモーカー白猟のスモーカー、ウィンド・
// ブレイブ、HP980・こうげき42・すばやさ40
// (player spec 2026-12-18、ONE PIECE)。
// モクモクの実: 攻撃を受けた時30%煙になって回避
// (rkEvadeChance)。ホワイト・ブロー260遠単
// ウィンド30%すくみ、ホワイト・アウト威力なし
// 遠全・相手全体30%拘束CT2 (useWhiteOut)。
export const SMOKER2026_NAMES = ["スモーカー", "すもーかー", "Smoker"];
export function smoker2026Card(name: string): GeneratedCard {
return fixed20261218("スモーカー", {
epithet: "白猟のスモーカー", classId: "hero",
elementId: "wind", subElementId: "brave",
hp: 980, atk: 42, def: 36, spd: 40,
form: "humanoid", species: "smoker2026",
skin: "#ffe0d0", hair: "#e8ecf2", primary: "#3a4a5a",
secondary: "#e8ecf2", accent: "#8ab8d8",
s1: ["ホワイト・ブロー", 260, "wind"],
d1: "煙の拳で遠距離から相手1体を殴り飛ばす。命中した相手に30%の確率ですくみを付与する。",
s2: ["ホワイト・アウト", 0, "wind"],
d2: "煙で相手全員を包み込む。相手全体に30%の確率で拘束を付与する。使った後は2ターン使えない。",
ab: ["モクモクの実", "攻撃を受けた時、30%の確率で煙になって回避する。"],
scene: { bgTop: "#4a5a6a", bgBottom: "#222a33", pattern: "waves", effect: "motes", effectColor: "#e8ecf2"},
});
}

// うさぎ草むしり検定3級、ラブリー・
// ブレイブ、HP890・こうげき37・すばやさ46
// (player spec 2026-12-18、ちいかわ)。
// 草むしり検定3級: 攻撃命中時30%自身すばやさ+1。
// 黄色い棒240近単ファイア30%やけど、ウラララ
// 110遠全ノーン30%幻CT1。
export const USAGI2026_NAMES = ["うさぎ", "うさぎ（ちいかわ）", "Usagi"];
export function usagi2026Card(name: string): GeneratedCard {
return fixed20261218("うさぎ", {
epithet: "草むしり検定3級", classId: "monster",
elementId: "lovely", subElementId: "brave",
hp: 890, atk: 37, def: 30, spd: 46,
form: "beast", species: "usagi2026",
skin: "#f6e3a1", hair: "#f4c92f", primary: "#f6c945",
secondary: "#fff6d8", accent: "#e8862a",
s1: ["黄色い棒（きいろいぼう）", 240, "flame"],
d1: "両端が爆発する黄色い棒で近距離から相手1体を攻撃する。命中した相手に30%の確率でやけどを付与する。",
s2: ["ウラララ", 110, "normal"],
d2: "奇声を上げて遠距離から相手全員を驚かせる。命中した相手に30%の確率で幻を付与する。使った後は1ターン使えない。",
ab: ["草むしり検定3級（くさむしりけんていさんきゅう）", "攻撃が命中した時、30%の確率で自身のすばやさが1段階上昇する。"],
scene: { bgTop: "#7ac74a", bgBottom: "#3a7a2a", pattern: "motes", effect: "sparkles", effectColor: "#fff6a8"},
});
}

// たしぎ海軍大佐、メタル・ブレイブ、
// HP890・こうげき36・すばやさ44 (player spec
// 2026-12-18、ONE PIECE)。刀マニア: メタル属性の
// 相手への与ダメ20%アップ (rikyuDamageMult)。
// 斬時雨240近単メタル30%すくみ、乱香蝶120近全
// メタル30%すばやさ1段階低下CT1。
export const TASHIGI2026_NAMES = ["たしぎ", "Tashigi"];
export function tashigi2026Card(name: string): GeneratedCard {
return fixed20261218("たしぎ", {
epithet: "海軍大佐", classId: "swordsman",
elementId: "metal", subElementId: "brave",
hp: 890, atk: 36, def: 30, spd: 44,
form: "humanoid", species: "tashigi2026",
skin: "#ffe0d0", hair: "#2a3a6a", primary: "#2a4d9b",
secondary: "#ffffff", accent: "#d92b3a",
s1: ["斬時雨（きりしぐれ）", 240, "metal"],
d1: "名刀・時雨で近距離から相手1体を斬る。命中した相手に30%の確率ですくみを付与する。",
s2: ["乱香蝶（らんがちょう）", 120, "metal"],
d2: "蝶のように舞う斬撃で近距離から相手全員を斬る。命中した相手に30%の確率ですばやさが1段階低下する。使った後は1ターン使えない。",
ab: ["刀マニア（かたなマニア）", "メタル属性の相手への与ダメが20%アップする。"],
scene: { bgTop: "#3a6a9a", bgBottom: "#1a3350", pattern: "waves", effect: "sparkles", effectColor: "#b8dcff"},
});
}

// セイレーン人魚の島の主、ウォータ・リーフ、
// HP1010・こうげき44・すばやさ36 (player spec
// 2026-12-18, ちいかわ)。セイレーンの歌声: ターン
// 終了時、相手全体に30%で幻 (battle.tsx ターン終了時
// sweep、両側)。ツタの捕縛260遠単リーフ30%拘束、
// 人魚のコーラス140遠全ウォータ30%すばやさ1段階低下
// CT2。裸名はパズドラのセイレーンと候補選択
// (collisions.ts)。
// グロリオーサ先々々代皇帝、ブレイブ・ラブリー、
// HP880・こうげき34・すばやさ38 (player spec
// 2026-12-18, ONE PIECE)。先々々代皇帝の老婆心:
// ターン終了時、HPが最も低い味方を最大HP3%回復
// (battle.tsx ターン終了時 sweep、両側)。武装色の
// 覇気240近単ブレイブ30%能力上昇解除、老いてなお
// の護身術200単体回復ラブリー・状態異常1つ解除
// CT1。別名ニョン婆/ニョンバー。
export const GLORIOSA2026_NAMES = ["グロリオーサ", "ぐろりおーさ", "ニョン婆", "ニョンバー", "にょんばー", "Gloriosa"];
export function gloriosa2026Card(name: string): GeneratedCard {
return fixed20261218("グロリオーサ", {
epithet: "先々々代皇帝", classId: "hero",
elementId: "brave", subElementId: "lovely",
hp: 880, atk: 34, def: 30, spd: 38,
form: "humanoid", species: "gloriosa2026",
skin: "#f2c79b", hair: "#e8e0d0", primary: "#c93a4a",
secondary: "#f7ead0", accent: "#3a6ac9",
s1: ["武装色の覇気（ぶそうしょくのはき）", 240, "brave"],
d1: "覇気を纏って近距離から相手1体を攻撃する。命中した相手の能力上昇を30%の確率で解除する。",
s2: ["老いてなおの護身術（おいてなおのごしんじゅつ）", 200, "lovely"],
d2: "味方1体を癒やす。回復量は威力と同じで、状態異常も1つ解除する。使った後は1ターン使えない。",
ab: ["先々々代皇帝の老婆心（せんせんせんだいこうていのろうばしん）", "ターン終了時、HPが最も低い味方のHPを最大HPの3%回復する。"],
scene: { bgTop: "#a8dcf0", bgBottom: "#5a9ac8", pattern: "waves", effect: "sparkles", effectColor: "#ffffff"},
});
}

export const SIREN2026_NAMES = ["セイレーン", "せいれーん", "セイレーン（ちいかわ）", "ちいかわのセイレーン", "Siren (Chiikawa)"];
export function siren2026Card(name: string): GeneratedCard {
return fixed20261218("セイレーン", {
epithet: "人魚の島の主", classId: "monster",
elementId: "water", subElementId: "leaf",
hp: 1010, atk: 44, def: 36, spd: 36,
form: "beast", species: "siren2026",
skin: "#ffffff", hair: "#2a2a2a", primary: "#c93a4a",
secondary: "#f7d8dc", accent: "#7ac9e8",
s1: ["ツタの捕縛（ツタのほばく）", 260, "leaf"],
d1: "歌声で操ったツタで遠距離から相手1体を捕らえる。命中した相手に30%の確率で拘束を付与する。",
s2: ["人魚のコーラス（にんぎょのコーラス）", 140, "water"],
d2: "人魚と歌い、植物を一斉に伸ばして遠距離から相手全員を攻撃する。命中した相手のすばやさが30%の確率で1段階低下する。使った後は2ターン使えない。",
ab: ["セイレーンの歌声（セイレーンのうたごえ）", "ターン終了時、相手全体に30%の確率で幻を付与する。"],
scene: { bgTop: "#a8dcf0", bgBottom: "#4a9ac8", pattern: "waves", effect: "sparkles", effectColor: "#ffffff"},
});
}

// ヴァルハザク【UR】屍套龍、ドラゴン・クリーピー、
// HP1070・こうげき47・すばやさ30 (player spec
// 2026-12-18, モンスターハンター)。瘴気: ターン終了時
// 相手全体30%毒 (battle.tsx ターン終了時 sweep、両側)。
// 瘴気ブレス280遠単クリーピー30%毒CT1、瘴気拡散150
// 遠全クリーピー30%こうげき1段階低下CT3。
export const VALKHAZAK2026_NAMES = ["ヴァルハザク", "バルハザク", "ゔぁるはざく", "ばるはざく", "Vaal Hazak"];
export function valkhazak2026Card(name: string): GeneratedCard {
return fixed20261218("ヴァルハザク", {
epithet: "屍套龍（しとうりゅう）", classId: "monster",
elementId: "dragon", subElementId: "creepy",
hp: 1070, atk: 47, def: 38, spd: 30,
form: "dragon", species: "valkhazak2026", back: "wings",
skin: "#7fb6c9", hair: "#8e2434", primary: "#7fb6c9",
secondary: "#8e2434", accent: "#b7e33a",
s1: ["瘴気ブレス（しょうきブレス）", 280, "creepy"],
d1: "溜め込んだ瘴気を照射して遠距離から相手1体を攻撃する。命中した相手に30%の確率で毒を付与する。使った後は1ターン使えない。",
s2: ["瘴気拡散（しょうきかくさん）", 150, "creepy"],
d2: "瘴気を広範囲に拡散させて遠距離から相手全員を攻撃する。命中した相手のこうげきが30%の確率で1段階低下する。使った後は3ターン使えない。",
ab: ["瘴気（しょうき）", "ターン終了時、相手全体に30%の確率で毒を付与する。"],
scene: { bgTop: "#26324f", bgBottom: "#17251f", pattern: "vortex", effect: "embers", effectColor: "#b7e33a"},
});
}

// 爆豪勝己【SSR】大・爆・殺・神ダイナマイト、
// ファイア・ブレイブ、HP980・こうげき45・すばやさ46
// (player spec 2026-12-18, 僕のヒーローアカデミア)。
// 爆破: 命中毎与ダメ5%アップ最大20% (battle.tsx)。
// 榴弾砲着弾270近単ファイア30%やけどCT1、閃光弾
// -遠全ホーリー全体30%幻CT1 (useBakugoFlash)。
export const BAKUGO2026_NAMES = ["爆豪勝己", "ばくごうかつき", "爆豪", "かっちゃん", "Katsuki Bakugo", "大・爆・殺・神ダイナマイト"];
export function bakugo2026Card(name: string): GeneratedCard {
return fixed20261218("爆豪勝己", {
epithet: "大・爆・殺・神ダイナマイト", classId: "hero",
elementId: "fire", subElementId: "brave",
hp: 980, atk: 45, def: 34, spd: 46,
form: "humanoid", species: "bakugo2026",
skin: "#f6c9a0", hair: "#e8d9a0", primary: "#23232e",
secondary: "#2e7d4f", accent: "#f4532a",
s1: ["榴弾砲着弾（ハウザーインパクト）", 270, "fire"],
d1: "爆発を溜めて近距離から相手1体に叩き込む。命中した相手に30%の確率でやけどを付与する。使った後は1ターン使えない。",
s2: ["閃光弾（スタングレネード）", 0, "light"],
d2: "閃光で遠距離から相手全体の目を眩ませる。相手全体に30%の確率で幻を付与する。使った後は1ターン使えない。",
ab: ["爆破（ばくは）", "攻撃が命中するたびに与ダメが5%アップする。最大20%まで上がる。"],
scene: { bgTop: "#a8dcf0", bgBottom: "#f4a03a", pattern: "vortex", effect: "embers", effectColor: "#f4532a"},
});
}

// ラッコ【SSR】討伐者ランキング1位、ブレイブ・
// メタル、HP970・こうげき44・すばやさ46 (player spec
// 2026-12-18, ちいかわ)。最強のランカー: 倒すと
// こうげき・すばやさ+1。刀260近単メタル30%
// クリティカル (calcDamage)、師匠の教え-遠全
// ブレイブ味方全体こうげき・すばやさ+1 CT2
// (useRakkoTeach)。
export const RAKKO2026_NAMES = ["ラッコ", "らっこ", "ラッコ先生", "ちいかわのラッコ", "Rakko"];
export function rakko2026Card(name: string): GeneratedCard {
return fixed20261218("ラッコ", {
epithet: "討伐者ランキング1位", classId: "hero",
elementId: "brave", subElementId: "metal",
hp: 970, atk: 44, def: 35, spd: 46,
form: "beast", species: "rakko2026",
skin: "#ffffff", hair: "#8a5a3a", primary: "#ffffff",
secondary: "#5a3a22", accent: "#7fd4e8",
s1: ["刀（かたな）", 260, "metal"],
d1: "刀で近距離から相手1体を斬る。30%の確率でクリティカルになる。",
s2: ["師匠の教え（ししょうのおしえ）", 0, "brave"],
d2: "師匠として味方全体を導く。味方全体のこうげきとすばやさが1段階上昇する。使った後は2ターン使えない。",
ab: ["最強のランカー", "相手を倒した時、こうげきとすばやさが1段階上昇する。"],
scene: { bgTop: "#cfeef8", bgBottom: "#7ac9e8", pattern: "waves", effect: "sparkles", effectColor: "#ffffff"},
});
}

// ニュクス・アバター【LR】ニュクスの化身、
// ダークネス・ホラー、HP2800・こうげき50・
// すばやさ38 (player spec 2026-12-18, ペルソナ3)。
// 別名デス (デセンバー・ホリデーと候補選択)。
// アルカナシフト: ターンごとに属性ランダム変化、
// 弱点与ダメ20%アップ。夜の女王290遠単30%恐怖
// CT1、アポカリプス150遠全30%呪いCT3。
export const NYXAVATAR2026_NAMES = ["ニュクス・アバター", "ニュクスアバター", "にゅくす・あばたー", "デス", "です", "Nyx Avatar", "ペルソナ3のニュクス・アバター"];
export function nyxavatar2026Card(name: string): GeneratedCard {
return fixed20261218("ニュクス・アバター", {
epithet: "ニュクスの化身", classId: "monster",
elementId: "dark", subElementId: "horror",
hp: 2800, atk: 50, def: 42, spd: 38,
form: "humanoid", species: "nyxavatar2026", back: "wings",
skin: "#dfe6f5", hair: "#23232e", primary: "#3a3f4a",
secondary: "#8a1420", accent: "#7ee8a2",
s1: ["夜の女王（よるのじょおう）", 290, "dark"],
d1: "闇の力を放って遠距離から相手1体を攻撃する。命中した相手に30%の確率で恐怖を付与する。使った後は1ターン使えない。",
s2: ["アポカリプス", 150, "dark"],
d2: "終末の力を解放して遠距離から相手全体を攻撃する。命中した相手に30%の確率で呪いを付与する。使った後は3ターン使えない。",
ab: ["アルカナシフト", "ターンごとに属性がランダムに変化し、弱点への与ダメが20%アップする。"],
scene: { bgTop: "#1a2a22", bgBottom: "#0d1512", pattern: "vortex", effect: "sparkles", effectColor: "#7ee8a2"},
});
}

// レゼ（表のすがた）【SR】カフェ二道の店員、
// ラブリー・フェイカー、HP900・こうげき36・
// すばやさ44 (player spec 2026-12-18, チェンソーマン)。
// 安全ピン: HP50%以下で爆弾の悪魔へ変身1回
// (battle.tsx / game.ts rezeBombForm)。格闘術240近単
// ブレイブ30%拘束、誘惑-遠全ラブリー相手全体30%
// 興奮CT1 (useRezeYuwaku)。
export const REZE2026_NAMES = ["レゼ", "れぜ", "レゼ（表のすがた）", "レゼ（爆弾の悪魔）", "爆弾の悪魔", "Reze", "チェンソーマンのレゼ"];
export function reze2026Card(name: string): GeneratedCard {
return fixed20261218("レゼ（表のすがた）", {
epithet: "カフェ二道の店員", classId: "hero",
elementId: "lovely", subElementId: "faker",
hp: 900, atk: 36, def: 30, spd: 44,
form: "humanoid", species: "reze2026",
skin: "#ffe0d0", hair: "#2a3a5a", primary: "#ffffff",
secondary: "#23232e", accent: "#e94a6a",
s1: ["格闘術（かくとうじゅつ）", 240, "brave"],
d1: "格闘術で近距離から相手1体を攻撃する。命中した相手に30%の確率で拘束を付与する。",
s2: ["誘惑（ゆうわく）", 0, "lovely"],
d2: "遠距離から相手全体を誘惑する。相手全体に30%の確率で興奮を付与する。使った後は1ターン使えない。",
ab: ["安全ピン（あんぜんピン）", "HP50%以下になった時、首のピンを抜いて爆弾の悪魔に変身する。1試合に1回。"],
scene: { bgTop: "#f6e3c8", bgBottom: "#c98a5a", pattern: "stars", effect: "sparkles", effectColor: "#ff8fc7"},
});
}

// 緑谷出久【UR】デク、ブレイブ・ウィンド、HP1040・
// こうげき47・すばやさ46 (player spec 2026-12-18)。
// ワン・フォー・オール命中毎与ダメ5%最大20%。
export const DEKU2026_NAMES = ["緑谷出久", "みどりやいずく", "デク", "Deku", "Izuku Midoriya", "緑谷", "僕のヒーローアカデミアの緑谷出久"];
export function deku2026Card(name: string): GeneratedCard {
return fixed20261218("緑谷出久", {
epithet: "デク", classId: "hero",
elementId: "brave", subElementId: "wind",
hp: 1040, atk: 47, def: 36, spd: 46,
form: "humanoid", species: "deku2026",
skin: "#ffe0d0", hair: "#2a6a4a", primary: "#2a7a5a",
secondary: "#e8eef4", accent: "#e94a3a",
s1: ["デトロイトスマッシュ", 280, "brave"],
d1: "近距離から相手1体に渾身のパンチを叩き込む。自身の最大HP10%の反動を受ける。使った後は1ターン使えない。",
s2: ["デラウェアスマッシュ", 140, "wind"],
d2: "指弾の衝撃波で遠距離から相手全員を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は2ターン使えない。",
ab: ["ワン・フォー・オール", "攻撃が命中するたびに与ダメが5%アップする。最大20%まで上がる。"],
scene: { bgTop: "#a8dcf0", bgBottom: "#5aa8d8", pattern: "vortex", effect: "sparkles", effectColor: "#7ee8a2"},
});
}

// バルボロス【UR】闇竜、ドラゴン・ダークネス、
// HP1080・こうげき48・すばやさ38 (player spec)。
export const BARBOROS2026_NAMES = ["バルボロス", "ばるぼろす", "Barboros", "ドラゴンクエストIXのバルボロス"];
export function barboros2026Card(name: string): GeneratedCard {
return fixed20261218("バルボロス", {
epithet: "闇竜（あんりゅう）", classId: "monster",
elementId: "dragon", subElementId: "dark",
hp: 1080, atk: 48, def: 37, spd: 38,
form: "dragon", species: "barboros2026", back: "wings",
skin: "#3a2a4a", hair: "#1a1a2a", primary: "#4a2a6a",
secondary: "#23232e", accent: "#c94f7a",
s1: ["闇竜のアギト（あんりゅうのアギト）", 70, "dark"],
d1: "闇の爪で近距離から相手1体を4回攻撃する。1回ごとに10%の確率で呪いを付与する。使った後は1ターン使えない。",
s2: ["破滅の魔球（はめつのまきゅう）", 150, "dark"],
d2: "闇の息を広範囲に放って遠距離から相手全員を攻撃する。命中した相手のこうげきが30%の確率で1段階低下する。使った後は3ターン使えない。",
ab: ["闇竜のオーラ（あんりゅうのオーラ）", "HP50%以上の時、被ダメを20%軽減する。"],
scene: { bgTop: "#2a1a3a", bgBottom: "#120a1e", pattern: "vortex", effect: "embers", effectColor: "#9a6aff"},
});
}

// グレイナル【UR】空の英雄、ドラゴン・ホーリー、
// HP1060・こうげき47・すばやさ40 (player spec)。
export const GREYNAL2026_NAMES = ["グレイナル", "ぐれいなる", "Greynal", "ドラゴンクエストIXのグレイナル"];
export function greynal2026Card(name: string): GeneratedCard {
return fixed20261218("グレイナル", {
epithet: "空の英雄（そらのえいゆう）", classId: "monster",
elementId: "dragon", subElementId: "light",
hp: 1060, atk: 47, def: 36, spd: 40,
form: "dragon", species: "greynal2026", back: "wings",
skin: "#e8eef4", hair: "#c9a84a", primary: "#e8eef4",
secondary: "#c9a84a", accent: "#f4a03a",
s1: ["業炎球（ごうえんきゅう）", 280, "fire"],
d1: "炎の球を放って遠距離から相手1体を攻撃する。命中した相手に30%の確率でやけどを付与する。使った後は1ターン使えない。",
s2: ["ライトニングブレス", 140, "thunder"],
d2: "稲妻の息を吐いて遠距離から相手全員を攻撃する。命中した相手に30%の確率で麻痺を付与する。使った後は2ターン使えない。",
ab: ["空の英雄（そらのえいゆう）", "バトル開始時、味方全体のこうげきを1段階上昇する。"],
scene: { bgTop: "#f4a03a", bgBottom: "#8a2a1a", pattern: "embers", effect: "embers", effectColor: "#ffd76a"},
});
}

// 女郎蜘蛛【SR】くもの糸の妖怪、クリーピー・
// ラブリー、HP920・こうげき37・すばやさ36。
export const JOROGUMO2026_NAMES = ["女郎蜘蛛", "じょろうぐも", "ジョローグ", "Jorogumo", "妖怪ウォッチの女郎蜘蛛"];
export function jorogumo2026Card(name: string): GeneratedCard {
return fixed20261218("女郎蜘蛛", {
epithet: "くもの糸の妖怪", classId: "monster",
elementId: "creepy", subElementId: "lovely",
hp: 920, atk: 37, def: 30, spd: 36,
form: "humanoid", species: "jorogumo2026",
skin: "#ffe0d0", hair: "#4a2a6a", primary: "#23232e",
secondary: "#c94f7a", accent: "#ff8fc7",
s1: ["桃色ドトンドトーン（ももいろドトンドトーン）", 240, "earth"],
d1: "大きな岩を落として遠距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。",
s2: ["くもの糸にからめる", 0, "creepy"],
d2: "糸で遠距離から相手全員を絡め取る。相手全体のすばやさが30%の確率で1段階低下する。使った後は1ターン使えない。",
ab: ["大将（たいしょう）", "相手を倒すたび、こうげきを1段階上昇する。"],
scene: { bgTop: "#2a1a3a", bgBottom: "#4a2a5a", pattern: "stars", effect: "sparkles", effectColor: "#ff8fc7"},
});
}

// ギュメイ将軍【SSR】戦鬼、ブレイブ・メタル、
// HP970・こうげき45・すばやさ48 (player spec)。
export const GYUMEI2026_NAMES = ["ギュメイ将軍", "ギュメイしょうぐん", "ぎゅめいしょうぐん", "Gyumei", "ドラゴンクエストIXのギュメイ将軍"];
export function gyumei2026Card(name: string): GeneratedCard {
return fixed20261218("ギュメイ将軍", {
epithet: "戦鬼（せんき）", classId: "hero",
elementId: "brave", subElementId: "metal",
hp: 970, atk: 45, def: 34, spd: 48,
form: "beast", species: "gyumei2026",
skin: "#e8d9a0", hair: "#f4f0e8", primary: "#4a2a6a",
secondary: "#23232e", accent: "#c9a84a",
s1: ["マヒャド斬り（マヒャドぎり）", 270, "ice"],
d1: "氷を纏った刀で近距離から相手1体を斬る。命中した相手に30%の確率で凍結を付与する。使った後は1ターン使えない。",
s2: ["居合一閃（いあいいっせん）", 140, "metal"],
d2: "近距離の相手全員を一閃で斬る。相手のアビリティの効果を受けない。使った後は2ターン使えない。",
ab: ["ロケットスタート", "バトル開始後3ターン目まで、与ダメが20%アップする。"],
scene: { bgTop: "#3a2a4a", bgBottom: "#1a1226", pattern: "stars", effect: "sparkles", effectColor: "#c9a84a"},
});
}

// ちいかぶ【R】新しいともだち、ラブリー・リーフ、
// HP850・こうげき32・すばやさ42。HP50%以下で
// 正体を現して変身 (ちいかぶ（正体）【SR】)。
export const CHIIKABU2026_NAMES = ["ちいかぶ", "チイカブ", "ちいかぶ（正体）", "Chiikabu", "ちいかわのちいかぶ"];
export function chiikabu2026Card(name: string): GeneratedCard {
return fixed20261218("ちいかぶ", {
epithet: "新しいともだち", classId: "monster",
elementId: "lovely", subElementId: "leaf",
hp: 850, atk: 32, def: 28, spd: 42,
form: "beast", species: "chiikabu2026",
skin: "#ffffff", hair: "#8a5a3a", primary: "#ffffff",
secondary: "#5a8a3a", accent: "#ff8fc7",
s1: ["つのはさみ", 210, "leaf"],
d1: "角で近距離から相手1体をはさむ。命中した相手に30%の確率で拘束を付与する。",
s2: ["いたずら", 100, "lovely"],
d2: "遠距離から相手全員にいたずらする。命中した相手に30%の確率で幻を付与する。使った後は1ターン使えない。",
ab: ["擬態型（ぎたいがた）", "HP50%以下になった時、正体を現して変身する。1試合に1回。"],
scene: { bgTop: "#bfe8a8", bgBottom: "#5a9a4a", pattern: "stars", effect: "sparkles", effectColor: "#ffffff"},
});
}

// 今日分見直し (2026-12-18): 絵だけ作って仕様が
// 旧定義のままだった5枚を固定カード化。
export const ACHILLES2026_NAMES = ["アキレス", "あきれす", "Achilles", "ダンボール戦機のアキレス"];
export function achilles2026Card(name: string): GeneratedCard {
return fixed20261218("アキレス", {
epithet: "白き騎士LBX", classId: "monster",
elementId: "metal", subElementId: "brave",
hp: 920, atk: 38, def: 34, spd: 42,
form: "humanoid", species: "achilles2026",
skin: "#e8ecf2", hair: "#2a2018", primary: "#e8ecf2",
secondary: "#c94f4f", accent: "#4a7ac9",
s1: ["必殺・ライトニングランス", 250, "metal"],
d1: "光の槍で近距離から相手1体を突く。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
s2: ["騎士の剣", 130, "brave"],
d2: "剣で近距離の相手全員を薙ぎ払う。命中した相手のこうげきが30%の確率で1段階低下する。使った後は2ターン使えない。",
ab: ["白き騎士", "被ダメを15%軽減する。"],
scene: { bgTop: "#dfeaf5", bgBottom: "#8aa8c9", pattern: "rays", effect: "sparkles", effectColor: "#ffffff"},
});
}
export const GOLURK2026_NAMES = ["ゴルーグ", "ごるーぐ", "Golurk"];
export function golurk2026Card(name: string): GeneratedCard {
return fixed20261218("ゴルーグ", {
epithet: "古代の巨人兵", classId: "monster",
elementId: "earth", subElementId: "horror",
hp: 980, atk: 42, def: 38, spd: 30,
form: "humanoid", species: "golurk2026",
skin: "#5a7a8a", hair: "#3a4a5a", primary: "#5a7a8a",
secondary: "#c9a84a", accent: "#7ae8d8",
s1: ["シャドーパンチ", 260, "horror"],
d1: "影の拳で近距離から相手1体を殴る。命中した相手に30%の確率ですくみを付与する。",
s2: ["じしん", 140, "earth"],
d2: "地面を揺らして近距離の相手全員を攻撃する。命中した相手のすばやさが30%の確率で1段階低下する。使った後は2ターン使えない。",
ab: ["てつのこぶし", "近距離わざの与ダメが20%アップする。"],
scene: { bgTop: "#4a5a4a", bgBottom: "#22301f", pattern: "grid", effect: "motes", effectColor: "#c9d8a8"},
});
}
export const DRUDDIGON2026_NAMES = ["クリムガン", "くりむがん", "Druddigon"];
export function druddigon2026Card(name: string): GeneratedCard {
return fixed20261218("クリムガン", {
epithet: "洞窟の赤き竜", classId: "monster",
elementId: "dragon", subElementId: null,
hp: 940, atk: 40, def: 36, spd: 28,
form: "dragon", species: "druddigon2026",
skin: "#c94f4f", hair: "#3a5a8a", primary: "#c94f4f",
secondary: "#3a5a8a", accent: "#f4d84f",
s1: ["ドラゴンクロー", 240, "dragon"],
d1: "鋭い爪で近距離から相手1体を切り裂く。命中した相手のこうげきが30%の確率で1段階低下する。",
s2: ["げきりん", 270, "dragon"],
d2: "暴れ回って近距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
ab: ["さめはだ", "攻撃を受けた時、攻撃した相手に最大HPの1/16のダメージを与える。"],
scene: { bgTop: "#3a2a3a", bgBottom: "#17101f", pattern: "grid", effect: "embers", effectColor: "#c94f7a"},
});
}
export const STUNFISK2026_NAMES = ["マッギョ", "まっぎょ", "Stunfisk"];
export function stunfisk2026Card(name: string): GeneratedCard {
return fixed20261218("マッギョ", {
epithet: "泥底の電撃罠", classId: "monster",
elementId: "earth", subElementId: "thunder",
hp: 930, atk: 36, def: 40, spd: 24,
form: "fish", species: "stunfisk2026",
skin: "#b08954", hair: "#8a6a3a", primary: "#b08954",
secondary: "#8a6a3a", accent: "#e8c84f",
s1: ["どろばくだん", 240, "earth"],
d1: "泥の塊を遠距離から相手1体にぶつける。命中した相手のすばやさが30%の確率で1段階低下する。",
s2: ["ほうでん", 130, "thunder"],
d2: "電気を遠距離の相手全員に放つ。命中した相手に30%の確率で麻痺を付与する。使った後は2ターン使えない。",
ab: ["せいでんき", "攻撃を受けた時、30%の確率で攻撃した相手を麻痺状態にする。"],
scene: { bgTop: "#5a6a3a", bgBottom: "#2a3318", pattern: "grid", effect: "motes", effectColor: "#e8c86a"},
});
}
export const CONKELDURR2026_NAMES = ["ローブシン", "ろーぶしん", "Conkeldurr"];
export function conkeldurr2026Card(name: string): GeneratedCard {
return fixed20261218("ローブシン", {
epithet: "コンクリートの棟梁", classId: "monster",
elementId: "brave", subElementId: null,
hp: 970, atk: 44, def: 36, spd: 24,
form: "humanoid", species: "conkeldurr2026",
skin: "#b08968", hair: "#e8e0d0", primary: "#8a5a7a",
secondary: "#5a4a3a", accent: "#c94f4f",
s1: ["ばくれつパンチ", 260, "brave"],
d1: "渾身の拳で近距離から相手1体を殴る。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
s2: ["アームハンマー", 250, "brave"],
d2: "重い腕を振り下ろして近距離から相手1体を攻撃する。使用後、自分のすばやさが1段階低下する。",
ab: ["こんじょう", "状態異常の時、与ダメが20%アップする。"],
scene: { bgTop: "#c9b896", bgBottom: "#6a5a42", pattern: "grid", effect: "motes", effectColor: "#e8d8a8"},
});
}

// ヘンドリクセン（七つの大罪）【SSR】聖騎士長、
// クリーピー・ブレイブ、HP960・こうげき42・
// すばやさ40 (player spec 2026-12-18)。
// 魔神の血: HP50%以下で灰魔神化へ変身1回・HP引き継ぎ
// (battle.tsx / game.ts hendricksonGreyForm、プレビュー切替)。
// 腐蝕の塔260遠単クリーピー30%毒、万物の腐壊130遠全
// クリーピー30%こうげき1段階低下CT2。
export const HENDRICKSON2026_NAMES = ["ヘンドリクセン", "へんどりくせん", "Hendrickson", "ヘンドリクセン（七つの大罪）", "七つの大罪のヘンドリクセン", "ヘンドリクセン（灰魔神化）", "灰魔神ヘンドリクセン", "魔神化ヘンドリクセン"];
export function hendrickson2026Card(name: string): GeneratedCard {
return fixed20261218("ヘンドリクセン（七つの大罪）", {
epithet: "聖騎士長", classId: "hero",
elementId: "creepy", subElementId: "brave",
hp: 960, atk: 42, def: 34, spd: 40,
form: "humanoid", species: "hendrickson2026",
skin: "#ffe0d0", hair: "#e8ecf2", primary: "#232a4a",
secondary: "#e8ecf2", accent: "#7ac74f",
s1: ["腐蝕の塔", 260, "creepy"],
d1: "腐蝕の塔で遠距離から相手1体を攻撃する。命中した相手に30%の確率で毒を付与する。",
s2: ["万物の腐壊", 130, "creepy"],
d2: "万物の腐壊で遠距離の相手全員を攻撃する。命中した相手のこうげきが30%の確率で1段階低下する。使った後は2ターン使えない。",
ab: ["魔神の血", "HP50%以下になった時、灰魔神化に変身する。HPは引き継ぐ。1試合に1回。"],
scene: { bgTop: "#2a3a2a", bgBottom: "#141f16", pattern: "motes", effect: "sparkles", effectColor: "#a8e86a"},
});
}

// ゼルドリス【UR】敬神、ダークネス・ブレイブ、
// HP1050・こうげき48・すばやさ48 (player spec)。
// 全反応: 被弾時30%回避して威力120反撃
// (musashiDefenseHook)。無慈悲な刃280近単30%
// クリティカルCT1 (calcDamage)、怒りの日140遠全
// 30%やけどCT2。
export const ZELDRIS2026_NAMES = ["ゼルドリス", "ぜるどりす", "Zeldris", "ゼルドリス（七つの大罪）", "七つの大罪のゼルドリス"];
export function zeldris2026Card(name: string): GeneratedCard {
return fixed20261218("ゼルドリス", {
epithet: "敬神", classId: "hero",
elementId: "dark", subElementId: "brave",
hp: 1050, atk: 48, def: 36, spd: 48,
form: "humanoid", species: "zeldris2026",
skin: "#ffe0d0", hair: "#1a1a22", primary: "#c92432",
secondary: "#23232e", accent: "#b04dff",
s1: ["無慈悲な刃", 280, "dark"],
d1: "神速の剣技で近距離から相手1体を斬り裂く。命中した相手に30%の確率でクリティカルになる。使った後は1ターン使えない。",
s2: ["怒りの日", 140, "dark"],
d2: "上空の闇から獄炎を浴びせて遠距離から相手全員を攻撃する。命中した相手に30%の確率でやけどを付与する。使った後は2ターン使えない。",
ab: ["全反応", "攻撃を受けた時、30%の確率で回避して威力120で反撃する。"],
scene: { bgTop: "#3a1a4a", bgBottom: "#120a1e", pattern: "embers", effect: "embers", effectColor: "#c94dff" },
});
}

// メリオダス【UR】憤怒の罪、ダークネス・ブレイブ、
// HP1060・こうげき48・すばやさ46 (player spec)。
// 全反撃: 被弾時30%威力150反撃 (tentenOnHit)。
// 神千斬り280近単30%やけどCT1、トリリオン・ダーク
// 140遠全30%恐怖CT2。読みはルビ (SKILL_RUBY)。
export const MELIODAS2026_NAMES = ["メリオダス", "めりおだす", "Meliodas", "メリオダス（七つの大罪）", "七つの大罪のメリオダス", "団長（七つの大罪）"];
export function meliodas2026Card(name: string): GeneratedCard {
return fixed20261218("メリオダス", {
epithet: "憤怒の罪", classId: "hero",
elementId: "dark", subElementId: "brave",
hp: 1060, atk: 48, def: 36, spd: 46,
form: "humanoid", species: "meliodas2026",
skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e",
secondary: "#ffffff", accent: "#3ecf8a",
s1: ["神千斬り", 280, "dark"],
d1: "獄炎を纏った斬撃を近距離から相手1体に放つ。命中した相手に30%の確率でやけどを付与する。使った後は1ターン使えない。",
s2: ["トリリオン・ダーク", 140, "dark"],
d2: "無数の闇の刃で遠距離から相手全員を貫く。命中した相手に30%の確率で恐怖を付与する。使った後は2ターン使えない。",
ab: ["全反撃", "攻撃を受けた時、30%の確率で威力150で反撃する。"],
scene: { bgTop: "#2a3a2a", bgBottom: "#0e1a12", pattern: "embers", effect: "embers", effectColor: "#3ecf8a" },
});
}

// ダイゴ【SSR】ホウエンチャンピオン、メタル・サイコ、
// HP980・こうげき42・すばやさ38 (player spec)。
// 石マニア: 能力低下を受けない (changeStage/hasClearBody)。
// コメットパンチ270近単メタル30%自こうげき+1 CT1、
// じしん130近全グラウンド30%すくみ CT2。
// 同名フォートナイトのダイゴと候補で分けるため、
// 表示名は作品名付き。旧ホウエンのダイゴもここへ解決。
export const DAIGO2026_NAMES = ["ダイゴ（ポケットモンスター）", "ポケットモンスターのダイゴ", "ホウエンのダイゴ", "ツワブキダイゴ", "デボンのダイゴ", "Steven Stone"];
export function daigo2026Card(name: string): GeneratedCard {
return fixed20261218("ダイゴ（ポケットモンスター）", {
epithet: "ホウエンチャンピオン", classId: "hero",
elementId: "metal", subElementId: "psycho",
hp: 980, atk: 42, def: 36, spd: 38,
form: "humanoid", species: "daigo2026",
skin: "#ffe0d0", hair: "#b8c8d0", primary: "#23232e",
secondary: "#5a7a8a", accent: "#c92432",
s1: ["コメットパンチ", 270, "metal"],
d1: "メタグロスを繰り出し、彗星のようなパンチを近距離から相手1体に放つ。命中した時、30%の確率で自身のこうげきが1段階上昇する。使った後は1ターン使えない。",
s2: ["じしん", 130, "earth"],
d2: "メタグロスを繰り出し、大地を揺らして近距離の相手全員を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は2ターン使えない。",
ab: ["石マニア", "能力低下を受けない。"],
scene: { bgTop: "#4a3a6a", bgBottom: "#1a1426", pattern: "grid", effect: "sparkles", effectColor: "#c9b8ff" },
});
}

// ユメコ【SSR】ゴーストポケモンと暮らす少女、アイス・ホラー、
// HP960・こうげき43・すばやさ44 (player spec)。
// ずっと一緒にいたい: 命中30%凍結。れいとうビーム260遠単
// アイス30%凍結、ふぶき140遠全アイス30%すばやさ-1 CT2。
export const YUMEKO2026_NAMES = ["ユメコ", "ゆめこ", "Yumeko", "ユメコ（ポケットモンスター）", "アニポケのユメコ", "ポケットモンスターのユメコ"];
export function yumeko2026Card(name: string): GeneratedCard {
return fixed20261218("ユメコ", {
epithet: "ゴーストポケモンと暮らす少女", classId: "hero",
elementId: "ice", subElementId: "horror",
hp: 960, atk: 43, def: 34, spd: 44,
form: "humanoid", species: "yumeko2026",
skin: "#ffe0d0", hair: "#a8d8f0", primary: "#ffffff",
secondary: "#5a6ac9", accent: "#e03a4a",
s1: ["れいとうビーム", 260, "ice"],
d1: "冷気を遠距離から相手1体に放って凍らせる。命中した相手に30%の確率で凍結を付与する。",
s2: ["ふぶき", 140, "ice"],
d2: "白い闇の吹雪で遠距離から相手全員を包む。命中した相手のすばやさを30%の確率で1段階低下する。使った後は2ターン使えない。",
ab: ["ずっと一緒にいたい", "攻撃が命中した時、30%の確率で相手に凍結を付与する。"],
scene: { bgTop: "#bfe6f5", bgBottom: "#3a4a7a", pattern: "sparkles", effect: "sparkles", effectColor: "#a8e0ff" },
});
}

// モモンガ（ちいかわ）【R】褒められたいモモンガ、
// ラブリー・フェイカー、HP840・こうげき31・すばやさ42
// (player spec)。褒めろ: 被弾時30%相手に興奮。
// 滑空200近単ウィンド30%すくみ、おねだり-遠全
// ラブリー相手全体30%興奮CT1。読みはルビ。
// 同名アインズ（モモンガ）と候補で分ける。
export const MOMONGA2026_NAMES = ["モモンガ（ちいかわ）", "ちいかわのモモンガ", "Momonga（ちいかわ）"];
export function momonga2026Card(name: string): GeneratedCard {
return fixed20261218("モモンガ（ちいかわ）", {
epithet: "褒められたいモモンガ", classId: "monster",
elementId: "lovely", subElementId: "faker",
hp: 840, atk: 31, def: 28, spd: 42,
form: "beast", species: "momonga2026",
skin: "#ffffff", hair: "#a8d8f0", primary: "#ffffff",
secondary: "#ffd7ec", accent: "#f49ac1",
s1: ["滑空", 200, "wind"],
d1: "膜を広げて滑空し、近距離から相手1体に体当たりする。命中した相手に30%の確率ですくみを付与する。",
s2: ["おねだり", 0, "lovely"],
d2: "かわいくおねだりして遠距離から相手全員を惑わせる。相手全体に30%の確率で興奮を付与する。使った後は1ターン使えない。",
ab: ["褒めろ", "攻撃を受けた時、30%の確率で相手に興奮を付与する。"],
scene: { bgTop: "#cfeeff", bgBottom: "#7ab86a", pattern: "sparkles", effect: "sparkles", effectColor: "#ffd7ec" },
});
}

// 邪蒼鎧デルメゼ【LR】邪蒼鎧、メタル・ダークネス、
// HP2900・こうげき50・すばやさ42 (player spec)。
// 邪蒼鎧: 被ダメ25%軽減 (calcDamage)、ターン終了時
// 最大HP5%回復 (genericTurnEndRegen)。ファイナルレイ
// 300遠単ダークネス30%恐怖CT1、魔蝕150近全
// ダークネス30%幻・呪いCT3。読みはルビ。
export const DELMEZE2026_NAMES = ["邪蒼鎧デルメゼ", "デルメゼ", "じゃそうがいデルメゼ", "Delmeze", "邪蒼鎧デルメゼ（ドラゴンクエストX）", "ドラゴンクエストXのデルメゼ", "ドラクエXのデルメゼ"];
export function delmeze2026Card(name: string): GeneratedCard {
return fixed20261218("邪蒼鎧デルメゼ", {
epithet: "邪蒼鎧", classId: "monster",
elementId: "metal", subElementId: "dark",
hp: 2900, atk: 50, def: 44, spd: 42,
form: "beast", species: "delmeze2026",
skin: "#2a3a5a", hair: "#1a1a2a", primary: "#2a7ae0",
secondary: "#14141f", accent: "#9a6aff",
s1: ["ファイナルレイ", 300, "dark"],
d1: "前方に強烈な光線を放ち、遠距離から相手1体を貫く。命中した相手に30%の確率で恐怖を付与する。使った後は1ターン使えない。",
s2: ["魔蝕", 150, "dark"],
d2: "周囲を魔力で蝕み、近距離の相手全員を攻撃する。命中した相手に30%の確率で幻と呪いを付与する。使った後は3ターン使えない。",
ab: ["邪蒼鎧", "被ダメを25%軽減する。毎ターン終了時、HPを最大HPの5%回復する。"],
scene: { bgTop: "#1a2a4a", bgBottom: "#0a0a18", pattern: "grid", effect: "embers", effectColor: "#6ac9ff" },
});
}

// 相澤消太抹消ヒーロー イレイザー・ヘッド、
// ダークネス・ブレイブ、HP950・こうげき42・すばやさ44
// (player spec)。抹消: 命中30%封印。捕縛布260近単
// メタル30%拘束、抹消の視線-遠全ダークネス能力上昇
// 解除+30%封印CT2。読みはルビ。
export const AIZAWA2026_NAMES = ["相澤消太", "あいざわしょうた", "イレイザーヘッド", "イレイザー・ヘッド", "相澤", "Shota Aizawa", "Eraser Head", "相澤消太（僕のヒーローアカデミア）", "僕のヒーローアカデミアの相澤消太"];
export function aizawa2026Card(name: string): GeneratedCard {
return fixed20261218("相澤消太", {
epithet: "抹消ヒーロー イレイザー・ヘッド", classId: "hero",
elementId: "dark", subElementId: "brave",
hp: 950, atk: 42, def: 34, spd: 44,
form: "humanoid", species: "aizawa2026",
skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e",
secondary: "#c0c8d4", accent: "#e03a4a",
s1: ["捕縛布", 260, "metal"],
d1: "捕縛布で近距離から相手1体を拘束する。命中した相手に30%の確率で拘束を付与する。",
s2: ["抹消の視線", 0, "dark"],
d2: "凝視して遠距離の相手全員の個性を抹消する。相手全員の能力上昇を解除し、30%の確率で封印を付与する。使った後は2ターン使えない。",
ab: ["抹消", "攻撃が命中した時、30%の確率で相手に封印を付与する。"],
scene: { bgTop: "#2a2a3a", bgBottom: "#101018", pattern: "grid", effect: "embers", effectColor: "#ff8a5c"},
});
}

// 魔神王魔神族の長、ダークネス・ホラー、
// HP2900・こうげき50・すばやさ40 (player spec)。
// 支配者: 被弾ダメージ20%回復、能力低下は代わりに
// 同じ能力+1。薙ぎ払い150近全メタル30%すくみCT1、
// 嘆息の賢人150遠全ファイア30%やけどCT1。ルビ。
export const DEMONKING2026_NAMES = ["魔神王", "まじんおう", "Demon King", "魔神王（七つの大罪）", "七つの大罪の魔神王"];
export function demonking2026Card(name: string): GeneratedCard {
return fixed20261218("魔神王", {
epithet: "魔神族の長", classId: "monster",
elementId: "dark", subElementId: "horror",
hp: 2900, atk: 50, def: 44, spd: 40,
form: "beast", species: "demonking2026",
skin: "#3a3a4a", hair: "#e8e8f2", primary: "#14141f",
secondary: "#5a2a7a", accent: "#9a6aff",
s1: ["薙ぎ払い", 150, "metal"],
d1: "巨大な大剣で近距離の相手全員を薙ぎ払う。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
s2: ["嘆息の賢人", 150, "flame"],
d2: "生成した顔から遠距離の相手全員へ大規模な炎を吐く。命中した相手に30%の確率でやけどを付与する。使った後は1ターン使えない。",
ab: ["支配者", "攻撃を受けた時、そのダメージの20%分HPを回復する。能力低下を受けた時、代わりに同じ能力が1段階上昇する。"],
scene: { bgTop: "#1a1026", bgBottom: "#05050f", pattern: "motes", effect: "embers", effectColor: "#9a6aff"},
});
}

// マエル四大天使、ホーリー・ファイア、
// HP1070・こうげき49・すばやさ44 (player spec)。
// 太陽: HP50%以下で戒禁暴走へ変身1回・HP引き継ぎ、
// ターンごとに与ダメ10%アップ最大30% (battle.tsx)。
// 救済の矢280遠単ホーリー30%封印CT1、真実の鐘140遠全
// ホーリー30%こうげき1段階低下CT2。読みはルビ。
export const MAEL2026_NAMES = ["マエル", "まえる", "Mael", "マエル（七つの大罪）", "七つの大罪のマエル", "マエル（戒禁暴走）", "戒禁暴走マエル", "四大天使マエル"];
export function mael2026Card(name: string): GeneratedCard {
return fixed20261218("マエル", {
epithet: "四大天使", classId: "hero",
elementId: "holy", subElementId: "flame",
hp: 1070, atk: 49, def: 36, spd: 44,
form: "humanoid", species: "mael2026",
skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff",
secondary: "#c9a227", accent: "#ff7a1a",
s1: ["救済の矢", 280, "holy"],
d1: "光の矢で遠距離から相手1体を貫く。命中した相手に30%の確率で封印を付与する。使った後は1ターン使えない。",
s2: ["真実の鐘", 140, "holy"],
d2: "鐘の音で遠距離の相手全員を打ちのめす。命中した相手のこうげきが30%の確率で1段階低下する。使った後は2ターン使えない。",
ab: ["太陽", "HP50%以下になった時、戒禁を取り込み変身する。HPは引き継ぐ。ターンごとに与ダメが10%アップする（最大30%）。"],
scene: { bgTop: "#f6d98a", bgBottom: "#7a4a12", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8"},
});
}

// 最高神女神族の創造主、ホーリー・ウィンド、
// HP2900・こうげき50・すばやさ42 (player spec)。
// 魔力無効化: 状態異常無効・被ダメ20%軽減。閃光300
// 遠単ホーリー30%幻CT2、竜巻150遠全ウィンド30%
// すくみCT3。読みはルビ。
export const SUPREME2026_NAMES = ["最高神", "さいこうしん", "Supreme Deity", "最高神（七つの大罪）", "七つの大罪の最高神"];
export function supreme2026Card(name: string): GeneratedCard {
return fixed20261218("最高神", {
epithet: "女神族の創造主", classId: "mage",
elementId: "holy", subElementId: "wind",
hp: 2900, atk: 50, def: 42, spd: 42,
form: "humanoid", species: "supreme2026",
skin: "#ffffff", hair: "#ffe9a8", primary: "#ffffff",
secondary: "#bfe6f5", accent: "#ffd76a",
s1: ["閃光", 300, "holy"],
d1: "光速の光で遠距離から相手1体を貫く。命中した相手に30%の確率で幻を付与する。使った後は2ターン使えない。",
s2: ["竜巻", 150, "wind"],
d2: "あらゆるものを切り裂く暴風を起こし、遠距離の相手全員を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は3ターン使えない。",
ab: ["魔力無効化", "状態異常を受けず、被ダメを20%軽減する。"],
scene: { bgTop: "#fff3b0", bgBottom: "#7ab8e8", pattern: "rays", effect: "sparkles", effectColor: "#ffffff"},
});
}

// 翠将鬼ジェルザーク翠将鬼、リーフ・ファイア、
// HP1070・こうげき48・すばやさ38 (player spec)。
// 徴兵の号令: 開始時味方全体こうげき+1。翠光魔弾280
// 遠単リーフ30%幻CT1、リミットボルケーノ150遠全
// ファイア30%やけどCT3。読みはルビ。
export const JELZARK2026_NAMES = ["翠将鬼ジェルザーク", "ジェルザーク", "すいしょうきジェルザーク", "Jelzark", "翠将鬼ジェルザーク（ドラゴンクエストX）", "ドラゴンクエストXのジェルザーク"];
export function jelzark2026Card(name: string): GeneratedCard {
return fixed20261218("翠将鬼ジェルザーク", {
epithet: "翠将鬼", classId: "monster",
elementId: "leaf", subElementId: "flame",
hp: 1070, atk: 48, def: 38, spd: 38,
form: "beast", species: "jelzark2026",
skin: "#7ac7b8", hair: "#2a7a6a", primary: "#3ecf9a",
secondary: "#c9d8d2", accent: "#ff8a5c",
s1: ["翠光魔弾", 280, "leaf"],
d1: "翠の魔弾を遠距離から相手1体へ放つ。命中した相手に30%の確率で幻を付与する。使った後は1ターン使えない。",
s2: ["リミットボルケーノ", 150, "flame"],
d2: "周囲にマグマを出現させ、遠距離の相手全員を攻撃する。命中した相手に30%の確率でやけどを付与する。使った後は3ターン使えない。",
ab: ["徴兵の号令", "バトル開始時、味方全体のこうげきが1段階上昇する。"],
scene: { bgTop: "#123a2a", bgBottom: "#081a12", pattern: "grid", effect: "embers", effectColor: "#3ecf9a"},
});
}

// 羅刹王バラシュナ羅刹王、ドラゴン・ダークネス、
// HP3000・こうげき50・すばやさ44 (player spec)。
// 羅刹王の覇道: 与ダメ20%アップ・被ダメ20%軽減。
// 羅刹弾300遠単ダークネス30%恐怖CT1、八門崩絶150
// 遠全ダークネス30%攻速-1CT3。読みはルビ。
export const BARASHUNA2026_NAMES = ["羅刹王バラシュナ", "バラシュナ", "らせつおうバラシュナ", "Barashuna", "羅刹王バラシュナ（ドラゴンクエストX）", "ドラゴンクエストXのバラシュナ"];
export function barashuna2026Card(name: string): GeneratedCard {
return fixed20261218("羅刹王バラシュナ", {
epithet: "羅刹王", classId: "monster",
elementId: "dragon", subElementId: "dark",
hp: 3000, atk: 50, def: 44, spd: 44,
form: "beast", species: "barashuna2026",
skin: "#23232e", hair: "#c9a227", primary: "#14141f",
secondary: "#c9a227", accent: "#e03a4a",
s1: ["羅刹弾", 300, "dark"],
d1: "前方直線状に魔弾を放ち、遠距離から相手1体を攻撃する。命中した相手に30%の確率で恐怖を付与する。使った後は1ターン使えない。",
s2: ["八門崩絶", 150, "dark"],
d2: "八方向に破壊の力を放ち、遠距離の相手全員を攻撃する。命中した相手のこうげきとすばやさが30%の確率で1段階低下する。使った後は3ターン使えない。",
ab: ["羅刹王の覇道", "与ダメが20%アップし、被ダメを20%軽減する。"],
scene: { bgTop: "#2a1026", bgBottom: "#0a0512", pattern: "rays", effect: "embers", effectColor: "#e03a4a"},
});
}

// 佐藤和真最弱職の冒険者、ノーン・フェイカー、
// HP880・こうげき34・すばやさ42 (player spec)。
// 高い幸運: 命中30%クリティカル与ダメ50%アップ。
// ドレインタッチ240近単ダークネス与ダメ20%吸収、
// 窃盗-遠単フェイカー能力上昇解除+こうげき-1CT1。ルビ。
export const KAZUMA2026_NAMES = ["佐藤和真", "さとうかずま", "カズマ（このすば）", "このすばのカズマ", "Kazuma Satou", "佐藤和真（この素晴らしい世界に祝福を！）"];
export function kazuma2026Card(name: string): GeneratedCard {
return fixed20261218("佐藤和真", {
epithet: "最弱職の冒険者", classId: "hero",
elementId: "normal", subElementId: "faker",
hp: 880, atk: 34, def: 30, spd: 42,
form: "humanoid", species: "kazuma2026",
skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2e7d32",
secondary: "#ffffff", accent: "#38bdf8",
s1: ["ドレインタッチ", 240, "dark"],
d1: "触れた相手の魔力と体力を近距離から吸収する。与えたダメージの20%分HPを回復する。",
s2: ["窃盗", 0, "faker"],
d2: "相手の所有物を遠距離から奪い取る。相手の能力上昇を解除し、こうげきを1段階低下する。使った後は1ターン使えない。",
ab: ["高い幸運", "攻撃が命中した時、30%の確率でクリティカルとなり与ダメが50%アップする。"],
scene: { bgTop: "#bfe6f5", bgBottom: "#3a7a4a", pattern: "sparkles", effect: "sparkles", effectColor: "#9adcff"},
});
}

// 冥骸魔レギルラッゾ＆獣魔ローガスト聖守護者、
// ホラー・ダークネス、HP1090・こうげき48・すばやさ42
// (player spec)。二体連携: 命中30%威力100追撃。
// 狂い裂き280近単ブレイブ30%恐怖CT1、シールド
// ブーメラン140遠全メタル30%こうげき-1CT2。ルビ。
export const REGILRAZZO2026_NAMES = ["冥骸魔レギルラッゾ＆獣魔ローガスト", "レギルラッゾ＆ローガスト", "レギルラッゾ", "ローガスト", "めいがいまレギルラッゾ＆じゅうまローガスト", "冥骸魔レギルラッゾ", "獣魔ローガスト"];
export function regilrazzo2026Card(name: string): GeneratedCard {
return fixed20261218("冥骸魔レギルラッゾ＆獣魔ローガスト", {
epithet: "聖守護者", classId: "monster",
elementId: "horror", subElementId: "dark",
hp: 1090, atk: 48, def: 40, spd: 42,
form: "beast", species: "regilrazzo2026",
skin: "#b8a8e8", hair: "#e03a6a", primary: "#5a3a8a",
secondary: "#23232e", accent: "#38bdf8",
s1: ["狂い裂き", 280, "brave"],
d1: "ローガストが爪で近距離から相手1体を切り裂き、レギルラッゾが追い討ちする。命中した相手に30%の確率で恐怖を付与する。使った後は1ターン使えない。",
s2: ["シールドブーメラン", 140, "metal"],
d2: "レギルラッゾが盾を投げ、遠距離の相手全員を薙ぎ払う。命中した相手のこうげきが30%の確率で1段階低下する。使った後は2ターン使えない。",
ab: ["二体連携", "攻撃が命中した時、30%の確率でもう一体が威力100の追撃を行う。"],
scene: { bgTop: "#2a1a4a", bgBottom: "#0a0618", pattern: "grid", effect: "embers", effectColor: "#f06292"},
});
}

// 人造人間17号自然保護官、メタル・エレキ、
// HP970・こうげき43・すばやさ46 (player spec)。
// 永久エネルギー炉: 命中30%自身すばやさ+1。
// パワーブリッツ260遠単エレキ30%麻痺、バリヤー
// -遠全エレキ味方全体被ダメ30%軽減1ターンCT2。
// 「17号」でもヒット。読みはルビ（文字の上）。
export const ANDROID172026_NAMES = ["人造人間17号", "17号", "じんぞうにんげん17ごう", "じんぞうにんげん１７ごう", "人造人間１７号", "１７号", "Android 17", "人造人間17号（ドラゴンボール）", "ドラゴンボールの人造人間17号"];
export function android172026Card(name: string): GeneratedCard {
return fixed20261218("人造人間17号", {
epithet: "自然保護官", classId: "hero",
elementId: "metal", subElementId: "thunder",
hp: 970, atk: 43, def: 34, spd: 46,
form: "humanoid", species: "android172026",
skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e",
secondary: "#e86a2a", accent: "#38bdf8",
s1: ["パワーブリッツ", 260, "thunder"],
d1: "片手から気功波を遠距離へ放ち、相手1体を攻撃する。命中した相手に30%の確率で麻痺を付与する。",
s2: ["バリヤー", 0, "thunder"],
d2: "球状の障壁で味方全員を守る。1ターンの間、味方全員の被ダメを30%軽減する。使った後は2ターン使えない。",
ab: ["永久エネルギー炉", "攻撃が命中した時、30%の確率で自身のすばやさが1段階上昇する。"],
scene: { bgTop: "#3a2a5a", bgBottom: "#14101f", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8"},
});
}

// 人造人間18号クリリンの妻、メタル・ラブリー、
// HP960・こうげき43・すばやさ47 (player spec)。
// 永久エネルギー炉: 命中30%自身こうげき+1。
// 気円斬270遠単ウィンド30%クリティカル、
// パワーブリッツ140遠全ブレイブ30%麻痺CT2。
// 「18号」でもヒット。読みはルビ（文字の上）。
export const ANDROID182026_NAMES = ["人造人間18号", "18号", "じんぞうにんげん18ごう", "じんぞうにんげん１８ごう", "人造人間１８号", "１８号", "Android 18", "人造人間18号（ドラゴンボール）", "ドラゴンボールの人造人間18号"];
export function android182026Card(name: string): GeneratedCard {
return fixed20261218("人造人間18号", {
epithet: "クリリンの妻", classId: "hero",
elementId: "metal", subElementId: "lovely",
hp: 960, atk: 43, def: 33, spd: 47,
form: "humanoid", species: "android182026",
skin: "#ffe0d0", hair: "#f6e3a1", primary: "#3a3a8c",
secondary: "#ffffff", accent: "#f4c92f",
s1: ["気円斬", 270, "wind"],
d1: "円盤状の気の刃を遠距離へ放ち、相手1体を切り裂く。30%の確率でクリティカルになる。",
s2: ["パワーブリッツ", 140, "brave"],
d2: "両手から気功波の連射を遠距離へ放ち、相手全員を攻撃する。命中した相手に30%の確率で麻痺を付与する。使った後は2ターン使えない。",
ab: ["永久エネルギー炉", "攻撃が命中した時、30%の確率で自身のこうげきが1段階上昇する。"],
scene: { bgTop: "#2a3a7a", bgBottom: "#10142e", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8"},
});
}

// アベンガネ除念師、ホーリー・リーフ、
// HP900・こうげき35・すばやさ38 (player spec)。
// 除念: 命中30%味方全体の状態異常解除。
// 念獣240近単ホーリー能力上昇解除、森の精霊の儀式
// -遠全リーフ味方全体状態異常解除+HP10%回復。
// 読みはルビ（文字の上）。
export const ABENGANE2026_NAMES = ["アベンガネ", "あべんがね", "Abengane", "アベンガネ（ハンターハンター）", "ハンターハンターのアベンガネ"];
export function abengane2026Card(name: string): GeneratedCard {
return fixed20261218("アベンガネ", {
epithet: "除念師", classId: "hero",
elementId: "holy", subElementId: "leaf",
hp: 900, atk: 35, def: 30, spd: 38,
form: "humanoid", species: "abengane2026",
skin: "#8a5a3a", hair: "#1a1a22", primary: "#2e7d32",
secondary: "#f5e6c8", accent: "#ffe9a8",
s1: ["念獣", 240, "leaf"],
d1: "念で生み出した獣を近距離の相手1体へ放つ。命中した相手の能力上昇を解除する。",
s2: ["森の精霊の儀式", 0, "holy"],
d2: "森の精霊へ祈りを捧げる儀式を行う。味方全員の状態異常を解除し、HPを最大HPの10%回復する。",
ab: ["除念", "味方が状態異常を受けた時、30%の確率でその状態異常を解除する。"],
scene: { bgTop: "#1e4a2a", bgBottom: "#0a1f12", pattern: "sparkles", effect: "sparkles", effectColor: "#b5e048"},
});
}

// 人造人間16号戦い嫌いの人造人間、メタル・リーフ、
// HP1000・こうげき44・すばやさ36 (player spec)。
// 優しい心: 命中30%味方全体HP5%回復。
// ロケット260遠単メタル30%すくみ、ヘルズエレキ
// 140遠全エレキ30%幻CT2。「16号」でもヒット。
// 読みはルビ（文字の上）。
export const ANDROID162026_NAMES = ["人造人間16号", "16号", "じんぞうにんげん16ごう", "じんぞうにんげん１６ごう", "人造人間１６号", "１６号", "Android 16", "人造人間16号（ドラゴンボール）", "ドラゴンボールの人造人間16号"];
export function android162026Card(name: string): GeneratedCard {
return fixed20261218("人造人間16号", {
epithet: "戦い嫌いの人造人間", classId: "hero",
elementId: "metal", subElementId: "leaf",
hp: 1000, atk: 44, def: 38, spd: 36,
form: "humanoid", species: "android162026",
skin: "#ffe0d0", hair: "#c94f2a", primary: "#2e7d32",
secondary: "#23232e", accent: "#f4c92f",
s1: ["ロケットパンチ", 260, "metal"],
d1: "腕を切り離してロケットパンチを遠距離の相手1体へ放つ。命中した相手に30%の確率ですくみを付与する。",
s2: ["ヘルズフラッシュ", 140, "thunder"],
d2: "両手から電撃を遠距離へ放ち、相手全員を攻撃する。命中した相手に30%の確率で幻を付与する。使った後は2ターン使えない。",
ab: ["優しい心", "攻撃が命中した時、30%の確率で味方全員のHPを最大HPの5%回復する。"],
scene: { bgTop: "#2a5a3a", bgBottom: "#0f2416", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8"},
});
}

// セルマックスレッドリボン軍の最終兵器、
// ブレイブ・クリーピー、HP3000・こうげき50・
// すばやさ38 (player spec)。
// 暴走: 命中30%自身こうげき+1。
// マキシマム300近単ブレイブ30%すくみCT1、
// 怪光線150遠全クリーピー30%麻痺CT3。
// 読みはルビ（文字の上）。
export const CELLMAX2026_NAMES = ["セルマックス", "せるまっくす", "Cell Max", "セルマックス（ドラゴンボール）", "ドラゴンボールのセルマックス"];
export function cellmax2026Card(name: string): GeneratedCard {
return fixed20261218("セルマックス", {
epithet: "レッドリボン軍の最終兵器", classId: "monster",
elementId: "brave", subElementId: "creepy",
hp: 3000, atk: 50, def: 40, spd: 38,
form: "humanoid", species: "cellmax2026",
skin: "#c94f5a", hair: "#7a1a2a", primary: "#a11a2a",
secondary: "#3a0a12", accent: "#f4c92f",
s1: ["マキシマムスマッシュ", 300, "brave"],
d1: "巨大な拳を近距離の相手1体へ叩き込む。命中した相手に30%の確率ですくみを付与する。使った後は1ターン使えない。",
s2: ["怪光線", 150, "thunder"],
d2: "口から怪光線を遠距離へ放ち、相手全員を攻撃する。命中した相手に30%の確率で麻痺を付与する。使った後は3ターン使えない。",
ab: ["暴走", "攻撃が命中した時、30%の確率で自身のこうげきが1段階上昇する。"],
scene: { bgTop: "#5a0f1a", bgBottom: "#1a0508", pattern: "rays", effect: "embers", effectColor: "#ff6a4a"},
});
}

// トルネコ【SR】旅の商人、ノーン・ブレイブ、
// HP920・こうげき36・すばやさ34 (player spec
// 2026-12-18、ドラゴンクエストIV)。商人の知恵:
// ターン終了時HP割合最低の味方を最大HP5%回復
// (battle.tsx pitouHolders)。はかいのてっきゅう
// 240近単ブレイブ30%すくみ、けんじゃの石180
// 全体回復CT2 (ALL_HEAL_SKILLS)。読みはルビ。
export const TORNEKO2026_NAMES = ["トルネコ", "とるねこ", "Torneko", "トルネコ（ドラゴンクエストIV）", "ドラゴンクエストIVのトルネコ", "DQ4のトルネコ"];
export function torneko2026Card(name: string): GeneratedCard {
return fixed20261218("トルネコ", {
epithet: "旅の商人", classId: "hero",
elementId: "normal", subElementId: "brave",
hp: 920, atk: 36, def: 32, spd: 34,
form: "humanoid", species: "torneko2026",
skin: "#ffe0d0", hair: "#2a4a8a", primary: "#7a9ac8",
secondary: "#8a2a6a", accent: "#5a8a3a",
s1: ["はかいのてっきゅう", 240, "metal"],
d1: "重い鉄球を振り回して近距離から相手1体を攻撃する。命中した相手に30%の確率ですくみを付与する。",
s2: ["けんじゃの石", 180, "light"],
d2: "賢者の石の光で味方全員のHPを180回復する。使った後は2ターン使えない。",
ab: ["商人の知恵", "ターン終了時、HP割合が最も低い味方のHPを最大HPの5%回復する。"],
scene: { bgTop: "#7ec8f4", bgBottom: "#3a7a3a", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8"},
});
}

// ライアン＆ホイミン【SR】王宮の戦士たち、
// ブレイブ・ホーリー、HP940・こうげき38・
// すばやさ32 (player spec 2026-12-18)。
// 友情タッグ: 攻撃を受けた時、最大HPの5%回復
// (1戦闘2回まで、battle.tsx)。疾風コンビ
// ネーション250近単ブレイブ30%自身こうげき+1、
// 絆のいやし220単体回復CT1。「ライアン」
// 「ホイミン」でもヒット。読みはルビ。
export const RYANHOIMIN2026_NAMES = ["ライアン＆ホイミン", "ライアン&ホイミン", "ライアンとホイミン", "ライアン", "ホイミン", "らいあん", "ほいみん", "Ragnar", "Hoimin", "ライアン＆ホイミン（ドラゴンクエストIV）"];
export function ryanhoimin2026Card(name: string): GeneratedCard {
return fixed20261218("ライアン＆ホイミン", {
epithet: "王宮の戦士たち", classId: "swordsman",
elementId: "brave", subElementId: "light",
hp: 940, atk: 38, def: 36, spd: 32,
form: "humanoid", species: "ryanhoimin2026",
skin: "#ffe0d0", hair: "#2a4a8a", primary: "#e86a7a",
secondary: "#c81e2a", accent: "#f4c92f",
s1: ["疾風コンビネーション", 250, "brave"],
d1: "ライアンの剣とホイミンの援護で近距離から相手1体を攻撃する。命中した時、30%の確率で自身のこうげきが1段階上昇する。",
s2: ["絆のいやし", 220, "light"],
d2: "ホイミンのいやしで味方1体のHPを220回復する。使った後は1ターン使えない。",
ab: ["友情タッグ", "攻撃を受けた時、自身のHPを最大HPの5%回復する。1戦闘に2回まで発動する。"],
scene: { bgTop: "#7ec8f4", bgBottom: "#4a8a3a", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8"},
});
}

// ヒードラン【SSR】かこうポケモン、ファイア・
// メタル、HP1040・こうげき44・すばやさ36
// (player spec 2026-12-18)。もらいび: ファイア
// 無効+こうげき+1 (ceruledgeFlashFire)。
// マグマストーム270遠単ファイア30%拘束CT1、
// ラスターカノン130遠単メタル30%こうげき-1。
// ヒードラナイトでメガヒードランへ。
export const HEATRAN2026_NAMES = ["ヒードラン", "ひーどらん", "Heatran"];
export function heatran2026Card(name: string): GeneratedCard {
return fixed20261218("ヒードラン", {
epithet: "かこうポケモン", classId: "monster",
elementId: "flame", subElementId: "metal",
hp: 1040, atk: 44, def: 44, spd: 36,
form: "beast", species: "heatran",
skin: "#8a5a4a", hair: "#6a6f7a", primary: "#a85a3a",
secondary: "#6a6f7a", accent: "#f68a2e",
s1: ["マグマストーム", 270, "flame"],
d1: "熔岩の渦で遠距離から相手1体を攻撃する。命中した相手に30%の確率で拘束状態を付与する。使った後は1ターン使えない。",
s2: ["ラスターカノン", 130, "metal"],
d2: "鋼の光を遠距離から放って相手1体を攻撃する。命中した相手に30%の確率でこうげきを1段階低下させる。",
ab: ["もらいび", "ファイアの攻撃を受けた時、ダメージを受けずにこうげきが1段階上昇する。"],
scene: { bgTop: "#2a0d2e", bgBottom: "#12030f", pattern: "vortex", effect: "embers", effectColor: "#f68a2e"},
});
}

// メガヒードラン【UR・暫定】熔岩ポケモン、
// ファイア・メタル、HP1070・こうげき48・
// すばやさ30 (ヒードラナイト追加 2026-12-18)。
// みずがため: ウォータ被弾でぼうぎょ+1
// (battle.tsx)。マグマストーム280遠単
// ファイア30%やけどCT1、ねっぷう140遠全
// ファイア30%やけどCT2。
export const MEGAHEATRAN_NAMES = ["メガヒードラン", "めがひーどらん", "Mega Heatran"];
export function megaheatranCard(name: string): GeneratedCard {
return fixed20261218("メガヒードラン", {
epithet: "熔岩ポケモン", classId: "monster",
elementId: "flame", subElementId: "metal",
hp: 1070, atk: 48, def: 44, spd: 30,
form: "beast", species: "megaheatran",
skin: "#c84a2a", hair: "#8a8f9a", primary: "#d85a2a",
secondary: "#6a6f7a", accent: "#f6a02e",
s1: ["マグマストーム", 280, "flame"],
d1: "熔岩の渦で遠距離から相手1体を攻撃する。命中した相手に30%の確率でやけどを付与する。使った後は1ターン使えない。",
s2: ["ねっぷう", 140, "flame"],
d2: "熱い風で遠距離から相手全員を攻撃する。命中した相手に30%の確率でやけどを付与する。使った後は2ターン使えない。",
ab: ["みずがため", "ウォータの攻撃を受けた時、ぼうぎょが1段階上昇する。"],
scene: { bgTop: "#2a0d2e", bgBottom: "#12030f", pattern: "vortex", effect: "embers", effectColor: "#f68a2e"},
});
}

// ライザリン・シュタウト【SR】錬金術士、
// ラブリー・リーフ、HP890・こうげき36・
// すばやさ42 (player spec 2026-12-18)。
// 錬金術の真髄: 命中30%自身こうげき+1。
// 錬金爆弾240遠単ファイア30%やけど、
// フォトンクエーサー130遠全ホーリー30%幻CT2。
// 裸名「ライザ」はメイドインアビスのライザと
// 候補選択 (collisions)。読みはルビ。
export const RYZA2026_NAMES = ["ライザリン・シュタウト", "ライザリンシュタウト", "ライザ（ライザのアトリエ）", "ライザのアトリエのライザ", "Reisalin Stout", "Ryza"];
export function ryza2026Card(name: string): GeneratedCard {
return fixed20261218("ライザリン・シュタウト", {
epithet: "錬金術士", classId: "alchemist",
elementId: "lovely", subElementId: "leaf",
hp: 890, atk: 36, def: 28, spd: 42,
form: "humanoid", species: "ryza2026",
skin: "#ffe0d0", hair: "#8a5a3a", primary: "#ffffff",
secondary: "#c94f2a", accent: "#f4c92f",
s1: ["錬金爆弾", 240, "flame"],
d1: "錬金術で作った爆弾を遠距離の相手1体へ投げる。命中した相手に30%の確率でやけどを付与する。",
s2: ["フォトンクエーサー", 130, "holy"],
d2: "巨大な魔法陣から光を遠距離の相手全員へ降らせる。命中した相手に30%の確率で幻を付与する。使った後は2ターン使えない。",
ab: ["錬金術の真髄", "攻撃が命中した時、30%の確率で自身のこうげきが1段階上昇する。"],
scene: { bgTop: "#7ec8f4", bgBottom: "#3a7a3a", pattern: "sparkles", effect: "sparkles", effectColor: "#ffe9a8"},
});
}
