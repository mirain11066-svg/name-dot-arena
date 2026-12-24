// nda-collision-guard-v1: 同名候補が上書きで潰れていないか自動チェック。
// 使い方: bun scripts/check-collisions.mjs
// 各候補名が別々のspeciesに解決するかを確認し、2件未満に
// 潰れた候補グループ（=上書き事故）を報告して終了コード1にする。
import { SUMMON_NAME_COLLISIONS } from "../server/src/collisions.ts";
import { generateFromName } from "../server/src/generate.ts";

let bad = 0;
for (const [key, group] of Object.entries(SUMMON_NAME_COLLISIONS)) {
  const seen = new Map();
  for (const c of group) {
    const sp = generateFromName(c.name)?.appearance?.species;
    if (!sp) { console.log(`NG ${key}: ${c.name} (${c.work}) speciesなし`); bad++; continue; }
    if (seen.has(sp)) {
      console.log(`NG ${key}: ${c.name} (${c.work}) が ${seen.get(sp)} と同じspecies ${sp} に上書きされている`);
      bad++;
    } else seen.set(sp, `${c.name} (${c.work})`);
  }
  if (seen.size < 2) { console.log(`NG ${key}: 候補が${seen.size}件に潰れている`); bad++; }
}
console.log(bad === 0 ? "OK: 同名候補の上書きなし" : `NG: ${bad}件`);
process.exit(bad === 0 ? 0 : 1);
