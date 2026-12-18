// 仮面ライダー100枚の生成ドット絵 (2026-12-19)。
import kr0 from "../assets/krichigo-art.webp";
import kr1 from "../assets/krnigo-art.webp";
import kr2 from "../assets/krv3-art.webp";
import kr3 from "../assets/krriderman-art.webp";
import kr4 from "../assets/krx-art.webp";
import kr5 from "../assets/kramazon-art.webp";
import kr6 from "../assets/krstronger-art.webp";
import kr7 from "../assets/krskyrider-art.webp";
import kr8 from "../assets/krsuper1-art.webp";
import kr9 from "../assets/krzx-art.webp";
import kr10 from "../assets/krblack-art.webp";
import kr11 from "../assets/krblackrx-art.webp";
import kr12 from "../assets/krshin-art.webp";
import kr13 from "../assets/krzo-art.webp";
import kr14 from "../assets/krj-art.webp";
import kr15 from "../assets/krkumootoko-art.webp";
import kr16 from "../assets/krkoumoriotoko-art.webp";
import kr17 from "../assets/krikadevil-art.webp";
import kr18 from "../assets/krjigokutaishi-art.webp";
import kr19 from "../assets/krshadowmoon-art.webp";
import kr20 from "../assets/krkuuga-art.webp";
import kr21 from "../assets/kragito-art.webp";
import kr22 from "../assets/krryuki-art.webp";
import kr23 from "../assets/krfaiz-art.webp";
import kr24 from "../assets/krblade-art.webp";
import kr25 from "../assets/krhibiki-art.webp";
import kr26 from "../assets/krkabuto-art.webp";
import kr27 from "../assets/krden-o-art.webp";
import kr28 from "../assets/krkiva-art.webp";
import kr29 from "../assets/krdecade-art.webp";
import kr30 from "../assets/krw-art.webp";
import kr31 from "../assets/krooo-art.webp";
import kr32 from "../assets/krfourze-art.webp";
import kr33 from "../assets/krwizard-art.webp";
import kr34 from "../assets/krgaim-art.webp";
import kr35 from "../assets/krdrive-art.webp";
import kr36 from "../assets/krghost-art.webp";
import kr37 from "../assets/krex-aid-art.webp";
import kr38 from "../assets/krbuild-art.webp";
import kr39 from "../assets/krzi-o-art.webp";
import kr40 from "../assets/krzeroone-art.webp";
import kr41 from "../assets/krsaber-art.webp";
import kr42 from "../assets/krrevice-art.webp";
import kr43 from "../assets/krgeats-art.webp";
import kr44 from "../assets/krgotchard-art.webp";
import kr45 from "../assets/krgavv-art.webp";
import kr46 from "../assets/krknight-art.webp";
import kr47 from "../assets/krkaixa-art.webp";
import kr48 from "../assets/krgarren-art.webp";
import kr49 from "../assets/kribuki-art.webp";
import kr50 from "../assets/krgatack-art.webp";
import kr51 from "../assets/krzeronos-art.webp";
import kr52 from "../assets/krixa-art.webp";
import kr53 from "../assets/krdiend-art.webp";
import kr54 from "../assets/kraccel-art.webp";
import kr55 from "../assets/krbirth-art.webp";
import kr56 from "../assets/krmeteor-art.webp";
import kr57 from "../assets/krbeast-art.webp";
import kr58 from "../assets/krbaron-art.webp";
import kr59 from "../assets/krmach-art.webp";
import kr60 from "../assets/krspecter-art.webp";
import kr61 from "../assets/krbrave-art.webp";
import kr62 from "../assets/krcrossz-art.webp";
import kr63 from "../assets/krgeiz-art.webp";
import kr64 from "../assets/krvulcan-art.webp";
import kr65 from "../assets/krblades-art.webp";
import kr66 from "../assets/krlive-art.webp";
import kr67 from "../assets/krtycoon-art.webp";
import kr68 from "../assets/krmajade-art.webp";
import kr69 from "../assets/krvalen-art.webp";
import kr70 from "../assets/krskull-art.webp";
import kr71 from "../assets/kreternal-art.webp";
import kr72 from "../assets/krodin-art.webp";
import kr73 from "../assets/krthouser-art.webp";
import kr74 from "../assets/krouja-art.webp";
import kr75 from "../assets/krdaguva-art.webp";
import kr76 from "../assets/krmomotaros-art.webp";
import kr77 from "../assets/krapollogeist-art.webp";
import kr78 from "../assets/krterror-art.webp";
import kr79 from "../assets/kruva-art.webp";
import kr80 from "../assets/krsagittarius-art.webp";
import kr81 from "../assets/krwiseman-art.webp";
import kr82 from "../assets/krroshuo-art.webp";
import kr83 from "../assets/krheart-roidmude-art.webp";
import kr84 from "../assets/krgammaiser-art.webp";
import kr85 from "../assets/krgraphit-art.webp";
import kr86 from "../assets/krevolt-art.webp";
import kr87 from "../assets/krohma-zio-art.webp";
import kr88 from "../assets/krark-one-art.webp";
import kr89 from "../assets/krstorious-art.webp";
import kr90 from "../assets/krgiff-art.webp";
import kr91 from "../assets/krsuel-art.webp";
import kr92 from "../assets/krgrion-art.webp";
import kr93 from "../assets/krlango-stomach-art.webp";
import kr94 from "../assets/krshinigami-hakase-art.webp";
import kr95 from "../assets/krshocker-rider-art.webp";
import kr96 from "../assets/krking-fangire-art.webp";
import kr97 from "../assets/krjoker-undead-art.webp";
import kr98 from "../assets/krorphenoch-king-art.webp";
import kr99 from "../assets/krjark-shogun-art.webp";
export const ART: Record<string, { src: string; objectPosition: string }> = {
  "krichigo": { src: kr0, objectPosition: "50% 50%" },
  "krnigo": { src: kr1, objectPosition: "50% 50%" },
  "krv3": { src: kr2, objectPosition: "50% 50%" },
  "krriderman": { src: kr3, objectPosition: "50% 50%" },
  "krx": { src: kr4, objectPosition: "50% 50%" },
  "kramazon": { src: kr5, objectPosition: "50% 50%" },
  "krstronger": { src: kr6, objectPosition: "50% 50%" },
  "krskyrider": { src: kr7, objectPosition: "50% 50%" },
  "krsuper1": { src: kr8, objectPosition: "50% 50%" },
  "krzx": { src: kr9, objectPosition: "50% 50%" },
  "krblack": { src: kr10, objectPosition: "50% 50%" },
  "krblackrx": { src: kr11, objectPosition: "50% 50%" },
  "krshin": { src: kr12, objectPosition: "50% 50%" },
  "krzo": { src: kr13, objectPosition: "50% 50%" },
  "krj": { src: kr14, objectPosition: "50% 50%" },
  "krkumootoko": { src: kr15, objectPosition: "50% 50%" },
  "krkoumoriotoko": { src: kr16, objectPosition: "50% 50%" },
  "krikadevil": { src: kr17, objectPosition: "50% 50%" },
  "krjigokutaishi": { src: kr18, objectPosition: "50% 50%" },
  "krshadowmoon": { src: kr19, objectPosition: "50% 50%" },
  "krkuuga": { src: kr20, objectPosition: "50% 50%" },
  "kragito": { src: kr21, objectPosition: "50% 50%" },
  "krryuki": { src: kr22, objectPosition: "50% 50%" },
  "krfaiz": { src: kr23, objectPosition: "50% 50%" },
  "krblade": { src: kr24, objectPosition: "50% 50%" },
  "krhibiki": { src: kr25, objectPosition: "50% 50%" },
  "krkabuto": { src: kr26, objectPosition: "50% 50%" },
  "krden-o": { src: kr27, objectPosition: "50% 50%" },
  "krkiva": { src: kr28, objectPosition: "50% 50%" },
  "krdecade": { src: kr29, objectPosition: "50% 50%" },
  "krw": { src: kr30, objectPosition: "50% 50%" },
  "krooo": { src: kr31, objectPosition: "50% 50%" },
  "krfourze": { src: kr32, objectPosition: "50% 50%" },
  "krwizard": { src: kr33, objectPosition: "50% 50%" },
  "krgaim": { src: kr34, objectPosition: "50% 50%" },
  "krdrive": { src: kr35, objectPosition: "50% 50%" },
  "krghost": { src: kr36, objectPosition: "50% 50%" },
  "krex-aid": { src: kr37, objectPosition: "50% 50%" },
  "krbuild": { src: kr38, objectPosition: "50% 50%" },
  "krzi-o": { src: kr39, objectPosition: "50% 50%" },
  "krzeroone": { src: kr40, objectPosition: "50% 50%" },
  "krsaber": { src: kr41, objectPosition: "50% 50%" },
  "krrevice": { src: kr42, objectPosition: "50% 50%" },
  "krgeats": { src: kr43, objectPosition: "50% 50%" },
  "krgotchard": { src: kr44, objectPosition: "50% 50%" },
  "krgavv": { src: kr45, objectPosition: "50% 50%" },
  "krknight": { src: kr46, objectPosition: "50% 50%" },
  "krkaixa": { src: kr47, objectPosition: "50% 50%" },
  "krgarren": { src: kr48, objectPosition: "50% 50%" },
  "kribuki": { src: kr49, objectPosition: "50% 50%" },
  "krgatack": { src: kr50, objectPosition: "50% 50%" },
  "krzeronos": { src: kr51, objectPosition: "50% 50%" },
  "krixa": { src: kr52, objectPosition: "50% 50%" },
  "krdiend": { src: kr53, objectPosition: "50% 50%" },
  "kraccel": { src: kr54, objectPosition: "50% 50%" },
  "krbirth": { src: kr55, objectPosition: "50% 50%" },
  "krmeteor": { src: kr56, objectPosition: "50% 50%" },
  "krbeast": { src: kr57, objectPosition: "50% 50%" },
  "krbaron": { src: kr58, objectPosition: "50% 50%" },
  "krmach": { src: kr59, objectPosition: "50% 50%" },
  "krspecter": { src: kr60, objectPosition: "50% 50%" },
  "krbrave": { src: kr61, objectPosition: "50% 50%" },
  "krcrossz": { src: kr62, objectPosition: "50% 50%" },
  "krgeiz": { src: kr63, objectPosition: "50% 50%" },
  "krvulcan": { src: kr64, objectPosition: "50% 50%" },
  "krblades": { src: kr65, objectPosition: "50% 50%" },
  "krlive": { src: kr66, objectPosition: "50% 50%" },
  "krtycoon": { src: kr67, objectPosition: "50% 50%" },
  "krmajade": { src: kr68, objectPosition: "50% 50%" },
  "krvalen": { src: kr69, objectPosition: "50% 50%" },
  "krskull": { src: kr70, objectPosition: "50% 50%" },
  "kreternal": { src: kr71, objectPosition: "50% 50%" },
  "krodin": { src: kr72, objectPosition: "50% 50%" },
  "krthouser": { src: kr73, objectPosition: "50% 50%" },
  "krouja": { src: kr74, objectPosition: "50% 50%" },
  "krdaguva": { src: kr75, objectPosition: "50% 50%" },
  "krmomotaros": { src: kr76, objectPosition: "50% 50%" },
  "krapollogeist": { src: kr77, objectPosition: "50% 50%" },
  "krterror": { src: kr78, objectPosition: "50% 50%" },
  "kruva": { src: kr79, objectPosition: "50% 50%" },
  "krsagittarius": { src: kr80, objectPosition: "50% 50%" },
  "krwiseman": { src: kr81, objectPosition: "50% 50%" },
  "krroshuo": { src: kr82, objectPosition: "50% 50%" },
  "krheart-roidmude": { src: kr83, objectPosition: "50% 50%" },
  "krgammaiser": { src: kr84, objectPosition: "50% 50%" },
  "krgraphit": { src: kr85, objectPosition: "50% 50%" },
  "krevolt": { src: kr86, objectPosition: "50% 50%" },
  "krohma-zio": { src: kr87, objectPosition: "50% 50%" },
  "krark-one": { src: kr88, objectPosition: "50% 50%" },
  "krstorious": { src: kr89, objectPosition: "50% 50%" },
  "krgiff": { src: kr90, objectPosition: "50% 50%" },
  "krsuel": { src: kr91, objectPosition: "50% 50%" },
  "krgrion": { src: kr92, objectPosition: "50% 50%" },
  "krlango-stomach": { src: kr93, objectPosition: "50% 50%" },
  "krshinigami-hakase": { src: kr94, objectPosition: "50% 50%" },
  "krshocker-rider": { src: kr95, objectPosition: "50% 50%" },
  "krking-fangire": { src: kr96, objectPosition: "50% 50%" },
  "krjoker-undead": { src: kr97, objectPosition: "50% 50%" },
  "krorphenoch-king": { src: kr98, objectPosition: "50% 50%" },
  "krjark-shogun": { src: kr99, objectPosition: "50% 50%" },
};
