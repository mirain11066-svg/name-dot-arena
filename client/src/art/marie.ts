// nda-marie-v2 絵差し替え（ズームアウト・文字なし・横構図・モルペコ一緒・マリィとモルペコ両方の顔と体が見切れず収まる構図・ピンク背景に黄と水色の稲妻）
// 旧名 marie-art-v1.webp の中身も新絵へ差し替え済み（キャッシュ・所持済み対策）。
import art_marie from "../assets/marie-art-v2.webp"; // nda-marie-v2
export const ART: Record<string, { src: string; objectPosition: string }> = {
  pkhumarnie: { src: art_marie, objectPosition: "50% 50%" }, // nda-marie-v2 旧絵より後勝ち（最末尾）
};
