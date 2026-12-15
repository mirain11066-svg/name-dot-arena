// バッチ137: 宇宙兄弟残り15枚+彼方のアストラ先頭5枚。マルコム=マルコム・エルキン、ビンス=ビンセント・ボールドとして登録し両表記で召喚可。全20枚絵あり。新ギミック「アストラ号の絆」追加、宇宙兄弟は「宇宙への約束」を拡張。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import uchubrianArt from "../assets/uchubrian-art.webp";
import uchueddieArt from "../assets/uchueddie-art.webp";
import uchupicoArt from "../assets/uchupico-art.webp";
import uchudeneilArt from "../assets/uchudeneil-art.webp";
import uchuazumaArt from "../assets/uchuazuma-art.webp";
import uchumurasakiArt from "../assets/uchumurasaki-art.webp";
import uchufukudaArt from "../assets/uchufukuda-art.webp";
import uchufuruyaArt from "../assets/uchufuruya-art.webp";
import uchuamantiArt from "../assets/uchuamanti-art.webp";
import uchuvinceArt from "../assets/uchuvince-art.webp";
import uchucarloArt from "../assets/uchucarlo-art.webp";
import uchubettyArt from "../assets/uchubetty-art.webp";
import uchuphilipArt from "../assets/uchuphilip-art.webp";
import uchulindaArt from "../assets/uchulinda-art.webp";
import uchumalcolmArt from "../assets/uchumalcolm-art.webp";
import astkanataArt from "../assets/astkanata-art.webp";
import astariesArt from "../assets/astaries-art.webp";
import astzackArt from "../assets/astzack-art.webp";
import astquitterieArt from "../assets/astquitterie-art.webp";
import astfuniciaArt from "../assets/astfunicia-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  uchubrian: { src: uchubrianArt, objectPosition: "50% 50%" },
  uchueddie: { src: uchueddieArt, objectPosition: "50% 50%" },
  uchupico: { src: uchupicoArt, objectPosition: "50% 50%" },
  uchudeneil: { src: uchudeneilArt, objectPosition: "50% 50%" },
  uchuazuma: { src: uchuazumaArt, objectPosition: "50% 50%" },
  uchumurasaki: { src: uchumurasakiArt, objectPosition: "50% 50%" },
  uchufukuda: { src: uchufukudaArt, objectPosition: "50% 50%" },
  uchufuruya: { src: uchufuruyaArt, objectPosition: "50% 50%" },
  uchuamanti: { src: uchuamantiArt, objectPosition: "50% 50%" },
  uchuvince: { src: uchuvinceArt, objectPosition: "50% 50%" },
  uchucarlo: { src: uchucarloArt, objectPosition: "50% 50%" },
  uchubetty: { src: uchubettyArt, objectPosition: "50% 50%" },
  uchuphilip: { src: uchuphilipArt, objectPosition: "50% 50%" },
  uchulinda: { src: uchulindaArt, objectPosition: "50% 50%" },
  uchumalcolm: { src: uchumalcolmArt, objectPosition: "50% 50%" },
  astkanata: { src: astkanataArt, objectPosition: "50% 50%" },
  astaries: { src: astariesArt, objectPosition: "50% 50%" },
  astzack: { src: astzackArt, objectPosition: "50% 50%" },
  astquitterie: { src: astquitterieArt, objectPosition: "50% 50%" },
  astfunicia: { src: astfuniciaArt, objectPosition: "50% 50%" },
};
