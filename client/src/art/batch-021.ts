// バッチ21: モンハン残り10体は追加済みのため重複扱いで繰り上げのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bdagnesArt from "../assets/bdagnes-art.webp";
import bdringabelArt from "../assets/bdringabel-art.webp";
import bdedeaArt from "../assets/bdedea-art.webp";
import bdairyArt from "../assets/bdairy-art.webp";
import bdprovidenceArt from "../assets/bdprovidence-art.webp";
import bdyulyanaArt from "../assets/bdyulyana-art.webp";
import bdvictoriaArt from "../assets/bdvictoria-art.webp";
import bdvictorArt from "../assets/bdvictor-art.webp";
import bdpurinArt from "../assets/bdpurin-art.webp";
import bdjeanArt from "../assets/bdjean-art.webp";
import bdnikolaiArt from "../assets/bdnikolai-art.webp";
import bdmagnoliaArt from "../assets/bdmagnolia-art.webp";
import bdyewArt from "../assets/bdyew-art.webp";
import bdanneArt from "../assets/bdanne-art.webp";
import bdlesterArt from "../assets/bdlester-art.webp";
import bdoblivionArt from "../assets/bdoblivion-art.webp";
import bdenigmaArt from "../assets/bdenigma-art.webp";
import ntsarthurArt from "../assets/ntsarthur-art.webp";
import ntsmargaretArt from "../assets/ntsmargaret-art.webp";
import ntsgilthunderArt from "../assets/ntsgilthunder-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bdagnes: { src: bdagnesArt, objectPosition: "50% 50%" },
  bdringabel: { src: bdringabelArt, objectPosition: "50% 50%" },
  bdedea: { src: bdedeaArt, objectPosition: "50% 50%" },
  bdairy: { src: bdairyArt, objectPosition: "50% 50%" },
  bdprovidence: { src: bdprovidenceArt, objectPosition: "50% 50%" },
  bdyulyana: { src: bdyulyanaArt, objectPosition: "50% 50%" },
  bdvictoria: { src: bdvictoriaArt, objectPosition: "50% 50%" },
  bdvictor: { src: bdvictorArt, objectPosition: "50% 50%" },
  bdpurin: { src: bdpurinArt, objectPosition: "50% 50%" },
  bdjean: { src: bdjeanArt, objectPosition: "50% 50%" },
  bdnikolai: { src: bdnikolaiArt, objectPosition: "50% 50%" },
  bdmagnolia: { src: bdmagnoliaArt, objectPosition: "50% 50%" },
  bdyew: { src: bdyewArt, objectPosition: "50% 50%" },
  bdanne: { src: bdanneArt, objectPosition: "50% 50%" },
  bdlester: { src: bdlesterArt, objectPosition: "50% 50%" },
  bdoblivion: { src: bdoblivionArt, objectPosition: "50% 50%" },
  bdenigma: { src: bdenigmaArt, objectPosition: "50% 50%" },
  ntsarthur: { src: ntsarthurArt, objectPosition: "50% 50%" },
  ntsmargaret: { src: ntsmargaretArt, objectPosition: "50% 50%" },
  ntsgilthunder: { src: ntsgilthunderArt, objectPosition: "50% 50%" },
};
