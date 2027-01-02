// オリジナルイラスト箱 (player request 2026-12-16).
//
// Fixed-card-grade original illustrations are prepared in
// advance and kept in a "box". When an unregistered original
// name is summoned, the best-matching UNUSED illustration is
// taken out of the box (matched on element, body form, name
// keywords, colour and gender feel) instead of generating a
// new picture — so a public release does not burn image
// generation on every original summon, and generation rate
// limits never stall a summon the box can cover.
//
// Rules (see original-art-box-queue.md):
//   - The same name always keeps the same illustration
//     (the claim is recorded by card name — server:
//     art_box_claims table; browser-local save: boxClaims).
//   - Once assigned, an illustration leaves the unused box
//     forever and is never reused for another name, even if
//     the card is deleted or the save is reset.
//   - Only when no unused illustration matches well enough
//     does the summon fall through to the usual generation.
//     There is never a placeholder picture.
//
// The picture files live in client/src/assets/boxNNN-art.webp
// and are imported by client/src/art/art-box.ts so the art
// pack (scripts/art-pack.mjs) ships them to the art-0/art-1
// branches for the GitHub Pages build. New batches of 20 are
// appended to ART_BOX below with search tags; ids are never
// renumbered or reused.
//
// This module is pure data + scoring with no imports, shared
// by the server actions and the browser-local backend.

export interface ArtBoxEntry {
  /** Stable id, also the asset file stem: box001 -> box001-art.webp */
  id: string;
  /** Motif name for reports (not shown in game). */
  motif: string;
  /** Primary element id (game ELEMENT_NAMES key). */
  element: string;
  /** Secondary element ids the picture also fits. */
  subElements: string[];
  /** Body forms the picture fits (appearance.form values). */
  forms: string[];
  gender: "female" | "male" | "neutral";
  /** Dominant colour families: red/pink/orange/yellow/green/teal/blue/purple/brown/white/black/silver/gold/rainbow */
  colors: string[];
  /** Japanese substrings that strongly suggest this picture. */
  keywords: string[];
  /** Free-form search tags: race / weapon / background / mood. */
  tags: string[];
}

export const ART_BOX: ArtBoxEntry[] = [
  // ---- バッチ1 (2026-12-16): 属性19種を一巡＋スライム ----
  {
    id: "box001", motif: "炎の竜騎士少女", element: "flame", subElements: ["dragon", "brave"],
    forms: ["humanoid"], gender: "female", colors: ["red", "black", "gold"],
    keywords: ["炎", "焔", "火", "竜騎士", "ドラゴン", "槍", "溶岩", "マグマ", "紅"],
    tags: ["人間", "竜人", "騎士", "槍", "火山", "溶岩", "ツインテール", "角", "翼"],
  },
  {
    id: "box002", motif: "深海の人魚姫", element: "water", subElements: ["lovely", "light"],
    forms: ["humanoid", "fish", "serpent"], gender: "female", colors: ["blue", "teal", "gold"],
    keywords: ["人魚", "海", "深海", "珊瑚", "真珠", "姫", "マーメイド", "潮", "波"],
    tags: ["人魚", "姫", "三叉槍", "海底宮殿", "珊瑚", "クラゲ", "青髪"],
  },
  {
    id: "box003", motif: "森のエルフ弓使い", element: "leaf", subElements: ["wind", "normal"],
    forms: ["humanoid"], gender: "female", colors: ["green", "brown", "silver"],
    keywords: ["エルフ", "森", "弓", "葉", "木漏れ日", "狩人", "レンジャー", "緑"],
    tags: ["エルフ", "弓使い", "森", "小川", "三つ編み", "尖り耳"],
  },
  {
    id: "box004", motif: "雷雲の少年エレキ使い", element: "thunder", subElements: ["wind", "brave"],
    forms: ["humanoid"], gender: "male", colors: ["yellow", "black", "blue"],
    keywords: ["雷", "稲妻", "電", "嵐", "少年", "サンダー", "落雷", "黄色"],
    tags: ["人間", "少年", "魔法使い", "杖", "嵐", "山頂", "金髪"],
  },
  {
    id: "box005", motif: "氷結の女王", element: "ice", subElements: ["water", "light"],
    forms: ["humanoid"], gender: "female", colors: ["white", "blue", "silver"],
    keywords: ["氷", "雪", "女王", "凍", "冬", "オーロラ", "結晶", "白銀"],
    tags: ["人間", "女王", "王冠", "杖", "氷の宮殿", "ドレス", "白髪"],
  },
  {
    id: "box006", motif: "砂漠のグラウンドゴーレム", element: "earth", subElements: ["metal", "normal"],
    forms: ["golem", "beast"], gender: "neutral", colors: ["brown", "orange", "gold"],
    keywords: ["ゴーレム", "砂漠", "岩", "石", "大地", "遺跡", "巨人", "砂"],
    tags: ["ゴーレム", "鉱物", "砂漠", "遺跡", "歯車", "サボテン"],
  },
  {
    id: "box007", motif: "月夜の吸血鬼紳士", element: "dark", subElements: ["horror", "faker"],
    forms: ["humanoid"], gender: "male", colors: ["purple", "black", "silver", "red"],
    keywords: ["吸血鬼", "ヴァンパイア", "月", "夜", "紳士", "城", "闇", "血"],
    tags: ["吸血鬼", "貴族", "マント", "城", "満月", "コウモリ", "銀髪"],
  },
  {
    id: "box008", motif: "天使の聖騎士", element: "light", subElements: ["brave"],
    forms: ["humanoid", "bird"], gender: "male", colors: ["white", "gold", "blue"],
    keywords: ["天使", "聖", "騎士", "光", "天", "翼", "神聖", "エンジェル"],
    tags: ["天使", "騎士", "大剣", "雲海", "大聖堂", "輪", "金髪"],
  },
  {
    id: "box009", motif: "サイコ少女占い師", element: "psycho", subElements: ["dark", "faker"],
    forms: ["humanoid"], gender: "female", colors: ["purple", "pink", "gold"],
    keywords: ["占い", "サイコ", "星", "月", "運命", "水晶", "タロット", "夢", "幻"],
    tags: ["人間", "占い師", "水晶玉", "宇宙", "三日月", "ローブ"],
  },
  {
    id: "box010", motif: "鋼鉄ロボット少女", element: "metal", subElements: ["thunder", "brave"],
    forms: ["robot", "humanoid"], gender: "female", colors: ["silver", "teal", "white"],
    keywords: ["ロボット", "アンドロイド", "鋼", "鉄", "機械", "メカ", "サイバー", "砲"],
    tags: ["ロボット", "少女", "キャノン砲", "未来都市", "ネオン", "アンテナ"],
  },
  {
    id: "box011", motif: "ラブリー猫耳カフェ少女", element: "lovely", subElements: ["normal", "light"],
    forms: ["cat", "humanoid"], gender: "female", colors: ["pink", "white", "red"],
    keywords: ["猫", "ねこ", "ネコ", "カフェ", "いちご", "苺", "ハート", "可愛", "メイド", "スイーツ"],
    tags: ["獣人", "猫耳", "カフェ", "パフェ", "フリル", "ピンク髪", "尻尾"],
  },
  {
    id: "box012", motif: "ホラー幽霊少女", element: "horror", subElements: ["dark", "creepy"],
    forms: ["ghost", "humanoid"], gender: "female", colors: ["teal", "white", "blue"],
    keywords: ["幽霊", "亡霊", "怨霊", "ホラー", "屋敷", "ランタン", "霧", "霊"],
    tags: ["幽霊", "少女", "洋館", "ランタン", "人魂", "ドレス", "長髪"],
  },
  {
    id: "box013", motif: "ブレイブ少年勇者", element: "brave", subElements: ["brave", "light", "normal"],
    forms: ["humanoid"], gender: "male", colors: ["blue", "orange", "brown"],
    keywords: ["勇者", "少年", "冒険", "剣", "盾", "旅", "朝日", "王国"],
    tags: ["人間", "勇者", "剣", "盾", "丘", "城", "スカーフ"],
  },
  {
    id: "box014", motif: "バトル虎獣人格闘家", element: "brave", subElements: ["brave", "normal"],
    forms: ["beast", "cat", "humanoid"], gender: "male", colors: ["orange", "black", "red"],
    keywords: ["虎", "トラ", "格闘", "拳", "獣人", "闘技場", "武道", "筋肉"],
    tags: ["獣人", "虎", "格闘家", "闘技場", "拳", "道着"],
  },
  {
    id: "box015", motif: "フェイカー仮面道化師", element: "faker", subElements: ["dark", "psycho"],
    forms: ["humanoid"], gender: "male", colors: ["purple", "gold", "white"],
    keywords: ["道化", "仮面", "ピエロ", "ジョーカー", "詐欺", "劇場", "カード", "笑"],
    tags: ["人間", "道化師", "仮面", "劇場", "カード", "短剣", "鈴"],
  },
  {
    id: "box016", motif: "クリーピー蜘蛛女王", element: "creepy", subElements: ["dark", "horror"],
    forms: ["humanoid", "beast"], gender: "female", colors: ["purple", "black", "red"],
    keywords: ["蜘蛛", "クモ", "女王", "糸", "巣", "洞窟", "毒", "操"],
    tags: ["妖怪", "蜘蛛", "女王", "洞窟", "水晶", "レース", "黒髪"],
  },
  {
    id: "box017", motif: "翡翠ドラゴン", element: "dragon", subElements: ["wind", "leaf"],
    forms: ["dragon", "serpent", "bird"], gender: "neutral", colors: ["green", "gold", "teal"],
    keywords: ["ドラゴン", "竜", "龍", "翡翠", "空島", "宝玉", "翼", "桜"],
    tags: ["ドラゴン", "空島", "滝", "宝玉", "緑鱗", "角"],
  },
  {
    id: "box018", motif: "ウィンド鳥人斥候", element: "wind", subElements: ["water", "normal"],
    forms: ["bird", "humanoid"], gender: "female", colors: ["teal", "blue", "white"],
    keywords: ["鳥", "翼", "風", "空", "斥候", "灯台", "海", "羽", "探検"],
    tags: ["鳥人", "斥候", "望遠鏡", "崖", "灯台", "ゴーグル", "羽"],
  },
  {
    id: "box019", motif: "旅の老錬金術師", element: "normal", subElements: ["leaf", "earth"],
    forms: ["humanoid"], gender: "male", colors: ["brown", "green", "white"],
    keywords: ["錬金", "老人", "爺", "薬", "旅", "村", "ポーション", "賢者", "髭"],
    tags: ["人間", "老人", "錬金術師", "ポーション", "村", "杖", "白髭"],
  },
  {
    id: "box020", motif: "虹色スライム王", element: "normal", subElements: ["lovely", "psycho"],
    forms: ["slime"], gender: "neutral", colors: ["rainbow", "pink", "blue"],
    keywords: ["スライム", "虹", "王", "ゼリー", "ぷるぷる", "お菓子", "キャンディ", "丸"],
    tags: ["スライム", "王冠", "お菓子の国", "ロリポップ", "虹色"],
  },
];

export function artBoxFile(id: string): string {
  return `${id}-art.webp`;
}

export interface ArtBoxCardLike {
  name: string;
  epithet?: string | null;
  classId?: string | null;
  elementId: string;
  subElementId?: string | null;
  skill1Element?: string | null;
  skill2Element?: string | null;
  /** appearance.form; absent = humanoid */
  form?: string | null;
  /** appearance.primary hex colour, for colour matching */
  primaryColor?: string | null;
}

// Legacy element ids that mean the same element.
function normElement(id: string | null | undefined): string {
  switch (id) {
    case "fire": return "flame";
    case "holy": return "light";
    case "forest": return "leaf";
    case "battle": return "brave"; // バトル→ブレイブ統一
    default: return id ?? "";
  }
}

const CREATURE_FORMS = new Set([
  "slime", "dragon", "beast", "bird", "serpent", "golem", "ghost",
  "fish", "octopus", "plant", "robot", "cat",
  "sushi_nigiri", "sushi_maki", "shrimp",
]);

function colorFamily(hex: string | null | undefined): string | null {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return null;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max > 0.92 && max - min < 0.08) return "white";
  if (max < 0.16) return "black";
  if (max - min < 0.1) return "silver";
  let h = 0;
  const d = max - min;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  h *= 60;
  if (h < 0) h += 360;
  if (h < 15 || h >= 345) return max > 0.75 && min > 0.45 ? "pink" : "red";
  if (h < 45) return "orange";
  if (h < 70) return "yellow";
  if (h < 160) return "green";
  if (h < 195) return "teal";
  if (h < 255) return "blue";
  if (h < 320) return "purple";
  return "pink";
}

const FEMALE_HINTS = ["姫", "少女", "女王", "娘", "女", "ガール", "ちゃん", "巫女", "魔女", "お嬢"];
const MALE_HINTS = ["王子", "少年", "紳士", "男", "爺", "おじ", "ボーイ", "くん", "騎士団長", "翁"];

function hashStr(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) % 1000;
}

/** Match score of one box entry for a card; higher is better. */
export function artBoxScore(entry: ArtBoxEntry, card: ArtBoxCardLike): number {
  let score = 0;
  const element = normElement(card.elementId);
  if (normElement(entry.element) === element) score += 50;
  else if (entry.subElements.some((e) => normElement(e) === element)) score += 22;
  const sideElements = [card.subElementId, card.skill1Element, card.skill2Element]
    .map(normElement)
    .filter(Boolean);
  if (sideElements.includes(normElement(entry.element))) score += 16;
  else if (entry.subElements.some((e) => sideElements.includes(normElement(e)))) score += 7;

  const form = card.form ?? "humanoid";
  if (entry.forms.includes(form)) score += 30;
  else if (form === "humanoid" && entry.forms.includes("humanoid")) score += 30;
  else if (CREATURE_FORMS.has(form) || entry.forms.every((f) => CREATURE_FORMS.has(f))) {
    // A slime name must not come out as a knight, and a human
    // name must not come out as a dragon: a form clash needs
    // overwhelming keyword evidence to survive.
    score -= 45;
  } else {
    score -= 12;
  }

  let keywordScore = 0;
  for (const kw of entry.keywords) {
    if (card.name.includes(kw)) keywordScore += 25;
    else if (card.epithet?.includes(kw)) keywordScore += 10;
  }
  score += Math.min(50, keywordScore);

  const family = colorFamily(card.primaryColor);
  if (family && (entry.colors.includes(family) || entry.colors.includes("rainbow"))) {
    score += 8;
  }

  if (entry.gender !== "neutral") {
    if (FEMALE_HINTS.some((h) => card.name.includes(h))) {
      score += entry.gender === "female" ? 12 : -60;
    } else if (MALE_HINTS.some((h) => card.name.includes(h))) {
      score += entry.gender === "male" ? 12 : -60;
    }
  }

  // Deterministic tie-break so the same name always ranks the
  // same way while the box contents are unchanged.
  score += hashStr(`${card.name}:${entry.id}`) / 1000;
  return score;
}

/**
 * Picks the best-matching unused box illustration for a card,
 * or null when nothing unused matches well enough — the
 * caller then falls through to the usual generation.
 * A match needs at least an element hit plus a form hit
 * (50 + 30), or equivalent keyword evidence.
 */
export function pickArtBoxEntry(
  card: ArtBoxCardLike,
  usedIds: ReadonlySet<string>,
): ArtBoxEntry | null {
  let best: ArtBoxEntry | null = null;
  let bestScore = 0;
  for (const entry of ART_BOX) {
    if (usedIds.has(entry.id)) continue;
    const score = artBoxScore(entry, card);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  if (!best || bestScore < 62) return null;
  // Element + form alone (50 + 30) is not a likeness: a
  // princess knight must not come out as an old alchemist
  // just because both are normal-element humanoids. Require
  // motif keyword evidence in the name/epithet, or an
  // overwhelming score, otherwise generate a real picture.
  const keywordHit = best.keywords.some(
    (kw) => card.name.includes(kw) || (card.epithet?.includes(kw) ?? false),
  );
  return keywordHit || bestScore >= 105 ? best : null;
}

/**
 * nda-orica-art-reliable-v1: 箱絵最終手段。全生成が枯れた時だけ
 * 使う緩い一致。キーワード証拠は不要で、姿（人型/生き物）の
 * 衝突だけは避けて、属性・姿・色の近い未使用の実絵を選ぶ。
 * 仮絵ではなく箱の実絵で進めるための最後の砦。
 */
export function pickArtBoxEntryRelaxed(
  card: ArtBoxCardLike,
  usedIds: ReadonlySet<string>,
): ArtBoxEntry | null {
  let best: ArtBoxEntry | null = null;
  let bestScore = -Infinity;
  for (const entry of ART_BOX) {
    if (usedIds.has(entry.id)) continue;
    const score = artBoxScore(entry, card);
    if (score > bestScore) { bestScore = score; best = entry; }
  }
  // 姿衝突（-45）級の不一致だけは最終手段でも出さない。
  return best && bestScore >= 20 ? best : null;
}

export function artBoxRemaining(usedIds: ReadonlySet<string>): number {
  return ART_BOX.filter((e) => !usedIds.has(e.id)).length;
}
