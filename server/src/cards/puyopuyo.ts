// @ts-nocheck
// ぷよぷよ
// カードデータ（作品別ファイル。旧 generate.ts L27630-L27794）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ぷよぷよ ---------------------------------------------------------------
// Fixed SP cards (40). Skills are deliberately varied — ranged
// spells, all-target finishers, single-ally heals and mid-power
// flavour attacks — not a wall of close single-target nukes.
export const ARURU_NAMES = ["アルル・ナジャ", "アルル", "Aruru"];
export function aruruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気な魔導師", classId: "mage", elementId: "flame", subElementId: "ice", hp: 150, atk: 28, spd: 30, form: "humanoid", species: "aruru", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["ファイヤー", 230, "flame"], s2: ["アイスストーム", 240, "ice"], d1: "炎の魔法を放つ遠距離攻撃", d2: "氷の嵐を巻き起こす遠距離攻撃" });
}
export const AMITY_NAMES = ["アミティ", "Amity"];
export function amityCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "明るい魔導師見習い", classId: "mage", elementId: "light", subElementId: "lovely", hp: 145, atk: 26, spd: 32, form: "humanoid", species: "amity", skin: "#ffe0d0", hair: "#f4c92f", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["シグナル", 200, "light"], s2: ["ぷよ回復", 170, "light"], d2: "味方1人のHPを回復する" });
}
export const RINGOPUYO_NAMES = ["りんご", "安藤りんご", "Ringo Ando"];
export function ringopuyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "りんご少女", classId: "mage", elementId: "normal", subElementId: "faker", hp: 140, atk: 25, spd: 29, form: "humanoid", species: "ringopuyo", skin: "#ffe0d0", hair: "#c03a2a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#d92b3a", s1: ["りんごアタック", 210, "normal"], s2: ["微分積分", 240, "faker"], d2: "数式の光線を放つ遠距離攻撃" });
}
export const DRACOPUYO_NAMES = ["ドラコケンタウロス", "Draco Centauros"];
export function dracopuyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎の乙女ドラゴン", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 170, atk: 32, spd: 28, form: "dragon", species: "dracopuyo", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#d92b3a", s1: ["ドラゴンブレス", 110, "flame"], s2: ["ドラゴンテイル", 230, "battle"], d1: "炎のブレスを吐く全体攻撃" });
}
export const SCHEZO_NAMES = ["シェゾ・ウィグィィ", "シェゾ", "Schezo"];
export function schezoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の魔導師", classId: "mage", elementId: "dark", subElementId: "battle", hp: 175, atk: 33, spd: 27, form: "humanoid", species: "schezo", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#5a7fd9", s1: ["アレイヤード", 260, "dark"], s2: ["闇の剣", 250, "dark"], d1: "闇の魔法を放つ遠距離攻撃" });
}
export const LULU_NAMES = ["ルルー", "Rulue"];
export function luluCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "格闘女王", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 160, atk: 29, spd: 26, form: "humanoid", species: "lulu", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["女王のムチ", 240, "battle"], s2: ["ハートアタック", 220, "lovely"] });
}
export const SATANPUYO_NAMES = ["サタン（ぷよぷよ）", "ぷよサタン"];
export function satanpuyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぷよ地獄の主", classId: "monster", elementId: "dark", subElementId: "horror", hp: 195, atk: 36, spd: 30, form: "humanoid", species: "satanpuyo", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#23232e", secondary: "#ffffff", accent: "#2e7d5b", s1: ["サタンの一撃", 280, "dark"], s2: ["ぷよ地獄", 100, "dark"], d2: "おじゃまぷよを降らせる全体攻撃" });
}
export const CARBUNCLE_NAMES = ["カーバンクル", "Carbuncle"];
export function carbuncleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎の生き物", classId: "monster", elementId: "light", subElementId: "lovely", hp: 110, atk: 20, spd: 34, form: "beast", species: "carbuncle", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#d92b3a", s1: ["ぐるぐるレーザー", 210, "light"], s2: ["カレー", 150, "lovely"], d1: "額の宝石からレーザーを放つ遠距離攻撃" });
}
export const RAGNUS_NAMES = ["ラグナス・ビシャシ", "ラグナス", "Ragnus"];
export function ragnusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勇者", classId: "hero", elementId: "battle", subElementId: "light", hp: 165, atk: 31, spd: 29, form: "humanoid", species: "ragnus", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["英雄の剣", 260, "battle"], s2: ["太陽の剣", 250, "light"] });
}
export const WITCHPUYO_NAMES = ["ウィッチ（ぷよぷよ）", "ぷよウィッチ"];
export function witchpuyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法少女", classId: "mage", elementId: "flame", subElementId: "wind", hp: 150, atk: 29, spd: 28, form: "humanoid", species: "witchpuyo", skin: "#ffe0d0", hair: "#f4c92f", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["メテオ", 270, "flame"], s2: ["ほうきアタック", 200, "wind"], d1: "隕石を落とす遠距離攻撃" });
}
export const SERIRI_NAMES = ["セリリ", "Seriri"];
export function seririCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人魚", classId: "monster", elementId: "water", subElementId: "lovely", hp: 135, atk: 22, spd: 26, form: "fish", species: "seriri", skin: "#ffe0d0", hair: "#5ad2c8", primary: "#5ad2c8", secondary: "#ffffff", accent: "#f2a0b5", s1: ["さかなダンス", 190, "water"], s2: ["ぷよ回復", 190, "water"], d2: "味方1人のHPを回復する" });
}
export const HARPY_NAMES = ["ハーピー", "Harpy"];
export function harpyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌う鳥人", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 130, atk: 23, spd: 33, form: "bird", species: "harpy", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#ffffff", s1: ["羽根アタック", 200, "wind"], s2: ["歌声", 210, "lovely"], d2: "歌声を響かせる遠距離攻撃" });
}
export const SKELETONT_NAMES = ["スケルトンT", "Skeleton T"];
export function skeletontCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お茶好きスケルトン", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 120, atk: 24, spd: 22, form: "humanoid", species: "skeletont", skin: "#e8e2d0", hair: "#e8e2d0", primary: "#3a3f4a", secondary: "#ffffff", accent: "#f4c92f", s1: ["骨アタック", 210, "dark"], s2: ["お茶会", 160, "lovely"] });
}
export const SUKETOUDARA_NAMES = ["すけとうだら", "Suketoudara"];
export function suketoudaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "踊る魚", classId: "monster", elementId: "water", subElementId: "lovely", hp: 155, atk: 26, spd: 24, form: "fish", species: "suketoudara", skin: "#ffe0d0", hair: "#8a9aab", primary: "#8a9aab", secondary: "#ffffff", accent: "#f4c92f", s1: ["さかなパンチ", 230, "water"], s2: ["エレガントダンス", 200, "lovely"] });
}
export const MINOTAUROS_NAMES = ["ミノタウロス", "Minotauros"];
export function minotaurosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "牛の番人", classId: "monster", elementId: "earth", subElementId: "battle", hp: 190, atk: 34, spd: 22, form: "beast", species: "minotauros", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#6b4a2a", secondary: "#ffffff", accent: "#c0c8d4", s1: ["斧の一撃", 270, "battle"], s2: ["突進", 250, "earth"] });
}
export const KIKIMORA_NAMES = ["キキーモラ", "Kikimora"];
export function kikimoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お掃除メイド", classId: "monster", elementId: "wind", subElementId: "normal", hp: 145, atk: 25, spd: 27, form: "humanoid", species: "kikimora", skin: "#ffe0d0", hair: "#7ed07e", primary: "#2e7d5b", secondary: "#ffffff", accent: "#ffffff", s1: ["ほうき掃除", 200, "wind"], s2: ["お掃除ラッシュ", 100, "wind"], d2: "巻き起こる塵で敵全体を攻撃する" });
}
export const CHICO_NAMES = ["チコ", "Chico"];
export function chicoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ドラゴンの巫女", classId: "hero", elementId: "dragon", subElementId: "wind", hp: 125, atk: 21, spd: 30, form: "humanoid", species: "chico", skin: "#ffe0d0", hair: "#d92b3a", primary: "#f4c92f", secondary: "#ffffff", accent: "#d92b3a", s1: ["ドラゴンの息吹", 220, "dragon"], s2: ["しっぽビンタ", 190, "battle"], d1: "小さな炎の息吹を吐く遠距離攻撃" });
}
export const NOHOHO_NAMES = ["のほほ", "Nohoho"];
export function nohohoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "のんびりカエル商人", classId: "monster", elementId: "normal", subElementId: "wind", hp: 150, atk: 24, spd: 25, form: "beast", species: "nohoho", skin: "#ffe0d0", hair: "#7ed07e", primary: "#7ed07e", secondary: "#ffffff", accent: "#f4c92f", s1: ["のほほパンチ", 220, "normal"], s2: ["カエルジャンプ", 210, "wind"] });
}
export const PANOTTY_NAMES = ["パノッティ", "Panotty"];
export function panottyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "笛吹き少年", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 120, atk: 22, spd: 31, form: "humanoid", species: "panotty", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2a7f8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["フルート", 200, "lovely"], s2: ["音符アタック", 210, "wind"], d1: "笛の音色で攻撃する遠距離攻撃" });
}
export const ZOUDAIOU_NAMES = ["ゾウ大魔王", "Zou Daiou"];
export function zoudaiouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "象の大魔王", classId: "monster", elementId: "earth", subElementId: "battle", hp: 185, atk: 33, spd: 23, form: "beast", species: "zoudaiou", skin: "#ffe0d0", hair: "#8a9aab", primary: "#8a9aab", secondary: "#ffffff", accent: "#f2a0b5", s1: ["大魔王パンチ", 270, "battle"], s2: ["地震", 110, "earth"], d2: "地面を揺らす全体攻撃" });
}
export const AKUMAPUYO_NAMES = ["あくま（ぷよぷよ）", "ぷよあくま"];
export function akumapuyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小悪魔", classId: "monster", elementId: "dark", subElementId: "faker", hp: 160, atk: 28, spd: 27, form: "humanoid", species: "akumapuyo", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#d92b3a", s1: ["あくまの爪", 240, "dark"], s2: ["ゆうわく", 200, "faker"] });
}
export const INCUBUS_NAMES = ["インキュバス", "Incubus"];
export function incubusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢魔", classId: "monster", elementId: "horror", subElementId: "lovely", hp: 155, atk: 27, spd: 29, form: "humanoid", species: "incubus", skin: "#ffe0d0", hair: "#b39ddb", primary: "#3a2a6e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ゆめまくら", 230, "horror"], s2: ["キス", 180, "lovely"] });
}
export const OSHAREKOUBE_NAMES = ["おしゃれコウベ", "Oshare Koube"];
export function osharekoubeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "おしゃれ骸骨", classId: "monster", elementId: "faker", subElementId: "battle", hp: 135, atk: 23, spd: 28, form: "humanoid", species: "osharekoube", skin: "#e8e2d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f4c92f", s1: ["おしゃれチェック", 210, "faker"], s2: ["ハイヒールキック", 230, "battle"] });
}
export const SASORIMAN_NAMES = ["さそりまん", "Sasoriman"];
export function sasorimanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サソリ男", classId: "monster", elementId: "horror", subElementId: "battle", hp: 165, atk: 30, spd: 26, form: "beast", species: "sasoriman", skin: "#ffe0d0", hair: "#c03a2a", primary: "#c03a2a", secondary: "#ffffff", accent: "#23232e", s1: ["毒針", 240, "horror"], s2: ["ハサミチョップ", 230, "battle"] });
}
export const BAROMETZ_NAMES = ["バロメッツ", "Barometz"];
export function barometzCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "羊の植物", classId: "monster", elementId: "leaf", subElementId: "lovely", hp: 170, atk: 28, spd: 24, form: "plant", species: "barometz", skin: "#ffe0d0", hair: "#ffffff", primary: "#7ed07e", secondary: "#ffffff", accent: "#ffffff", s1: ["つるのムチ", 230, "wind"], s2: ["羊毛ボール", 200, "lovely"] });
}
export const FRANKENZ_NAMES = ["フランケンズ", "Frankenz"];
export function frankenzCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "縫いぐるみ怪獣", classId: "monster", elementId: "thunder", subElementId: "battle", hp: 180, atk: 31, spd: 21, form: "golem", species: "frankenz", skin: "#ffe0d0", hair: "#3a4a2a", primary: "#3a4a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["フランケンパンチ", 260, "battle"], s2: ["電撃", 240, "thunder"], d2: "電気を放つ遠距離攻撃" });
}
export const COCKATRICE_NAMES = ["コカトリス", "Cockatrice"];
export function cockatriceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "石化の怪鳥", classId: "monster", elementId: "horror", subElementId: "battle", hp: 150, atk: 27, spd: 28, form: "bird", species: "cockatrice", skin: "#ffe0d0", hair: "#d92b3a", primary: "#7ed07e", secondary: "#ffffff", accent: "#d92b3a", s1: ["石化の視線", 250, "horror"], s2: ["くちばし", 210, "battle"], d1: "石化の視線を放つ遠距離攻撃" });
}
export const FERI_NAMES = ["フェーリ", "Feli"];
export function feriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒魔術の少女", classId: "mage", elementId: "dark", subElementId: "horror", hp: 148, atk: 26, spd: 29, form: "humanoid", species: "feri", skin: "#ffe0d0", hair: "#3a2a6e", primary: "#23232e", secondary: "#ffffff", accent: "#b39ddb", s1: ["黒魔術", 250, "dark"], s2: ["ダークマター", 260, "dark"], d2: "暗黒物質を放つ遠距離攻撃" });
}
export const LEMURES_NAMES = ["レムレス", "Lemures"];
export function lemuresCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の貴公子", classId: "monster", elementId: "dark", subElementId: "horror", hp: 152, atk: 27, spd: 28, form: "humanoid", species: "lemures", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#5e2a8a", s1: ["闇のオーラ", 240, "dark"], s2: ["ソウルイート", 230, "horror"] });
}
export const SIG_NAMES = ["シグ", "Sig"];
export function sigCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虫好き少年", classId: "hero", elementId: "wind", subElementId: "battle", hp: 158, atk: 28, spd: 30, form: "humanoid", species: "sig", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["むし取り", 210, "wind"], s2: ["テンションアタック", 240, "battle"] });
}
export const KLUG_NAMES = ["クルーク", "Klug"];
export function klugCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優等生魔導師", classId: "mage", elementId: "faker", subElementId: "light", hp: 142, atk: 26, spd: 27, form: "humanoid", species: "klug", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["魔法の本", 230, "faker"], s2: ["ウラヌス", 250, "light"], d2: "星の力を放つ遠距離攻撃" });
}
export const RAFFINA_NAMES = ["ラフィーナ", "Raffina"];
export function raffinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お嬢様魔導師", classId: "hero", elementId: "battle", subElementId: "light", hp: 162, atk: 29, spd: 28, form: "humanoid", species: "raffina", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f4c92f", s1: ["お嬢様キック", 250, "battle"], s2: ["プリズムボール", 230, "light"], d2: "虹色の玉を放つ遠距離攻撃" });
}
export const YUUPUYO_NAMES = ["ユウ（ぷよぷよ）", "ユウちゃん"];
export function yuupuyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幽霊少女", classId: "monster", elementId: "horror", subElementId: "lovely", hp: 128, atk: 21, spd: 29, form: "ghost", species: "yuupuyo", skin: "#ffe0d0", hair: "#bcd2e8", primary: "#ffffff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["おばけアタック", 200, "horror"], s2: ["ゆうれいダンス", 190, "lovely"] });
}
export const TEE_NAMES = ["ティ", "Tee"];
export function teeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テトリス王者", classId: "hero", elementId: "metal", subElementId: "earth", hp: 138, atk: 24, spd: 31, form: "humanoid", species: "tee", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ブロック落とし", 230, "metal"], s2: ["ハードドロップ", 250, "earth"] });
}
export const EKORO_NAMES = ["エコロ", "Ecoro"];
export function ekoroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎の存在", classId: "monster", elementId: "faker", subElementId: "dark", hp: 172, atk: 30, spd: 29, form: "humanoid", species: "ekoro", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#7ed07e", s1: ["エコロアタック", 250, "faker"], s2: ["ブラックホール", 270, "dark"], d2: "黒い穴で引き込む遠距離攻撃" });
}
export const DARKARURU_NAMES = ["ダークアルル", "Dark Aruru"];
export function darkaruruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の魔導師", classId: "mage", elementId: "dark", subElementId: "flame", hp: 168, atk: 32, spd: 30, form: "humanoid", species: "darkaruru", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ダークファイヤー", 260, "flame"], s2: ["闇のぷよ", 240, "dark"], d1: "黒い炎を放つ遠距離攻撃" });
}
export const POPOI_NAMES = ["ポポイ", "Popoi"];
export function popoiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒猫", classId: "monster", elementId: "battle", subElementId: "lovely", hp: 132, atk: 23, spd: 30, form: "cat", species: "popoi", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ねこパンチ", 220, "battle"], s2: ["毛玉ボール", 200, "lovely"] });
}
export const STRANGEKLUG_NAMES = ["あやしいクルーク", "Strange Klug"];
export function strangeklugCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "本に憑かれた優等生", classId: "mage", elementId: "dark", subElementId: "horror", hp: 160, atk: 29, spd: 28, form: "humanoid", species: "strangeklug", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#3a2a6e", secondary: "#ffffff", accent: "#d92b3a", s1: ["闇の本", 250, "dark"], s2: ["ポゼッション", 240, "horror"] });
}
export const ONIONPUYO_NAMES = ["おにおん", "Onion Pixie"];
export function onionpuyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "玉ねぎの妖精", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 118, atk: 20, spd: 27, form: "plant", species: "onionpuyo", skin: "#ffe0d0", hair: "#7ed07e", primary: "#ffffff", secondary: "#ffffff", accent: "#7ed07e", s1: ["おにおんスライス", 200, "wind"], s2: ["涙目", 170, "lovely"] });
}
export const SUCCUBUS_NAMES = ["サキュバス", "Succubus"];
export function succubusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "誘惑の夢魔", classId: "monster", elementId: "lovely", subElementId: "dark", hp: 156, atk: 28, spd: 29, form: "humanoid", species: "succubus", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#7a1a3a", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ゆうわくの視線", 240, "lovely"], s2: ["ドレインキス", 230, "dark"], d1: "誘惑の視線を送る遠距離攻撃" });
}
