// 妖怪ウォッチのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import komasanArt from "../assets/komasan-art.webp";
import komajiroArt from "../assets/komajiro-art.webp";
import usapyonArt from "../assets/usapyon-art.webp";
import meramelionArt from "../assets/meramelion-art.webp";
import orochiywArt from "../assets/orochiyw-art.webp";
import kyubiArt from "../assets/kyubi-art.webp";
import fubukihimeArt from "../assets/fubukihime-art.webp";
import namahageArt from "../assets/namahage-art.webp";
import tsuchigumoArt from "../assets/tsuchigumo-art.webp";
import shutendojiArt from "../assets/shutendoji-art.webp";
import bakurobaaArt from "../assets/bakurobaa-art.webp";
import hikikoumoriArt from "../assets/hikikoumori-art.webp";
import rokurokubiArt from "../assets/rokurokubi-art.webp";
import karakasaArt from "../assets/karakasa-art.webp";
import hitotsumeArt from "../assets/hitotsume-art.webp";
import tohohogisuArt from "../assets/tohohogisu-art.webp";
import wakamekunArt from "../assets/wakamekun-art.webp";
import konbusanArt from "../assets/konbusan-art.webp";
import mekabuchanArt from "../assets/mekabuchan-art.webp";
import himojiiArt from "../assets/himojii-art.webp";
import mudazukaiArt from "../assets/mudazukai-art.webp";
import gurerurinArt from "../assets/gurerurin-art.webp";
import nogappaArt from "../assets/nogappa-art.webp";
import atsugaruruArt from "../assets/atsugaruru-art.webp";
import samugariArt from "../assets/samugari-art.webp";
import gabunyanArt from "../assets/gabunyan-art.webp";
import robonyanArt from "../assets/robonyan-art.webp";
import bushinyanArt from "../assets/bushinyan-art.webp";
import shishikomaArt from "../assets/shishikoma-art.webp";
import hanakosanArt from "../assets/hanakosan-art.webp";
import enmaArt from "../assets/enma-art.webp";
import nurarihyonArt from "../assets/nurarihyon-art.webp";
import kabukiroidArt from "../assets/kabukiroid-art.webp";
import darknyanArt from "../assets/darknyan-art.webp";
import goldnyanArt from "../assets/goldnyan-art.webp";
import sapphirnyanArt from "../assets/sapphirnyan-art.webp";
import rubinyanArt from "../assets/rubinyan-art.webp";
import emeraldnyanArt from "../assets/emeraldnyan-art.webp";
import topanyanArt from "../assets/topanyan-art.webp";
import diamondnyanArt from "../assets/diamondnyan-art.webp";
import inahoArt from "../assets/inaho-art.webp";
import fumichanArt from "../assets/fumichan-art.webp";
import kumaywArt from "../assets/kumayw-art.webp";
import kanchiArt from "../assets/kanchi-art.webp";
import merameraArt from "../assets/meramera-art.webp";
import pokapokaArt from "../assets/pokapoka-art.webp";
import irairaArt from "../assets/iraira-art.webp";
import gamanArt from "../assets/gaman-art.webp";
import kanpokuArt from "../assets/kanpoku-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  komasan: { src: komasanArt, objectPosition: "50% 50%" },
  komajiro: { src: komajiroArt, objectPosition: "50% 50%" },
  usapyon: { src: usapyonArt, objectPosition: "50% 50%" },
  meramelion: { src: meramelionArt, objectPosition: "50% 50%" },
  orochiyw: { src: orochiywArt, objectPosition: "50% 50%" },
  kyubi: { src: kyubiArt, objectPosition: "50% 50%" },
  fubukihime: { src: fubukihimeArt, objectPosition: "50% 50%" },
  namahage: { src: namahageArt, objectPosition: "50% 50%" },
  tsuchigumo: { src: tsuchigumoArt, objectPosition: "50% 50%" },
  shutendoji: { src: shutendojiArt, objectPosition: "50% 50%" },
  bakurobaa: { src: bakurobaaArt, objectPosition: "50% 50%" },
  hikikoumori: { src: hikikoumoriArt, objectPosition: "50% 50%" },
  rokurokubi: { src: rokurokubiArt, objectPosition: "50% 50%" },
  karakasa: { src: karakasaArt, objectPosition: "50% 50%" },
  hitotsume: { src: hitotsumeArt, objectPosition: "50% 50%" },
  tohohogisu: { src: tohohogisuArt, objectPosition: "50% 50%" },
  wakamekun: { src: wakamekunArt, objectPosition: "50% 50%" },
  konbusan: { src: konbusanArt, objectPosition: "50% 50%" },
  mekabuchan: { src: mekabuchanArt, objectPosition: "50% 50%" },
  himojii: { src: himojiiArt, objectPosition: "50% 50%" },
  mudazukai: { src: mudazukaiArt, objectPosition: "50% 50%" },
  gurerurin: { src: gurerurinArt, objectPosition: "50% 50%" },
  nogappa: { src: nogappaArt, objectPosition: "50% 50%" },
  atsugaruru: { src: atsugaruruArt, objectPosition: "50% 50%" },
  samugari: { src: samugariArt, objectPosition: "50% 50%" },
  gabunyan: { src: gabunyanArt, objectPosition: "50% 50%" },
  robonyan: { src: robonyanArt, objectPosition: "50% 50%" },
  bushinyan: { src: bushinyanArt, objectPosition: "50% 50%" },
  shishikoma: { src: shishikomaArt, objectPosition: "50% 50%" },
  hanakosan: { src: hanakosanArt, objectPosition: "50% 50%" },
  enma: { src: enmaArt, objectPosition: "50% 50%" },
  nurarihyon: { src: nurarihyonArt, objectPosition: "50% 50%" },
  kabukiroid: { src: kabukiroidArt, objectPosition: "50% 50%" },
  darknyan: { src: darknyanArt, objectPosition: "50% 50%" },
  goldnyan: { src: goldnyanArt, objectPosition: "50% 50%" },
  sapphirnyan: { src: sapphirnyanArt, objectPosition: "50% 50%" },
  rubinyan: { src: rubinyanArt, objectPosition: "50% 50%" },
  emeraldnyan: { src: emeraldnyanArt, objectPosition: "50% 50%" },
  topanyan: { src: topanyanArt, objectPosition: "50% 50%" },
  diamondnyan: { src: diamondnyanArt, objectPosition: "50% 50%" },
  inaho: { src: inahoArt, objectPosition: "50% 50%" },
  fumichan: { src: fumichanArt, objectPosition: "50% 50%" },
  kumayw: { src: kumaywArt, objectPosition: "50% 50%" },
  kanchi: { src: kanchiArt, objectPosition: "50% 50%" },
  meramera: { src: merameraArt, objectPosition: "50% 50%" },
  pokapoka: { src: pokapokaArt, objectPosition: "50% 50%" },
  iraira: { src: irairaArt, objectPosition: "50% 50%" },
  gaman: { src: gamanArt, objectPosition: "50% 50%" },
  kanpoku: { src: kanpokuArt, objectPosition: "50% 50%" },
};
