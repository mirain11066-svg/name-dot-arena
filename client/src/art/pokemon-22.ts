// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import tyruntArt from "../assets/tyrunt-art.webp";
import tyrantrumArt from "../assets/tyrantrum-art.webp";
import amauraArt from "../assets/amaura-art.webp";
import aurorusArt from "../assets/aurorus-art.webp";
import sylveonArt from "../assets/sylveon-art.webp";
import hawluchaArt from "../assets/hawlucha-art.webp";
import dedenneArt from "../assets/dedenne-art.webp";
import carbinkArt from "../assets/carbink-art.webp";
import goomyArt from "../assets/goomy-art.webp";
import sliggooArt from "../assets/sliggoo-art.webp";
import goodraArt from "../assets/goodra-art.webp";
import hgoodraArt from "../assets/hgoodra-art.webp";
import klefkiArt from "../assets/klefki-art.webp";
import phantumpArt from "../assets/phantump-art.webp";
import trevenantArt from "../assets/trevenant-art.webp";
import pumpkabooArt from "../assets/pumpkaboo-art.webp";
import gourgeistArt from "../assets/gourgeist-art.webp";
import bergmiteArt from "../assets/bergmite-art.webp";
import avaluggArt from "../assets/avalugg-art.webp";
import havaluggArt from "../assets/havalugg-art.webp";
import noibatArt from "../assets/noibat-art.webp";
import noivernArt from "../assets/noivern-art.webp";
import xerneasArt from "../assets/xerneas-art.webp";
import yveltalArt from "../assets/yveltal-art.webp";
import zygardeArt from "../assets/zygarde-art.webp";
import diancieArt from "../assets/diancie-art.webp";
import hoopaArt from "../assets/hoopa-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  tyrunt: { src: tyruntArt, objectPosition: "50% 50%" },
  tyrantrum: { src: tyrantrumArt, objectPosition: "50% 50%" },
  amaura: { src: amauraArt, objectPosition: "50% 50%" },
  aurorus: { src: aurorusArt, objectPosition: "50% 50%" },
  sylveon: { src: sylveonArt, objectPosition: "50% 50%" },
  hawlucha: { src: hawluchaArt, objectPosition: "50% 50%" },
  dedenne: { src: dedenneArt, objectPosition: "50% 50%" },
  carbink: { src: carbinkArt, objectPosition: "50% 50%" },
  goomy: { src: goomyArt, objectPosition: "50% 50%" },
  sliggoo: { src: sliggooArt, objectPosition: "50% 50%" },
  goodra: { src: goodraArt, objectPosition: "50% 50%" },
  hgoodra: { src: hgoodraArt, objectPosition: "50% 50%" },
  klefki: { src: klefkiArt, objectPosition: "50% 50%" },
  phantump: { src: phantumpArt, objectPosition: "50% 50%" },
  trevenant: { src: trevenantArt, objectPosition: "50% 50%" },
  pumpkaboo: { src: pumpkabooArt, objectPosition: "50% 50%" },
  gourgeist: { src: gourgeistArt, objectPosition: "50% 50%" },
  bergmite: { src: bergmiteArt, objectPosition: "50% 50%" },
  avalugg: { src: avaluggArt, objectPosition: "50% 50%" },
  havalugg: { src: havaluggArt, objectPosition: "50% 50%" },
  noibat: { src: noibatArt, objectPosition: "50% 50%" },
  noivern: { src: noivernArt, objectPosition: "50% 50%" },
  xerneas: { src: xerneasArt, objectPosition: "50% 50%" },
  yveltal: { src: yveltalArt, objectPosition: "50% 50%" },
  zygarde: { src: zygardeArt, objectPosition: "50% 50%" },
  diancie: { src: diancieArt, objectPosition: "50% 50%" },
  hoopa: { src: hoopaArt, objectPosition: "50% 50%" },
};
