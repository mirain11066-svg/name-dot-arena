// nda-dopa-text-v1 (2026-12-31 未來指示): パチンコ風クソドパの
// 3D光沢金文字（金・極太・立体・強い反射光）。素材は無料ツール
// Pillow（HPNDライセンス・商用可）+ Noto Sans CJK Bold
// （SIL OFL）で生成し、embedded-art/ui-dopa-*.webp.b64 として
// 同梱する。適用先: 変身・覚醒・SPカットイン・ガチャ
// レアリティアップ・場の展開・メガシンカ・クリティカル・勝利。
import type { CSSProperties } from "react";
import henshinArt from "./assets/ui-dopa-henshin.webp";
import kakuseiArt from "./assets/ui-dopa-kakusei.webp";
import megaArt from "./assets/ui-dopa-mega.webp";
import spChanceArt from "./assets/ui-dopa-sp-chance.webp";
import spChanceFoeArt from "./assets/ui-dopa-sp-chance-foe.webp";
import rarityUpArt from "./assets/ui-dopa-rarity-up.webp";
import fieldArt from "./assets/ui-dopa-field.webp";
import criticalArt from "./assets/ui-dopa-critical.webp";
import victoryArt from "./assets/ui-dopa-victory.webp";
import abilityArt from "./assets/ui-dopa-ability.webp";
import spUseArt from "./assets/ui-dopa-sp-use.webp";

export type DopaKind =
  | "henshin"
  | "kakusei"
  | "mega"
  | "sp-chance"
  | "sp-chance-foe"
  | "rarity-up"
  | "field"
  | "critical"
  | "victory"
  | "ability"
  | "sp-use";

export const DOPA_TEXT: Record<DopaKind, { src: string; label: string }> = {
  henshin: { src: henshinArt, label: "変身！" },
  kakusei: { src: kakuseiArt, label: "覚醒！" },
  mega: { src: megaArt, label: "メガシンカ！" },
  "sp-chance": { src: spChanceArt, label: "SPチャンス！" },
  "sp-chance-foe": { src: spChanceFoeArt, label: "敵がSPチャンス！" },
  "rarity-up": { src: rarityUpArt, label: "レアリティアップ！" },
  field: { src: fieldArt, label: "場展開！" },
  critical: { src: criticalArt, label: "クリティカル！" },
  victory: { src: victoryArt, label: "勝利！！" },
  ability: { src: abilityArt, label: "アビリティ発動！" },
  "sp-use": { src: spUseArt, label: "SPカード使用！" },
};

// 集中線＋放射光つきで金文字がドカンと入る共通バナー。
// 文字自体は画像なので、読み上げ用ラベルは呼び出し側の
// aria-label に任せ、ここでは装飾として扱う。
export function DopaBanner({
  kind,
  className = "",
  style,
  rays = true,
}: {
  kind: DopaKind;
  className?: string;
  style?: CSSProperties;
  rays?: boolean;
}) {
  const art = DOPA_TEXT[kind];
  return (
    <span className={`nda-dopa-banner ${className}`} style={style} aria-hidden="true">
      {rays && <span className="nda-dopa-rays" aria-hidden="true" />}
      <span className="nda-dopa-lines" aria-hidden="true" />
      <img src={art.src} alt="" draggable={false} className="nda-dopa-img" />
      <span className="nda-dopa-shine" aria-hidden="true" />
    </span>
  );
}

// アビリティ／SPの名前・説明から、どのドパ文字を出すか決める。
// メガシンカ > 覚醒 > 変身 > 場展開 の順（強い見せ場を優先）。
export function dopaKindForText(text: string): DopaKind | null {
  if (!text) return null;
  if (/メガシンカ|メガ進化/.test(text)) return "mega";
  if (/覚醒/.test(text)) return "kakusei";
  if (/変身|フォームチェンジ|形態変化|姿を変え/.test(text)) return "henshin";
  if (/場を|場が|場に|フィールド|領域展開|展開する|展開した/.test(text)) return "field";
  return null;
}
