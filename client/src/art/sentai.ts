// スーパー戦隊100枚の生成ドット絵 (2026-12-19)。
import st0 from "../assets/stakaranger-art.webp";
import st1 from "../assets/staoranger-art.webp";
import st2 from "../assets/stkiranger-art.webp";
import st3 from "../assets/stmomoranger-art.webp";
import st4 from "../assets/stmidoranger-art.webp";
import st5 from "../assets/stspadeace-art.webp";
import st6 from "../assets/stdenjired-art.webp";
import st7 from "../assets/stvuleagle-art.webp";
import st8 from "../assets/stgogglered-art.webp";
import st9 from "../assets/stdynared-art.webp";
import st10 from "../assets/stredone-art.webp";
import st11 from "../assets/stchangedragon-art.webp";
import st12 from "../assets/stredflash-art.webp";
import st13 from "../assets/stredmask-art.webp";
import st14 from "../assets/stredfalcon-art.webp";
import st15 from "../assets/stredturbo-art.webp";
import st16 from "../assets/stfivered-art.webp";
import st17 from "../assets/stredhawk-art.webp";
import st18 from "../assets/sttyrannoranger-art.webp";
import st19 from "../assets/stryuranger-art.webp";
import st20 from "../assets/stninjared-art.webp";
import st21 from "../assets/stohred-art.webp";
import st22 from "../assets/stredracer-art.webp";
import st23 from "../assets/stmegared-art.webp";
import st24 from "../assets/stgingared-art.webp";
import st25 from "../assets/stgored-art.webp";
import st26 from "../assets/sttimered-art.webp";
import st27 from "../assets/stgaored-art.webp";
import st28 from "../assets/sthurricanered-art.webp";
import st29 from "../assets/stabared-art.webp";
import st30 from "../assets/stdekared-art.webp";
import st31 from "../assets/stmagired-art.webp";
import st32 from "../assets/stboukenred-art.webp";
import st33 from "../assets/stgekired-art.webp";
import st34 from "../assets/stgoonred-art.webp";
import st35 from "../assets/stshinkenred-art.webp";
import st36 from "../assets/stgoseired-art.webp";
import st37 from "../assets/stgokaired-art.webp";
import st38 from "../assets/stredbuster-art.webp";
import st39 from "../assets/stkyoryured-art.webp";
import st40 from "../assets/sttoq1-art.webp";
import st41 from "../assets/stakaninger-art.webp";
import st42 from "../assets/stzyuoheagle-art.webp";
import st43 from "../assets/stshishired-art.webp";
import st44 from "../assets/stlupinred-art.webp";
import st45 from "../assets/stpatren1-art.webp";
import st46 from "../assets/stryusoulred-art.webp";
import st47 from "../assets/stkirameired-art.webp";
import st48 from "../assets/stzenkaizer-art.webp";
import st49 from "../assets/stdonmomotaro-art.webp";
import st50 from "../assets/stkuwagataohger-art.webp";
import st51 from "../assets/stbunred-art.webp";
import st52 from "../assets/stgozyuwolf-art.webp";
import st53 from "../assets/stdragonranger-art.webp";
import st54 from "../assets/stkibaranger-art.webp";
import st55 from "../assets/stshurikenger-art.webp";
import st56 from "../assets/stdekamaster-art.webp";
import st57 from "../assets/stmagishine-art.webp";
import st58 from "../assets/stgokaisilver-art.webp";
import st59 from "../assets/stkyoryugold-art.webp";
import st60 from "../assets/stgoseiknight-art.webp";
import st61 from "../assets/stbeetbuster-art.webp";
import st62 from "../assets/ststagbuster-art.webp";
import st63 from "../assets/sttoq6-art.webp";
import st64 from "../assets/ststarninger-art.webp";
import st65 from "../assets/stzyuohworld-art.webp";
import st66 from "../assets/sthouousoldier-art.webp";
import st67 from "../assets/stlupinx-art.webp";
import st68 from "../assets/stpatrenx-art.webp";
import st69 from "../assets/stgaisoulg-art.webp";
import st70 from "../assets/stkirameisilver-art.webp";
import st71 from "../assets/sttwokaizer-art.webp";
import st72 from "../assets/stdondragoku-art.webp";
import st73 from "../assets/stspiderkumonos-art.webp";
import st74 from "../assets/stbunviolet-art.webp";
import st75 from "../assets/stgozyuleon-art.webp";
import st76 from "../assets/stgozyutyranno-art.webp";
import st77 from "../assets/stgozyueagle-art.webp";
import st78 from "../assets/stgozyuunicorn-art.webp";
import st79 from "../assets/stgozyupolar-art.webp";
import st80 from "../assets/stkurojuji-art.webp";
import st81 from "../assets/sthedrian-art.webp";
import st82 from "../assets/stdoctorman-art.webp";
import st83 from "../assets/stbias-art.webp";
import st84 from "../assets/stbandora-art.webp";
import st85 from "../assets/stshadam-art.webp";
import st86 from "../assets/stdaimaou-art.webp";
import st87 from "../assets/stbacchus-art.webp";
import st88 from "../assets/sthinelar-art.webp";
import st89 from "../assets/stgrandienne-art.webp";
import st90 from "../assets/stdolnero-art.webp";
import st91 from "../assets/stsenki-art.webp";
import st92 from "../assets/stchuuzubo-art.webp";
import st93 from "../assets/stdagon-art.webp";
import st94 from "../assets/stryuuon-art.webp";
import st95 from "../assets/strio-art.webp";
import st96 from "../assets/styogoshutain-art.webp";
import st97 from "../assets/stdoukoku-art.webp";
import st98 from "../assets/stbredrun-art.webp";
import st99 from "../assets/stakudosgil-art.webp";
export const ART: Record<string, { src: string; objectPosition: string }> = {
  "stakaranger": { src: st0, objectPosition: "50% 50%" },
  "staoranger": { src: st1, objectPosition: "50% 50%" },
  "stkiranger": { src: st2, objectPosition: "50% 50%" },
  "stmomoranger": { src: st3, objectPosition: "50% 50%" },
  "stmidoranger": { src: st4, objectPosition: "50% 50%" },
  "stspadeace": { src: st5, objectPosition: "50% 50%" },
  "stdenjired": { src: st6, objectPosition: "50% 50%" },
  "stvuleagle": { src: st7, objectPosition: "50% 50%" },
  "stgogglered": { src: st8, objectPosition: "50% 50%" },
  "stdynared": { src: st9, objectPosition: "50% 50%" },
  "stredone": { src: st10, objectPosition: "50% 50%" },
  "stchangedragon": { src: st11, objectPosition: "50% 50%" },
  "stredflash": { src: st12, objectPosition: "50% 50%" },
  "stredmask": { src: st13, objectPosition: "50% 50%" },
  "stredfalcon": { src: st14, objectPosition: "50% 50%" },
  "stredturbo": { src: st15, objectPosition: "50% 50%" },
  "stfivered": { src: st16, objectPosition: "50% 50%" },
  "stredhawk": { src: st17, objectPosition: "50% 50%" },
  "sttyrannoranger": { src: st18, objectPosition: "50% 50%" },
  "stryuranger": { src: st19, objectPosition: "50% 50%" },
  "stninjared": { src: st20, objectPosition: "50% 50%" },
  "stohred": { src: st21, objectPosition: "50% 50%" },
  "stredracer": { src: st22, objectPosition: "50% 50%" },
  "stmegared": { src: st23, objectPosition: "50% 50%" },
  "stgingared": { src: st24, objectPosition: "50% 50%" },
  "stgored": { src: st25, objectPosition: "50% 50%" },
  "sttimered": { src: st26, objectPosition: "50% 50%" },
  "stgaored": { src: st27, objectPosition: "50% 50%" },
  "sthurricanered": { src: st28, objectPosition: "50% 50%" },
  "stabared": { src: st29, objectPosition: "50% 50%" },
  "stdekared": { src: st30, objectPosition: "50% 50%" },
  "stmagired": { src: st31, objectPosition: "50% 50%" },
  "stboukenred": { src: st32, objectPosition: "50% 50%" },
  "stgekired": { src: st33, objectPosition: "50% 50%" },
  "stgoonred": { src: st34, objectPosition: "50% 50%" },
  "stshinkenred": { src: st35, objectPosition: "50% 50%" },
  "stgoseired": { src: st36, objectPosition: "50% 50%" },
  "stgokaired": { src: st37, objectPosition: "50% 50%" },
  "stredbuster": { src: st38, objectPosition: "50% 50%" },
  "stkyoryured": { src: st39, objectPosition: "50% 50%" },
  "sttoq1": { src: st40, objectPosition: "50% 50%" },
  "stakaninger": { src: st41, objectPosition: "50% 50%" },
  "stzyuoheagle": { src: st42, objectPosition: "50% 50%" },
  "stshishired": { src: st43, objectPosition: "50% 50%" },
  "stlupinred": { src: st44, objectPosition: "50% 50%" },
  "stpatren1": { src: st45, objectPosition: "50% 50%" },
  "stryusoulred": { src: st46, objectPosition: "50% 50%" },
  "stkirameired": { src: st47, objectPosition: "50% 50%" },
  "stzenkaizer": { src: st48, objectPosition: "50% 50%" },
  "stdonmomotaro": { src: st49, objectPosition: "50% 50%" },
  "stkuwagataohger": { src: st50, objectPosition: "50% 50%" },
  "stbunred": { src: st51, objectPosition: "50% 50%" },
  "stgozyuwolf": { src: st52, objectPosition: "50% 50%" },
  "stdragonranger": { src: st53, objectPosition: "50% 50%" },
  "stkibaranger": { src: st54, objectPosition: "50% 50%" },
  "stshurikenger": { src: st55, objectPosition: "50% 50%" },
  "stdekamaster": { src: st56, objectPosition: "50% 50%" },
  "stmagishine": { src: st57, objectPosition: "50% 50%" },
  "stgokaisilver": { src: st58, objectPosition: "50% 50%" },
  "stkyoryugold": { src: st59, objectPosition: "50% 50%" },
  "stgoseiknight": { src: st60, objectPosition: "50% 50%" },
  "stbeetbuster": { src: st61, objectPosition: "50% 50%" },
  "ststagbuster": { src: st62, objectPosition: "50% 50%" },
  "sttoq6": { src: st63, objectPosition: "50% 50%" },
  "ststarninger": { src: st64, objectPosition: "50% 50%" },
  "stzyuohworld": { src: st65, objectPosition: "50% 50%" },
  "sthouousoldier": { src: st66, objectPosition: "50% 50%" },
  "stlupinx": { src: st67, objectPosition: "50% 50%" },
  "stpatrenx": { src: st68, objectPosition: "50% 50%" },
  "stgaisoulg": { src: st69, objectPosition: "50% 50%" },
  "stkirameisilver": { src: st70, objectPosition: "50% 50%" },
  "sttwokaizer": { src: st71, objectPosition: "50% 50%" },
  "stdondragoku": { src: st72, objectPosition: "50% 50%" },
  "stspiderkumonos": { src: st73, objectPosition: "50% 50%" },
  "stbunviolet": { src: st74, objectPosition: "50% 50%" },
  "stgozyuleon": { src: st75, objectPosition: "50% 50%" },
  "stgozyutyranno": { src: st76, objectPosition: "50% 50%" },
  "stgozyueagle": { src: st77, objectPosition: "50% 50%" },
  "stgozyuunicorn": { src: st78, objectPosition: "50% 50%" },
  "stgozyupolar": { src: st79, objectPosition: "50% 50%" },
  "stkurojuji": { src: st80, objectPosition: "50% 50%" },
  "sthedrian": { src: st81, objectPosition: "50% 50%" },
  "stdoctorman": { src: st82, objectPosition: "50% 50%" },
  "stbias": { src: st83, objectPosition: "50% 50%" },
  "stbandora": { src: st84, objectPosition: "50% 50%" },
  "stshadam": { src: st85, objectPosition: "50% 50%" },
  "stdaimaou": { src: st86, objectPosition: "50% 50%" },
  "stbacchus": { src: st87, objectPosition: "50% 50%" },
  "sthinelar": { src: st88, objectPosition: "50% 50%" },
  "stgrandienne": { src: st89, objectPosition: "50% 50%" },
  "stdolnero": { src: st90, objectPosition: "50% 50%" },
  "stsenki": { src: st91, objectPosition: "50% 50%" },
  "stchuuzubo": { src: st92, objectPosition: "50% 50%" },
  "stdagon": { src: st93, objectPosition: "50% 50%" },
  "stryuuon": { src: st94, objectPosition: "50% 50%" },
  "strio": { src: st95, objectPosition: "50% 50%" },
  "styogoshutain": { src: st96, objectPosition: "50% 50%" },
  "stdoukoku": { src: st97, objectPosition: "50% 50%" },
  "stbredrun": { src: st98, objectPosition: "50% 50%" },
  "stakudosgil": { src: st99, objectPosition: "50% 50%" },
};
