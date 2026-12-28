// nda-hero-adventurer-v4 (2026-12-28): 未來参考「冒険者男性」風に
// タイプAを作り直し（茶髪・緑マフラーケープ・生成りチュニック・
// 灰ズボン・茶ブーツ、剣なし）、タイプBはその女性版（横ポニー）。
// A/B各16差分とも同じ等身・同じ尺度で統一、マゼンタ色差キー＋
// アンミックス透過（マゼンタ残り0px確認）。
// 主人公アバターは2モデルのみ（nda-hero-rei-v3, 2026-12-28 男女ゲーム主人公の雰囲気で作り直し・空色マント＋金カードブローチで男女ペア感）。
// 旧130種棚は全削除。タイプA=男 / タイプB=女、地味だけど主人公。
// 各タイプ表情・ポーズ差分16種。v2: 高精細ドット絵へ作り直し、マゼンタ背景を
// 色差キー＋アンミックスで抜いて白フチ・にじみなしの透過webp化し
// embedded-art/hero-{a,b}-*.webp.b64 として同梱（遅延はブラウザ任せ、軽量）。
import heroA_normal from "./assets/hero-a-normal.webp";
import heroA_smile from "./assets/hero-a-smile.webp";
import heroA_surprise from "./assets/hero-a-surprise.webp";
import heroA_troubled from "./assets/hero-a-troubled.webp";
import heroA_angry from "./assets/hero-a-angry.webp";
import heroA_sad from "./assets/hero-a-sad.webp";
import heroA_resolve from "./assets/hero-a-resolve.webp";
import heroA_shy from "./assets/hero-a-shy.webp";
import heroA_think from "./assets/hero-a-think.webp";
import heroA_laugh from "./assets/hero-a-laugh.webp";
import heroA_run from "./assets/hero-a-run.webp";
import heroA_battle from "./assets/hero-a-battle.webp";
import heroA_card from "./assets/hero-a-card.webp";
import heroA_thumb from "./assets/hero-a-thumb.webp";
import heroA_sleepy from "./assets/hero-a-sleepy.webp";
import heroA_jump from "./assets/hero-a-jump.webp";
import heroB_normal from "./assets/hero-b-normal.webp";
import heroB_smile from "./assets/hero-b-smile.webp";
import heroB_surprise from "./assets/hero-b-surprise.webp";
import heroB_troubled from "./assets/hero-b-troubled.webp";
import heroB_angry from "./assets/hero-b-angry.webp";
import heroB_sad from "./assets/hero-b-sad.webp";
import heroB_resolve from "./assets/hero-b-resolve.webp";
import heroB_shy from "./assets/hero-b-shy.webp";
import heroB_think from "./assets/hero-b-think.webp";
import heroB_laugh from "./assets/hero-b-laugh.webp";
import heroB_run from "./assets/hero-b-run.webp";
import heroB_battle from "./assets/hero-b-battle.webp";
import heroB_card from "./assets/hero-b-card.webp";
import heroB_thumb from "./assets/hero-b-thumb.webp";
import heroB_sleepy from "./assets/hero-b-sleepy.webp";
import heroB_jump from "./assets/hero-b-jump.webp";

export type HeroExpression = "normal" | "smile" | "surprise" | "troubled" | "angry" | "sad" | "resolve" | "shy" | "think" | "laugh" | "run" | "battle" | "card" | "thumb" | "sleepy" | "jump";
export const HERO_EXPRESSIONS: { id: HeroExpression; label: string }[] = [
  { id: "normal", label: "通常" },
  { id: "smile", label: "笑顔" },
  { id: "surprise", label: "驚き" },
  { id: "troubled", label: "困惑" },
  { id: "angry", label: "怒り" },
  { id: "sad", label: "悲しみ" },
  { id: "resolve", label: "決意" },
  { id: "shy", label: "照れ" },
  { id: "think", label: "考え中" },
  { id: "laugh", label: "大笑い" },
  { id: "run", label: "走る" },
  { id: "battle", label: "構え" },
  { id: "card", label: "カード" },
  { id: "thumb", label: "いいね" },
  { id: "sleepy", label: "眠い" },
  { id: "jump", label: "跳ぶ" },
];

export type AvatarDef = {
  id: "type-a" | "type-b";
  gender: "male" | "female";
  label: string;
  src: string;
  expressions: Record<HeroExpression, string>;
};

const heroA: Record<HeroExpression, string> = {
  normal: heroA_normal,
  smile: heroA_smile,
  surprise: heroA_surprise,
  troubled: heroA_troubled,
  angry: heroA_angry,
  sad: heroA_sad,
  resolve: heroA_resolve,
  shy: heroA_shy,
  think: heroA_think,
  laugh: heroA_laugh,
  run: heroA_run,
  battle: heroA_battle,
  card: heroA_card,
  thumb: heroA_thumb,
  sleepy: heroA_sleepy,
  jump: heroA_jump,
};
const heroB: Record<HeroExpression, string> = {
  normal: heroB_normal,
  smile: heroB_smile,
  surprise: heroB_surprise,
  troubled: heroB_troubled,
  angry: heroB_angry,
  sad: heroB_sad,
  resolve: heroB_resolve,
  shy: heroB_shy,
  think: heroB_think,
  laugh: heroB_laugh,
  run: heroB_run,
  battle: heroB_battle,
  card: heroB_card,
  thumb: heroB_thumb,
  sleepy: heroB_sleepy,
  jump: heroB_jump,
};

export const AVATARS: AvatarDef[] = [
  { id: "type-a", gender: "male", label: "タイプA", src: heroA.normal, expressions: heroA },
  { id: "type-b", gender: "female", label: "タイプB", src: heroB.normal, expressions: heroB },
];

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
  expr: HeroExpression,
): string | null {
  return avatarById(id)?.expressions[expr] ?? null;
}

/** ストーリー台詞から主人公の表情・ポーズを選ぶ。 */
export function heroExpressionForText(text: string): HeroExpression {
  if (/カードを|掲げ|召喚|ガチャ/.test(text)) return "card";
  if (/行くぞ|行こう|守る|終わらせ|通さない|任せろ|覚悟|信じる|引くつもり|止めるまで|決着/.test(text)) return "resolve";
  if (/戦|構え|来るぞ|危ない|襲われ|囲まれ/.test(text)) return "battle";
  if (/！？|えっ|なに|何だ|どうして|まさか|カイル！|メリアも！|どうやって/.test(text)) return "surprise";
  if (/寒い|熱い|滑る|足場|霧|静かすぎ|落ち着かない|平気なのか|本当に/.test(text)) return "troubled";
  if (/許さ|ふざけ|怒/.test(text)) return "angry";
  if (/ごめん|悲し|失|もういない|……$/.test(text)) return "sad";
  if (/ありがとう|よかった|うれし|助かった/.test(text)) return "smile";
  if (/はは|あは|笑/.test(text)) return "laugh";
  if (/照|恥ずかし|くっつ/.test(text)) return "shy";
  if (/だろう|かな|のか|なぜ|結局|何者|幾つ|覚えて/.test(text)) return "think";
  if (/急|走|追/.test(text)) return "run";
  if (/眠|あくび|疲れ/.test(text)) return "sleepy";
  if (/やった|できた|勝/.test(text)) return "jump";
  if (/大丈夫|任せ|よろしく|ああ。|うん。/.test(text)) return "thumb";
  return "normal";
}

