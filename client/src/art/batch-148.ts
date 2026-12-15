// バッチ148: かいけつゾロリ残り2枚+絶体絶命でんぢゃらすじーさん先頭18枚。「いたずらの王者の旅」拡張+新ギミック「でんぢゃらすじーさんの日常」(でんぢゃらす同士+7%/体、battle.tsx dj148Mult)。じーさん・孫・校長・神様は作品付き名・作品選択候補。絵は生成サービス障害（upstream_unavailable）でpending40枚・本バッチ20枚とも未生成（pending）。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import djbomberArt from "../assets/djbomber-art.webp";
import djbossArt from "../assets/djboss-art.webp";
import djchamuraiArt from "../assets/djchamurai-art.webp";
import djfutoshiArt from "../assets/djfutoshi-art.webp";
import djgebeArt from "../assets/djgebe-art.webp";
import djhidarumaArt from "../assets/djhidaruma-art.webp";
import djjiichichiArt from "../assets/djjiichichi-art.webp";
import djjiimamaArt from "../assets/djjiimama-art.webp";
import djjiisanArt from "../assets/djjiisan-art.webp";
import djkamiArt from "../assets/djkami-art.webp";
import djkimoiArt from "../assets/djkimoi-art.webp";
import djkouchoArt from "../assets/djkoucho-art.webp";
import djmagoArt from "../assets/djmago-art.webp";
import djmagochichiArt from "../assets/djmagochichi-art.webp";
import djmagomamaArt from "../assets/djmagomama-art.webp";
import djryunuArt from "../assets/djryunu-art.webp";
import djsaikyoArt from "../assets/djsaikyo-art.webp";
import djyosukeArt from "../assets/djyosuke-art.webp";
import zrdaponArt from "../assets/zrdapon-art.webp";
import zrzorondonArt from "../assets/zrzorondon-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  djbomber: { src: djbomberArt, objectPosition: "50% 50%" },
  djboss: { src: djbossArt, objectPosition: "50% 50%" },
  djchamurai: { src: djchamuraiArt, objectPosition: "50% 50%" },
  djfutoshi: { src: djfutoshiArt, objectPosition: "50% 50%" },
  djgebe: { src: djgebeArt, objectPosition: "50% 50%" },
  djhidaruma: { src: djhidarumaArt, objectPosition: "50% 50%" },
  djjiichichi: { src: djjiichichiArt, objectPosition: "50% 50%" },
  djjiimama: { src: djjiimamaArt, objectPosition: "50% 50%" },
  djjiisan: { src: djjiisanArt, objectPosition: "50% 50%" },
  djkami: { src: djkamiArt, objectPosition: "50% 50%" },
  djkimoi: { src: djkimoiArt, objectPosition: "50% 50%" },
  djkoucho: { src: djkouchoArt, objectPosition: "50% 50%" },
  djmago: { src: djmagoArt, objectPosition: "50% 50%" },
  djmagochichi: { src: djmagochichiArt, objectPosition: "50% 50%" },
  djmagomama: { src: djmagomamaArt, objectPosition: "50% 50%" },
  djryunu: { src: djryunuArt, objectPosition: "50% 50%" },
  djsaikyo: { src: djsaikyoArt, objectPosition: "50% 50%" },
  djyosuke: { src: djyosukeArt, objectPosition: "50% 50%" },
  zrdapon: { src: zrdaponArt, objectPosition: "50% 50%" },
  zrzorondon: { src: zrzorondonArt, objectPosition: "50% 50%" },
};
