// バッチ56: ガンダム残り5枚＋SINoALICE15枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import gdgarrodArt from "../assets/gdgarrod-art.webp";
import gdorgaArt from "../assets/gdorga-art.webp";
import gdmcgillisArt from "../assets/gdmcgillis-art.webp";
import gdsekaiArt from "../assets/gdsekai-art.webp";
import saaliceArt from "../assets/saalice-art.webp";
import sasnowArt from "../assets/sasnow-art.webp";
import saakazukinArt from "../assets/saakazukin-art.webp";
import sacinderellaArt from "../assets/sacinderella-art.webp";
import sakaguyaArt from "../assets/sakaguya-art.webp";
import saibaraArt from "../assets/saibara-art.webp";
import samermaidArt from "../assets/samermaid-art.webp";
import sapinocchioArt from "../assets/sapinocchio-art.webp";
import sagretelArt from "../assets/sagretel-art.webp";
import sapigsArt from "../assets/sapigs-art.webp";
import sadorothyArt from "../assets/sadorothy-art.webp";
import sanutcrackerArt from "../assets/sanutcracker-art.webp";
import sarapunzelArt from "../assets/sarapunzel-art.webp";
import sahamelinArt from "../assets/sahamelin-art.webp";
import samatchArt from "../assets/samatch-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  gdgarrod: { src: gdgarrodArt, objectPosition: "50% 50%" },
  gdorga: { src: gdorgaArt, objectPosition: "50% 50%" },
  gdmcgillis: { src: gdmcgillisArt, objectPosition: "50% 50%" },
  gdsekai: { src: gdsekaiArt, objectPosition: "50% 50%" },
  saalice: { src: saaliceArt, objectPosition: "50% 50%" },
  sasnow: { src: sasnowArt, objectPosition: "50% 50%" },
  saakazukin: { src: saakazukinArt, objectPosition: "50% 50%" },
  sacinderella: { src: sacinderellaArt, objectPosition: "50% 50%" },
  sakaguya: { src: sakaguyaArt, objectPosition: "50% 50%" },
  saibara: { src: saibaraArt, objectPosition: "50% 50%" },
  samermaid: { src: samermaidArt, objectPosition: "50% 50%" },
  sapinocchio: { src: sapinocchioArt, objectPosition: "50% 50%" },
  sagretel: { src: sagretelArt, objectPosition: "50% 50%" },
  sapigs: { src: sapigsArt, objectPosition: "50% 50%" },
  sadorothy: { src: sadorothyArt, objectPosition: "50% 50%" },
  sanutcracker: { src: sanutcrackerArt, objectPosition: "50% 50%" },
  sarapunzel: { src: sarapunzelArt, objectPosition: "50% 50%" },
  sahamelin: { src: sahamelinArt, objectPosition: "50% 50%" },
  samatch: { src: samatchArt, objectPosition: "50% 50%" },
};
