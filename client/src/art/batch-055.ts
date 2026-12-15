// バッチ55: ガンダムシリーズ20枚（カミーユ・ビダン〜のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import gdkamilleArt from "../assets/gdkamille-art.webp";
import gdjudauArt from "../assets/gdjudau-art.webp";
import gdhamanArt from "../assets/gdhaman-art.webp";
import gdsiroccoArt from "../assets/gdsirocco-art.webp";
import gdquattroArt from "../assets/gdquattro-art.webp";
import gdbanagherArt from "../assets/gdbanagher-art.webp";
import gdfrontalArt from "../assets/gdfrontal-art.webp";
import gdsetsunaArt from "../assets/gdsetsuna-art.webp";
import gdlockonArt from "../assets/gdlockon-art.webp";
import gdallelujahArt from "../assets/gdallelujah-art.webp";
import gdtieriaArt from "../assets/gdtieria-art.webp";
import gdkiraArt from "../assets/gdkira-art.webp";
import gdathrunArt from "../assets/gdathrun-art.webp";
import gdlacusArt from "../assets/gdlacus-art.webp";
import gdshinnArt from "../assets/gdshinn-art.webp";
import gdlunamariaArt from "../assets/gdlunamaria-art.webp";
import gdsulettaArt from "../assets/gdsuletta-art.webp";
import gdmiorineArt from "../assets/gdmiorine-art.webp";
import gdheeroArt from "../assets/gdheero-art.webp";
import gddomonArt from "../assets/gddomon-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  gdkamille: { src: gdkamilleArt, objectPosition: "50% 50%" },
  gdjudau: { src: gdjudauArt, objectPosition: "50% 50%" },
  gdhaman: { src: gdhamanArt, objectPosition: "50% 50%" },
  gdsirocco: { src: gdsiroccoArt, objectPosition: "50% 50%" },
  gdquattro: { src: gdquattroArt, objectPosition: "50% 50%" },
  gdbanagher: { src: gdbanagherArt, objectPosition: "50% 50%" },
  gdfrontal: { src: gdfrontalArt, objectPosition: "50% 50%" },
  gdsetsuna: { src: gdsetsunaArt, objectPosition: "50% 50%" },
  gdlockon: { src: gdlockonArt, objectPosition: "50% 50%" },
  gdallelujah: { src: gdallelujahArt, objectPosition: "50% 50%" },
  gdtieria: { src: gdtieriaArt, objectPosition: "50% 50%" },
  gdkira: { src: gdkiraArt, objectPosition: "50% 50%" },
  gdathrun: { src: gdathrunArt, objectPosition: "50% 50%" },
  gdlacus: { src: gdlacusArt, objectPosition: "50% 50%" },
  gdshinn: { src: gdshinnArt, objectPosition: "50% 50%" },
  gdlunamaria: { src: gdlunamariaArt, objectPosition: "50% 50%" },
  gdsuletta: { src: gdsulettaArt, objectPosition: "50% 50%" },
  gdmiorine: { src: gdmiorineArt, objectPosition: "50% 50%" },
  gdheero: { src: gdheeroArt, objectPosition: "50% 50%" },
  gddomon: { src: gddomonArt, objectPosition: "50% 50%" },
};
