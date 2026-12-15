// バッチ73: ミサイド残り5＋くにおくんシリーズ15。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import mssleepyArt from "../assets/mssleepy-art.webp";
import ms2dArt from "../assets/ms2d-art.webp";
import msmilaArt from "../assets/msmila-art.webp";
import msuglyArt from "../assets/msugly-art.webp";
import mscoreArt from "../assets/mscore-art.webp";
import kkkunioArt from "../assets/kkkunio-art.webp";
import kkrikiArt from "../assets/kkriki-art.webp";
import kkshinjiArt from "../assets/kkshinji-art.webp";
import kkmisuzuArt from "../assets/kkmisuzu-art.webp";
import kksabuArt from "../assets/kksabu-art.webp";
import kkyamadaArt from "../assets/kkyamada-art.webp";
import kkhasebeArt from "../assets/kkhasebe-art.webp";
import kkmorimotoArt from "../assets/kkmorimoto-art.webp";
import kkgodaiArt from "../assets/kkgodai-art.webp";
import kkgoudaArt from "../assets/kkgouda-art.webp";
import kkgouketsuArt from "../assets/kkgouketsu-art.webp";
import kktairaArt from "../assets/kktaira-art.webp";
import kknishimuraArt from "../assets/kknishimura-art.webp";
import kksaotomeArt from "../assets/kksaotome-art.webp";
import kkmamiArt from "../assets/kkmami-art.webp";
import kkhiroshiArt from "../assets/kkhiroshi-art.webp";
import kkkamijoArt from "../assets/kkkamijo-art.webp";
import kkyamamotoArt from "../assets/kkyamamoto-art.webp";
import kktodoArt from "../assets/kktodo-art.webp";
import kkryuichiArt from "../assets/kkryuichi-art.webp";
import kkryujiArt from "../assets/kkryuji-art.webp";
import kkkinoshitaArt from "../assets/kkkinoshita-art.webp";
import kkkumadaArt from "../assets/kkkumada-art.webp";
import kkonizukaArt from "../assets/kkonizuka-art.webp";
import rayhikaruArt from "../assets/rayhikaru-art.webp";
import rayumiArt from "../assets/rayumi-art.webp";
import rayfuuArt from "../assets/rayfuu-art.webp";
import raymokonaArt from "../assets/raymokona-art.webp";
import rayclefArt from "../assets/rayclef-art.webp";
import rayferioArt from "../assets/rayferio-art.webp";
import raypreseaArt from "../assets/raypresea-art.webp";
import rayemeraudeArt from "../assets/rayemeraude-art.webp";
import rayzagatoArt from "../assets/rayzagato-art.webp";
import rayalcyoneArt from "../assets/rayalcyone-art.webp";
import rayaskotArt from "../assets/rayaskot-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  mssleepy: { src: mssleepyArt, objectPosition: "50% 50%" },
  ms2d: { src: ms2dArt, objectPosition: "50% 50%" },
  msmila: { src: msmilaArt, objectPosition: "50% 50%" },
  msugly: { src: msuglyArt, objectPosition: "50% 50%" },
  mscore: { src: mscoreArt, objectPosition: "50% 50%" },
  kkkunio: { src: kkkunioArt, objectPosition: "50% 50%" },
  kkriki: { src: kkrikiArt, objectPosition: "50% 50%" },
  kkshinji: { src: kkshinjiArt, objectPosition: "50% 50%" },
  kkmisuzu: { src: kkmisuzuArt, objectPosition: "50% 50%" },
  kksabu: { src: kksabuArt, objectPosition: "50% 50%" },
  kkyamada: { src: kkyamadaArt, objectPosition: "50% 50%" },
  kkhasebe: { src: kkhasebeArt, objectPosition: "50% 50%" },
  kkmorimoto: { src: kkmorimotoArt, objectPosition: "50% 50%" },
  kkgodai: { src: kkgodaiArt, objectPosition: "50% 50%" },
  kkgouda: { src: kkgoudaArt, objectPosition: "50% 50%" },
  kkgouketsu: { src: kkgouketsuArt, objectPosition: "50% 50%" },
  kktaira: { src: kktairaArt, objectPosition: "50% 50%" },
  kknishimura: { src: kknishimuraArt, objectPosition: "50% 50%" },
  kksaotome: { src: kksaotomeArt, objectPosition: "50% 50%" },
  kkmami: { src: kkmamiArt, objectPosition: "50% 50%" },
  kkhiroshi: { src: kkhiroshiArt, objectPosition: "50% 50%" },
  kkkamijo: { src: kkkamijoArt, objectPosition: "50% 50%" },
  kkyamamoto: { src: kkyamamotoArt, objectPosition: "50% 50%" },
  kktodo: { src: kktodoArt, objectPosition: "50% 50%" },
  kkryuichi: { src: kkryuichiArt, objectPosition: "50% 50%" },
  kkryuji: { src: kkryujiArt, objectPosition: "50% 50%" },
  kkkinoshita: { src: kkkinoshitaArt, objectPosition: "50% 50%" },
  kkkumada: { src: kkkumadaArt, objectPosition: "50% 50%" },
  kkonizuka: { src: kkonizukaArt, objectPosition: "50% 50%" },
  rayhikaru: { src: rayhikaruArt, objectPosition: "50% 50%" },
  rayumi: { src: rayumiArt, objectPosition: "50% 50%" },
  rayfuu: { src: rayfuuArt, objectPosition: "50% 50%" },
  raymokona: { src: raymokonaArt, objectPosition: "50% 50%" },
  rayclef: { src: rayclefArt, objectPosition: "50% 50%" },
  rayferio: { src: rayferioArt, objectPosition: "50% 50%" },
  raypresea: { src: raypreseaArt, objectPosition: "50% 50%" },
  rayemeraude: { src: rayemeraudeArt, objectPosition: "50% 50%" },
  rayzagato: { src: rayzagatoArt, objectPosition: "50% 50%" },
  rayalcyone: { src: rayalcyoneArt, objectPosition: "50% 50%" },
  rayaskot: { src: rayaskotArt, objectPosition: "50% 50%" },
};
