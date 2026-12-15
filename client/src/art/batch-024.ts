// バッチ24: 原神残り11 + スターレイル繰り上げ9のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import gskleeArt from "../assets/gsklee-art.webp";
import gsalbedoArt from "../assets/gsalbedo-art.webp";
import gseulaArt from "../assets/gseula-art.webp";
import gskeqingArt from "../assets/gskeqing-art.webp";
import gsqiqiArt from "../assets/gsqiqi-art.webp";
import gshutaoArt from "../assets/gshutao-art.webp";
import gszhongliArt from "../assets/gszhongli-art.webp";
import gstartagliaArt from "../assets/gstartaglia-art.webp";
import gsxiaoArt from "../assets/gsxiao-art.webp";
import gsraidenArt from "../assets/gsraiden-art.webp";
import gsayakaArt from "../assets/gsayaka-art.webp";
import hsrtrailblazerArt from "../assets/hsrtrailblazer-art.webp";
import hsrmarchArt from "../assets/hsrmarch-art.webp";
import hsrdanhengArt from "../assets/hsrdanheng-art.webp";
import hsrhimekoArt from "../assets/hsrhimeko-art.webp";
import hsrweltArt from "../assets/hsrwelt-art.webp";
import hsrsilverwolfArt from "../assets/hsrsilverwolf-art.webp";
import hsrbladeArt from "../assets/hsrblade-art.webp";
import hsrjingyuanArt from "../assets/hsrjingyuan-art.webp";
import hsrfuxuanArt from "../assets/hsrfuxuan-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  gsklee: { src: gskleeArt, objectPosition: "50% 50%" },
  gsalbedo: { src: gsalbedoArt, objectPosition: "50% 50%" },
  gseula: { src: gseulaArt, objectPosition: "50% 50%" },
  gskeqing: { src: gskeqingArt, objectPosition: "50% 50%" },
  gsqiqi: { src: gsqiqiArt, objectPosition: "50% 50%" },
  gshutao: { src: gshutaoArt, objectPosition: "50% 50%" },
  gszhongli: { src: gszhongliArt, objectPosition: "50% 50%" },
  gstartaglia: { src: gstartagliaArt, objectPosition: "50% 50%" },
  gsxiao: { src: gsxiaoArt, objectPosition: "50% 50%" },
  gsraiden: { src: gsraidenArt, objectPosition: "50% 50%" },
  gsayaka: { src: gsayakaArt, objectPosition: "50% 50%" },
  hsrtrailblazer: { src: hsrtrailblazerArt, objectPosition: "50% 50%" },
  hsrmarch: { src: hsrmarchArt, objectPosition: "50% 50%" },
  hsrdanheng: { src: hsrdanhengArt, objectPosition: "50% 50%" },
  hsrhimeko: { src: hsrhimekoArt, objectPosition: "50% 50%" },
  hsrwelt: { src: hsrweltArt, objectPosition: "50% 50%" },
  hsrsilverwolf: { src: hsrsilverwolfArt, objectPosition: "50% 50%" },
  hsrblade: { src: hsrbladeArt, objectPosition: "50% 50%" },
  hsrjingyuan: { src: hsrjingyuanArt, objectPosition: "50% 50%" },
  hsrfuxuan: { src: hsrfuxuanArt, objectPosition: "50% 50%" },
};
