// 自動作品タスク バッチ15 (2026-12-11): 真・女神転生残り +のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import smtaogamiArt from "../assets/smtaogami-art.webp";
import smttaoArt from "../assets/smttao-art.webp";
import smtyuzuruArt from "../assets/smtyuzuru-art.webp";
import smtyokoArt from "../assets/smtyoko-art.webp";
import ddarisenArt from "../assets/ddarisen-art.webp";
import ddmercedesArt from "../assets/ddmercedes-art.webp";
import ddquinaArt from "../assets/ddquina-art.webp";
import ddseleneArt from "../assets/ddselene-art.webp";
import ddaelinoreArt from "../assets/ddaelinore-art.webp";
import ddmadeleineArt from "../assets/ddmadeleine-art.webp";
import ddjulienArt from "../assets/ddjulien-art.webp";
import ddfesteArt from "../assets/ddfeste-art.webp";
import ddaldousArt from "../assets/ddaldous-art.webp";
import ddbarnabyArt from "../assets/ddbarnaby-art.webp";
import ddedmunArt from "../assets/ddedmun-art.webp";
import ddgrigoriArt from "../assets/ddgrigori-art.webp";
import ddasalamArt from "../assets/ddasalam-art.webp";
import ddreynardArt from "../assets/ddreynard-art.webp";
import ddserduncanArt from "../assets/ddserduncan-art.webp";
import ddaestellaArt from "../assets/ddaestella-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  smtaogami: { src: smtaogamiArt, objectPosition: "50% 50%" },
  smttao: { src: smttaoArt, objectPosition: "50% 50%" },
  smtyuzuru: { src: smtyuzuruArt, objectPosition: "50% 50%" },
  smtyoko: { src: smtyokoArt, objectPosition: "50% 50%" },
  ddarisen: { src: ddarisenArt, objectPosition: "50% 50%" },
  ddmercedes: { src: ddmercedesArt, objectPosition: "50% 50%" },
  ddquina: { src: ddquinaArt, objectPosition: "50% 50%" },
  ddselene: { src: ddseleneArt, objectPosition: "50% 50%" },
  ddaelinore: { src: ddaelinoreArt, objectPosition: "50% 50%" },
  ddmadeleine: { src: ddmadeleineArt, objectPosition: "50% 50%" },
  ddjulien: { src: ddjulienArt, objectPosition: "50% 50%" },
  ddfeste: { src: ddfesteArt, objectPosition: "50% 50%" },
  ddaldous: { src: ddaldousArt, objectPosition: "50% 50%" },
  ddbarnaby: { src: ddbarnabyArt, objectPosition: "50% 50%" },
  ddedmun: { src: ddedmunArt, objectPosition: "50% 50%" },
  ddgrigori: { src: ddgrigoriArt, objectPosition: "50% 50%" },
  ddasalam: { src: ddasalamArt, objectPosition: "50% 50%" },
  ddreynard: { src: ddreynardArt, objectPosition: "50% 50%" },
  ddserduncan: { src: ddserduncanArt, objectPosition: "50% 50%" },
  ddaestella: { src: ddaestellaArt, objectPosition: "50% 50%" },
};
