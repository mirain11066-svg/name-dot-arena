// バッチ26: 今日から俺は!!残り10 + Slay the Spire先頭10のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import koksagawaArt from "../assets/koksagawa-art.webp";
import koktomomiArt from "../assets/koktomomi-art.webp";
import kokakemiArt from "../assets/kokakemi-art.webp";
import kokryokoArt from "../assets/kokryoko-art.webp";
import koksatoruArt from "../assets/koksatoru-art.webp";
import kokyanagiArt from "../assets/kokyanagi-art.webp";
import kokotakeArt from "../assets/kokotake-art.webp";
import kokkoyamaArt from "../assets/kokkoyama-art.webp";
import koktanakaArt from "../assets/koktanaka-art.webp";
import kokmukunokiArt from "../assets/kokmukunoki-art.webp";
import stsironcladArt from "../assets/stsironclad-art.webp";
import stssilentArt from "../assets/stssilent-art.webp";
import stsdefectArt from "../assets/stsdefect-art.webp";
import stswatcherArt from "../assets/stswatcher-art.webp";
import stsneowArt from "../assets/stsneow-art.webp";
import stsmerchantArt from "../assets/stsmerchant-art.webp";
import stssmithArt from "../assets/stssmith-art.webp";
import stscultistArt from "../assets/stscultist-art.webp";
import stsreaperArt from "../assets/stsreaper-art.webp";
import stssentryArt from "../assets/stssentry-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  koksagawa: { src: koksagawaArt, objectPosition: "50% 50%" },
  koktomomi: { src: koktomomiArt, objectPosition: "50% 50%" },
  kokakemi: { src: kokakemiArt, objectPosition: "50% 50%" },
  kokryoko: { src: kokryokoArt, objectPosition: "50% 50%" },
  koksatoru: { src: koksatoruArt, objectPosition: "50% 50%" },
  kokyanagi: { src: kokyanagiArt, objectPosition: "50% 50%" },
  kokotake: { src: kokotakeArt, objectPosition: "50% 50%" },
  kokkoyama: { src: kokkoyamaArt, objectPosition: "50% 50%" },
  koktanaka: { src: koktanakaArt, objectPosition: "50% 50%" },
  kokmukunoki: { src: kokmukunokiArt, objectPosition: "50% 50%" },
  stsironclad: { src: stsironcladArt, objectPosition: "50% 50%" },
  stssilent: { src: stssilentArt, objectPosition: "50% 50%" },
  stsdefect: { src: stsdefectArt, objectPosition: "50% 50%" },
  stswatcher: { src: stswatcherArt, objectPosition: "50% 50%" },
  stsneow: { src: stsneowArt, objectPosition: "50% 50%" },
  stsmerchant: { src: stsmerchantArt, objectPosition: "50% 50%" },
  stssmith: { src: stssmithArt, objectPosition: "50% 50%" },
  stscultist: { src: stscultistArt, objectPosition: "50% 50%" },
  stsreaper: { src: stsreaperArt, objectPosition: "50% 50%" },
  stssentry: { src: stssentryArt, objectPosition: "50% 50%" },
};
