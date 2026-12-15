// バッチ141: 忍たま乱太郎20枚（摂津のきり丸〜不破雷蔵、七松小平太重複無視）。「忍術学園の絆」拡張+新ギミック「六年生の連携」(六年生同士+10%/体、battle.tsx nintama141Mult)。ユキは月代ユキと同名のため作品付き名・作品選択候補。立花仙蔵のみ絵未生成。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import nintamakirimaruArt from "../assets/nintamakirimaru-art.webp";
import nintamashinbeeArt from "../assets/nintamashinbee-art.webp";
import nintamadoiArt from "../assets/nintamadoi-art.webp";
import nintamadenzoArt from "../assets/nintamadenzo-art.webp";
import nintamarikichiArt from "../assets/nintamarikichi-art.webp";
import nintamashokudoArt from "../assets/nintamashokudo-art.webp";
import nintamahemhemArt from "../assets/nintamahemhem-art.webp";
import nintamagakuenchoArt from "../assets/nintamagakuencho-art.webp";
import nintamayukiArt from "../assets/nintamayuki-art.webp";
import nintamatomomiArt from "../assets/nintamatomomi-art.webp";
import nintamashigeArt from "../assets/nintamashige-art.webp";
import nintamaisakuArt from "../assets/nintamaisaku-art.webp";
import nintamatomeArt from "../assets/nintamatome-art.webp";
import nintamamonjiroArt from "../assets/nintamamonjiro-art.webp";
import nintamachojiArt from "../assets/nintamachoji-art.webp";
import nintamakoheitaArt from "../assets/nintamakoheita-art.webp";
import nintamaheisukeArt from "../assets/nintamaheisuke-art.webp";
import nintamakanemonArt from "../assets/nintamakanemon-art.webp";
import nintamaraizoArt from "../assets/nintamaraizo-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  nintamakirimaru: { src: nintamakirimaruArt, objectPosition: "50% 50%" },
  nintamashinbee: { src: nintamashinbeeArt, objectPosition: "50% 50%" },
  nintamadoi: { src: nintamadoiArt, objectPosition: "50% 50%" },
  nintamadenzo: { src: nintamadenzoArt, objectPosition: "50% 50%" },
  nintamarikichi: { src: nintamarikichiArt, objectPosition: "50% 50%" },
  nintamashokudo: { src: nintamashokudoArt, objectPosition: "50% 50%" },
  nintamahemhem: { src: nintamahemhemArt, objectPosition: "50% 50%" },
  nintamagakuencho: { src: nintamagakuenchoArt, objectPosition: "50% 50%" },
  nintamayuki: { src: nintamayukiArt, objectPosition: "50% 50%" },
  nintamatomomi: { src: nintamatomomiArt, objectPosition: "50% 50%" },
  nintamashige: { src: nintamashigeArt, objectPosition: "50% 50%" },
  nintamaisaku: { src: nintamaisakuArt, objectPosition: "50% 50%" },
  nintamatome: { src: nintamatomeArt, objectPosition: "50% 50%" },
  nintamamonjiro: { src: nintamamonjiroArt, objectPosition: "50% 50%" },
  nintamachoji: { src: nintamachojiArt, objectPosition: "50% 50%" },
  nintamakoheita: { src: nintamakoheitaArt, objectPosition: "50% 50%" },
  nintamaheisuke: { src: nintamaheisukeArt, objectPosition: "50% 50%" },
  nintamakanemon: { src: nintamakanemonArt, objectPosition: "50% 50%" },
  nintamaraizo: { src: nintamaraizoArt, objectPosition: "50% 50%" },
};
