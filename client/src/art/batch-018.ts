// 自動作品タスク バッチ18 (2026-12-11): ニーアオートマタのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import nacopiedArt from "../assets/nacopied-art.webp";
import nrnieryoungArt from "../assets/nrnieryoung-art.webp";
import nrnieradultArt from "../assets/nrnieradult-art.webp";
import nryonahArt from "../assets/nryonah-art.webp";
import nrkaineArt from "../assets/nrkaine-art.webp";
import nrweissArt from "../assets/nrweiss-art.webp";
import nrnoirArt from "../assets/nrnoir-art.webp";
import nrshadowlordArt from "../assets/nrshadowlord-art.webp";
import nrmaskedkingArt from "../assets/nrmaskedking-art.webp";
import nrfyraArt from "../assets/nrfyra-art.webp";
import nrtyrannArt from "../assets/nrtyrann-art.webp";
import nrhaluaArt from "../assets/nrhalua-art.webp";
import nrgideonArt from "../assets/nrgideon-art.webp";
import nrjakobArt from "../assets/nrjakob-art.webp";
import nrlouiseArt from "../assets/nrlouise-art.webp";
import nrhookArt from "../assets/nrhook-art.webp";
import nrp33Art from "../assets/nrp33-art.webp";
import nrkalilArt from "../assets/nrkalil-art.webp";
import nrwhitegirlArt from "../assets/nrwhitegirl-art.webp";
import nrmamaArt from "../assets/nrmama-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  nacopied: { src: nacopiedArt, objectPosition: "50% 50%" },
  nrnieryoung: { src: nrnieryoungArt, objectPosition: "50% 50%" },
  nrnieradult: { src: nrnieradultArt, objectPosition: "50% 50%" },
  nryonah: { src: nryonahArt, objectPosition: "50% 50%" },
  nrkaine: { src: nrkaineArt, objectPosition: "50% 50%" },
  nrweiss: { src: nrweissArt, objectPosition: "50% 50%" },
  nrnoir: { src: nrnoirArt, objectPosition: "50% 50%" },
  nrshadowlord: { src: nrshadowlordArt, objectPosition: "50% 50%" },
  nrmaskedking: { src: nrmaskedkingArt, objectPosition: "50% 50%" },
  nrfyra: { src: nrfyraArt, objectPosition: "50% 50%" },
  nrtyrann: { src: nrtyrannArt, objectPosition: "50% 50%" },
  nrhalua: { src: nrhaluaArt, objectPosition: "50% 50%" },
  nrgideon: { src: nrgideonArt, objectPosition: "50% 50%" },
  nrjakob: { src: nrjakobArt, objectPosition: "50% 50%" },
  nrlouise: { src: nrlouiseArt, objectPosition: "50% 50%" },
  nrhook: { src: nrhookArt, objectPosition: "50% 50%" },
  nrp33: { src: nrp33Art, objectPosition: "50% 50%" },
  nrkalil: { src: nrkalilArt, objectPosition: "50% 50%" },
  nrwhitegirl: { src: nrwhitegirlArt, objectPosition: "50% 50%" },
  nrmama: { src: nrmamaArt, objectPosition: "50% 50%" },
};
