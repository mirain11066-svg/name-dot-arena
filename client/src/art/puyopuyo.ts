// ぷよぷよのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ringopuyoArt from "../assets/ringopuyo-art.webp";
import dracopuyoArt from "../assets/dracopuyo-art.webp";
import schezoArt from "../assets/schezo-art.webp";
import luluArt from "../assets/lulu-art.webp";
import satanpuyoArt from "../assets/satanpuyo-art.webp";
import carbuncleArt from "../assets/carbuncle-art.webp";
import ragnusArt from "../assets/ragnus-art.webp";
import witchpuyoArt from "../assets/witchpuyo-art.webp";
import seririArt from "../assets/seriri-art.webp";
import harpyArt from "../assets/harpy-art.webp";
import skeletontArt from "../assets/skeletont-art.webp";
import suketoudaraArt from "../assets/suketoudara-art.webp";
import minotaurosArt from "../assets/minotauros-art.webp";
import kikimoraArt from "../assets/kikimora-art.webp";
import chicoArt from "../assets/chico-art.webp";
import nohohoArt from "../assets/nohoho-art.webp";
import panottyArt from "../assets/panotty-art.webp";
import zoudaiouArt from "../assets/zoudaiou-art.webp";
import akumapuyoArt from "../assets/akumapuyo-art.webp";
import incubusArt from "../assets/incubus-art.webp";
import osharekoubeArt from "../assets/osharekoube-art.webp";
import sasorimanArt from "../assets/sasoriman-art.webp";
import barometzArt from "../assets/barometz-art.webp";
import frankenzArt from "../assets/frankenz-art.webp";
import cockatriceArt from "../assets/cockatrice-art.webp";
import feriArt from "../assets/feri-art.webp";
import lemuresArt from "../assets/lemures-art.webp";
import sigArt from "../assets/sig-art.webp";
import klugArt from "../assets/klug-art.webp";
import raffinaArt from "../assets/raffina-art.webp";
import yuupuyoArt from "../assets/yuupuyo-art.webp";
import teeArt from "../assets/tee-art.webp";
import ekoroArt from "../assets/ekoro-art.webp";
import darkaruruArt from "../assets/darkaruru-art.webp";
import popoiArt from "../assets/popoi-art.webp";
import strangeklugArt from "../assets/strangeklug-art.webp";
import onionpuyoArt from "../assets/onionpuyo-art.webp";
import succubusArt from "../assets/succubus-art.webp";
import aruruArt from "../assets/aruru-art.webp";
import amityArt from "../assets/amity-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ringopuyo: { src: ringopuyoArt, objectPosition: "50% 50%" },
  dracopuyo: { src: dracopuyoArt, objectPosition: "50% 50%" },
  schezo: { src: schezoArt, objectPosition: "50% 50%" },
  lulu: { src: luluArt, objectPosition: "50% 50%" },
  satanpuyo: { src: satanpuyoArt, objectPosition: "50% 50%" },
  carbuncle: { src: carbuncleArt, objectPosition: "50% 50%" },
  ragnus: { src: ragnusArt, objectPosition: "50% 50%" },
  witchpuyo: { src: witchpuyoArt, objectPosition: "50% 50%" },
  seriri: { src: seririArt, objectPosition: "50% 50%" },
  harpy: { src: harpyArt, objectPosition: "50% 50%" },
  skeletont: { src: skeletontArt, objectPosition: "50% 50%" },
  suketoudara: { src: suketoudaraArt, objectPosition: "50% 50%" },
  minotauros: { src: minotaurosArt, objectPosition: "50% 50%" },
  kikimora: { src: kikimoraArt, objectPosition: "50% 50%" },
  chico: { src: chicoArt, objectPosition: "50% 50%" },
  nohoho: { src: nohohoArt, objectPosition: "50% 50%" },
  panotty: { src: panottyArt, objectPosition: "50% 50%" },
  zoudaiou: { src: zoudaiouArt, objectPosition: "50% 50%" },
  akumapuyo: { src: akumapuyoArt, objectPosition: "50% 50%" },
  incubus: { src: incubusArt, objectPosition: "50% 50%" },
  osharekoube: { src: osharekoubeArt, objectPosition: "50% 50%" },
  sasoriman: { src: sasorimanArt, objectPosition: "50% 50%" },
  barometz: { src: barometzArt, objectPosition: "50% 50%" },
  frankenz: { src: frankenzArt, objectPosition: "50% 50%" },
  cockatrice: { src: cockatriceArt, objectPosition: "50% 50%" },
  feri: { src: feriArt, objectPosition: "50% 50%" },
  lemures: { src: lemuresArt, objectPosition: "50% 50%" },
  sig: { src: sigArt, objectPosition: "50% 50%" },
  klug: { src: klugArt, objectPosition: "50% 50%" },
  raffina: { src: raffinaArt, objectPosition: "50% 50%" },
  yuupuyo: { src: yuupuyoArt, objectPosition: "50% 50%" },
  tee: { src: teeArt, objectPosition: "50% 50%" },
  ekoro: { src: ekoroArt, objectPosition: "50% 50%" },
  darkaruru: { src: darkaruruArt, objectPosition: "50% 50%" },
  popoi: { src: popoiArt, objectPosition: "50% 50%" },
  strangeklug: { src: strangeklugArt, objectPosition: "50% 50%" },
  onionpuyo: { src: onionpuyoArt, objectPosition: "50% 50%" },
  succubus: { src: succubusArt, objectPosition: "50% 50%" },
  aruru: { src: aruruArt, objectPosition: "50% 50%" },
  amity: { src: amityArt, objectPosition: "50% 50%" },
};
