// バッチ165: はたらく細胞残り15枚+DEATH NOTE5枚(制御性T細胞〜レム)。「体内防衛の絆」をはたらく細胞全20枚に拡張、新ギミック「死神の眼の絆」(DEATH NOTE同士で与ダメ+7%/体)。レム・Lは同名衝突のため作品付き名・作品選択候補に追加し既存上書きなし。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import hctregArt from "../assets/hctreg-art.webp";
import hcmacroArt from "../assets/hcmacro-art.webp";
import hcdendArt from "../assets/hcdend-art.webp";
import hcnkArt from "../assets/hcnk-art.webp";
import hcbcellArt from "../assets/hcbcell-art.webp";
import hcmemoryArt from "../assets/hcmemory-art.webp";
import hceosinoArt from "../assets/hceosino-art.webp";
import hcbasoArt from "../assets/hcbaso-art.webp";
import hcmastArt from "../assets/hcmast-art.webp";
import hcmonoArt from "../assets/hcmono-art.webp";
import hcmyeloArt from "../assets/hcmyelo-art.webp";
import hcerybArt from "../assets/hceryb-art.webp";
import hcnaiveArt from "../assets/hcnaive-art.webp";
import hccancerArt from "../assets/hccancer-art.webp";
import hclactoArt from "../assets/hclacto-art.webp";
import dnlightArt from "../assets/dnlight-art.webp";
import dnlArt from "../assets/dnl-art.webp";
import dnmisaArt from "../assets/dnmisa-art.webp";
import dnryukArt from "../assets/dnryuk-art.webp";
import dnremArt from "../assets/dnrem-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  hctreg: { src: hctregArt, objectPosition: "50% 50%" },
  hcmacro: { src: hcmacroArt, objectPosition: "50% 50%" },
  hcdend: { src: hcdendArt, objectPosition: "50% 50%" },
  hcnk: { src: hcnkArt, objectPosition: "50% 50%" },
  hcbcell: { src: hcbcellArt, objectPosition: "50% 50%" },
  hcmemory: { src: hcmemoryArt, objectPosition: "50% 50%" },
  hceosino: { src: hceosinoArt, objectPosition: "50% 50%" },
  hcbaso: { src: hcbasoArt, objectPosition: "50% 50%" },
  hcmast: { src: hcmastArt, objectPosition: "50% 50%" },
  hcmono: { src: hcmonoArt, objectPosition: "50% 50%" },
  hcmyelo: { src: hcmyeloArt, objectPosition: "50% 50%" },
  hceryb: { src: hcerybArt, objectPosition: "50% 50%" },
  hcnaive: { src: hcnaiveArt, objectPosition: "50% 50%" },
  hccancer: { src: hccancerArt, objectPosition: "50% 50%" },
  hclacto: { src: hclactoArt, objectPosition: "50% 50%" },
  dnlight: { src: dnlightArt, objectPosition: "50% 50%" },
  dnl: { src: dnlArt, objectPosition: "50% 50%" },
  dnmisa: { src: dnmisaArt, objectPosition: "50% 50%" },
  dnryuk: { src: dnryukArt, objectPosition: "50% 50%" },
  dnrem: { src: dnremArt, objectPosition: "50% 50%" },
};
