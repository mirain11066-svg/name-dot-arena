// バッチ28: MARVEL残り9 + 黒神話：悟空先頭11のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bmwtenmeijinArt from "../assets/bmwtenmeijin-art.webp";
import bmwsongokuArt from "../assets/bmwsongoku-art.webp";
import bmwerlangArt from "../assets/bmwerlang-art.webp";
import bmwzhubajieArt from "../assets/bmwzhubajie-art.webp";
import bmwlaohouziArt from "../assets/bmwlaohouzi-art.webp";
import bmwyuanshouchengArt from "../assets/bmwyuanshoucheng-art.webp";
import bmwkangjinloongArt from "../assets/bmwkangjinloong-art.webp";
import bmwkangjinstarArt from "../assets/bmwkangjinstar-art.webp";
import bmwsimeiArt from "../assets/bmwsimei-art.webp";
import bmwerjieArt from "../assets/bmwerjie-art.webp";
import bmwsanjieArt from "../assets/bmwsanjie-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bmwtenmeijin: { src: bmwtenmeijinArt, objectPosition: "50% 50%" },
  bmwsongoku: { src: bmwsongokuArt, objectPosition: "50% 50%" },
  bmwerlang: { src: bmwerlangArt, objectPosition: "50% 50%" },
  bmwzhubajie: { src: bmwzhubajieArt, objectPosition: "50% 50%" },
  bmwlaohouzi: { src: bmwlaohouziArt, objectPosition: "50% 50%" },
  bmwyuanshoucheng: { src: bmwyuanshouchengArt, objectPosition: "50% 50%" },
  bmwkangjinloong: { src: bmwkangjinloongArt, objectPosition: "50% 50%" },
  bmwkangjinstar: { src: bmwkangjinstarArt, objectPosition: "50% 50%" },
  bmwsimei: { src: bmwsimeiArt, objectPosition: "50% 50%" },
  bmwerjie: { src: bmwerjieArt, objectPosition: "50% 50%" },
  bmwsanjie: { src: bmwsanjieArt, objectPosition: "50% 50%" },
};
