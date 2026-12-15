// バッチ33: UNDERTALE残り＋その他繰り上げ20のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import utundyneArt from "../assets/utundyne-art.webp";
import utnapstablookArt from "../assets/utnapstablook-art.webp";
import uttemmieArt from "../assets/uttemmie-art.webp";
import utmuffetArt from "../assets/utmuffet-art.webp";
import utgasterArt from "../assets/utgaster-art.webp";
import utgrillbyArt from "../assets/utgrillby-art.webp";
import utmonsterkidArt from "../assets/utmonsterkid-art.webp";
import utmaddummyArt from "../assets/utmaddummy-art.webp";
import utmadmewmewArt from "../assets/utmadmewmew-art.webp";
import utnicecreamArt from "../assets/utnicecream-art.webp";
import utburgerpantsArt from "../assets/utburgerpants-art.webp";
import utsnowdrakeArt from "../assets/utsnowdrake-art.webp";
import utrg01Art from "../assets/utrg01-art.webp";
import utrg02Art from "../assets/utrg02-art.webp";
import utglydeArt from "../assets/utglyde-art.webp";
import utgreaterdogArt from "../assets/utgreaterdog-art.webp";
import utlesserdogArt from "../assets/utlesserdog-art.webp";
import utdogamyArt from "../assets/utdogamy-art.webp";
import utdogaressaArt from "../assets/utdogaressa-art.webp";
import utjerryArt from "../assets/utjerry-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  utundyne: { src: utundyneArt, objectPosition: "50% 50%" },
  utnapstablook: { src: utnapstablookArt, objectPosition: "50% 50%" },
  uttemmie: { src: uttemmieArt, objectPosition: "50% 50%" },
  utmuffet: { src: utmuffetArt, objectPosition: "50% 50%" },
  utgaster: { src: utgasterArt, objectPosition: "50% 50%" },
  utgrillby: { src: utgrillbyArt, objectPosition: "50% 50%" },
  utmonsterkid: { src: utmonsterkidArt, objectPosition: "50% 50%" },
  utmaddummy: { src: utmaddummyArt, objectPosition: "50% 50%" },
  utmadmewmew: { src: utmadmewmewArt, objectPosition: "50% 50%" },
  utnicecream: { src: utnicecreamArt, objectPosition: "50% 50%" },
  utburgerpants: { src: utburgerpantsArt, objectPosition: "50% 50%" },
  utsnowdrake: { src: utsnowdrakeArt, objectPosition: "50% 50%" },
  utrg01: { src: utrg01Art, objectPosition: "50% 50%" },
  utrg02: { src: utrg02Art, objectPosition: "50% 50%" },
  utglyde: { src: utglydeArt, objectPosition: "50% 50%" },
  utgreaterdog: { src: utgreaterdogArt, objectPosition: "50% 50%" },
  utlesserdog: { src: utlesserdogArt, objectPosition: "50% 50%" },
  utdogamy: { src: utdogamyArt, objectPosition: "50% 50%" },
  utdogaressa: { src: utdogaressaArt, objectPosition: "50% 50%" },
  utjerry: { src: utjerryArt, objectPosition: "50% 50%" },
};
