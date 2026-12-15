// バッチ27: Slay the Spire残り10 + MARVEL先頭10のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import stslagavulinArt from "../assets/stslagavulin-art.webp";
import stsgremlinnobArt from "../assets/stsgremlinnob-art.webp";
import stsgremlinwizardArt from "../assets/stsgremlinwizard-art.webp";
import stsgremlinminionArt from "../assets/stsgremlinminion-art.webp";
import stsgremlinmadArt from "../assets/stsgremlinmad-art.webp";
import stsslimebossArt from "../assets/stsslimeboss-art.webp";
import stsguardianArt from "../assets/stsguardian-art.webp";
import stshexaghostArt from "../assets/stshexaghost-art.webp";
import stsbronzeArt from "../assets/stsbronze-art.webp";
import stschampArt from "../assets/stschamp-art.webp";
import mvwaspArt from "../assets/mvwasp-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  stslagavulin: { src: stslagavulinArt, objectPosition: "50% 50%" },
  stsgremlinnob: { src: stsgremlinnobArt, objectPosition: "50% 50%" },
  stsgremlinwizard: { src: stsgremlinwizardArt, objectPosition: "50% 50%" },
  stsgremlinminion: { src: stsgremlinminionArt, objectPosition: "50% 50%" },
  stsgremlinmad: { src: stsgremlinmadArt, objectPosition: "50% 50%" },
  stsslimeboss: { src: stsslimebossArt, objectPosition: "50% 50%" },
  stsguardian: { src: stsguardianArt, objectPosition: "50% 50%" },
  stshexaghost: { src: stshexaghostArt, objectPosition: "50% 50%" },
  stsbronze: { src: stsbronzeArt, objectPosition: "50% 50%" },
  stschamp: { src: stschampArt, objectPosition: "50% 50%" },
  mvwasp: { src: mvwaspArt, objectPosition: "50% 50%" },
};
