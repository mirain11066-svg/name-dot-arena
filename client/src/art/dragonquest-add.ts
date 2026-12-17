// ドラゴンクエスト（追加）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import hargonArt from "../assets/hargon-art.webp";
import sidohHakaiArt from "../assets/sidoh-hakai-art.webp";
import deathmoreArt from "../assets/deathmore-art.webp";
import mudoArt from "../assets/mudo-art.webp";
import dhoulmagusArt from "../assets/dhoulmagus-art.webp";
import rhapthorneArt from "../assets/rhapthorne-art.webp";
import orgodemirArt from "../assets/orgodemir-art.webp";
import mildrathArt from "../assets/mildrath-art.webp";
import darkdriumArt from "../assets/darkdrium-art.webp";
import gracosArt from "../assets/gracos-art.webp";
import jamiArt from "../assets/jami-art.webp";
import gonzArt from "../assets/gonz-art.webp";
import gemaArt from "../assets/gema-art.webp";
import ibulArt from "../assets/ibul-art.webp";
import marcelloArt from "../assets/marcello-art.webp";
import leopoldArt from "../assets/leopold-art.webp";
import ergiosArt from "../assets/ergios-art.webp";
import dqgreigArt from "../assets/dqgreig-art.webp";
import camusArt from "../assets/camus-art.webp";
import veronicaArt from "../assets/veronica-art.webp";
import serenaArt from "../assets/serena-art.webp";
import silviaArt from "../assets/silvia-art.webp";
import martinaArt from "../assets/martina-art.webp";
import rabArt from "../assets/rab-art.webp";
import jasperArt from "../assets/jasper-art.webp";
import biancaArt from "../assets/bianca-art.webp";
import floraArt from "../assets/flora-art.webp";
import deborahArt from "../assets/deborah-art.webp";
import yangusArt from "../assets/yangus-art.webp";
import jessicadqArt from "../assets/jessicadq-art.webp";
import angeloArt from "../assets/angelo-art.webp";
import tornekoArt from "../assets/torneko-art.webp";
import mineaArt from "../assets/minea-art.webp";
import mayaArt from "../assets/maya-art.webp";
import ragnarArt from "../assets/ragnar-art.webp";
import healslimeArt from "../assets/healslime-art.webp";
import princessaArt from "../assets/princessa-art.webp";
import princekArt from "../assets/princek-art.webp";
import princelArt from "../assets/princel-art.webp";
import kandataArt from "../assets/kandata-art.webp";
import orochiArt from "../assets/orochi-art.webp";
import battlerexArt from "../assets/battlerex-art.webp";
import killermachineArt from "../assets/killermachine-art.webp";
import dqgolemArt from "../assets/dqgolem-art.webp";
import dqdragonArt from "../assets/dqdragon-art.webp";
import chimeraArt from "../assets/chimera-art.webp";
import metalhunterArt from "../assets/metalhunter-art.webp";
import killerarmorArt from "../assets/killerarmor-art.webp";
import wanderingarmorArt from "../assets/wanderingarmor-art.webp";
import demonknightArt from "../assets/demonknight-art.webp";
import grimnobleArt from "../assets/grimnoble-art.webp";
import belialArt from "../assets/belial-art.webp";
import archdemonArt from "../assets/archdemon-art.webp";
import gigantesArt from "../assets/gigantes-art.webp";
import trollArt from "../assets/troll-art.webp";
import orcArt from "../assets/orc-art.webp";
import killerpantherArt from "../assets/killerpanther-art.webp";
import babypantherArt from "../assets/babypanther-art.webp";
import drackyArt from "../assets/dracky-art.webp";
import dqmageArt from "../assets/dqmage-art.webp";
import mimicArt from "../assets/mimic-art.webp";
import canniboxArt from "../assets/cannibox-art.webp";
import bigscorpionArt from "../assets/bigscorpion-art.webp";
import hellbattlerArt from "../assets/hellbattler-art.webp";
import blackdragonArt from "../assets/blackdragon-art.webp";
import greatdragonArt from "../assets/greatdragon-art.webp";
import skydragonArt from "../assets/skydragon-art.webp";
import archmageArt from "../assets/archmage-art.webp";
import evilpriestArt from "../assets/evilpriest-art.webp";
import satangeneralArt from "../assets/satangeneral-art.webp";
import gyumeiArt from "../assets/gyumei-art.webp";
import rotoArt from "../assets/roto-art.webp";
import soloArt from "../assets/solo-art.webp";
import papasArt from "../assets/papas-art.webp";
import sanchoArt from "../assets/sancho-art.webp";
import rexArt from "../assets/rex-art.webp";
import tabithaArt from "../assets/tabitha-art.webp";
import daiArt from "../assets/dai-art.webp";
import poppArt from "../assets/popp-art.webp";
import hyunckelArt from "../assets/hyunckel-art.webp";
import maamArt from "../assets/maam-art.webp";
import crocodineArt from "../assets/crocodine-art.webp";
import baranArt from "../assets/baran-art.webp";
import hadlarArt from "../assets/hadlar-art.webp";
import avanArt from "../assets/avan-art.webp";
import gomeArt from "../assets/gome-art.webp";
import mistburnArt from "../assets/mistburn-art.webp";
import killburnArt from "../assets/killburn-art.webp";
import vearnArt from "../assets/vearn-art.webp";
import zaboeraArt from "../assets/zaboera-art.webp";
import flazzardArt from "../assets/flazzard-art.webp";
import leonaArt from "../assets/leona-art.webp";
import luidaArt from "../assets/luida-art.webp";
import poporoArt from "../assets/poporo-art.webp";
import fuuraArt from "../assets/fuura-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  hargon: { src: hargonArt, objectPosition: "50% 50%" },
  sidoh: { src: sidohHakaiArt, objectPosition: "50% 50%" },
  deathmore: { src: deathmoreArt, objectPosition: "50% 50%" },
  mudo: { src: mudoArt, objectPosition: "50% 50%" },
  dhoulmagus: { src: dhoulmagusArt, objectPosition: "50% 50%" },
  rhapthorne: { src: rhapthorneArt, objectPosition: "50% 50%" },
  orgodemir: { src: orgodemirArt, objectPosition: "50% 50%" },
  mildrath: { src: mildrathArt, objectPosition: "50% 50%" },
  darkdrium: { src: darkdriumArt, objectPosition: "50% 50%" },
  gracos: { src: gracosArt, objectPosition: "50% 50%" },
  jami: { src: jamiArt, objectPosition: "50% 50%" },
  gonz: { src: gonzArt, objectPosition: "50% 50%" },
  gema: { src: gemaArt, objectPosition: "50% 50%" },
  ibul: { src: ibulArt, objectPosition: "50% 50%" },
  marcello: { src: marcelloArt, objectPosition: "50% 50%" },
  leopold: { src: leopoldArt, objectPosition: "50% 50%" },
  ergios: { src: ergiosArt, objectPosition: "50% 50%" },
  dqgreig: { src: dqgreigArt, objectPosition: "50% 50%" },
  camus: { src: camusArt, objectPosition: "50% 50%" },
  veronica: { src: veronicaArt, objectPosition: "50% 50%" },
  serena: { src: serenaArt, objectPosition: "50% 50%" },
  silvia: { src: silviaArt, objectPosition: "50% 50%" },
  martina: { src: martinaArt, objectPosition: "50% 50%" },
  rab: { src: rabArt, objectPosition: "50% 50%" },
  jasper: { src: jasperArt, objectPosition: "50% 50%" },
  bianca: { src: biancaArt, objectPosition: "50% 50%" },
  flora: { src: floraArt, objectPosition: "50% 50%" },
  deborah: { src: deborahArt, objectPosition: "50% 50%" },
  yangus: { src: yangusArt, objectPosition: "50% 50%" },
  jessicadq: { src: jessicadqArt, objectPosition: "50% 50%" },
  angelo: { src: angeloArt, objectPosition: "50% 50%" },
  torneko: { src: tornekoArt, objectPosition: "50% 50%" },
  minea: { src: mineaArt, objectPosition: "50% 50%" },
  maya: { src: mayaArt, objectPosition: "50% 50%" },
  ragnar: { src: ragnarArt, objectPosition: "50% 50%" },
  healslime: { src: healslimeArt, objectPosition: "50% 50%" },
  princessa: { src: princessaArt, objectPosition: "50% 50%" },
  princek: { src: princekArt, objectPosition: "50% 50%" },
  princel: { src: princelArt, objectPosition: "50% 50%" },
  kandata: { src: kandataArt, objectPosition: "50% 50%" },
  orochi: { src: orochiArt, objectPosition: "50% 50%" },
  battlerex: { src: battlerexArt, objectPosition: "50% 50%" },
  killermachine: { src: killermachineArt, objectPosition: "50% 50%" },
  dqgolem: { src: dqgolemArt, objectPosition: "50% 50%" },
  dqdragon: { src: dqdragonArt, objectPosition: "50% 50%" },
  chimera: { src: chimeraArt, objectPosition: "50% 50%" },
  metalhunter: { src: metalhunterArt, objectPosition: "50% 50%" },
  killerarmor: { src: killerarmorArt, objectPosition: "50% 50%" },
  wanderingarmor: { src: wanderingarmorArt, objectPosition: "50% 50%" },
  demonknight: { src: demonknightArt, objectPosition: "50% 50%" },
  grimnoble: { src: grimnobleArt, objectPosition: "50% 50%" },
  belial: { src: belialArt, objectPosition: "50% 50%" },
  archdemon: { src: archdemonArt, objectPosition: "50% 50%" },
  gigantes: { src: gigantesArt, objectPosition: "50% 50%" },
  troll: { src: trollArt, objectPosition: "50% 50%" },
  orc: { src: orcArt, objectPosition: "50% 50%" },
  killerpanther: { src: killerpantherArt, objectPosition: "50% 50%" },
  babypanther: { src: babypantherArt, objectPosition: "50% 50%" },
  dracky: { src: drackyArt, objectPosition: "50% 50%" },
  dqmage: { src: dqmageArt, objectPosition: "50% 50%" },
  mimic: { src: mimicArt, objectPosition: "50% 50%" },
  cannibox: { src: canniboxArt, objectPosition: "50% 50%" },
  bigscorpion: { src: bigscorpionArt, objectPosition: "50% 50%" },
  hellbattler: { src: hellbattlerArt, objectPosition: "50% 50%" },
  blackdragon: { src: blackdragonArt, objectPosition: "50% 50%" },
  greatdragon: { src: greatdragonArt, objectPosition: "50% 50%" },
  skydragon: { src: skydragonArt, objectPosition: "50% 50%" },
  archmage: { src: archmageArt, objectPosition: "50% 50%" },
  evilpriest: { src: evilpriestArt, objectPosition: "50% 50%" },
  satangeneral: { src: satangeneralArt, objectPosition: "50% 50%" },
  gyumei: { src: gyumeiArt, objectPosition: "50% 50%" },
  roto: { src: rotoArt, objectPosition: "50% 50%" },
  solo: { src: soloArt, objectPosition: "50% 50%" },
  papas: { src: papasArt, objectPosition: "50% 50%" },
  sancho: { src: sanchoArt, objectPosition: "50% 50%" },
  rex: { src: rexArt, objectPosition: "50% 50%" },
  tabitha: { src: tabithaArt, objectPosition: "50% 50%" },
  dai: { src: daiArt, objectPosition: "50% 50%" },
  popp: { src: poppArt, objectPosition: "50% 50%" },
  hyunckel: { src: hyunckelArt, objectPosition: "50% 50%" },
  maam: { src: maamArt, objectPosition: "50% 50%" },
  crocodine: { src: crocodineArt, objectPosition: "50% 50%" },
  baran: { src: baranArt, objectPosition: "50% 50%" },
  hadlar: { src: hadlarArt, objectPosition: "50% 50%" },
  avan: { src: avanArt, objectPosition: "50% 50%" },
  gome: { src: gomeArt, objectPosition: "50% 50%" },
  mistburn: { src: mistburnArt, objectPosition: "50% 50%" },
  killburn: { src: killburnArt, objectPosition: "50% 50%" },
  vearn: { src: vearnArt, objectPosition: "50% 50%" },
  zaboera: { src: zaboeraArt, objectPosition: "50% 50%" },
  flazzard: { src: flazzardArt, objectPosition: "50% 50%" },
  leona: { src: leonaArt, objectPosition: "50% 50%" },
  luida: { src: luidaArt, objectPosition: "50% 42%" },
  poporo: { src: poporoArt, objectPosition: "50% 42%" },
  fuura: { src: fuuraArt, objectPosition: "50% 42%" },
};
