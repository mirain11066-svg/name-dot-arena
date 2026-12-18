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
import {
BELLIBOLT_NAMES, CERULEDGE2026_NAMES, ESCAVALIER_NAMES, HYDREIGON_NAMES, IZUNA_NAMES,
CHROLLO2026_NAMES, CITRON_NAMES, FUTON2026_NAMES, GENTHRU2026_NAMES, KUBOYASU2026_NAMES, PHINKS_NAMES, PROMPTO_NAMES, SPIDOPS_NAMES, ZOROARK2026_NAMES, belliboltCard, ceruledge2026Card, chrollo2026Card, citronCard, escavalierCard,
futon2026Card, genthru2026Card, hydreigonCard, izunaCard, kuboyasu2026Card, phinksCard, promptoCard, spidopsCard, zoroark2026Card
} from "./fixed-20261218";

export function recentFixedCard(name) {
  // 固定カード追加 (player specs 2026-12-18) は旧定義
  // (ソウブレイズ / 窪谷須亜蓮) より先に解決する。
  if (GENTHRU2026_NAMES.includes(name))
    return genthru2026Card(name);
  if (CHROLLO2026_NAMES.includes(name))
    return chrollo2026Card(name);
  if (ZOROARK2026_NAMES.includes(name))
    return zoroark2026Card(name);
  if (CITRON_NAMES.includes(name))
    return citronCard(name);
  if (PROMPTO_NAMES.includes(name))
    return promptoCard(name);
  if (PHINKS_NAMES.includes(name))
    return phinksCard(name);
  if (FUTON2026_NAMES.includes(name))
    return futon2026Card(name);
  if (HYDREIGON_NAMES.includes(name))
    return hydreigonCard(name);
  if (IZUNA_NAMES.includes(name))
    return izunaCard(name);
  if (KUBOYASU2026_NAMES.includes(name))
    return kuboyasu2026Card(name);
  if (ESCAVALIER_NAMES.includes(name))
    return escavalierCard(name);
  if (SPIDOPS_NAMES.includes(name))
    return spidopsCard(name);
  if (CERULEDGE2026_NAMES.includes(name))
    return ceruledge2026Card(name);
  if (BELLIBOLT_NAMES.includes(name))
    return belliboltCard(name);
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
