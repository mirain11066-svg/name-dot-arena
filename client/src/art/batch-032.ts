// バッチ32: VIVANT残り12 + UNDERTALE繰り上げ8のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import vvpiyoArt from "../assets/vvpiyo-art.webp";
import vvaliArt from "../assets/vvali-art.webp";
import vvchinggisArt from "../assets/vvchinggis-art.webp";
import vvsamArt from "../assets/vvsam-art.webp";
import vvootaArt from "../assets/vvoota-art.webp";
import vvyamamotoArt from "../assets/vvyamamoto-art.webp";
import vvusamiArt from "../assets/vvusami-art.webp";
import vvnaganoArt from "../assets/vvnagano-art.webp";
import vvtojoArt from "../assets/vvtojo-art.webp";
import vvsuzukiArt from "../assets/vvsuzuki-art.webp";
import vvhiroseArt from "../assets/vvhirose-art.webp";
import vvnogitakuArt from "../assets/vvnogitaku-art.webp";
import utfriskArt from "../assets/utfrisk-art.webp";
import uttorielArt from "../assets/uttoriel-art.webp";
import utasgoreArt from "../assets/utasgore-art.webp";
import utasrielArt from "../assets/utasriel-art.webp";
import utfloweyArt from "../assets/utflowey-art.webp";
import utalphysArt from "../assets/utalphys-art.webp";
import utmettatonArt from "../assets/utmettaton-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  vvpiyo: { src: vvpiyoArt, objectPosition: "50% 50%" },
  vvali: { src: vvaliArt, objectPosition: "50% 50%" },
  vvchinggis: { src: vvchinggisArt, objectPosition: "50% 50%" },
  vvsam: { src: vvsamArt, objectPosition: "50% 50%" },
  vvoota: { src: vvootaArt, objectPosition: "50% 50%" },
  vvyamamoto: { src: vvyamamotoArt, objectPosition: "50% 50%" },
  vvusami: { src: vvusamiArt, objectPosition: "50% 50%" },
  vvnagano: { src: vvnaganoArt, objectPosition: "50% 50%" },
  vvtojo: { src: vvtojoArt, objectPosition: "50% 50%" },
  vvsuzuki: { src: vvsuzukiArt, objectPosition: "50% 50%" },
  vvhirose: { src: vvhiroseArt, objectPosition: "50% 50%" },
  vvnogitaku: { src: vvnogitakuArt, objectPosition: "50% 50%" },
  utfrisk: { src: utfriskArt, objectPosition: "50% 50%" },
  uttoriel: { src: uttorielArt, objectPosition: "50% 50%" },
  utasgore: { src: utasgoreArt, objectPosition: "50% 50%" },
  utasriel: { src: utasrielArt, objectPosition: "50% 50%" },
  utflowey: { src: utfloweyArt, objectPosition: "50% 50%" },
  utalphys: { src: utalphysArt, objectPosition: "50% 50%" },
  utmettaton: { src: utmettatonArt, objectPosition: "50% 50%" },
};
