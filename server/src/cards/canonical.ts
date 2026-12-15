// @ts-nocheck
// 正規名解決
// カードデータ（作品別ファイル。旧 generate.ts L66086-L66120）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { ALIAS_CANONICAL } from "./alias-register";

export var separatorFreeIndex = null;
export function separatorFreeKey(s) {
  return s.replace(/[・･·•\s　]/g, "");
}
export function buildSeparatorFreeIndex() {
  const index = {};
  const ambiguous = new Set;
  for (const [alias, canonical] of Object.entries(ALIAS_CANONICAL)) {
    const key = separatorFreeKey(alias);
    if (!key)
      continue;
    const prev = index[key];
    if (prev !== undefined && prev !== canonical)
      ambiguous.add(key);
    else
      index[key] = canonical;
  }
  for (const key of ambiguous)
    delete index[key];
  return index;
}
export function canonicalNameFor(rawName) {
  const name = rawName.trim();
  if (!name)
    return name;
  const exact = ALIAS_CANONICAL[name];
  if (exact)
    return exact;
  if (!separatorFreeIndex)
    separatorFreeIndex = buildSeparatorFreeIndex();
  const viaStripped = separatorFreeIndex[separatorFreeKey(name)];
  if (viaStripped)
    return viaStripped;
  return name;
}
