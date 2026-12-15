// バッチ138: 彼方のアストラ残り10枚+ベルセルク先頭10枚。ガッツ・パックは他作品と同名のため作品付き名で登録し裸名は作品選択候補へ。イシドロのみ絵未生成、他19枚絵あり。アストラ号の絆を拡張、新ギミック「蝕を生き延びた絆」追加。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import astlucaArt from "../assets/astluca-art.webp";
import astcharceArt from "../assets/astcharce-art.webp";
import astyunhuaArt from "../assets/astyunhua-art.webp";
import astulgarArt from "../assets/astulgar-art.webp";
import astpolinaArt from "../assets/astpolina-art.webp";
import astvixiaArt from "../assets/astvixia-art.webp";
import astgertArt from "../assets/astgert-art.webp";
import astrayArt from "../assets/astray-art.webp";
import astmarcoArt from "../assets/astmarco-art.webp";
import astseiraArt from "../assets/astseira-art.webp";
import bsrgutsArt from "../assets/bsrguts-art.webp";
import bsrgriffithArt from "../assets/bsrgriffith-art.webp";
import bsrcascaArt from "../assets/bsrcasca-art.webp";
import bsrpuckArt from "../assets/bsrpuck-art.webp";
import bsrfarneseArt from "../assets/bsrfarnese-art.webp";
import bsrserpicoArt from "../assets/bsrserpico-art.webp";
import bsrshierkeArt from "../assets/bsrshierke-art.webp";
import bsrivarellaArt from "../assets/bsrivarella-art.webp";
import bsrskullArt from "../assets/bsrskull-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  astluca: { src: astlucaArt, objectPosition: "50% 50%" },
  astcharce: { src: astcharceArt, objectPosition: "50% 50%" },
  astyunhua: { src: astyunhuaArt, objectPosition: "50% 50%" },
  astulgar: { src: astulgarArt, objectPosition: "50% 50%" },
  astpolina: { src: astpolinaArt, objectPosition: "50% 50%" },
  astvixia: { src: astvixiaArt, objectPosition: "50% 50%" },
  astgert: { src: astgertArt, objectPosition: "50% 50%" },
  astray: { src: astrayArt, objectPosition: "50% 50%" },
  astmarco: { src: astmarcoArt, objectPosition: "50% 50%" },
  astseira: { src: astseiraArt, objectPosition: "50% 50%" },
  bsrguts: { src: bsrgutsArt, objectPosition: "50% 50%" },
  bsrgriffith: { src: bsrgriffithArt, objectPosition: "50% 50%" },
  bsrcasca: { src: bsrcascaArt, objectPosition: "50% 50%" },
  bsrpuck: { src: bsrpuckArt, objectPosition: "50% 50%" },
  bsrfarnese: { src: bsrfarneseArt, objectPosition: "50% 50%" },
  bsrserpico: { src: bsrserpicoArt, objectPosition: "50% 50%" },
  bsrshierke: { src: bsrshierkeArt, objectPosition: "50% 50%" },
  bsrivarella: { src: bsrivarellaArt, objectPosition: "50% 50%" },
  bsrskull: { src: bsrskullArt, objectPosition: "50% 50%" },
};
