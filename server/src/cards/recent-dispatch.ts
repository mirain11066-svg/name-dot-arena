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
futon2026Card, genthru2026Card, hydreigonCard, izunaCard, kuboyasu2026Card, phinksCard, promptoCard, spidopsCard, zoroark2026Card,
ARDYN_NAMES, BARBARACLE2026_NAMES, MARSHADOW2026_NAMES, PHEROMOSA2026_NAMES, MERUEM2026_NAMES, BISCUIT2026_NAMES, MORAU2026_NAMES, NETERO2026_NAMES, ZENO2026_NAMES, SILVA2026_NAMES, PITOU2026_NAMES, FEITAN2026_NAMES, KNOV2026_NAMES, JAHAGAROS_NAMES, RETIS_NAMES, LUCCI2026_NAMES, DHOULMAGUS2026_NAMES, LEOPARDO2026_NAMES, HASSAN2026_NAMES, MIREYU2026_NAMES, CHAMORO_NAMES, TERRY2026_NAMES, YOSHINAMA2026_NAMES, GARUMAZZO2026_NAMES, MEGADRAGONITE_NAMES, HACHIWARE2026_NAMES, KING2026_NAMES, SMOKER2026_NAMES, USAGI2026_NAMES, TASHIGI2026_NAMES, king2026Card, smoker2026Card, usagi2026Card, tashigi2026Card, BARBARA2026_NAMES, MAOMAO2026_NAMES, JINSHI2026_NAMES, PISARO2026_NAMES, DESPISARO2026_NAMES, FAMSUL_NAMES, KATOJUN2026_NAMES, garumazzo2026Card, megadragoniteCard, hachiware2026Card, barbara2026Card, maomao2026Card, jinshi2026Card, pisaro2026Card, despisaro2026Card, famsulCard, katojun2026Card, hassan2026Card, mireyu2026Card, chamoroCard, terry2026Card, yoshinama2026Card, jahagarosCard, retisCard, lucci2026Card, dhoulmagus2026Card, leopardo2026Card, biscuit2026Card, marshadow2026Card, pheromosa2026Card, meruem2026Card, morau2026Card, netero2026Card, zeno2026Card, silva2026Card, pitou2026Card, feitan2026Card, knov2026Card, CHANDELURE2026_NAMES, CHILI2026_NAMES, FURADARI_NAMES, HISOKA2026_NAMES, HISUIZOROARK_NAMES, KILLUA2026_NAMES, KINGAMBIT2026_NAMES, MEGALOPUNNY_NAMES, MUKU2026_NAMES, NANJAMO_NAMES, PIPPI2026_NAMES, ROARINGMOON2026_NAMES, ardynCard, barbaracle2026Card, chandelure2026Card, chili2026Card, furadariCard, hisoka2026Card, hisuizoroarkCard, killua2026Card, kingambit2026Card, megalopunnyCard, muku2026Card, nanjamoCard, pippi2026Card, roaringmoon2026Card, SIREN2026_NAMES, GLORIOSA2026_NAMES, VALKHAZAK2026_NAMES, BAKUGO2026_NAMES, RAKKO2026_NAMES, NYXAVATAR2026_NAMES, siren2026Card, gloriosa2026Card, valkhazak2026Card, bakugo2026Card, rakko2026Card, nyxavatar2026Card, REZE2026_NAMES, reze2026Card, DEKU2026_NAMES, BARBOROS2026_NAMES, GREYNAL2026_NAMES, JOROGUMO2026_NAMES, GYUMEI2026_NAMES, CHIIKABU2026_NAMES, deku2026Card, barboros2026Card, greynal2026Card, jorogumo2026Card, gyumei2026Card, chiikabu2026Card, ACHILLES2026_NAMES, GOLURK2026_NAMES, DRUDDIGON2026_NAMES, STUNFISK2026_NAMES, CONKELDURR2026_NAMES, achilles2026Card, golurk2026Card, druddigon2026Card, stunfisk2026Card, conkeldurr2026Card, HENDRICKSON2026_NAMES, hendrickson2026Card,
ARDYN_NAMES, BARBARACLE2026_NAMES, MARSHADOW2026_NAMES, PHEROMOSA2026_NAMES, MERUEM2026_NAMES, BISCUIT2026_NAMES, MORAU2026_NAMES, NETERO2026_NAMES, ZENO2026_NAMES, SILVA2026_NAMES, PITOU2026_NAMES, FEITAN2026_NAMES, KNOV2026_NAMES, JAHAGAROS_NAMES, RETIS_NAMES, LUCCI2026_NAMES, DHOULMAGUS2026_NAMES, LEOPARDO2026_NAMES, HASSAN2026_NAMES, MIREYU2026_NAMES, CHAMORO_NAMES, TERRY2026_NAMES, YOSHINAMA2026_NAMES, GARUMAZZO2026_NAMES, MEGADRAGONITE_NAMES, HACHIWARE2026_NAMES, KING2026_NAMES, SMOKER2026_NAMES, USAGI2026_NAMES, TASHIGI2026_NAMES, king2026Card, smoker2026Card, usagi2026Card, tashigi2026Card, BARBARA2026_NAMES, MAOMAO2026_NAMES, JINSHI2026_NAMES, PISARO2026_NAMES, DESPISARO2026_NAMES, FAMSUL_NAMES, KATOJUN2026_NAMES, garumazzo2026Card, megadragoniteCard, hachiware2026Card, barbara2026Card, maomao2026Card, jinshi2026Card, pisaro2026Card, despisaro2026Card, famsulCard, katojun2026Card, hassan2026Card, mireyu2026Card, chamoroCard, terry2026Card, yoshinama2026Card, jahagarosCard, retisCard, lucci2026Card, dhoulmagus2026Card, leopardo2026Card, biscuit2026Card, marshadow2026Card, pheromosa2026Card, meruem2026Card, morau2026Card, netero2026Card, zeno2026Card, silva2026Card, pitou2026Card, feitan2026Card, knov2026Card, CHANDELURE2026_NAMES, CHILI2026_NAMES, FURADARI_NAMES, HISOKA2026_NAMES, HISUIZOROARK_NAMES, KILLUA2026_NAMES, KINGAMBIT2026_NAMES, MEGALOPUNNY_NAMES, MUKU2026_NAMES, NANJAMO_NAMES, PIPPI2026_NAMES, ROARINGMOON2026_NAMES, ardynCard, barbaracle2026Card, chandelure2026Card, chili2026Card, furadariCard, hisoka2026Card, hisuizoroarkCard, killua2026Card, kingambit2026Card, megalopunnyCard, muku2026Card, nanjamoCard, pippi2026Card, roaringmoon2026Card, SIREN2026_NAMES, GLORIOSA2026_NAMES, VALKHAZAK2026_NAMES, BAKUGO2026_NAMES, RAKKO2026_NAMES, NYXAVATAR2026_NAMES, siren2026Card, gloriosa2026Card, valkhazak2026Card, bakugo2026Card, rakko2026Card, nyxavatar2026Card, REZE2026_NAMES, reze2026Card, DEKU2026_NAMES, BARBOROS2026_NAMES, GREYNAL2026_NAMES, JOROGUMO2026_NAMES, GYUMEI2026_NAMES, CHIIKABU2026_NAMES, deku2026Card, barboros2026Card, greynal2026Card, jorogumo2026Card, gyumei2026Card, chiikabu2026Card, ACHILLES2026_NAMES, GOLURK2026_NAMES, DRUDDIGON2026_NAMES, STUNFISK2026_NAMES, CONKELDURR2026_NAMES, achilles2026Card, golurk2026Card, druddigon2026Card, stunfisk2026Card, conkeldurr2026Card, ZELDRIS2026_NAMES, zeldris2026Card, MELIODAS2026_NAMES, meliodas2026Card, DAIGO2026_NAMES, daigo2026Card, YUMEKO2026_NAMES, yumeko2026Card, MOMONGA2026_NAMES, momonga2026Card, DELMEZE2026_NAMES, delmeze2026Card, AIZAWA2026_NAMES, aizawa2026Card, DEMONKING2026_NAMES, demonking2026Card, MAEL2026_NAMES, mael2026Card, SUPREME2026_NAMES, supreme2026Card, JELZARK2026_NAMES, jelzark2026Card, BARASHUNA2026_NAMES, barashuna2026Card, KAZUMA2026_NAMES, kazuma2026Card, REGILRAZZO2026_NAMES, regilrazzo2026Card, ANDROID172026_NAMES, android172026Card, ANDROID182026_NAMES, android182026Card, ABENGANE2026_NAMES, abengane2026Card, ANDROID162026_NAMES, android162026Card, CELLMAX2026_NAMES, cellmax2026Card,
ARDYN_NAMES, BARBARACLE2026_NAMES, MARSHADOW2026_NAMES, PHEROMOSA2026_NAMES, MERUEM2026_NAMES, BISCUIT2026_NAMES, MORAU2026_NAMES, NETERO2026_NAMES, ZENO2026_NAMES, SILVA2026_NAMES, PITOU2026_NAMES, FEITAN2026_NAMES, KNOV2026_NAMES, JAHAGAROS_NAMES, RETIS_NAMES, LUCCI2026_NAMES, DHOULMAGUS2026_NAMES, LEOPARDO2026_NAMES, HASSAN2026_NAMES, MIREYU2026_NAMES, CHAMORO_NAMES, TERRY2026_NAMES, YOSHINAMA2026_NAMES, GARUMAZZO2026_NAMES, MEGADRAGONITE_NAMES, HACHIWARE2026_NAMES, KING2026_NAMES, SMOKER2026_NAMES, USAGI2026_NAMES, TASHIGI2026_NAMES, king2026Card, smoker2026Card, usagi2026Card, tashigi2026Card, BARBARA2026_NAMES, MAOMAO2026_NAMES, JINSHI2026_NAMES, PISARO2026_NAMES, DESPISARO2026_NAMES, FAMSUL_NAMES, KATOJUN2026_NAMES, garumazzo2026Card, megadragoniteCard, hachiware2026Card, barbara2026Card, maomao2026Card, jinshi2026Card, pisaro2026Card, despisaro2026Card, famsulCard, katojun2026Card, hassan2026Card, mireyu2026Card, chamoroCard, terry2026Card, yoshinama2026Card, jahagarosCard, retisCard, lucci2026Card, dhoulmagus2026Card, leopardo2026Card, biscuit2026Card, marshadow2026Card, pheromosa2026Card, meruem2026Card, morau2026Card, netero2026Card, zeno2026Card, silva2026Card, pitou2026Card, feitan2026Card, knov2026Card, CHANDELURE2026_NAMES, CHILI2026_NAMES, FURADARI_NAMES, HISOKA2026_NAMES, HISUIZOROARK_NAMES, KILLUA2026_NAMES, KINGAMBIT2026_NAMES, MEGALOPUNNY_NAMES, MUKU2026_NAMES, NANJAMO_NAMES, PIPPI2026_NAMES, ROARINGMOON2026_NAMES, ardynCard, barbaracle2026Card, chandelure2026Card, chili2026Card, furadariCard, hisoka2026Card, hisuizoroarkCard, killua2026Card, kingambit2026Card, megalopunnyCard, muku2026Card, nanjamoCard, pippi2026Card, roaringmoon2026Card, SIREN2026_NAMES, GLORIOSA2026_NAMES, VALKHAZAK2026_NAMES, BAKUGO2026_NAMES, RAKKO2026_NAMES, NYXAVATAR2026_NAMES, siren2026Card, gloriosa2026Card, valkhazak2026Card, bakugo2026Card, rakko2026Card, nyxavatar2026Card, REZE2026_NAMES, reze2026Card, DEKU2026_NAMES, BARBOROS2026_NAMES, GREYNAL2026_NAMES, JOROGUMO2026_NAMES, GYUMEI2026_NAMES, CHIIKABU2026_NAMES, deku2026Card, barboros2026Card, greynal2026Card, jorogumo2026Card, gyumei2026Card, chiikabu2026Card, ACHILLES2026_NAMES, GOLURK2026_NAMES, DRUDDIGON2026_NAMES, STUNFISK2026_NAMES, CONKELDURR2026_NAMES, achilles2026Card, golurk2026Card, druddigon2026Card, stunfisk2026Card, conkeldurr2026Card, ZELDRIS2026_NAMES, zeldris2026Card, MELIODAS2026_NAMES, meliodas2026Card, DAIGO2026_NAMES, daigo2026Card, YUMEKO2026_NAMES, yumeko2026Card, MOMONGA2026_NAMES, momonga2026Card, DELMEZE2026_NAMES, delmeze2026Card, AIZAWA2026_NAMES, aizawa2026Card, DEMONKING2026_NAMES, demonking2026Card, MAEL2026_NAMES, mael2026Card, SUPREME2026_NAMES, supreme2026Card, JELZARK2026_NAMES, jelzark2026Card, BARASHUNA2026_NAMES, barashuna2026Card, KAZUMA2026_NAMES, kazuma2026Card, REGILRAZZO2026_NAMES, regilrazzo2026Card, ANDROID172026_NAMES, android172026Card, TORNEKO2026_NAMES, torneko2026Card, RYANHOIMIN2026_NAMES, ryanhoimin2026Card, HEATRAN2026_NAMES, heatran2026Card, MEGAHEATRAN_NAMES, megaheatranCard, RYZA2026_NAMES, ryza2026Card, EVILPRIEST2026_NAMES, evilpriest2026Card, ULTIMATEEVILPRIEST2026_NAMES, ultimateevilpriest2026Card,
} from "./fixed-20261218";

import { fixed20261219CardsACard } from "./fixed-20261219-cardsA"; // nda-cardsA-20261219
import { ff20261219Card as ffAll20261219Card } from "./fixed-20261219-ff"; // nda-ff-20261219
import { fixed20261219bCard } from "./fixed-20261219b";
import { fixed20261219cCard } from "./fixed-20261219c"; // nda-all-20261219c
import { fixed20261219dCard } from "./fixed-20261219d"; // nda-gonsan-v1
import { fixed20261219eCard } from "./fixed-20261219e"; // nda-all-20261219e
import { kamenRiderCard } from "./kamen-rider";
import { sentaiCard } from "./sentai";
import { precureCard } from "./precure";
import { bsdCard } from "./bsd"; // nda-bsd50-v1
import { yaibaCard } from "./yaiba"; // nda-yaiba30-v1
import { ffxCard } from "./ffx"; // nda-ffx-c-v1
import { dqm4Card } from "./dqm4"; // nda-dqm4-580-v1
import { dqm3Card } from "./dqm3"; // nda-dqm3-120-v1
import { dqmslCard } from "./dqmsl"; // nda-dqmsl-910-v1
import { irurukaCard } from "./iruruka"; // nda-iruruka-476-v1
import { ff20261219Card } from "./ff20261219"; // nda-ff20261219-v1
import { fixed20261219fCard } from "./fixed-20261219f"; // nda-six-20261219f
import { fixed20261219gCard } from "./fixed-20261219g"; // nda-all-20261219g
import { fixed20261222Card } from "./fixed-20261222"; // nda-christa-20261222
import { youkaiWatch3Card } from "./youkaiwatch3-20261223"; // nda-yw3-100-v1
import { bleachCard } from "./bleach-20261223"; // nda-bleach-100-v1
import { bleach2Card } from "./bleach2-20261223"; // nda-bleach-200-v1
import { heroacaCard } from "./heroaca-20261223"; // nda-heroaca-99-v1
import { heroaca2Card } from "./heroaca2-20261223"; // nda-heroaca-200-v1
import { kimetsuCard } from "./kimetsu-20261223"; // nda-kimetsu-100-v1
import { haikyuuCard } from "./haikyuu-20261223"; // nda-haikyuu-99-v1
import { gintamaCard } from "./gintama-20261223"; // nda-gintama-100-v1
import { shingekiCard } from "./shingeki-20261224"; // nda-shingeki-100-v1
import { blackcloverCard } from "./blackclover-20261224"; // nda-blackclover-100-v1
import { tokyoghoulCard } from "./tokyoghoul-20261224"; // nda-tokyoghoul-98-v1
import { ansatsuCard } from "./ansatsu-20261224"; // nda-ansatsu-99-v1
import { koruniCard } from "./koruni-20261224"; // nda-koruni-v1
import { rohan20261226Card } from "./rohan-20261226"; // nda-rohan-v1
import { josuke20261226Card } from "./josuke-20261226"; // nda-josuke-v1
import { jotaro20261226Card } from "./jotaro-20261226"; // nda-jotaro-v1
import { teto20261227Card } from "./teto-20261227"; // nda-teto-v1
import { lillie20261227Card } from "./lillie-20261227"; // nda-lillie-v1
import { akai20261227Card } from "./akai-20261227"; // nda-akai-v1
import { miku20261227Card } from "./miku-20261227"; // nda-miku-v1
import { connie20261227Card } from "./connie-20261227"; // nda-connie-v1
import { hikari20261227Card } from "./hikari-20261227"; // nda-hikari-v1
import { mikey20261227Card } from "./mikey-20261227"; // nda-mikey-v1
import { kizuna20261227Card } from "./kizuna-20261227"; // nda-kizuna-v1
import { gintoki20261227Card } from "./gintoki-20261227"; // nda-gintoki-v1
import { akaza20261227Card } from "./akaza-20261227"; // nda-akaza-v1
import { mitsuri20261227Card } from "./mitsuri-20261227"; // nda-mitsuri-v1
import { zenitsu20261227Card } from "./zenitsu-20261227"; // nda-zenitsu-v1
import { senya20261227Card } from "./senya-20261227"; // nda-senya-v1
import { marie20261227Card } from "./marie-20261227"; // nda-marie-v1
import { motoko20261227Card } from "./motoko-20261227"; // nda-motoko-v1
import { koruniZa20261227Card } from "./koruni-za-20261227"; // nda-koruni-za-v1
import { anarchyStocking20261227Card } from "./anarchy-stocking-20261227"; // nda-anarchy-stocking-v1
import { irisBw220261227Card } from "./iris-bw2-20261227"; // nda-iris-bw2-v1
import { yeShunguang20261227Card } from "./ye-shunguang-20261227"; // nda-ye-shunguang-v1
import { steelix20261227Card } from "./steelix-20261227"; // nda-steelix-v2
import { runerigus20261227Card } from "./runerigus-20261227"; // nda-runerigus-v2
import { remielleDan20261227Card } from "./remielle-dan-20261227"; // nda-remielle-dan-v1
import { serperior20261227Card } from "./serperior-20261227"; // nda-serperior-v2
import { cofagrigus20261227Card } from "./cofagrigus-20261227"; // nda-cofagrigus-v2
import { exploud20261227Card } from "./exploud-20261227"; // nda-exploud-v2
import { meowscarada20261227Card } from "./meowscarada-20261227"; // nda-meowscarada-v2
import { subeteUbaune20261227Card } from "./subete-ubaune-20261227"; // nda-subete-ubaune-v1
import { shisa20261227Card } from "./shisa-20261227"; // nda-shisa-v2
import { koraidon20261227Card } from "./koraidon-20261227"; // nda-koraidon-v2
import { miraidon20261227Card } from "./miraidon-20261227"; // nda-miraidon-v2
import { shagaru20261227Card } from "./shagaru-20261227"; // nda-shagaru-v2
import { fluttermane20261227Card } from "./fluttermane-20261227"; // nda-fluttermane-v2
import { bellatrix20261228Card } from "./bellatrix-20261228"; // nda-bellatrix-v1
import { drum20261228Card } from "./drum-20261228"; // nda-drum-vivant-v2
import { janeDoe20261228Card } from "./jane-doe-20261228"; // nda-jane-doe-v2
import { lindverne20261228Card } from "./lindverne-20261228"; // nda-lindverne-v1
import { motsuakiGaki20261228Card } from "./motsuaki-gaki-20261228"; // nda-motsuaki-gaki-v1
import { ironvaliant20261228Card } from "./ironvaliant-20261228"; // nda-ironvaliant-v2
import { owari20261228Card } from "./owari-20261228"; // nda-owari-v1
import { umbreon20261228Card } from "./umbreon-20261228"; // nda-umbreon-v2
import { yvonne20261228Card } from "./yvonne-20261228"; // nda-yvonne-v1
import { seikaZa20261228Card } from "./seika-za-20261228"; // nda-seika-za-v1
import { scorpiad20261228Card } from "./scorpiad-20261228"; // nda-scorpiad-v1
import { videl20261228Card } from "./videl-20261228"; // nda-videl-v1
import { yveltal20261228Card } from "./yveltal-20261228"; // nda-yveltal-v2
import { linnay20261227Card } from "./linnay-20261227"; // nda-linnay-v1
import { veronica20261227Card } from "./veronica-20261227"; // nda-veronica-v1
import { reiCards20261228Card } from "./rei-cards-20261228"; // nda-rei-cards-v1
import { tutorialFoes20261229Card } from "./tutorial-foes-20261229"; // nda-tutorial-foes-v1
import { dsCard } from "./ds-20261224"; // nda-drstone-100-v1
import { enenCard } from "./enen-20261224"; // nda-enen-100-v1
import { sorcerer20261228Card } from "./sorcerer-20261228"; // nda-sorcerer-mission-v1
import { nemurin20261230Card } from "./nemurin-20261230"; // nda-nemurin-mission-v1
import { bluelockCard } from "./bluelock-20261229"; // nda-bluelock-98-v1
import { opmCard } from "./opm-20261229"; // nda-opm-99-v1
import { inuyashaCard } from "./inuyasha-20261229"; // nda-inuyasha-99-v1
import { rebornCard } from "./reborn-20261229"; // nda-reborn-97-v1
import { fairytailCard } from "./fairytail-20261229"; // nda-fairytail-100-v1
import { tensuraCard } from "./tensura-20261229"; // nda-tensura-100-v1
import { rezeroCard } from "./rezero-20261229"; // nda-rezero-94-v1
import { sao100Card } from "./sao-20261229"; // nda-sao-92-v1
import { ovlCard } from "./overlord-20261229"; // nda-ovl-98-v1
import { genos20261229Card } from "./genos-20261229"; // nda-genos-v2
import { gojo20261229Card } from "./gojo-20261229"; // nda-gojo-v2
import { taiCard } from "./toaru-index-20261229"; // nda-tai-86-v1
import { conan82Card } from "./conan-20261229"; // nda-conan-82-v1
import { mahouka78Card } from "./mahouka-20261229"; // nda-mahouka-78-v1
import { tate96Card } from "./tate-20261230"; // nda-tate-96-v1
import { toji20261229Card } from "./toji-20261229"; // nda-toji-v2
export function recentFixedCard(name) {
  const gj = gojo20261229Card(name); if (gj) return gj; // nda-gojo-v2 五条悟乃木憂助仕様で既存上書き・species jjkgojo維持
  const mhkc = mahouka78Card(name); if (mhkc) return mhkc; // nda-mahouka-78-v1 魔法科高校の劣等生78枚・同名は候補経由
  const tatec = tate96Card(name); if (tatec) return tatec; // nda-tate-96-v1 盾の勇者の成り上がり96枚・同名は候補経由
  const cnc = conan82Card(name); if (cnc) return cnc; // nda-conan-82-v1 名探偵コナン82枚・同名は候補経由
  const taic = taiCard(name); if (taic) return taic; // nda-tai-86-v1 とある魔術の禁書目録86枚・同名は候補経由
  const tji = toji20261229Card(name); if (tji) return tji; // nda-toji-v2 伏黒甚爾乃木憂助仕様で既存上書き・species jjktoji維持
  const gns = genos20261229Card(name); if (gns) return gns; // nda-genos-v2 ジェノス乃木憂助仕様で既存上書き・species genos維持
  const ovlc = ovlCard(name); if (ovlc) return ovlc; // nda-ovl-98-v1 オーバーロード98枚・同名は候補経由
  const saoc = sao100Card(name); if (saoc) return saoc; // nda-sao-92-v1 ソードアート・オンライン92枚・同名は候補経由
  const rzc = rezeroCard(name); if (rzc) return rzc; // nda-rezero-94-v1 Re:ゼロ94枚・同名は候補経由
  const tsc = tensuraCard(name); if (tsc) return tsc; // nda-tensura-100-v1 転生したらスライムだった件98枚・同名は候補経由
  const ftc = fairytailCard(name); if (ftc) return ftc; // nda-fairytail-100-v1 FAIRY TAIL100枚・同名は候補経由
  const rbc = rebornCard(name); if (rbc) return rbc; // nda-reborn-97-v1 REBORN!97枚・同名は候補経由
  const iyc = inuyashaCard(name); if (iyc) return iyc; // nda-inuyasha-99-v1 犬夜叉99枚・同名は候補経由
  const opmc = opmCard(name); if (opmc) return opmc; // nda-opm-99-v1 ワンパンマン99枚・同名は候補経由
  const blc = bluelockCard(name); if (blc) return blc; // nda-bluelock-98-v1 ブルーロック98枚・同名は候補経由
  const src = sorcerer20261228Card(name); if (src) return src; // nda-sorcerer-mission-v1 ソーサラー召喚固定（ミッション報酬と同仕様）
  const nem = nemurin20261230Card(name); if (nem) return nem; // nda-nemurin-mission-v1 ネムリン召喚固定（ミッション報酬と同仕様）
  const enc = enenCard(name); if (enc) return enc; // nda-enen-100-v1 炎炎ノ消防隊100枚・同名は候補経由
  const dsc = dsCard(name); if (dsc) return dsc; // nda-drstone-100-v1 Dr.STONE100枚・同名は候補経由
  const rei = reiCards20261228Card(name); if (rei) return rei; // nda-rei-cards-v1 レイの3枚＋エレキビー／サラマンド召喚固定
  const tfoe = tutorialFoes20261229Card(name); if (tfoe) return tfoe; // nda-tutorial-foes-v1 モンスタービートルR／バーバリアンR召喚固定
  const vdl = videl20261228Card(name); if (vdl) return vdl; // nda-videl-v1 ビーデル（ドラゴンボール）未來・乃木憂助仕様で既存上書き・species videl維持
  const scp = scorpiad20261228Card(name); if (scp) return scp; // nda-scorpiad-v1 紅殻魔スコルパイド未來・乃木憂助仕様で新規追加・species dqscorpiad
  const skz = seikaZa20261228Card(name); if (skz) return skz; // nda-seika-za-v1 セイカ（ポケモンZA）乃木憂助仕様で新規追加・species seika-za
  const yvn = yvonne20261228Card(name); if (yvn) return yvn; // nda-yvonne-v1 イヴォンヌ（アークナイツ:エンドフィールド）乃木憂助仕様で新規追加・species efyvonne
  const umb = umbreon20261228Card(name); if (umb) return umb; // nda-umbreon-v2 ブラッキー未來・乃木憂助仕様で既存上書き・species umbreon維持
  const owr = owari20261228Card(name); if (owr) return owr; // nda-owari-v1 尾張（アズールレーン）乃木憂助仕様で新規追加・species azowari
  const ivl = ironvaliant20261228Card(name); if (ivl) return ivl; // nda-ironvaliant-v2 テツノブジン未來・乃木憂助仕様で既存上書き・species ironvaliant維持
  const yvt = yveltal20261228Card(name); if (yvt) return yvt; // nda-yveltal-v2 イベルタル乃木憂助仕様で既存上書き・species yveltal維持
  const mtg = motsuakiGaki20261228Card(name); if (mtg) return mtg; // nda-motsuaki-gaki-v1 もつあきのガキ未來仕様で新規追加・species motsugaki
  const lnv = lindverne20261228Card(name); if (lnv) return lnv; // nda-lindverne-v1 リンドヴェルヌ・サンブリンガー乃木憂助仕様で新規追加・species zzlindverne
  const jnd = janeDoe20261228Card(name); if (jnd) return jnd; // nda-jane-doe-v2 ジェーン・ドゥ乃木憂助仕様で既存上書き・species zzjane維持
  const drm = drum20261228Card(name); if (drm) return drm; // nda-drum-vivant-v2 ドラム乃木憂助仕様で既存上書き・species drum維持
  const blx = bellatrix20261228Card(name); if (blx) return blx; // nda-bellatrix-v1 ベラトリックス・レストレンジ未來・乃木憂助仕様で新規追加・species bellatrix
  const flt = fluttermane20261227Card(name); if (flt) return flt; // nda-fluttermane-v2 ハバタクカミ未來・乃木憂助仕様で既存上書き・species fluttermane維持
  const shg = shagaru20261227Card(name); if (shg) return shg; // nda-shagaru-v2 シャガルマガラ乃木憂助仕様で既存上書き・species mh2shagaru維持
  const mrd = miraidon20261227Card(name); if (mrd) return mrd; // nda-miraidon-v2 ミライドン乃木憂助仕様で既存上書き・species miraidon維持
  const krd = koraidon20261227Card(name); if (krd) return krd; // nda-koraidon-v2 コライドン乃木憂助仕様で既存上書き・species koraidon維持
  const shs = shisa20261227Card(name); if (shs) return shs; // nda-shisa-v2 シーサー乃木憂助仕様で既存上書き・species shisa維持
  const sub = subeteUbaune20261227Card(name); if (sub) return sub; // nda-subete-ubaune-v1 スベテ・ウバウネ乃木憂助仕様・LR
  const meo = meowscarada20261227Card(name); if (meo) return meo; // nda-meowscarada-v2 マスカーニャ乃木憂助仕様で既存上書き・species meowscarada維持
  const exp = exploud20261227Card(name); if (exp) return exp; // nda-exploud-v2 バクオング乃木憂助仕様で既存上書き・species exploud維持
  const cfg = cofagrigus20261227Card(name); if (cfg) return cfg; // nda-cofagrigus-v2 デスカーン乃木憂助仕様で既存上書き・species cofagrigus維持
  const srp = serperior20261227Card(name); if (srp) return srp; // nda-serperior-v2 ジャローダ乃木憂助仕様で既存上書き・species serperior維持
  const rmd = remielleDan20261227Card(name); if (rmd) return rmd; // nda-remielle-dan-v1 レミエール・ダン乃木憂助仕様
  const rng = runerigus20261227Card(name); if (rng) return rng; // nda-runerigus-v2 デスバーン乃木憂助仕様で既存上書き・species runerigus維持
  const stx = steelix20261227Card(name); if (stx) return stx; // nda-steelix-v2 ハガネール乃木憂助仕様で既存上書き・species steelix維持でメガルート不変
  const ysg = yeShunguang20261227Card(name); if (ysg) return ysg; // nda-ye-shunguang-v1 葉瞬光乃木憂助仕様
  const ibw2 = irisBw220261227Card(name); if (ibw2) return ibw2; // nda-iris-bw2-v1 アイリス（ポケモンBW2）未來指定＋乃木憂助補完仕様・裸名は候補選択
  const ast = anarchyStocking20261227Card(name); if (ast) return ast; // nda-anarchy-stocking-v1 アナーキー・ストッキング乃木憂助仕様・英語Anarchy Stockingでもヒット
  const ln = linnay20261227Card(name); if (ln) return ln; // nda-linnay-v1 リンネー乃木憂助仕様
  const kza = koruniZa20261227Card(name); if (kza) return kza; // nda-koruni-za-v1 コルニ（ポケモンZA）乃木憂助仕様・裸名は候補選択
  const mtk = motoko20261227Card(name); if (mtk) return mtk; // nda-motoko-v1 草薙素子乃木憂助仕様
  const mr = marie20261227Card(name); if (mr) return mr; // nda-marie-v1 マリィ乃木憂助仕様・旧定義より先
  const vr = veronica20261227Card(name); if (vr) return vr; // nda-veronica-v1 ベロニカ乃木憂助仕様・旧定義より先
  const akz = akaza20261227Card(name); if (akz) return akz; // nda-akaza-v1 猗窩座乃木憂助仕様・旧定義より先
  const sn = senya20261227Card(name); if (sn) return sn; // nda-senya-v1 セーニャ最終版・旧定義より先
  const zn = zenitsu20261227Card(name); if (zn) return zn; // nda-zenitsu-v1 我妻善逸乃木憂助仕様・旧定義より先
  const mt = mitsuri20261227Card(name); if (mt) return mt; // nda-mitsuri-v1 甘露寺蜜璃乃木憂助仕様・旧定義より先
  const gtok = gintoki20261227Card(name); if (gtok) return gtok; // nda-gintoki-v1 坂田銀時乃木憂助仕様・旧定義より先
  const kz = kizuna20261227Card(name); if (kz) return kz; // nda-kizuna-v1 キズナアイ乃木憂助仕様・旧定義より先
  const my = mikey20261227Card(name); if (my) return my; // nda-mikey-v1 佐野万次郎（マイキー）乃木憂助仕様・旧定義より先
  const hk = hikari20261227Card(name); if (hk) return hk; // nda-hikari-v1 ヒカリ（ポケットモンスター）乃木憂助仕様
  const cn = connie20261227Card(name); if (cn) return cn; // nda-connie-v1 コニー・スプリンガー乃木憂助仕様・旧定義より先
  const mk = miku20261227Card(name); if (mk) return mk; // nda-miku-v1 初音ミク乃木憂助仕様・旧定義より先
  const ak = akai20261227Card(name); if (ak) return ak; // nda-akai-v1 赤井秀一乃木憂助仕様・旧定義より先
  const ll = lillie20261227Card(name); if (ll) return ll; // nda-lillie-v1 リーリエ乃木憂助仕様・旧定義より先
  const tt = teto20261227Card(name); if (tt) return tt; // nda-teto-v1 重音テト指定仕様・旧定義より先
  const jt = jotaro20261226Card(name); if (jt) return jt; // nda-jotaro-v1 空条承太郎指定仕様・旧定義より先
  const js = josuke20261226Card(name); if (js) return js; // nda-josuke-v1 東方仗助指定仕様・旧定義より先
  const rh = rohan20261226Card(name); if (rh) return rh; // nda-rohan-v1 岸辺露伴指定仕様・旧定義より先
  const ko = koruniCard(name); if (ko) return ko; // nda-koruni-v1 コルニ指定仕様・旧定義より先
  const ac = ansatsuCard(name); if (ac) return ac; // nda-ansatsu-99-v1 暗殺教室99枚・同名は候補経由
  const tg = tokyoghoulCard(name); if (tg) return tg; // nda-tokyoghoul-98-v1 東京喰種98枚・同名は候補経由
  const bc = blackcloverCard(name); if (bc) return bc; // nda-blackclover-100-v1 ブラッククローバー100枚・同名は候補経由
  const sh = shingekiCard(name); if (sh) return sh; // nda-shingeki-100-v1 進撃の巨人100枚・同名は候補経由
  const gt = gintamaCard(name); if (gt) return gt; // nda-gintama-100-v1 銀魂100枚・同名は候補経由
  const hq = haikyuuCard(name); if (hq) return hq; // nda-haikyuu-99-v1 ハイキュー99枚
  const km = kimetsuCard(name); if (km) return km; // nda-kimetsu-100-v1 鬼滅100枚・同名は候補経由
  const ha2 = heroaca2Card(name); if (ha2) return ha2; // nda-heroaca-200-v1 ヒロアカ次100枚・同名は候補経由
  const ha = heroacaCard(name); if (ha) return ha; // nda-heroaca-99-v1 ヒロアカ99枚・同名は候補経由
  const bl2 = bleach2Card(name); if (bl2) return bl2; // nda-bleach-200-v1 BLEACH次の100枚・同名ホワイト/村正は候補経由
  const bl = bleachCard(name); if (bl) return bl; // nda-bleach-100-v1 BLEACH指定仕様・旧定義より先
  const yw3 = youkaiWatch3Card(name); if (yw3) return yw3; // nda-yw3-100-v1 妖怪ウォッチ3指定仕様・旧定義より先
  const f22 = fixed20261222Card(name); if (f22) return f22; // nda-christa-20261222 クリスタ/ヒストリア指定仕様・旧定義より先
  const fg = fixed20261219gCard(name); if (fg) return fg; // nda-all-20261219g スグリ等4枚・旧定義より先
  const f6 = fixed20261219fCard(name); if (f6) return f6; // nda-six-20261219f ツンデツンデ等6枚・旧定義より先
  const ff19 = ff20261219Card(name); if (ff19) return ff19; // nda-ff20261219-v1 指定仕様・バトル配線済みを先に
  const ff = ffAll20261219Card(name); if (ff) return ff; // nda-ff-20261219 FF16枚・旧定義より先
  // nda-dhoul-greynal-old-v1 (2026-12-29 未來指示「ドルマゲス、
  // グレイナルを旧いものに直して」): 裸名・ひらがなは旧い
  // 指定仕様 (2026-12-18 暗黒の道化師/空の英雄・旧絵) を
  // モンスターズ4/スーパーライト版より先に解決する。
  // モンスターズ4のドルマゲス等の作品名付きは従来どおり
  // 各作品版へ。所持済み行も名前解決で旧仕様へ更新される。
  if (DHOULMAGUS2026_NAMES.includes(name)) return dhoulmagus2026Card(name);
  if (GREYNAL2026_NAMES.includes(name)) return greynal2026Card(name);
  const sl = dqmslCard(name); if (sl) return sl; // nda-dqmsl-910-v1 スーパーライト908件・旧定義より先
  const ir = irurukaCard(name); if (ir) return ir; // nda-iruruka-476-v1 イルルカSP 476件・旧定義より先
  const dq3 = dqm3Card(name); if (dq3) return dq3; // nda-dqm3-120-v1 モンスターズ3 120件・旧定義より先
  const dq4 = dqm4Card(name); if (dq4) return dq4; // nda-dqm4-580-v1 モンスターズ4全580件・旧定義より先（裸名衝突は正規名に含めない）
  const ffx = ffxCard(name); if (ffx) return ffx; // FFX未公開分C 旧定義より先
  const ca = fixed20261219CardsACard(name); if (ca) return ca; // nda-cardsA-20261219 未公開分A8枚・旧定義より先
  const yaiba = yaibaCard(name); if (yaiba) return yaiba; // YAIBA30枚
  const bsd = bsdCard(name); if (bsd) return bsd; // 文豪ストレイドッグス50枚 (2026-12-19) 旧定義より先
  const fe = fixed20261219eCard(name); if (fe) return fe; // nda-all-20261219e exact specs first (並行ゴンさん仮仕様より指定仕様優先)
  const fd = fixed20261219dCard(name); if (fd) return fd; // nda-gonsan-v1
  const fc = fixed20261219cCard(name); if (fc) return fc; // nda-all-20261219c exact specs first
  const fb = fixed20261219bCard(name); if (fb) return fb; // nda-all-20261219b exact specs first
  const pc = precureCard(name); if (pc) return pc; // プリキュア100枚 (2026-12-19) 旧定義より先
  const st = sentaiCard(name); if (st) return st; // スーパー戦隊100枚 (2026-12-19) 旧定義より先
  const kr = kamenRiderCard(name); if (kr) return kr; // 仮面ライダー100枚 (2026-12-19) 旧定義より先
  // 固定カード追加 (player specs 2026-12-18) は旧定義
  // (ソウブレイズ / 窪谷須亜蓮) より先に解決する。
  // 未反映21枚 (2026-12-18 15:54): 旧定義より先に解決。
  if (MUKU2026_NAMES.includes(name)) return muku2026Card(name);
  if (MEGALOPUNNY_NAMES.includes(name)) return megalopunnyCard(name);
  if (HISUIZOROARK_NAMES.includes(name)) return hisuizoroarkCard(name);
  if (KINGAMBIT2026_NAMES.includes(name)) return kingambit2026Card(name);
  if (ARDYN_NAMES.includes(name)) return ardynCard(name);
  if (KILLUA2026_NAMES.includes(name)) return killua2026Card(name);
  if (HISOKA2026_NAMES.includes(name)) return hisoka2026Card(name);
  if (BARBARACLE2026_NAMES.includes(name)) return barbaracle2026Card(name);
  if (CHANDELURE2026_NAMES.includes(name)) return chandelure2026Card(name);
  if (PIPPI2026_NAMES.includes(name)) return pippi2026Card(name);
  if (ROARINGMOON2026_NAMES.includes(name)) return roaringmoon2026Card(name);
  if (CHILI2026_NAMES.includes(name)) return chili2026Card(name);
  if (FURADARI_NAMES.includes(name)) return furadariCard(name);
  if (NANJAMO_NAMES.includes(name)) return nanjamoCard(name);
  if (BISCUIT2026_NAMES.includes(name)) return biscuit2026Card(name);
  if (NETERO2026_NAMES.includes(name)) return netero2026Card(name);
  if (MORAU2026_NAMES.includes(name)) return morau2026Card(name);
  if (ZENO2026_NAMES.includes(name)) return zeno2026Card(name);
  if (SILVA2026_NAMES.includes(name)) return silva2026Card(name);
  if (PITOU2026_NAMES.includes(name)) return pitou2026Card(name);
  if (FEITAN2026_NAMES.includes(name)) return feitan2026Card(name);
  if (KNOV2026_NAMES.includes(name)) return knov2026Card(name);
  if (JAHAGAROS_NAMES.includes(name)) return jahagarosCard(name);
  if (RETIS_NAMES.includes(name)) return retisCard(name);
  if (LUCCI2026_NAMES.includes(name)) return lucci2026Card(name);
  if (DHOULMAGUS2026_NAMES.includes(name)) return dhoulmagus2026Card(name);
  if (LEOPARDO2026_NAMES.includes(name)) return leopardo2026Card(name);
  if (HASSAN2026_NAMES.includes(name)) return hassan2026Card(name);
  if (MIREYU2026_NAMES.includes(name)) return mireyu2026Card(name);
  if (CHAMORO_NAMES.includes(name)) return chamoroCard(name);
  if (TERRY2026_NAMES.includes(name)) return terry2026Card(name);
  if (YOSHINAMA2026_NAMES.includes(name)) return yoshinama2026Card(name);
if (GARUMAZZO2026_NAMES.includes(name)) return garumazzo2026Card(name);
if (MEGADRAGONITE_NAMES.includes(name)) return megadragoniteCard(name);
if (HACHIWARE2026_NAMES.includes(name)) return hachiware2026Card(name);
if (KING2026_NAMES.includes(name)) return king2026Card(name);
if (SMOKER2026_NAMES.includes(name)) return smoker2026Card(name);
if (USAGI2026_NAMES.includes(name)) return usagi2026Card(name);
if (TASHIGI2026_NAMES.includes(name)) return tashigi2026Card(name);
if (SIREN2026_NAMES.includes(name)) return siren2026Card(name);
if (GLORIOSA2026_NAMES.includes(name)) return gloriosa2026Card(name);
if (VALKHAZAK2026_NAMES.includes(name)) return valkhazak2026Card(name);
if (BAKUGO2026_NAMES.includes(name)) return bakugo2026Card(name);
if (RAKKO2026_NAMES.includes(name)) return rakko2026Card(name);
if (NYXAVATAR2026_NAMES.includes(name)) return nyxavatar2026Card(name);
if (REZE2026_NAMES.includes(name)) return reze2026Card(name);
if (DEKU2026_NAMES.includes(name)) return deku2026Card(name);
if (BARBOROS2026_NAMES.includes(name)) return barboros2026Card(name);
if (GREYNAL2026_NAMES.includes(name)) return greynal2026Card(name);
if (JOROGUMO2026_NAMES.includes(name)) return jorogumo2026Card(name);
if (GYUMEI2026_NAMES.includes(name)) return gyumei2026Card(name);
if (CHIIKABU2026_NAMES.includes(name)) return chiikabu2026Card(name);
if (ACHILLES2026_NAMES.includes(name)) return achilles2026Card(name);
if (GOLURK2026_NAMES.includes(name)) return golurk2026Card(name);
if (DRUDDIGON2026_NAMES.includes(name)) return druddigon2026Card(name);
if (STUNFISK2026_NAMES.includes(name)) return stunfisk2026Card(name);
if (CONKELDURR2026_NAMES.includes(name)) return conkeldurr2026Card(name);
if (HENDRICKSON2026_NAMES.includes(name)) return hendrickson2026Card(name);
if (MELIODAS2026_NAMES.includes(name)) return meliodas2026Card(name);
if (ZELDRIS2026_NAMES.includes(name)) return zeldris2026Card(name);
if (DAIGO2026_NAMES.includes(name)) return daigo2026Card(name);
if (YUMEKO2026_NAMES.includes(name)) return yumeko2026Card(name);
if (MOMONGA2026_NAMES.includes(name)) return momonga2026Card(name);
if (DELMEZE2026_NAMES.includes(name)) return delmeze2026Card(name);
if (AIZAWA2026_NAMES.includes(name)) return aizawa2026Card(name);
if (DEMONKING2026_NAMES.includes(name)) return demonking2026Card(name);
if (MAEL2026_NAMES.includes(name)) return mael2026Card(name);
if (SUPREME2026_NAMES.includes(name)) return supreme2026Card(name);
if (JELZARK2026_NAMES.includes(name)) return jelzark2026Card(name);
if (BARASHUNA2026_NAMES.includes(name)) return barashuna2026Card(name);
if (KAZUMA2026_NAMES.includes(name)) return kazuma2026Card(name);
if (REGILRAZZO2026_NAMES.includes(name)) return regilrazzo2026Card(name);
if (ANDROID172026_NAMES.includes(name)) return android172026Card(name);
if (ANDROID182026_NAMES.includes(name)) return android182026Card(name);
if (ABENGANE2026_NAMES.includes(name)) return abengane2026Card(name);
if (ANDROID162026_NAMES.includes(name)) return android162026Card(name);
if (CELLMAX2026_NAMES.includes(name)) return cellmax2026Card(name);
if (TORNEKO2026_NAMES.includes(name)) return torneko2026Card(name);
if (RYANHOIMIN2026_NAMES.includes(name)) return ryanhoimin2026Card(name);
if (HEATRAN2026_NAMES.includes(name)) return heatran2026Card(name);
if (MEGAHEATRAN_NAMES.includes(name)) return megaheatranCard(name);
if (RYZA2026_NAMES.includes(name)) return ryza2026Card(name);
if (BARBARA2026_NAMES.includes(name)) return barbara2026Card(name);
if (MAOMAO2026_NAMES.includes(name)) return maomao2026Card(name);
if (JINSHI2026_NAMES.includes(name)) return jinshi2026Card(name);
if (PISARO2026_NAMES.includes(name)) return pisaro2026Card(name);
if (DESPISARO2026_NAMES.includes(name)) return despisaro2026Card(name);
if (EVILPRIEST2026_NAMES.includes(name)) return evilpriest2026Card(name);
if (ULTIMATEEVILPRIEST2026_NAMES.includes(name)) return ultimateevilpriest2026Card(name);
if (FAMSUL_NAMES.includes(name)) return famsulCard(name);
if (KATOJUN2026_NAMES.includes(name)) return katojun2026Card(name);
  if (MERUEM2026_NAMES.includes(name)) return meruem2026Card(name);
  if (MARSHADOW2026_NAMES.includes(name)) return marshadow2026Card(name);
  if (PHEROMOSA2026_NAMES.includes(name)) return pheromosa2026Card(name);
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
