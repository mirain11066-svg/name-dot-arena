// バッチ143: おじゃる丸残り12枚+蟲師先頭8枚。「月光町の絆」拡張+新ギミック「蟲師の旅路」(蟲師同士+7%/体、battle.tsx mushi143Mult)。トミー・エンマ大王・星野・スイは同名のため作品付き名・作品選択候補。淡幽は狩房淡幽として登録し両表記で召喚可。全20枚絵あり。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ojnikorinArt from "../assets/ojnikorin-art.webp";
import ojtommyArt from "../assets/ojtommy-art.webp";
import ojenmaArt from "../assets/ojenma-art.webp";
import ojbinchanArt from "../assets/ojbinchan-art.webp";
import ojusuiArt from "../assets/ojusui-art.webp";
import ojkenArt from "../assets/ojken-art.webp";
import ojotomeArt from "../assets/ojotome-art.webp";
import ojkantyoArt from "../assets/ojkantyo-art.webp";
import ojhoshinoArt from "../assets/ojhoshino-art.webp";
import ojhoshinopapaArt from "../assets/ojhoshinopapa-art.webp";
import ojhoshinomamaArt from "../assets/ojhoshinomama-art.webp";
import ojkintaropapaArt from "../assets/ojkintaropapa-art.webp";
import mushiginkoArt from "../assets/mushiginko-art.webp";
import mushinuiArt from "../assets/mushinui-art.webp";
import mushiadashinoArt from "../assets/mushiadashino-art.webp";
import mushitanyuuArt from "../assets/mushitanyuu-art.webp";
import mushinijiroArt from "../assets/mushinijiro-art.webp";
import mushisuiArt from "../assets/mushisui-art.webp";
import mushibikiArt from "../assets/mushibiki-art.webp";
import mushiisazaArt from "../assets/mushiisaza-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ojnikorin: { src: ojnikorinArt, objectPosition: "50% 50%" },
  ojtommy: { src: ojtommyArt, objectPosition: "50% 50%" },
  ojenma: { src: ojenmaArt, objectPosition: "50% 50%" },
  ojbinchan: { src: ojbinchanArt, objectPosition: "50% 50%" },
  ojusui: { src: ojusuiArt, objectPosition: "50% 50%" },
  ojken: { src: ojkenArt, objectPosition: "50% 50%" },
  ojotome: { src: ojotomeArt, objectPosition: "50% 50%" },
  ojkantyo: { src: ojkantyoArt, objectPosition: "50% 50%" },
  ojhoshino: { src: ojhoshinoArt, objectPosition: "50% 50%" },
  ojhoshinopapa: { src: ojhoshinopapaArt, objectPosition: "50% 50%" },
  ojhoshinomama: { src: ojhoshinomamaArt, objectPosition: "50% 50%" },
  ojkintaropapa: { src: ojkintaropapaArt, objectPosition: "50% 50%" },
  mushiginko: { src: mushiginkoArt, objectPosition: "50% 50%" },
  mushinui: { src: mushinuiArt, objectPosition: "50% 50%" },
  mushiadashino: { src: mushiadashinoArt, objectPosition: "50% 50%" },
  mushitanyuu: { src: mushitanyuuArt, objectPosition: "50% 50%" },
  mushinijiro: { src: mushinijiroArt, objectPosition: "50% 50%" },
  mushisui: { src: mushisuiArt, objectPosition: "50% 50%" },
  mushibiki: { src: mushibikiArt, objectPosition: "50% 50%" },
  mushiisaza: { src: mushiisazaArt, objectPosition: "50% 50%" },
};
