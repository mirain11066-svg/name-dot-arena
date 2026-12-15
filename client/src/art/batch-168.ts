// バッチ168: すずめの戸締まり残り7枚(岡部稔〜ミキ、鈴芽・草太・環・芹澤・千果・ダイジン・サダイジンは追加済みのため無視)+終末のワルキューレ13枚(ブリュンヒルデ〜釈迦)。新ギミック「戸締まりの絆」「神器錬成の絆」(同作品同士+7%/体)。アダム（終末のワルキューレ）のみ絵未生成pending。pending絵キングコング・シン・ゴジラ生成登録、ゴジラウルティマは生成できずpending継続。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import skokabeArt from "../assets/skokabe-art.webp";
import skhitsuroArt from "../assets/skhitsuro-art.webp";
import sktsubameArt from "../assets/sktsubame-art.webp";
import skrumiArt from "../assets/skrumi-art.webp";
import skayaArt from "../assets/skaya-art.webp";
import skyuriArt from "../assets/skyuri-art.webp";
import skmikiArt from "../assets/skmiki-art.webp";
import wkbrunhildeArt from "../assets/wkbrunhilde-art.webp";
import wkgellArt from "../assets/wkgell-art.webp";
import wkryofuArt from "../assets/wkryofu-art.webp";
import wkthorArt from "../assets/wkthor-art.webp";
import wkzeusArt from "../assets/wkzeus-art.webp";
import wkkojiroArt from "../assets/wkkojiro-art.webp";
import wkposeidonArt from "../assets/wkposeidon-art.webp";
import wkjackArt from "../assets/wkjack-art.webp";
import wkherculesArt from "../assets/wkhercules-art.webp";
import wkraidenArt from "../assets/wkraiden-art.webp";
import wkshivaArt from "../assets/wkshiva-art.webp";
import wkshakaArt from "../assets/wkshaka-art.webp";
import wkadamArt from "../assets/wkadam-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  skokabe: { src: skokabeArt, objectPosition: "50% 50%" },
  skhitsuro: { src: skhitsuroArt, objectPosition: "50% 50%" },
  sktsubame: { src: sktsubameArt, objectPosition: "50% 50%" },
  skrumi: { src: skrumiArt, objectPosition: "50% 50%" },
  skaya: { src: skayaArt, objectPosition: "50% 50%" },
  skyuri: { src: skyuriArt, objectPosition: "50% 50%" },
  skmiki: { src: skmikiArt, objectPosition: "50% 50%" },
  wkbrunhilde: { src: wkbrunhildeArt, objectPosition: "50% 50%" },
  wkgell: { src: wkgellArt, objectPosition: "50% 50%" },
  wkryofu: { src: wkryofuArt, objectPosition: "50% 50%" },
  wkthor: { src: wkthorArt, objectPosition: "50% 50%" },
  wkzeus: { src: wkzeusArt, objectPosition: "50% 50%" },
  wkkojiro: { src: wkkojiroArt, objectPosition: "50% 50%" },
  wkposeidon: { src: wkposeidonArt, objectPosition: "50% 50%" },
  wkjack: { src: wkjackArt, objectPosition: "50% 50%" },
  wkhercules: { src: wkherculesArt, objectPosition: "50% 50%" },
  wkraiden: { src: wkraidenArt, objectPosition: "50% 50%" },
  wkshiva: { src: wkshivaArt, objectPosition: "50% 50%" },
  wkshaka: { src: wkshakaArt, objectPosition: "50% 50%" },
  wkadam: { src: wkadamArt, objectPosition: "50% 50%" },
};
