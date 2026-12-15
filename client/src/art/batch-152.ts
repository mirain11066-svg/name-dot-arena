// バッチ152: 俺だけレベルアップな件先頭20枚(リュー・ジガン=劉志剛は同一人物のため統合しタンクまで繰り上げ)。新ギミック「影の軍団の絆」(俺レベ同士+7%/体、battle.tsx sl152Mult)。ベル・雫・アダム・トーマス・カナ・隼人は作品選択候補。四葉元造の絵pending生成・登録済み。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import slshunArt from "../assets/slshun-art.webp";
import slshizukuArt from "../assets/slshizuku-art.webp";
import slkentaArt from "../assets/slkenta-art.webp";
import slmakotoArt from "../assets/slmakoto-art.webp";
import sltaigaArt from "../assets/sltaiga-art.webp";
import slgotoArt from "../assets/slgoto-art.webp";
import slinukaiArt from "../assets/slinukai-art.webp";
import sleriArt from "../assets/sleri-art.webp";
import sldomonArt from "../assets/sldomon-art.webp";
import slmabuchiArt from "../assets/slmabuchi-art.webp";
import slhayatoArt from "../assets/slhayato-art.webp";
import slmasatoArt from "../assets/slmasato-art.webp";
import sladamArt from "../assets/sladam-art.webp";
import slthomasArt from "../assets/slthomas-art.webp";
import slliuzhigangArt from "../assets/slliuzhigang-art.webp";
import slchristopherArt from "../assets/slchristopher-art.webp";
import slmizuaArt from "../assets/slmizua-art.webp";
import slberuArt from "../assets/slberu-art.webp";
import sligrisArt from "../assets/sligris-art.webp";
import sltankArt from "../assets/sltank-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  slshun: { src: slshunArt, objectPosition: "50% 50%" },
  slshizuku: { src: slshizukuArt, objectPosition: "50% 50%" },
  slkenta: { src: slkentaArt, objectPosition: "50% 50%" },
  slmakoto: { src: slmakotoArt, objectPosition: "50% 50%" },
  sltaiga: { src: sltaigaArt, objectPosition: "50% 50%" },
  slgoto: { src: slgotoArt, objectPosition: "50% 50%" },
  slinukai: { src: slinukaiArt, objectPosition: "50% 50%" },
  sleri: { src: sleriArt, objectPosition: "50% 50%" },
  sldomon: { src: sldomonArt, objectPosition: "50% 50%" },
  slmabuchi: { src: slmabuchiArt, objectPosition: "50% 50%" },
  slhayato: { src: slhayatoArt, objectPosition: "50% 50%" },
  slmasato: { src: slmasatoArt, objectPosition: "50% 50%" },
  sladam: { src: sladamArt, objectPosition: "50% 50%" },
  slthomas: { src: slthomasArt, objectPosition: "50% 50%" },
  slliuzhigang: { src: slliuzhigangArt, objectPosition: "50% 50%" },
  slchristopher: { src: slchristopherArt, objectPosition: "50% 50%" },
  slmizua: { src: slmizuaArt, objectPosition: "50% 50%" },
  slberu: { src: slberuArt, objectPosition: "50% 50%" },
  sligris: { src: sligrisArt, objectPosition: "50% 50%" },
  sltank: { src: sltankArt, objectPosition: "50% 50%" },
};
