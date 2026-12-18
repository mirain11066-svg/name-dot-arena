// 固定カード追加 (player specs 2026-12-18) のカード絵。
// 生成ドット絵 (背景あり・顔可視・文字なし)。
// シュバルゴの背景はセッカシティ。旧絵 (kuboyasu /
// ceruledge) は art/index.ts で後勝ち上書きする。
import hydreigonArt from "../assets/hydreigon-art.webp";
import izunaArt from "../assets/izuna-art.webp";
import kuboyasuArt from "../assets/kuboyasu-art.webp";
import escavalierArt from "../assets/escavalier-art.webp";
import spidopsArt from "../assets/spidops-art.webp";
import ceruledgeArt from "../assets/ceruledge-art.webp";
import belliboltArt from "../assets/bellibolt-art.webp";
import phinksArt from "../assets/phinks-art.webp";
import promptoArt from "../assets/prompto-art.webp";
import genthruArt from "../assets/genthru-art.webp";
import chrolloArt from "../assets/chrollo-art.webp";
import citronArt from "../assets/citron-art.webp";
import zoroarkArt from "../assets/zoroark-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  hydreigon: { src: hydreigonArt, objectPosition: "50% 50%" },
  izuna: { src: izunaArt, objectPosition: "50% 50%" },
  kuboyasu: { src: kuboyasuArt, objectPosition: "50% 50%" },
  escavalier: { src: escavalierArt, objectPosition: "50% 50%" },
  spidops: { src: spidopsArt, objectPosition: "50% 50%" },
  ceruledge: { src: ceruledgeArt, objectPosition: "50% 50%" },
  bellibolt: { src: belliboltArt, objectPosition: "50% 50%" },
  phinks: { src: phinksArt, objectPosition: "50% 50%" },
  prompto: { src: promptoArt, objectPosition: "50% 50%" },
  genthru: { src: genthruArt, objectPosition: "50% 50%" },
  chrollo: { src: chrolloArt, objectPosition: "50% 50%" },
  citron: { src: citronArt, objectPosition: "50% 50%" },
  zoroark2026: { src: zoroarkArt, objectPosition: "50% 50%" },
};
