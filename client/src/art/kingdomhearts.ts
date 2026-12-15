// キングダムハーツのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import soraArt from "../assets/sora-art.webp";
import rikuArt from "../assets/riku-art.webp";
import kairiArt from "../assets/kairi-art.webp";
import roxasArt from "../assets/roxas-art.webp";
import namineArt from "../assets/namine-art.webp";
import xionArt from "../assets/xion-art.webp";
import axelArt from "../assets/axel-art.webp";
import terraArt from "../assets/terra-art.webp";
import aquakhArt from "../assets/aquakh-art.webp";
import ventusArt from "../assets/ventus-art.webp";
import vanitasArt from "../assets/vanitas-art.webp";
import xehanortArt from "../assets/xehanort-art.webp";
import ansemArt from "../assets/ansem-art.webp";
import xemnasArt from "../assets/xemnas-art.webp";
import saixArt from "../assets/saix-art.webp";
import xigbarArt from "../assets/xigbar-art.webp";
import xaldinArt from "../assets/xaldin-art.webp";
import vexenArt from "../assets/vexen-art.webp";
import lexaeusArt from "../assets/lexaeus-art.webp";
import zexionArt from "../assets/zexion-art.webp";
import demyxArt from "../assets/demyx-art.webp";
import luxordArt from "../assets/luxord-art.webp";
import marluxiaArt from "../assets/marluxia-art.webp";
import larxeneArt from "../assets/larxene-art.webp";
import donaldArt from "../assets/donald-art.webp";
import goofyArt from "../assets/goofy-art.webp";
import mickeyArt from "../assets/mickey-art.webp";
import minnieArt from "../assets/minnie-art.webp";
import daisyArt from "../assets/daisy-art.webp";
import plutoArt from "../assets/pluto-art.webp";
import peteArt from "../assets/pete-art.webp";
import chipArt from "../assets/chip-art.webp";
import daleArt from "../assets/dale-art.webp";
import scroogeArt from "../assets/scrooge-art.webp";
import hueyArt from "../assets/huey-art.webp";
import deweyArt from "../assets/dewey-art.webp";
import louieArt from "../assets/louie-art.webp";
import maleficentArt from "../assets/maleficent-art.webp";
import hadesArt from "../assets/hades-art.webp";
import jafarArt from "../assets/jafar-art.webp";
import ursulaArt from "../assets/ursula-art.webp";
import oogieArt from "../assets/oogie-art.webp";
import hookArt from "../assets/hook-art.webp";
import frolloArt from "../assets/frollo-art.webp";
import scarArt from "../assets/scar-art.webp";
import cloudArt from "../assets/cloud-art.webp";
import leonkhArt from "../assets/leonkh-art.webp";
import yuffieArt from "../assets/yuffie-art.webp";
import aerithArt from "../assets/aerith-art.webp";
import tifaArt from "../assets/tifa-art.webp";
import sephirothArt from "../assets/sephiroth-art.webp";
import zackArt from "../assets/zack-art.webp";
import auronArt from "../assets/auron-art.webp";
import tidusArt from "../assets/tidus-art.webp";
import wakkaArt from "../assets/wakka-art.webp";
import cidkhArt from "../assets/cidkh-art.webp";
import moogleArt from "../assets/moogle-art.webp";
import herculesArt from "../assets/hercules-art.webp";
import philArt from "../assets/phil-art.webp";
import megaraArt from "../assets/megara-art.webp";
import aladdinArt from "../assets/aladdin-art.webp";
import jasmineArt from "../assets/jasmine-art.webp";
import genieArt from "../assets/genie-art.webp";
import simbaArt from "../assets/simba-art.webp";
import jackskArt from "../assets/jacksk-art.webp";
import sallyArt from "../assets/sally-art.webp";
import jacksparrowArt from "../assets/jacksparrow-art.webp";
import willArt from "../assets/will-art.webp";
import elizabethArt from "../assets/elizabeth-art.webp";
import barbossaArt from "../assets/barbossa-art.webp";
import tarzanArt from "../assets/tarzan-art.webp";
import janeArt from "../assets/jane-art.webp";
import mulanArt from "../assets/mulan-art.webp";
import mushuArt from "../assets/mushu-art.webp";
import belleArt from "../assets/belle-art.webp";
import beastArt from "../assets/beast-art.webp";
import aliceArt from "../assets/alice-art.webp";
import cheshireArt from "../assets/cheshire-art.webp";
import tinkerbellArt from "../assets/tinkerbell-art.webp";
import cinderellaArt from "../assets/cinderella-art.webp";
import auroraArt from "../assets/aurora-art.webp";
import rapunzelArt from "../assets/rapunzel-art.webp";
import flynnArt from "../assets/flynn-art.webp";
import annaArt from "../assets/anna-art.webp";
import elsaArt from "../assets/elsa-art.webp";
import olafArt from "../assets/olaf-art.webp";
import kristoffArt from "../assets/kristoff-art.webp";
import hirokhArt from "../assets/hirokh-art.webp";
import baymaxArt from "../assets/baymax-art.webp";
import woodyArt from "../assets/woody-art.webp";
import buzzArt from "../assets/buzz-art.webp";
import sulleyArt from "../assets/sulley-art.webp";
import mikeArt from "../assets/mike-art.webp";
import ralphArt from "../assets/ralph-art.webp";
import remiArt from "../assets/remi-art.webp";
import eraqusArt from "../assets/eraqus-art.webp";
import youngxArt from "../assets/youngx-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  sora: { src: soraArt, objectPosition: "50% 50%" },
  riku: { src: rikuArt, objectPosition: "50% 50%" },
  kairi: { src: kairiArt, objectPosition: "50% 50%" },
  roxas: { src: roxasArt, objectPosition: "50% 50%" },
  namine: { src: namineArt, objectPosition: "50% 50%" },
  xion: { src: xionArt, objectPosition: "50% 50%" },
  axel: { src: axelArt, objectPosition: "50% 50%" },
  terra: { src: terraArt, objectPosition: "50% 50%" },
  aquakh: { src: aquakhArt, objectPosition: "50% 50%" },
  ventus: { src: ventusArt, objectPosition: "50% 50%" },
  vanitas: { src: vanitasArt, objectPosition: "50% 50%" },
  xehanort: { src: xehanortArt, objectPosition: "50% 50%" },
  ansem: { src: ansemArt, objectPosition: "50% 50%" },
  xemnas: { src: xemnasArt, objectPosition: "50% 50%" },
  saix: { src: saixArt, objectPosition: "50% 50%" },
  xigbar: { src: xigbarArt, objectPosition: "50% 50%" },
  xaldin: { src: xaldinArt, objectPosition: "50% 50%" },
  vexen: { src: vexenArt, objectPosition: "50% 50%" },
  lexaeus: { src: lexaeusArt, objectPosition: "50% 50%" },
  zexion: { src: zexionArt, objectPosition: "50% 50%" },
  demyx: { src: demyxArt, objectPosition: "50% 50%" },
  luxord: { src: luxordArt, objectPosition: "50% 50%" },
  marluxia: { src: marluxiaArt, objectPosition: "50% 50%" },
  larxene: { src: larxeneArt, objectPosition: "50% 50%" },
  donald: { src: donaldArt, objectPosition: "50% 50%" },
  goofy: { src: goofyArt, objectPosition: "50% 50%" },
  mickey: { src: mickeyArt, objectPosition: "50% 50%" },
  minnie: { src: minnieArt, objectPosition: "50% 50%" },
  daisy: { src: daisyArt, objectPosition: "50% 50%" },
  pluto: { src: plutoArt, objectPosition: "50% 50%" },
  pete: { src: peteArt, objectPosition: "50% 50%" },
  chip: { src: chipArt, objectPosition: "50% 50%" },
  dale: { src: daleArt, objectPosition: "50% 50%" },
  scrooge: { src: scroogeArt, objectPosition: "50% 50%" },
  huey: { src: hueyArt, objectPosition: "50% 50%" },
  dewey: { src: deweyArt, objectPosition: "50% 50%" },
  louie: { src: louieArt, objectPosition: "50% 50%" },
  maleficent: { src: maleficentArt, objectPosition: "50% 50%" },
  hades: { src: hadesArt, objectPosition: "50% 50%" },
  jafar: { src: jafarArt, objectPosition: "50% 50%" },
  ursula: { src: ursulaArt, objectPosition: "50% 50%" },
  oogie: { src: oogieArt, objectPosition: "50% 50%" },
  hook: { src: hookArt, objectPosition: "50% 50%" },
  frollo: { src: frolloArt, objectPosition: "50% 50%" },
  scar: { src: scarArt, objectPosition: "50% 50%" },
  cloud: { src: cloudArt, objectPosition: "50% 50%" },
  leonkh: { src: leonkhArt, objectPosition: "50% 50%" },
  yuffie: { src: yuffieArt, objectPosition: "50% 50%" },
  aerith: { src: aerithArt, objectPosition: "50% 50%" },
  tifa: { src: tifaArt, objectPosition: "50% 50%" },
  sephiroth: { src: sephirothArt, objectPosition: "50% 50%" },
  zack: { src: zackArt, objectPosition: "50% 50%" },
  auron: { src: auronArt, objectPosition: "50% 50%" },
  tidus: { src: tidusArt, objectPosition: "50% 50%" },
  wakka: { src: wakkaArt, objectPosition: "50% 50%" },
  cidkh: { src: cidkhArt, objectPosition: "50% 50%" },
  moogle: { src: moogleArt, objectPosition: "50% 50%" },
  hercules: { src: herculesArt, objectPosition: "50% 50%" },
  phil: { src: philArt, objectPosition: "50% 50%" },
  megara: { src: megaraArt, objectPosition: "50% 50%" },
  aladdin: { src: aladdinArt, objectPosition: "50% 50%" },
  jasmine: { src: jasmineArt, objectPosition: "50% 50%" },
  genie: { src: genieArt, objectPosition: "50% 50%" },
  simba: { src: simbaArt, objectPosition: "50% 50%" },
  jacksk: { src: jackskArt, objectPosition: "50% 50%" },
  sally: { src: sallyArt, objectPosition: "50% 50%" },
  jacksparrow: { src: jacksparrowArt, objectPosition: "50% 50%" },
  will: { src: willArt, objectPosition: "50% 50%" },
  elizabeth: { src: elizabethArt, objectPosition: "50% 50%" },
  barbossa: { src: barbossaArt, objectPosition: "50% 50%" },
  tarzan: { src: tarzanArt, objectPosition: "50% 50%" },
  jane: { src: janeArt, objectPosition: "50% 50%" },
  mulan: { src: mulanArt, objectPosition: "50% 50%" },
  mushu: { src: mushuArt, objectPosition: "50% 50%" },
  belle: { src: belleArt, objectPosition: "50% 50%" },
  beast: { src: beastArt, objectPosition: "50% 50%" },
  alice: { src: aliceArt, objectPosition: "50% 50%" },
  cheshire: { src: cheshireArt, objectPosition: "50% 50%" },
  tinkerbell: { src: tinkerbellArt, objectPosition: "50% 50%" },
  cinderella: { src: cinderellaArt, objectPosition: "50% 50%" },
  aurora: { src: auroraArt, objectPosition: "50% 50%" },
  rapunzel: { src: rapunzelArt, objectPosition: "50% 50%" },
  flynn: { src: flynnArt, objectPosition: "50% 50%" },
  anna: { src: annaArt, objectPosition: "50% 50%" },
  elsa: { src: elsaArt, objectPosition: "50% 50%" },
  olaf: { src: olafArt, objectPosition: "50% 50%" },
  kristoff: { src: kristoffArt, objectPosition: "50% 50%" },
  hirokh: { src: hirokhArt, objectPosition: "50% 50%" },
  baymax: { src: baymaxArt, objectPosition: "50% 50%" },
  woody: { src: woodyArt, objectPosition: "50% 50%" },
  buzz: { src: buzzArt, objectPosition: "50% 50%" },
  sulley: { src: sulleyArt, objectPosition: "50% 50%" },
  mike: { src: mikeArt, objectPosition: "50% 50%" },
  ralph: { src: ralphArt, objectPosition: "50% 50%" },
  remi: { src: remiArt, objectPosition: "50% 50%" },
  eraqus: { src: eraqusArt, objectPosition: "50% 50%" },
  youngx: { src: youngxArt, objectPosition: "50% 50%" },
};
