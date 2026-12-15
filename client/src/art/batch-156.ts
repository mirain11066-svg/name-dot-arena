// バッチ156: キルラキル残り9枚(満艦飾太郎・北条院聖斗は実在せず無視)+ようこそ実力至上主義の教室へ11枚(綾小路清隆は追加済み無視)。新ギミック「実力至上主義の絆」(よう実同士+7%/体、battle.tsx yjs156Mult)、「生命戦維の絆」をキルラキル全17枚に拡張。新わざ「与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる」汎用実装。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import klkhoukaArt from "../assets/klkhouka-art.webp";
import klkiraArt from "../assets/klkira-art.webp";
import klknononArt from "../assets/klknonon-art.webp";
import klkbarazoArt from "../assets/klkbarazo-art.webp";
import klksukuyoArt from "../assets/klksukuyo-art.webp";
import klkmataroArt from "../assets/klkmataro-art.webp";
import klktsumuguArt from "../assets/klktsumugu-art.webp";
import klkkaneoArt from "../assets/klkkaneo-art.webp";
import klkshiroArt from "../assets/klkshiro-art.webp";
import yjssuzuneArt from "../assets/yjssuzune-art.webp";
import yjskeiArt from "../assets/yjskei-art.webp";
import yjskikyoArt from "../assets/yjskikyo-art.webp";
import yjsairiArt from "../assets/yjsairi-art.webp";
import yjsyosukeArt from "../assets/yjsyosuke-art.webp";
import yjskenArt from "../assets/yjsken-art.webp";
import yjskanjiArt from "../assets/yjskanji-art.webp";
import yjsharukiArt from "../assets/yjsharuki-art.webp";
import yjsarisuArt from "../assets/yjsarisu-art.webp";
import yjskoheiArt from "../assets/yjskohei-art.webp";
import yjshonamiArt from "../assets/yjshonami-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  klkhouka: { src: klkhoukaArt, objectPosition: "50% 50%" },
  klkira: { src: klkiraArt, objectPosition: "50% 50%" },
  klknonon: { src: klknononArt, objectPosition: "50% 50%" },
  klkbarazo: { src: klkbarazoArt, objectPosition: "50% 50%" },
  klksukuyo: { src: klksukuyoArt, objectPosition: "50% 50%" },
  klkmataro: { src: klkmataroArt, objectPosition: "50% 50%" },
  klktsumugu: { src: klktsumuguArt, objectPosition: "50% 50%" },
  klkkaneo: { src: klkkaneoArt, objectPosition: "50% 50%" },
  klkshiro: { src: klkshiroArt, objectPosition: "50% 50%" },
  yjssuzune: { src: yjssuzuneArt, objectPosition: "50% 50%" },
  yjskei: { src: yjskeiArt, objectPosition: "50% 50%" },
  yjskikyo: { src: yjskikyoArt, objectPosition: "50% 50%" },
  yjsairi: { src: yjsairiArt, objectPosition: "50% 50%" },
  yjsyosuke: { src: yjsyosukeArt, objectPosition: "50% 50%" },
  yjsken: { src: yjskenArt, objectPosition: "50% 50%" },
  yjskanji: { src: yjskanjiArt, objectPosition: "50% 50%" },
  yjsharuki: { src: yjsharukiArt, objectPosition: "50% 50%" },
  yjsarisu: { src: yjsarisuArt, objectPosition: "50% 50%" },
  yjskohei: { src: yjskoheiArt, objectPosition: "50% 50%" },
  yjshonami: { src: yjshonamiArt, objectPosition: "50% 50%" },
};
