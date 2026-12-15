// バッチ48: モンハン残り11枚＋氷の城壁7枚＋僕ヤバ2枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import mhzorahArt from "../assets/mhzorah-art.webp";
import mhsharaArt from "../assets/mhshara-art.webp";
import mhxenoArt from "../assets/mhxeno-art.webp";
import mhktarothArt from "../assets/mhktaroth-art.webp";
import mhrajanspArt from "../assets/mhrajansp-art.webp";
import mhfrajangArt from "../assets/mhfrajang-art.webp";
import mhseethingArt from "../assets/mhseething-art.webp";
import mhsavageArt from "../assets/mhsavage-art.webp";
import mhrnergArt from "../assets/mhrnerg-art.webp";
import mhscornedArt from "../assets/mhscorned-art.webp";
import mhprimordArt from "../assets/mhprimord-art.webp";
import kjminatoArt from "../assets/kjminato-art.webp";
import kjkoyukiArt from "../assets/kjkoyuki-art.webp";
import kjmikiArt from "../assets/kjmiki-art.webp";
import kjyotaArt from "../assets/kjyota-art.webp";
import kjtsukikoArt from "../assets/kjtsukiko-art.webp";
import kjtsubasaArt from "../assets/kjtsubasa-art.webp";
import kjminamamaArt from "../assets/kjminamama-art.webp";
import bykyotaroArt from "../assets/bykyotaro-art.webp";
import byannaArt from "../assets/byanna-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  mhzorah: { src: mhzorahArt, objectPosition: "50% 50%" },
  mhshara: { src: mhsharaArt, objectPosition: "50% 50%" },
  mhxeno: { src: mhxenoArt, objectPosition: "50% 50%" },
  mhktaroth: { src: mhktarothArt, objectPosition: "50% 50%" },
  mhrajansp: { src: mhrajanspArt, objectPosition: "50% 50%" },
  mhfrajang: { src: mhfrajangArt, objectPosition: "50% 50%" },
  mhseething: { src: mhseethingArt, objectPosition: "50% 50%" },
  mhsavage: { src: mhsavageArt, objectPosition: "50% 50%" },
  mhrnerg: { src: mhrnergArt, objectPosition: "50% 50%" },
  mhscorned: { src: mhscornedArt, objectPosition: "50% 50%" },
  mhprimord: { src: mhprimordArt, objectPosition: "50% 50%" },
  kjminato: { src: kjminatoArt, objectPosition: "50% 50%" },
  kjkoyuki: { src: kjkoyukiArt, objectPosition: "50% 50%" },
  kjmiki: { src: kjmikiArt, objectPosition: "50% 50%" },
  kjyota: { src: kjyotaArt, objectPosition: "50% 50%" },
  kjtsukiko: { src: kjtsukikoArt, objectPosition: "50% 50%" },
  kjtsubasa: { src: kjtsubasaArt, objectPosition: "50% 50%" },
  kjminamama: { src: kjminamamaArt, objectPosition: "50% 50%" },
  bykyotaro: { src: bykyotaroArt, objectPosition: "50% 50%" },
  byanna: { src: byannaArt, objectPosition: "50% 50%" },
};
