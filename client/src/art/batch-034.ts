// バッチ34: UNDERTALEその他残り＋さらにその他20のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import utshyrenArt from "../assets/utshyren-art.webp";
import utbibliofilArt from "../assets/utbibliofil-art.webp";
import utfinalfroggitArt from "../assets/utfinalfroggit-art.webp";
import utamalgamateArt from "../assets/utamalgamate-art.webp";
import utreaperbirdArt from "../assets/utreaperbird-art.webp";
import utsnowmomArt from "../assets/utsnowmom-art.webp";
import utcattyArt from "../assets/utcatty-art.webp";
import utfroggitArt from "../assets/utfroggit-art.webp";
import utwhimsunArt from "../assets/utwhimsun-art.webp";
import utmigospArt from "../assets/utmigosp-art.webp";
import utlooxArt from "../assets/utloox-art.webp";
import utvegetoidArt from "../assets/utvegetoid-art.webp";
import utmoldsmalArt from "../assets/utmoldsmal-art.webp";
import utnakigutoArt from "../assets/utnakiguto-art.webp";
import utmagicpotArt from "../assets/utmagicpot-art.webp";
import uttsunderplaneArt from "../assets/uttsunderplane-art.webp";
import utendogenyArt from "../assets/utendogeny-art.webp";
import utgraphicplantArt from "../assets/utgraphicplant-art.webp";
import utmuffetpetArt from "../assets/utmuffetpet-art.webp";
import utphotoshopfloweyArt from "../assets/utphotoshopflowey-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  utshyren: { src: utshyrenArt, objectPosition: "50% 50%" },
  utbibliofil: { src: utbibliofilArt, objectPosition: "50% 50%" },
  utfinalfroggit: { src: utfinalfroggitArt, objectPosition: "50% 50%" },
  utamalgamate: { src: utamalgamateArt, objectPosition: "50% 50%" },
  utreaperbird: { src: utreaperbirdArt, objectPosition: "50% 50%" },
  utsnowmom: { src: utsnowmomArt, objectPosition: "50% 50%" },
  utcatty: { src: utcattyArt, objectPosition: "50% 50%" },
  utfroggit: { src: utfroggitArt, objectPosition: "50% 50%" },
  utwhimsun: { src: utwhimsunArt, objectPosition: "50% 50%" },
  utmigosp: { src: utmigospArt, objectPosition: "50% 50%" },
  utloox: { src: utlooxArt, objectPosition: "50% 50%" },
  utvegetoid: { src: utvegetoidArt, objectPosition: "50% 50%" },
  utmoldsmal: { src: utmoldsmalArt, objectPosition: "50% 50%" },
  utnakiguto: { src: utnakigutoArt, objectPosition: "50% 50%" },
  utmagicpot: { src: utmagicpotArt, objectPosition: "50% 50%" },
  uttsunderplane: { src: uttsunderplaneArt, objectPosition: "50% 50%" },
  utendogeny: { src: utendogenyArt, objectPosition: "50% 50%" },
  utgraphicplant: { src: utgraphicplantArt, objectPosition: "50% 50%" },
  utmuffetpet: { src: utmuffetpetArt, objectPosition: "50% 50%" },
  utphotoshopflowey: { src: utphotoshopfloweyArt, objectPosition: "50% 50%" },
};
