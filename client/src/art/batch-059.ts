// バッチ59: スプラトゥーン残り11枚＋ヘブンバーンズレッド9枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import sptatarimeArt from "../assets/sptatarime-art.webp";
import spttakowasaArt from "../assets/spttakowasa-art.webp";
import sptdjtakowasaArt from "../assets/sptdjtakowasa-art.webp";
import sptkumaArt from "../assets/sptkuma-art.webp";
import sptdownyArt from "../assets/sptdowny-art.webp";
import sptbukichiArt from "../assets/sptbukichi-art.webp";
import sptparukoArt from "../assets/sptparuko-art.webp";
import sptagent3Art from "../assets/sptagent3-art.webp";
import sptagent8Art from "../assets/sptagent8-art.webp";
import sptagent4Art from "../assets/sptagent4-art.webp";
import sptkojakeArt from "../assets/sptkojake-art.webp";
import hbrrukaArt from "../assets/hbrruka-art.webp";
import hbryukiArt from "../assets/hbryuki-art.webp";
import hbrmegumiArt from "../assets/hbrmegumi-art.webp";
import hbrtsukasaArt from "../assets/hbrtsukasa-art.webp";
import hbrkarenArt from "../assets/hbrkaren-art.webp";
import hbrtamaArt from "../assets/hbrtama-art.webp";
import hbrerikaArt from "../assets/hbrerika-art.webp";
import hbrichigoArt from "../assets/hbrichigo-art.webp";
import hbrsumomoArt from "../assets/hbrsumomo-art.webp";
import hbrseikaArt from "../assets/hbrseika-art.webp";
import hbrkozueArt from "../assets/hbrkozue-art.webp";
import hbrbonArt from "../assets/hbrbon-art.webp";
import hbrseiraArt from "../assets/hbrseira-art.webp";
import hbrmikoArt from "../assets/hbrmiko-art.webp";
import hbryayoiArt from "../assets/hbryayoi-art.webp";
import hbryuinaArt from "../assets/hbryuina-art.webp";
import hbrmonakaArt from "../assets/hbrmonaka-art.webp";
import hbrmiyaArt from "../assets/hbrmiya-art.webp";
import hbrchieArt from "../assets/hbrchie-art.webp";
import hbrhisameArt from "../assets/hbrhisame-art.webp";
import hbrsatomiArt from "../assets/hbrsatomi-art.webp";
import hbrmisatoArt from "../assets/hbrmisato-art.webp";
import hbrirohaArt from "../assets/hbriroha-art.webp";
import hbrfubukiArt from "../assets/hbrfubuki-art.webp";
import hbrrisaArt from "../assets/hbrrisa-art.webp";
import hbrakariArt from "../assets/hbrakari-art.webp";
import hbrainaArt from "../assets/hbraina-art.webp";
import hbrkanataArt from "../assets/hbrkanata-art.webp";
import hbrmionArt from "../assets/hbrmion-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  sptatarime: { src: sptatarimeArt, objectPosition: "50% 50%" },
  spttakowasa: { src: spttakowasaArt, objectPosition: "50% 50%" },
  sptdjtakowasa: { src: sptdjtakowasaArt, objectPosition: "50% 50%" },
  sptkuma: { src: sptkumaArt, objectPosition: "50% 50%" },
  sptdowny: { src: sptdownyArt, objectPosition: "50% 50%" },
  sptbukichi: { src: sptbukichiArt, objectPosition: "50% 50%" },
  sptparuko: { src: sptparukoArt, objectPosition: "50% 50%" },
  sptagent3: { src: sptagent3Art, objectPosition: "50% 50%" },
  sptagent8: { src: sptagent8Art, objectPosition: "50% 50%" },
  sptagent4: { src: sptagent4Art, objectPosition: "50% 50%" },
  sptkojake: { src: sptkojakeArt, objectPosition: "50% 50%" },
  hbrruka: { src: hbrrukaArt, objectPosition: "50% 50%" },
  hbryuki: { src: hbryukiArt, objectPosition: "50% 50%" },
  hbrmegumi: { src: hbrmegumiArt, objectPosition: "50% 50%" },
  hbrtsukasa: { src: hbrtsukasaArt, objectPosition: "50% 50%" },
  hbrkaren: { src: hbrkarenArt, objectPosition: "50% 50%" },
  hbrtama: { src: hbrtamaArt, objectPosition: "50% 50%" },
  hbrerika: { src: hbrerikaArt, objectPosition: "50% 50%" },
  hbrichigo: { src: hbrichigoArt, objectPosition: "50% 50%" },
  hbrsumomo: { src: hbrsumomoArt, objectPosition: "50% 50%" },
  hbrseika: { src: hbrseikaArt, objectPosition: "50% 50%" },
  hbrkozue: { src: hbrkozueArt, objectPosition: "50% 50%" },
  hbrbon: { src: hbrbonArt, objectPosition: "50% 50%" },
  hbrseira: { src: hbrseiraArt, objectPosition: "50% 50%" },
  hbrmiko: { src: hbrmikoArt, objectPosition: "50% 50%" },
  hbryayoi: { src: hbryayoiArt, objectPosition: "50% 50%" },
  hbryuina: { src: hbryuinaArt, objectPosition: "50% 50%" },
  hbrmonaka: { src: hbrmonakaArt, objectPosition: "50% 50%" },
  hbrmiya: { src: hbrmiyaArt, objectPosition: "50% 50%" },
  hbrchie: { src: hbrchieArt, objectPosition: "50% 50%" },
  hbrhisame: { src: hbrhisameArt, objectPosition: "50% 50%" },
  hbrsatomi: { src: hbrsatomiArt, objectPosition: "50% 50%" },
  hbrmisato: { src: hbrmisatoArt, objectPosition: "50% 50%" },
  hbriroha: { src: hbrirohaArt, objectPosition: "50% 50%" },
  hbrfubuki: { src: hbrfubukiArt, objectPosition: "50% 50%" },
  hbrrisa: { src: hbrrisaArt, objectPosition: "50% 50%" },
  hbrakari: { src: hbrakariArt, objectPosition: "50% 50%" },
  hbraina: { src: hbrainaArt, objectPosition: "50% 50%" },
  hbrkanata: { src: hbrkanataArt, objectPosition: "50% 50%" },
  hbrmion: { src: hbrmionArt, objectPosition: "50% 50%" },
};
