// バッチ70: パックマン残り3（ギャラガ、キングゴースト、タイムマン）＋逆転裁判17。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import pmgalagaArt from "../assets/pmgalaga-art.webp";
import pmkingghostArt from "../assets/pmkingghost-art.webp";
import pmtimemanArt from "../assets/pmtimeman-art.webp";
import aanaruhodoArt from "../assets/aanaruhodo-art.webp";
import aamitsurugiArt from "../assets/aamitsurugi-art.webp";
import aamayaArt from "../assets/aamaya-art.webp";
import aamiaArt from "../assets/aamia-art.webp";
import aapearlArt from "../assets/aapearl-art.webp";
import aagumshoeArt from "../assets/aagumshoe-art.webp";
import aakarumagouArt from "../assets/aakarumagou-art.webp";
import aakarumameiArt from "../assets/aakarumamei-art.webp";
import aayahariArt from "../assets/aayahari-art.webp";
import aagodoArt from "../assets/aagodo-art.webp";
import aaodorokiArt from "../assets/aaodoroki-art.webp";
import aakokoneArt from "../assets/aakokone-art.webp";
import aagaryuArt from "../assets/aagaryu-art.webp";
import aayuugamiArt from "../assets/aayuugami-art.webp";
import aabanArt from "../assets/aaban-art.webp";
import aaminukiArt from "../assets/aaminuki-art.webp";
import aaakaneArt from "../assets/aaakane-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  pmgalaga: { src: pmgalagaArt, objectPosition: "50% 50%" },
  pmkingghost: { src: pmkingghostArt, objectPosition: "50% 50%" },
  pmtimeman: { src: pmtimemanArt, objectPosition: "50% 50%" },
  aanaruhodo: { src: aanaruhodoArt, objectPosition: "50% 50%" },
  aamitsurugi: { src: aamitsurugiArt, objectPosition: "50% 50%" },
  aamaya: { src: aamayaArt, objectPosition: "50% 50%" },
  aamia: { src: aamiaArt, objectPosition: "50% 50%" },
  aapearl: { src: aapearlArt, objectPosition: "50% 50%" },
  aagumshoe: { src: aagumshoeArt, objectPosition: "50% 50%" },
  aakarumagou: { src: aakarumagouArt, objectPosition: "50% 50%" },
  aakarumamei: { src: aakarumameiArt, objectPosition: "50% 50%" },
  aayahari: { src: aayahariArt, objectPosition: "50% 50%" },
  aagodo: { src: aagodoArt, objectPosition: "50% 50%" },
  aaodoroki: { src: aaodorokiArt, objectPosition: "50% 50%" },
  aakokone: { src: aakokoneArt, objectPosition: "50% 50%" },
  aagaryu: { src: aagaryuArt, objectPosition: "50% 50%" },
  aayuugami: { src: aayuugamiArt, objectPosition: "50% 50%" },
  aaban: { src: aabanArt, objectPosition: "50% 50%" },
  aaminuki: { src: aaminukiArt, objectPosition: "50% 50%" },
  aaakane: { src: aaakaneArt, objectPosition: "50% 50%" },
};
