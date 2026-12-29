// nda-genos-v2 / nda-saitama-art-v2 ジェノス・サイタマ（ワンパンマン）未來添付参考をあまり変えず最高峰ドット品質で描き直し（文字なし・顔見切れなし）
// 所持済みもFULL_CARD_ART最末尾のこの絵が優先される。サイタマは絵だけ上書きで仕様不変。
import art_genos_v2 from "../assets/genos-art-v2.webp"; // nda-genos-v2
import art_saitama_v2 from "../assets/saitama-art-v2.webp"; // nda-saitama-art-v2
export const ART: Record<string, { src: string; objectPosition: string }> = {
  "genos": { src: art_genos_v2, objectPosition: "50% 30%" }, // nda-genos-v2 旧絵より後勝ち（最末尾）
  "saitama": { src: art_saitama_v2, objectPosition: "50% 30%" }, // nda-saitama-art-v2 旧絵より後勝ち（最末尾）
};
