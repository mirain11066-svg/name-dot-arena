// nda-story-name-color-v1 (2026-12-29 未來指示「ストーリー、会話
// ウィンドウ内の地名や固有の場所の文字は赤文字に。人名は緑」):
// ストーリー全話・サブストーリー・チュートリアル会話で共通の
// 色分け。描画側（story.tsx TypeText / tutorial.tsx useTypeText）
// が表示済み文字列を渡し、地名・固有施設は赤、人名は緑にする。
// 既存の赤文字「ネームドガチャ」(#e11d48) はそのまま赤側に含め、
// 状態異常の紫など他の色分けとは競合しない（会話文に状態異常名の
// 紫表示はない）。一般名詞（森・城・港・広場・王国単独など）や
// 役割名（マスター・ネームドマスター・坊や）・モンスター名は
// 地名／人名ではないので色付けしない。
import type { ReactNode } from "react";

// 地名・固有の場所（長い形を先に照合するので順序は問わない）
const PLACE_TERMS = [
  "アリーナ王国", "ルーガリア王国", "ルーガリア城内", "ルーガリア山地",
  "ルーガリア城", "デミラの森", "ニディア草原", "グロリア山",
  "ガリ雪原", "氷の王都", "氷の洞窟", "港町ミナト", "火山地帯",
  "空島スカイア", "邪霊化ガチャの間", "ネームドガチャ", "邪霊化ガチャ",
  "ハディ王国", "ハディ砂漠", "流砂の洞窟", "隊商宿のオアシス", "ピラミッド", "ハディ",
  "アリーナバトルグランプリ", // nda-story-grandprix-v1
  "ルーガリア", "デミラ", "ニディア", "グロリア", "ミナト", "スカイア",
  "アリーナ", "王都", "城下町",
];
// 人名（登場人物のみ）
const PERSON_TERMS = ["チュリア", "カイル", "メリア", "ルミ", "レイ", "アミーナ", "ハディオパトラ"];

const TERMS: { term: string; kind: "place" | "person" }[] = [
  ...PLACE_TERMS.map((term) => ({ term, kind: "place" as const })),
  ...PERSON_TERMS.map((term) => ({ term, kind: "person" as const })),
].sort((a, b) => b.term.length - a.term.length);

// 明るい会話窓（白〜淡色グラデ）と暗転の会話窓（濃紺）の両方で
// 読める濃さにする。赤は既存ネームドガチャの #e11d48 に合わせる。
const COLORS = {
  light: { place: "#e11d48", person: "#15803d" },
  dark: { place: "#ff7a8a", person: "#4ade80" },
};

export function renderConvText(text: string, dark = false): ReactNode {
  const colors = dark ? COLORS.dark : COLORS.light;
  const out: ReactNode[] = [];
  let buf = "";
  let i = 0;
  const flush = () => {
    if (buf) { out.push(buf); buf = ""; }
  };
  while (i < text.length) {
    const hit = TERMS.find((t) => text.startsWith(t.term, i));
    if (hit) {
      flush();
      out.push(
        <span key={`${i}-${hit.term}`} data-nda-conv-name={hit.kind}
          style={{ color: colors[hit.kind], fontWeight: 900 }}>
          {hit.term}
        </span>,
      );
      i += hit.term.length;
    } else {
      buf += text[i];
      i += 1;
    }
  }
  flush();
  return <>{out}</>;
}
