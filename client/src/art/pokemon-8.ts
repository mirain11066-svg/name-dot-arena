// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import delcattyArt from "../assets/delcatty-art.webp";
import sableyeArt from "../assets/sableye-art.webp";
import mawileArt from "../assets/mawile-art.webp";
import aronArt from "../assets/aron-art.webp";
import laironArt from "../assets/lairon-art.webp";
import aggronArt from "../assets/aggron-art.webp";
import medititeArt from "../assets/meditite-art.webp";
import medichamArt from "../assets/medicham-art.webp";
import electrikeArt from "../assets/electrike-art.webp";
import manectricArt from "../assets/manectric-art.webp";
import plusleArt from "../assets/plusle-art.webp";
import minunArt from "../assets/minun-art.webp";
import volbeatArt from "../assets/volbeat-art.webp";
import illumiseArt from "../assets/illumise-art.webp";
import roseliaArt from "../assets/roselia-art.webp";
import roseradeArt from "../assets/roserade-art.webp";
import gulpinArt from "../assets/gulpin-art.webp";
import swalotArt from "../assets/swalot-art.webp";
import carvanhaArt from "../assets/carvanha-art.webp";
import sharpedoArt from "../assets/sharpedo-art.webp";
import wailmerArt from "../assets/wailmer-art.webp";
import wailordArt from "../assets/wailord-art.webp";
import numelArt from "../assets/numel-art.webp";
import cameruptArt from "../assets/camerupt-art.webp";
import torkoalArt from "../assets/torkoal-art.webp";
import spoinkArt from "../assets/spoink-art.webp";
import grumpigArt from "../assets/grumpig-art.webp";
import spindaArt from "../assets/spinda-art.webp";
import trapinchArt from "../assets/trapinch-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  delcatty: { src: delcattyArt, objectPosition: "50% 50%" },
  sableye: { src: sableyeArt, objectPosition: "50% 50%" },
  mawile: { src: mawileArt, objectPosition: "50% 50%" },
  aron: { src: aronArt, objectPosition: "50% 50%" },
  lairon: { src: laironArt, objectPosition: "50% 50%" },
  aggron: { src: aggronArt, objectPosition: "50% 50%" },
  meditite: { src: medititeArt, objectPosition: "50% 50%" },
  medicham: { src: medichamArt, objectPosition: "50% 50%" },
  electrike: { src: electrikeArt, objectPosition: "50% 50%" },
  manectric: { src: manectricArt, objectPosition: "50% 50%" },
  plusle: { src: plusleArt, objectPosition: "50% 50%" },
  minun: { src: minunArt, objectPosition: "50% 50%" },
  volbeat: { src: volbeatArt, objectPosition: "50% 50%" },
  illumise: { src: illumiseArt, objectPosition: "50% 50%" },
  roselia: { src: roseliaArt, objectPosition: "50% 50%" },
  roserade: { src: roseradeArt, objectPosition: "50% 50%" },
  gulpin: { src: gulpinArt, objectPosition: "50% 50%" },
  swalot: { src: swalotArt, objectPosition: "50% 50%" },
  carvanha: { src: carvanhaArt, objectPosition: "50% 50%" },
  sharpedo: { src: sharpedoArt, objectPosition: "50% 50%" },
  wailmer: { src: wailmerArt, objectPosition: "50% 50%" },
  wailord: { src: wailordArt, objectPosition: "50% 50%" },
  numel: { src: numelArt, objectPosition: "50% 50%" },
  camerupt: { src: cameruptArt, objectPosition: "50% 50%" },
  torkoal: { src: torkoalArt, objectPosition: "50% 50%" },
  spoink: { src: spoinkArt, objectPosition: "50% 50%" },
  grumpig: { src: grumpigArt, objectPosition: "50% 50%" },
  spinda: { src: spindaArt, objectPosition: "50% 50%" },
  trapinch: { src: trapinchArt, objectPosition: "50% 50%" },
};
