// バッチ37: 第五人格残り13枚＋DBD7枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import idvmercenaryArt from "../assets/idvmercenary-art.webp";
import idvcoordinatorArt from "../assets/idvcoordinator-art.webp";
import idvpriestessArt from "../assets/idvpriestess-art.webp";
import idvmechanicArt from "../assets/idvmechanic-art.webp";
import idvforwardArt from "../assets/idvforward-art.webp";
import idvmindseyeArt from "../assets/idvmindseye-art.webp";
import idvperfumerArt from "../assets/idvperfumer-art.webp";
import idvcowboyArt from "../assets/idvcowboy-art.webp";
import idvdancerArt from "../assets/idvdancer-art.webp";
import idvseerArt from "../assets/idvseer-art.webp";
import idvembalmerArt from "../assets/idvembalmer-art.webp";
import idvprospectorArt from "../assets/idvprospector-art.webp";
import idvenchantressArt from "../assets/idvenchantress-art.webp";
import dbdtrapperArt from "../assets/dbdtrapper-art.webp";
import dbdwraithArt from "../assets/dbdwraith-art.webp";
import dbdhillbillyArt from "../assets/dbdhillbilly-art.webp";
import dbdnurseArt from "../assets/dbdnurse-art.webp";
import dbdhagArt from "../assets/dbdhag-art.webp";
import dbddoctorArt from "../assets/dbddoctor-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  idvmercenary: { src: idvmercenaryArt, objectPosition: "50% 50%" },
  idvcoordinator: { src: idvcoordinatorArt, objectPosition: "50% 50%" },
  idvpriestess: { src: idvpriestessArt, objectPosition: "50% 50%" },
  idvmechanic: { src: idvmechanicArt, objectPosition: "50% 50%" },
  idvforward: { src: idvforwardArt, objectPosition: "50% 50%" },
  idvmindseye: { src: idvmindseyeArt, objectPosition: "50% 50%" },
  idvperfumer: { src: idvperfumerArt, objectPosition: "50% 50%" },
  idvcowboy: { src: idvcowboyArt, objectPosition: "50% 50%" },
  idvdancer: { src: idvdancerArt, objectPosition: "50% 50%" },
  idvseer: { src: idvseerArt, objectPosition: "50% 50%" },
  idvembalmer: { src: idvembalmerArt, objectPosition: "50% 50%" },
  idvprospector: { src: idvprospectorArt, objectPosition: "50% 50%" },
  idvenchantress: { src: idvenchantressArt, objectPosition: "50% 50%" },
  dbdtrapper: { src: dbdtrapperArt, objectPosition: "50% 50%" },
  dbdwraith: { src: dbdwraithArt, objectPosition: "50% 50%" },
  dbdhillbilly: { src: dbdhillbillyArt, objectPosition: "50% 50%" },
  dbdnurse: { src: dbdnurseArt, objectPosition: "50% 50%" },
  dbdhag: { src: dbdhagArt, objectPosition: "50% 50%" },
  dbddoctor: { src: dbddoctorArt, objectPosition: "50% 50%" },
};
