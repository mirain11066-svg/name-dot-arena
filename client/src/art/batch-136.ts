// バッチ136: 僕だけがいない街13枚+宇宙兄弟7枚。ヒロミ=杉田広美、西園学=八代学は同一人物のため統合し金子シャロンまで繰り上げ。全20枚絵あり。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bkmsatoruArt from "../assets/bkmsatoru-art.webp";
import bkmkayoArt from "../assets/bkmkayo-art.webp";
import bkmairiArt from "../assets/bkmairi-art.webp";
import bkmyashiroArt from "../assets/bkmyashiro-art.webp";
import bkmsawadaArt from "../assets/bkmsawada-art.webp";
import bkmkenyaArt from "../assets/bkmkenya-art.webp";
import bkmhiromiArt from "../assets/bkmhiromi-art.webp";
import bkmosamuArt from "../assets/bkmosamu-art.webp";
import bkmkazuArt from "../assets/bkmkazu-art.webp";
import bkmsachikoArt from "../assets/bkmsachiko-art.webp";
import bkmsatorukidArt from "../assets/bkmsatorukid-art.webp";
import bkmakemiArt from "../assets/bkmakemi-art.webp";
import bkmjunArt from "../assets/bkmjun-art.webp";
import uchumuttaArt from "../assets/uchumutta-art.webp";
import uchuhibitoArt from "../assets/uchuhibito-art.webp";
import uchuserikaArt from "../assets/uchuserika-art.webp";
import uchukenjiArt from "../assets/uchukenji-art.webp";
import uchureijiArt from "../assets/uchureiji-art.webp";
import uchuenaArt from "../assets/uchuena-art.webp";
import uchusharonArt from "../assets/uchusharon-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bkmsatoru: { src: bkmsatoruArt, objectPosition: "50% 50%" },
  bkmkayo: { src: bkmkayoArt, objectPosition: "50% 50%" },
  bkmairi: { src: bkmairiArt, objectPosition: "50% 50%" },
  bkmyashiro: { src: bkmyashiroArt, objectPosition: "50% 50%" },
  bkmsawada: { src: bkmsawadaArt, objectPosition: "50% 50%" },
  bkmkenya: { src: bkmkenyaArt, objectPosition: "50% 50%" },
  bkmhiromi: { src: bkmhiromiArt, objectPosition: "50% 50%" },
  bkmosamu: { src: bkmosamuArt, objectPosition: "50% 50%" },
  bkmkazu: { src: bkmkazuArt, objectPosition: "50% 50%" },
  bkmsachiko: { src: bkmsachikoArt, objectPosition: "50% 50%" },
  bkmsatorukid: { src: bkmsatorukidArt, objectPosition: "50% 50%" },
  bkmakemi: { src: bkmakemiArt, objectPosition: "50% 50%" },
  bkmjun: { src: bkmjunArt, objectPosition: "50% 50%" },
  uchumutta: { src: uchumuttaArt, objectPosition: "50% 50%" },
  uchuhibito: { src: uchuhibitoArt, objectPosition: "50% 50%" },
  uchuserika: { src: uchuserikaArt, objectPosition: "50% 50%" },
  uchukenji: { src: uchukenjiArt, objectPosition: "50% 50%" },
  uchureiji: { src: uchureijiArt, objectPosition: "50% 50%" },
  uchuena: { src: uchuenaArt, objectPosition: "50% 50%" },
  uchusharon: { src: uchusharonArt, objectPosition: "50% 50%" },
};
