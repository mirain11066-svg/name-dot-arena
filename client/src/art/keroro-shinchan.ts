// ケロロ軍曹残り + クレヨンしんちゃん batchのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import krmomokaArt from "../assets/krmomoka-art.webp";
import krsaburoArt from "../assets/krsaburo-art.webp";
import krkoyukiArt from "../assets/krkoyuki-art.webp";
import krmoisArt from "../assets/krmois-art.webp";
import krpaulArt from "../assets/krpaul-art.webp";
import kr556Art from "../assets/kr556-art.webp";
import krrabbyArt from "../assets/krrabby-art.webp";
import krviperArt from "../assets/krviper-art.webp";
import krgaruruArt from "../assets/krgaruru-art.webp";
import krzoruruArt from "../assets/krzoruru-art.webp";
import krpururuArt from "../assets/krpururu-art.webp";
import krdarkkeroroArt from "../assets/krdarkkeroro-art.webp";
import scmisaeArt from "../assets/scmisae-art.webp";
import schiroshiArt from "../assets/schiroshi-art.webp";
import schimawariArt from "../assets/schimawari-art.webp";
import scshiroArt from "../assets/scshiro-art.webp";
import sckazamaArt from "../assets/sckazama-art.webp";
import scneneArt from "../assets/scnene-art.webp";
import scmasaoArt from "../assets/scmasao-art.webp";
import scbochanArt from "../assets/scbochan-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  krmomoka: { src: krmomokaArt, objectPosition: "50% 50%" },
  krsaburo: { src: krsaburoArt, objectPosition: "50% 50%" },
  krkoyuki: { src: krkoyukiArt, objectPosition: "50% 50%" },
  krmois: { src: krmoisArt, objectPosition: "50% 50%" },
  krpaul: { src: krpaulArt, objectPosition: "50% 50%" },
  kr556: { src: kr556Art, objectPosition: "50% 50%" },
  krrabby: { src: krrabbyArt, objectPosition: "50% 50%" },
  krviper: { src: krviperArt, objectPosition: "50% 50%" },
  krgaruru: { src: krgaruruArt, objectPosition: "50% 50%" },
  krzoruru: { src: krzoruruArt, objectPosition: "50% 50%" },
  krpururu: { src: krpururuArt, objectPosition: "50% 50%" },
  krdarkkeroro: { src: krdarkkeroroArt, objectPosition: "50% 50%" },
  scmisae: { src: scmisaeArt, objectPosition: "50% 50%" },
  schiroshi: { src: schiroshiArt, objectPosition: "50% 50%" },
  schimawari: { src: schimawariArt, objectPosition: "50% 50%" },
  scshiro: { src: scshiroArt, objectPosition: "50% 50%" },
  sckazama: { src: sckazamaArt, objectPosition: "50% 50%" },
  scnene: { src: scneneArt, objectPosition: "50% 50%" },
  scmasao: { src: scmasaoArt, objectPosition: "50% 50%" },
  scbochan: { src: scbochanArt, objectPosition: "50% 50%" },
};
