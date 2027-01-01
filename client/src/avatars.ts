// nda-hero-ab-v6 (2027-01-01 未來指示): タイプA/Bを添付参考で
// レイと同じ要領のドット絵立ち絵へ作り直し。表情差分はなし、
// ゆらゆら動くgif1種だけ（文字・透かしなし、背景なし透過）。
// タイプA=茶髪・緑マントの冒険者、タイプB=金髪横ポニー・
// 茶マント（裏地ティール）・青リボン・水晶剣の冒険者。
// v6: タイプA周りの紫フチを黒へ（未來指示）。
// v7: タイプA gif先頭フレームだけ透過なしで黒背景が定期的に
// チカチカしていた分を、全フレーム透過で作り直し（未來指摘）。
// 旧16差分webpは削除し、embedded-art/hero-a-v8.gif.b64 / hero-b-v6.webp.b64 同梱。
// v8 (nda-hero-a-fast-v1): 主人公作成でタイプAの出が遅い指摘。gifを
// 同寸法・同フレーム・全フレーム透過のまま再圧縮し約1.8MB→約0.96MBへ。
// v9 (nda-hero-b-quality-v1): タイプBガビガビ・透過ミス指摘。320x500 gifを
// 元絵から460x720・全フレーム透過・縁の汚れ除去のアニメWebPへ作り直し。
import heroAGif from "./assets/hero-a-v8.gif";
import heroBGif from "./assets/hero-b-v6.webp"; // nda-hero-b-quality-v1
import cpuRobotArt from "./assets/cpu-robot.webp"; // nda-cpu-robot-v1 CPUアバターはロボット

/** nda-cpu-robot-v1: CPU対戦相手のアバター（適当なロボット）。 */
export const CPU_ROBOT_SRC: string = cpuRobotArt;

export type HeroExpression = "normal";
export const HERO_EXPRESSIONS: { id: HeroExpression; label: string }[] = [
  { id: "normal", label: "通常" },
];

export type AvatarDef = {
  id: "type-a" | "type-b";
  gender: "male" | "female";
  label: string;
  src: string;
  expressions: Record<HeroExpression, string>;
};

export const AVATARS: AvatarDef[] = [
  { id: "type-a", gender: "male", label: "タイプA", src: heroAGif, expressions: { normal: heroAGif } },
  { id: "type-b", gender: "female", label: "タイプB", src: heroBGif, expressions: { normal: heroBGif } },
];

// nda-hero-a-fast-v1: 主人公作成画面を開く前（タイトル表示中）から
// タイプA/Bのgifを先読みしておき、作成画面で即出るようにする。
if (typeof window !== "undefined") {
  for (const a of AVATARS) {
    const img = new Image();
    img.decoding = "async";
    img.src = a.src;
  }
}

/** 旧アバターIDの移行: f** はタイプB、それ以外（m** / mon**）はタイプA。
 *  未設定は null のまま（初回作成へ）。進行・名前・カードは触らない。 */
export function normalizeAvatarId(id: string | null | undefined): "type-a" | "type-b" | null {
  if (!id) return null;
  if (id === "type-a" || id === "type-b") return id;
  if (/^f\d+$/.test(id)) return "type-b";
  return "type-a";
}

export function avatarById(id: string | null | undefined): AvatarDef | null {
  const n = normalizeAvatarId(id);
  if (!n) return null;
  return AVATARS.find((a) => a.id === n) ?? null;
}

export function avatarExpressionSrc(
  id: string | null | undefined,
  _expr: HeroExpression,
): string | null {
  return avatarById(id)?.src ?? null;
}

/** 表情差分なし（nda-hero-ab-v6）。常に通常。 */
export function heroExpressionForText(_text: string): HeroExpression {
  return "normal";
}
