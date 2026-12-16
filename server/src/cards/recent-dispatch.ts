// @ts-nocheck
// 直近固定カード振り分け
// カードデータ（作品別ファイル。旧 generate.ts L87330-L87346）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import {
ARAICHU_NAMES, BEHEMOTH_NAMES, CARNIVINE_NAMES, MELMETAL_NAMES, MELMETAL_GMAX_NAMES, MELTAN_NAMES,
MRFMARIA_NAMES, YAKUMOREISO_NAMES, araichuCard, behemothCard, carnivineCard, melmetalCard, melmetalGigantamaxCard,
meltanCard, mrfmariaCard, yakumoreisoCard
} from "./meltan";

export function recentFixedCard(name) {
  if (MELTAN_NAMES.includes(name))
    return meltanCard(name);
  if (MELMETAL_GMAX_NAMES.includes(name))
    return melmetalGigantamaxCard(name);
  if (MELMETAL_NAMES.includes(name))
    return melmetalCard(name);
  if (ARAICHU_NAMES.includes(name))
    return araichuCard(name);
  if (CARNIVINE_NAMES.includes(name))
    return carnivineCard(name);
  if (YAKUMOREISO_NAMES.includes(name))
    return yakumoreisoCard(name);
  if (MRFMARIA_NAMES.includes(name))
    return mrfmariaCard(name);
  if (BEHEMOTH_NAMES.includes(name))
    return behemothCard(name);
  return null;
}
