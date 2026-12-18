// プリキュア100枚＋変身フォーム5枚の生成ドット絵 (2026-12-19)。
import pc0 from "../assets/pcblack-art.webp";
import pc1 from "../assets/pcwhite-art.webp";
import pc2 from "../assets/pcluminous-art.webp";
import pc3 from "../assets/pcbloom-art.webp";
import pc4 from "../assets/pcegret-art.webp";
import pc5 from "../assets/pcbright-art.webp";
import pc6 from "../assets/pcwindy-art.webp";
import pc7 from "../assets/pcdream-art.webp";
import pc8 from "../assets/pcrouge-art.webp";
import pc9 from "../assets/pclemonade-art.webp";
import pc10 from "../assets/pcmint-art.webp";
import pc11 from "../assets/pcaqua-art.webp";
import pc12 from "../assets/pcmilkyrose-art.webp";
import pc13 from "../assets/pcpeach-art.webp";
import pc14 from "../assets/pcberry-art.webp";
import pc15 from "../assets/pcpine-art.webp";
import pc16 from "../assets/pcpassion-art.webp";
import pc17 from "../assets/pcblossom-art.webp";
import pc18 from "../assets/pcmarine-art.webp";
import pc19 from "../assets/pcsunshine-art.webp";
import pc20 from "../assets/pcmoonlight-art.webp";
import pc21 from "../assets/pcmelody-art.webp";
import pc22 from "../assets/pcrhythm-art.webp";
import pc23 from "../assets/pcbeat-art.webp";
import pc24 from "../assets/pcmuse-art.webp";
import pc25 from "../assets/pchappy-art.webp";
import pc26 from "../assets/pcsunny-art.webp";
import pc27 from "../assets/pcpeace-art.webp";
import pc28 from "../assets/pcmarch-art.webp";
import pc29 from "../assets/pcbeauty-art.webp";
import pc30 from "../assets/pcheart-art.webp";
import pc31 from "../assets/pcdiamond-art.webp";
import pc32 from "../assets/pcrosetta-art.webp";
import pc33 from "../assets/pcsword-art.webp";
import pc34 from "../assets/pcace-art.webp";
import pc35 from "../assets/pclovely-art.webp";
import pc36 from "../assets/pcprincess-art.webp";
import pc37 from "../assets/pchoney-art.webp";
import pc38 from "../assets/pcfortune-art.webp";
import pc39 from "../assets/pcflora-art.webp";
import pc40 from "../assets/pcmermaid-art.webp";
import pc41 from "../assets/pctwinkle-art.webp";
import pc42 from "../assets/pcscarlet-art.webp";
import pc43 from "../assets/pcmiracle-art.webp";
import pc44 from "../assets/pcmagical-art.webp";
import pc45 from "../assets/pcfelice-art.webp";
import pc46 from "../assets/pcwhip-art.webp";
import pc47 from "../assets/pccustard-art.webp";
import pc48 from "../assets/pcgelato-art.webp";
import pc49 from "../assets/pcmacaron-art.webp";
import pc50 from "../assets/pcchocolat-art.webp";
import pc51 from "../assets/pcparfait-art.webp";
import pc52 from "../assets/pcyell-art.webp";
import pc53 from "../assets/pcange-art.webp";
import pc54 from "../assets/pcetoile-art.webp";
import pc55 from "../assets/pcmacheri-art.webp";
import pc56 from "../assets/pcamour-art.webp";
import pc57 from "../assets/pcstar-art.webp";
import pc58 from "../assets/pcmilky-art.webp";
import pc59 from "../assets/pcsoleil-art.webp";
import pc60 from "../assets/pcselene-art.webp";
import pc61 from "../assets/pccosmos-art.webp";
import pc62 from "../assets/pcgrace-art.webp";
import pc63 from "../assets/pcfontaine-art.webp";
import pc64 from "../assets/pcsparkle-art.webp";
import pc65 from "../assets/pcearth-art.webp";
import pc66 from "../assets/pcsummer-art.webp";
import pc67 from "../assets/pccoral-art.webp";
import pc68 from "../assets/pcpapaya-art.webp";
import pc69 from "../assets/pcflamingo-art.webp";
import pc70 from "../assets/pclamer-art.webp";
import pc71 from "../assets/pcprecious-art.webp";
import pc72 from "../assets/pcspicy-art.webp";
import pc73 from "../assets/pcyumyum-art.webp";
import pc74 from "../assets/pcfinale-art.webp";
import pc75 from "../assets/pcsky-art.webp";
import pc76 from "../assets/pcprism-art.webp";
import pc77 from "../assets/pcwing-art.webp";
import pc78 from "../assets/pcbutterfly-art.webp";
import pc79 from "../assets/pcmajesty-art.webp";
import pc80 from "../assets/pcjaakuking-art.webp";
import pc81 from "../assets/pcbaldez-art.webp";
import pc82 from "../assets/pcdesparaia-art.webp";
import pc83 from "../assets/pcmucardia-art.webp";
import pc84 from "../assets/pcdune-art.webp";
import pc85 from "../assets/pcnoise-art.webp";
import pc86 from "../assets/pcpiero-art.webp";
import pc87 from "../assets/pcprotojikochu-art.webp";
import pc88 from "../assets/pcmirage-art.webp";
import pc89 from "../assets/pcdyspear-art.webp";
import pc90 from "../assets/pcdeusmast-art.webp";
import pc91 from "../assets/pcelisio-art.webp";
import pc92 from "../assets/pcgeorgekurai-art.webp";
import pc93 from "../assets/pcdarknest-art.webp";
import pc94 from "../assets/pcbyogen-art.webp";
import pc95 from "../assets/pcbutler-art.webp";
import pc96 from "../assets/pcgodatz-art.webp";
import pc97 from "../assets/pcskiahead-art.webp";
import pc98 from "../assets/pckaiserin-art.webp";
import pc99 from "../assets/pcdarkprecure-art.webp";
import pc100 from "../assets/pcsuperblack-art.webp";
import pc101 from "../assets/pcsuperwhite-art.webp";
import pc102 from "../assets/pcsuperblossom-art.webp";
import pc103 from "../assets/pcparthenonheart-art.webp";
import pc104 from "../assets/pcgrandflora-art.webp";
export const ART: Record<string, { src: string; objectPosition: string }> = {
  "pcblack": { src: pc0, objectPosition: "50% 50%" },
  "pcwhite": { src: pc1, objectPosition: "50% 50%" },
  "pcluminous": { src: pc2, objectPosition: "50% 50%" },
  "pcbloom": { src: pc3, objectPosition: "50% 50%" },
  "pcegret": { src: pc4, objectPosition: "50% 50%" },
  "pcbright": { src: pc5, objectPosition: "50% 50%" },
  "pcwindy": { src: pc6, objectPosition: "50% 50%" },
  "pcdream": { src: pc7, objectPosition: "50% 50%" },
  "pcrouge": { src: pc8, objectPosition: "50% 50%" },
  "pclemonade": { src: pc9, objectPosition: "50% 50%" },
  "pcmint": { src: pc10, objectPosition: "50% 50%" },
  "pcaqua": { src: pc11, objectPosition: "50% 50%" },
  "pcmilkyrose": { src: pc12, objectPosition: "50% 50%" },
  "pcpeach": { src: pc13, objectPosition: "50% 50%" },
  "pcberry": { src: pc14, objectPosition: "50% 50%" },
  "pcpine": { src: pc15, objectPosition: "50% 50%" },
  "pcpassion": { src: pc16, objectPosition: "50% 50%" },
  "pcblossom": { src: pc17, objectPosition: "50% 50%" },
  "pcmarine": { src: pc18, objectPosition: "50% 50%" },
  "pcsunshine": { src: pc19, objectPosition: "50% 50%" },
  "pcmoonlight": { src: pc20, objectPosition: "50% 50%" },
  "pcmelody": { src: pc21, objectPosition: "50% 50%" },
  "pcrhythm": { src: pc22, objectPosition: "50% 50%" },
  "pcbeat": { src: pc23, objectPosition: "50% 50%" },
  "pcmuse": { src: pc24, objectPosition: "50% 50%" },
  "pchappy": { src: pc25, objectPosition: "50% 50%" },
  "pcsunny": { src: pc26, objectPosition: "50% 50%" },
  "pcpeace": { src: pc27, objectPosition: "50% 50%" },
  "pcmarch": { src: pc28, objectPosition: "50% 50%" },
  "pcbeauty": { src: pc29, objectPosition: "50% 50%" },
  "pcheart": { src: pc30, objectPosition: "50% 50%" },
  "pcdiamond": { src: pc31, objectPosition: "50% 50%" },
  "pcrosetta": { src: pc32, objectPosition: "50% 50%" },
  "pcsword": { src: pc33, objectPosition: "50% 50%" },
  "pcace": { src: pc34, objectPosition: "50% 50%" },
  "pclovely": { src: pc35, objectPosition: "50% 50%" },
  "pcprincess": { src: pc36, objectPosition: "50% 50%" },
  "pchoney": { src: pc37, objectPosition: "50% 50%" },
  "pcfortune": { src: pc38, objectPosition: "50% 50%" },
  "pcflora": { src: pc39, objectPosition: "50% 50%" },
  "pcmermaid": { src: pc40, objectPosition: "50% 50%" },
  "pctwinkle": { src: pc41, objectPosition: "50% 50%" },
  "pcscarlet": { src: pc42, objectPosition: "50% 50%" },
  "pcmiracle": { src: pc43, objectPosition: "50% 50%" },
  "pcmagical": { src: pc44, objectPosition: "50% 50%" },
  "pcfelice": { src: pc45, objectPosition: "50% 50%" },
  "pcwhip": { src: pc46, objectPosition: "50% 50%" },
  "pccustard": { src: pc47, objectPosition: "50% 50%" },
  "pcgelato": { src: pc48, objectPosition: "50% 50%" },
  "pcmacaron": { src: pc49, objectPosition: "50% 50%" },
  "pcchocolat": { src: pc50, objectPosition: "50% 50%" },
  "pcparfait": { src: pc51, objectPosition: "50% 50%" },
  "pcyell": { src: pc52, objectPosition: "50% 50%" },
  "pcange": { src: pc53, objectPosition: "50% 50%" },
  "pcetoile": { src: pc54, objectPosition: "50% 50%" },
  "pcmacheri": { src: pc55, objectPosition: "50% 50%" },
  "pcamour": { src: pc56, objectPosition: "50% 50%" },
  "pcstar": { src: pc57, objectPosition: "50% 50%" },
  "pcmilky": { src: pc58, objectPosition: "50% 50%" },
  "pcsoleil": { src: pc59, objectPosition: "50% 50%" },
  "pcselene": { src: pc60, objectPosition: "50% 50%" },
  "pccosmos": { src: pc61, objectPosition: "50% 50%" },
  "pcgrace": { src: pc62, objectPosition: "50% 50%" },
  "pcfontaine": { src: pc63, objectPosition: "50% 50%" },
  "pcsparkle": { src: pc64, objectPosition: "50% 50%" },
  "pcearth": { src: pc65, objectPosition: "50% 50%" },
  "pcsummer": { src: pc66, objectPosition: "50% 50%" },
  "pccoral": { src: pc67, objectPosition: "50% 50%" },
  "pcpapaya": { src: pc68, objectPosition: "50% 50%" },
  "pcflamingo": { src: pc69, objectPosition: "50% 50%" },
  "pclamer": { src: pc70, objectPosition: "50% 50%" },
  "pcprecious": { src: pc71, objectPosition: "50% 50%" },
  "pcspicy": { src: pc72, objectPosition: "50% 50%" },
  "pcyumyum": { src: pc73, objectPosition: "50% 50%" },
  "pcfinale": { src: pc74, objectPosition: "50% 50%" },
  "pcsky": { src: pc75, objectPosition: "50% 50%" },
  "pcprism": { src: pc76, objectPosition: "50% 50%" },
  "pcwing": { src: pc77, objectPosition: "50% 50%" },
  "pcbutterfly": { src: pc78, objectPosition: "50% 50%" },
  "pcmajesty": { src: pc79, objectPosition: "50% 50%" },
  "pcjaakuking": { src: pc80, objectPosition: "50% 50%" },
  "pcbaldez": { src: pc81, objectPosition: "50% 50%" },
  "pcdesparaia": { src: pc82, objectPosition: "50% 50%" },
  "pcmucardia": { src: pc83, objectPosition: "50% 50%" },
  "pcdune": { src: pc84, objectPosition: "50% 50%" },
  "pcnoise": { src: pc85, objectPosition: "50% 50%" },
  "pcpiero": { src: pc86, objectPosition: "50% 50%" },
  "pcprotojikochu": { src: pc87, objectPosition: "50% 50%" },
  "pcmirage": { src: pc88, objectPosition: "50% 50%" },
  "pcdyspear": { src: pc89, objectPosition: "50% 50%" },
  "pcdeusmast": { src: pc90, objectPosition: "50% 50%" },
  "pcelisio": { src: pc91, objectPosition: "50% 50%" },
  "pcgeorgekurai": { src: pc92, objectPosition: "50% 50%" },
  "pcdarknest": { src: pc93, objectPosition: "50% 50%" },
  "pcbyogen": { src: pc94, objectPosition: "50% 50%" },
  "pcbutler": { src: pc95, objectPosition: "50% 50%" },
  "pcgodatz": { src: pc96, objectPosition: "50% 50%" },
  "pcskiahead": { src: pc97, objectPosition: "50% 50%" },
  "pckaiserin": { src: pc98, objectPosition: "50% 50%" },
  "pcdarkprecure": { src: pc99, objectPosition: "50% 50%" },
  "pcsuperblack": { src: pc100, objectPosition: "50% 50%" },
  "pcsuperwhite": { src: pc101, objectPosition: "50% 50%" },
  "pcsuperblossom": { src: pc102, objectPosition: "50% 50%" },
  "pcparthenonheart": { src: pc103, objectPosition: "50% 50%" },
  "pcgrandflora": { src: pc104, objectPosition: "50% 50%" },
};
