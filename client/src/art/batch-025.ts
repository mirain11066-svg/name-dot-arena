// バッチ25: スターレイル残り10 + 今日から俺は!!先頭10のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import hsryanqingArt from "../assets/hsryanqing-art.webp";
import hsrbailuArt from "../assets/hsrbailu-art.webp";
import hsrluochaArt from "../assets/hsrluocha-art.webp";
import hsringetsuArt from "../assets/hsringetsu-art.webp";
import hsrjingliuArt from "../assets/hsrjingliu-art.webp";
import hsrtopazArt from "../assets/hsrtopaz-art.webp";
import hsrhuohuoArt from "../assets/hsrhuohuo-art.webp";
import hsrargentiArt from "../assets/hsrargenti-art.webp";
import hsracheronArt from "../assets/hsracheron-art.webp";
import hsraventurineArt from "../assets/hsraventurine-art.webp";
import kokmitsuhashiArt from "../assets/kokmitsuhashi-art.webp";
import kokitoArt from "../assets/kokito-art.webp";
import kokimaiArt from "../assets/kokimai-art.webp";
import koktanigawaArt from "../assets/koktanigawa-art.webp";
import kokakasakaArt from "../assets/kokakasaka-art.webp";
import kokhayakawaArt from "../assets/kokhayakawa-art.webp";
import kokkatagiriArt from "../assets/kokkatagiri-art.webp";
import koksagaraArt from "../assets/koksagara-art.webp";
import koknakanoArt from "../assets/koknakano-art.webp";
import koktakasakiArt from "../assets/koktakasaki-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  hsryanqing: { src: hsryanqingArt, objectPosition: "50% 50%" },
  hsrbailu: { src: hsrbailuArt, objectPosition: "50% 50%" },
  hsrluocha: { src: hsrluochaArt, objectPosition: "50% 50%" },
  hsringetsu: { src: hsringetsuArt, objectPosition: "50% 50%" },
  hsrjingliu: { src: hsrjingliuArt, objectPosition: "50% 50%" },
  hsrtopaz: { src: hsrtopazArt, objectPosition: "50% 50%" },
  hsrhuohuo: { src: hsrhuohuoArt, objectPosition: "50% 50%" },
  hsrargenti: { src: hsrargentiArt, objectPosition: "50% 50%" },
  hsracheron: { src: hsracheronArt, objectPosition: "50% 50%" },
  hsraventurine: { src: hsraventurineArt, objectPosition: "50% 50%" },
  kokmitsuhashi: { src: kokmitsuhashiArt, objectPosition: "50% 50%" },
  kokito: { src: kokitoArt, objectPosition: "50% 50%" },
  kokimai: { src: kokimaiArt, objectPosition: "50% 50%" },
  koktanigawa: { src: koktanigawaArt, objectPosition: "50% 50%" },
  kokakasaka: { src: kokakasakaArt, objectPosition: "50% 50%" },
  kokhayakawa: { src: kokhayakawaArt, objectPosition: "50% 50%" },
  kokkatagiri: { src: kokkatagiriArt, objectPosition: "50% 50%" },
  koksagara: { src: koksagaraArt, objectPosition: "50% 50%" },
  koknakano: { src: koknakanoArt, objectPosition: "50% 50%" },
  koktakasaki: { src: koktakasakiArt, objectPosition: "50% 50%" },
};
