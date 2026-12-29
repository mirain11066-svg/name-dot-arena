// nda-internal-text-strip-v1: カード詳細などに内部マーカー
// (// nda-xxx-v1) が文字として出る事故の再発防止チェック。
// JSX の子要素位置に書いた // コメントはコメントにならず
// そのまま画面に出る。次行が閉じタグの行末 // nda- と、
// 文字列リテラル内の // nda- を検出する。
//   bun scripts/check-internal-text.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
let bad = 0;
function walk(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(tsx|ts)$/.test(e)) continue;
    const lines = readFileSync(p, "utf8").split("\n");
    lines.forEach((line, i) => {
      const next = (lines[i + 1] ?? "").trim();
      if (/\}\s*\/\/\s*nda-/.test(line) && next.startsWith("</")) {
        console.error(`${p}:${i + 1} JSX子要素位置の // コメントが画面に出る: ${line.trim().slice(0, 120)}`);
        bad++;
      }
      if (/"[^"\n]*\/\/\s*nda-[a-z0-9-]+[^"\n]*"|'[^'\n]*\/\/\s*nda-[a-z0-9-]+[^'\n]*'/.test(line)) {
        console.error(`${p}:${i + 1} 文字列内の内部マーカー: ${line.trim().slice(0, 120)}`);
        bad++;
      }
    });
  }
}
walk(join(ROOT, "client/src"));

// 除去関数の単体確認
const { stripInternalMarkers, stripCardTextFields } = await import(
  join(ROOT, "server/src/card-core.ts")
);
const cases = [
  [stripInternalMarkers("近・単 // nda-scope-align-v1"), "近・単"],
  [stripInternalMarkers("敵1体を打つ。 // nda-foo-v1 説明", true), "敵1体を打つ。"],
  [stripInternalMarkers("敵全体を打つ（nda-bar-v2）。", true), "敵全体を打つ。"],
  [stripInternalMarkers("釈魂刀"), "釈魂刀"],
  [stripCardTextFields({ name: "伏黒甚爾", skill1Desc: "近距離から斬る。 /* nda-x-v1 */" }).skill1Desc, "近距離から斬る。"],
];
for (const [got, want] of cases) {
  if (got !== want) { console.error(`strip mismatch: ${JSON.stringify(got)} !== ${JSON.stringify(want)}`); bad++; }
}
if (bad) { console.error(`check-internal-text: ${bad}件`); process.exit(1); }
console.log("check-internal-text: ok");
