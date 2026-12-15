// @ts-nocheck
// 大型追加バッチ（ゼルダ拡張/ブルアカ/ゼノ/ぷよ再構築/Fate/チ。ほか）
// カードデータ（作品別ファイル。旧 generate.ts L7150-L7628）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 大型追加バッチ（ゼルダ拡張/ブルアカ/ゼノ/ぷよ再構築/Fate/チ。ほか） ---
export const SHEIK_NAMES = ["シーク", "Sheik"];
export function sheikCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影のシーカー族", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 148, atk: 31, spd: 36, form: "humanoid", species: "sheik", skin: "#ffe0d0", hair: "#f6c945", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["影縫いの針", 225, "wind"], s2: ["変化の術", 200, "dark"] });
}
export const DARUK_NAMES = ["ダルケル", "Daruk"];
export function darukCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴロンの英傑", classId: "hero", elementId: "earth", subElementId: "flame", hp: 200, atk: 36, spd: 18, form: "golem", species: "daruk", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#8a5a2a", secondary: "#ffffff", accent: "#8a5a2a", s1: ["ダルケルの拳", 265, "earth"], s2: ["溶岩バウンド", 230, "flame"] });
}
export const REVALI_NAMES = ["リーバル", "Revali"];
export function revaliCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リトの英傑", classId: "hero", elementId: "wind", subElementId: "battle", hp: 152, atk: 32, spd: 37, form: "bird", species: "revali", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["烈風の連射", 240, "wind"], s2: ["アップ気流", 205, "wind"] });
}
export const SIDON_NAMES = ["シド", "Sidon", "シド王子"];
export function sidonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾーラの王子", classId: "hero", elementId: "water", subElementId: "light", hp: 168, atk: 30, spd: 30, form: "humanoid", species: "sidon", skin: "#ffe0d0", hair: "#d94f6a", primary: "#d94f6a", secondary: "#ffffff", accent: "#d94f6a", s1: ["光鱗の三叉槍", 245, "water"], s2: ["癒しの水流", 180, "water"] });
}
export const TEBA_NAMES = ["テバ", "Teba"];
export function tebaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リトの戦士", classId: "hero", elementId: "wind", subElementId: "battle", hp: 155, atk: 29, spd: 33, form: "bird", species: "teba", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["隼の弓", 235, "wind"], s2: ["急降下アタック", 220, "battle"] });
}
export const YUNOBO_NAMES = ["ユン坊", "Yunobo"];
export function yunoboCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "若きゴロン", classId: "hero", elementId: "earth", subElementId: "battle", hp: 178, atk: 30, spd: 20, form: "golem", species: "yunobo", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#8a5a2a", secondary: "#ffffff", accent: "#8a5a2a", s1: ["ユン転がり", 250, "earth"], s2: ["砕岩の大剣", 235, "battle"] });
}
export const RIJU_NAMES = ["ルージュ", "Riju"];
export function rijuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲルドの族長", classId: "hero", elementId: "thunder", subElementId: "earth", hp: 150, atk: 29, spd: 31, form: "humanoid", species: "riju", skin: "#ffe0d0", hair: "#c0272d", primary: "#2e7d4f", secondary: "#ffffff", accent: "#2e7d4f", s1: ["双剣の舞", 230, "battle"], s2: ["砂嵐の雷", 245, "thunder"] });
}
export const PURAH_NAMES = ["プルア", "Purah"];
export function purahCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古代研究所所長", classId: "mage", elementId: "metal", subElementId: "thunder", hp: 138, atk: 26, spd: 28, form: "humanoid", species: "purah", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["シーカーショット", 225, "metal"], s2: ["若返りの秘術", 190, "light"] });
}
export const KOHGA_NAMES = ["コーガ様", "コーガ", "Master Kohga"];
export function kohgaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イーガ団総長", classId: "monster", elementId: "earth", subElementId: "faker", hp: 172, atk: 30, spd: 24, form: "humanoid", species: "kohga", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["巨大岩落とし", 110, "earth"], s2: ["分身バナナ術", 210, "faker"] });
}
export const SARIA_NAMES = ["サリア", "Saria"];
export function sariaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "森の賢者", classId: "mage", elementId: "wind", subElementId: "light", hp: 132, atk: 24, spd: 27, form: "humanoid", species: "saria", skin: "#ffe0d0", hair: "#2e7d4f", primary: "#2e7d4f", secondary: "#ffffff", accent: "#2e7d4f", s1: ["サリアの歌", 215, "wind"], s2: ["森の加護ヒール", 170, "light"] });
}
export const RUTO_NAMES = ["ルト", "Ruto", "ルト姫"];
export function rutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾーラの姫", classId: "mage", elementId: "water", subElementId: "ice", hp: 140, atk: 25, spd: 28, form: "humanoid", species: "ruto", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#5a7fd9", secondary: "#ffffff", accent: "#5a7fd9", s1: ["水の宝玉弾", 225, "water"], s2: ["氷結の雫", 215, "ice"] });
}
export const ARYLL_NAMES = ["アリル", "Aryll"];
export function aryllCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リンクの妹", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 118, atk: 20, spd: 30, form: "humanoid", species: "aryll", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["望遠鏡アタック", 185, "normal"], s2: ["カモメの応援", 160, "lovely"] });
}
export const BOKOBLIN_NAMES = ["ボコブリン", "Bokoblin"];
export function bokoblinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤い魔物", classId: "monster", elementId: "battle", subElementId: "flame", hp: 128, atk: 24, spd: 26, form: "beast", species: "bokoblin", skin: "#ffe0d0", hair: "#c03a2a", primary: "#c03a2a", secondary: "#ffffff", accent: "#c03a2a", s1: ["ボコ棍棒", 210, "battle"], s2: ["焚き火ダンス", 180, "flame"] });
}
export const MOBLIN_NAMES = ["モリブリン", "Moblin"];
export function moblinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨大な魔物", classId: "monster", elementId: "battle", subElementId: "earth", hp: 185, atk: 33, spd: 19, form: "beast", species: "moblin", skin: "#ffe0d0", hair: "#5d4037", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["モリブリン棍棒", 260, "battle"], s2: ["投げ飛ばし", 225, "earth"] });
}
export const LIZALFOS_NAMES = ["リザルフォス", "Lizalfos"];
export function lizalfosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "俊敏な蜥蜴戦士", classId: "monster", elementId: "water", subElementId: "wind", hp: 150, atk: 29, spd: 35, form: "serpent", species: "lizalfos", skin: "#ffe0d0", hair: "#2e7d4f", primary: "#2e7d4f", secondary: "#ffffff", accent: "#2e7d4f", s1: ["ブーメラン斬", 230, "battle"], s2: ["水鉄砲スプラッシュ", 215, "water"] });
}
export const LYNEL_NAMES = ["ライネル", "Lynel"];
export function lynelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の魔物", classId: "monster", elementId: "battle", subElementId: "flame", hp: 198, atk: 37, spd: 30, form: "beast", species: "lynel", skin: "#ffe0d0", hair: "#e8c85a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["獣王の剣", 275, "battle"], s2: ["爆炎ブレス", 250, "flame"] });
}
export const HINOX_NAMES = ["ヒノックス", "Hinox"];
export function hinoxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一つ目の巨人", classId: "monster", elementId: "earth", subElementId: "battle", hp: 196, atk: 34, spd: 16, form: "golem", species: "hinox", skin: "#ffe0d0", hair: "#23232e", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["丸太スイング", 260, "earth"], s2: ["爆弾投げ", 100, "battle"] });
}
export const TALUS_NAMES = ["イワロック", "Stone Talus"];
export function talusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "岩の巨像", classId: "monster", elementId: "earth", subElementId: "metal", hp: 200, atk: 35, spd: 12, form: "golem", species: "talus", skin: "#ffe0d0", hair: "#6b6f7a", primary: "#6b6f7a", secondary: "#ffffff", accent: "#6b6f7a", s1: ["岩石パンチ", 255, "earth"], s2: ["岩落とし", 100, "earth"] });
}
export const GUARDIAN_NAMES = ["ガーディアン", "Guardian"];
export function guardianCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古代の兵器", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 182, atk: 33, spd: 22, form: "robot", species: "guardian", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["古代レーザー", 270, "metal"], s2: ["ロックオンバースト", 240, "thunder"] });
}
export const CHUCHU_NAMES = ["チュチュ", "ChuChu"];
export function chuchuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゼリーの魔物", classId: "monster", elementId: "water", subElementId: "thunder", hp: 105, atk: 18, spd: 24, form: "slime", species: "chuchu", skin: "#ffe0d0", hair: "#3ecf5a", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["ぷるぷる体当たり", 175, "normal"], s2: ["電気ゼリー", 195, "thunder"] });
}
export const BAHOSHINO_NAMES = ["小鳥遊ホシノ", "ホシノ"];
export function bahoshinoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アビドスの盾", classId: "hero", elementId: "battle", subElementId: "earth", hp: 172, atk: 30, spd: 24, form: "humanoid", species: "bahoshino", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["Eye of Horus", 245, "battle"], s2: ["盾の回復ケア", 170, "light"] });
}
export const BANONOMI_NAMES = ["十六夜ノノミ", "ノノミ"];
export function banonomiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アビドスの癒し", classId: "hero", elementId: "lovely", subElementId: "water", hp: 158, atk: 26, spd: 25, form: "humanoid", species: "banonomi", skin: "#ffe0d0", hair: "#bfe8c8", primary: "#7ed07e", secondary: "#ffffff", accent: "#7ed07e", s1: ["リトルマシンガン", 235, "battle"], s2: ["お姉さんの回復", 175, "lovely"] });
}
export const BASERIKA_NAMES = ["黒見セリカ", "セリカ"];
export function baserikaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ツンデレバイト戦士", classId: "hero", elementId: "battle", subElementId: "normal", hp: 142, atk: 26, spd: 30, form: "humanoid", species: "baserika", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["セリカライフル", 230, "battle"], s2: ["バイト根性", 205, "normal"] });
}
export const BAAYANE_NAMES = ["奥空アヤネ", "アヤネ"];
export function baayaneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真面目な参謀", classId: "hero", elementId: "normal", subElementId: "wind", hp: 140, atk: 24, spd: 27, form: "humanoid", species: "baayane", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["サポート射撃", 215, "normal"], s2: ["戦術回復ドローン", 180, "light"] });
}
export const BAHINA_NAMES = ["空崎ヒナ", "ヒナ"];
export function bahinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲヘナの風紀委員長", classId: "hero", elementId: "dark", subElementId: "battle", hp: 168, atk: 33, spd: 28, form: "humanoid", species: "bahina", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["終幕デストロイヤー", 265, "dark"], s2: ["委員長の威圧", 225, "horror"] });
}
export const BAARU_NAMES = ["陸八魔アル", "アル"];
export function baaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "便利屋68社長", classId: "hero", elementId: "faker", subElementId: "battle", hp: 150, atk: 28, spd: 27, form: "humanoid", species: "baaru", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["社長の狙撃", 250, "faker"], s2: ["爆弾プレゼント", 100, "battle"] });
}
export const BAHIFUMI_NAMES = ["阿慈谷ヒフミ", "ヒフミ"];
export function bahifumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トリニティの良心", classId: "hero", elementId: "lovely", subElementId: "light", hp: 146, atk: 25, spd: 26, form: "humanoid", species: "bahifumi", skin: "#ffe0d0", hair: "#e8c898", primary: "#e8c898", secondary: "#ffffff", accent: "#e8c898", s1: ["ペロロ様アタック", 220, "lovely"], s2: ["補習部の回復", 175, "light"] });
}
export const BAYUUKA_NAMES = ["早瀬ユウカ", "ユウカ"];
export function bayuukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミレニアムの会計", classId: "hero", elementId: "metal", subElementId: "normal", hp: 152, atk: 27, spd: 29, form: "humanoid", species: "bayuuka", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#5a7fd9", secondary: "#ffffff", accent: "#5a7fd9", s1: ["計算ずくの連射", 235, "metal"], s2: ["予算オーバー却下", 210, "normal"] });
}
export const BANERU_NAMES = ["美甘ネル", "ネル"];
export function baneruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "C&Cのエージェント", classId: "hero", elementId: "battle", subElementId: "flame", hp: 160, atk: 31, spd: 33, form: "humanoid", species: "baneru", skin: "#ffe0d0", hair: "#e8862a", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["ツインシューター", 245, "battle"], s2: ["メイドの猛攻", 225, "flame"] });
}
export const XENOSHULK_NAMES = ["シュルク", "Shulk"];
export function xenoshulkCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "モナドの継承者", classId: "hero", elementId: "light", subElementId: "metal", hp: 160, atk: 32, spd: 29, form: "humanoid", species: "xenoshulk", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["モナドバスター", 260, "light"], s2: ["未来視カウンター", 235, "metal"] });
}
export const XENOFIORA_NAMES = ["フィオルン", "Fiora"];
export function xenofioraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コロニー9の少女", classId: "hero", elementId: "battle", subElementId: "wind", hp: 148, atk: 28, spd: 31, form: "humanoid", species: "xenofiora", skin: "#ffe0d0", hair: "#f6e3a1", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["双剣乱舞", 240, "battle"], s2: ["ドローン支援", 210, "wind"] });
}
export const XENOREX_NAMES = ["レックス（ゼノブレイド）", "レックス", "Rex"];
export function xenorexCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サルベージャー少年", classId: "hero", elementId: "flame", subElementId: "battle", hp: 152, atk: 29, spd: 28, form: "humanoid", species: "xenorex", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["アンカースラッシュ", 235, "battle"], s2: ["ブレイズエンド", 245, "flame"] });
}
export const XENOPYRA_NAMES = ["ホムラ", "Pyra"];
export function xenopyraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天の聖杯", classId: "mage", elementId: "flame", subElementId: "light", hp: 158, atk: 31, spd: 27, form: "humanoid", species: "xenopyra", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["フレイムノヴァ", 255, "flame"], s2: ["プロミネンスリボルト", 100, "flame"] });
}
export const XENOMITHRA_NAMES = ["ヒカリ", "Mythra"];
export function xenomithraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天の聖杯・光", classId: "mage", elementId: "light", subElementId: "thunder", hp: 158, atk: 32, spd: 30, form: "humanoid", species: "xenomithra", skin: "#ffe0d0", hair: "#f6e3a1", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["レイ・オブ・パニッシュメント", 110, "light"], s2: ["フォトンエッジ", 235, "light"] });
}
export const XENONOAH_NAMES = ["ノア", "Noah"];
export function xenonoahCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "おくりびと", classId: "hero", elementId: "battle", subElementId: "dark", hp: 156, atk: 30, spd: 30, form: "humanoid", species: "xenonoah", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ラッキーフレイム", 245, "battle"], s2: ["おくりの笛", 200, "wind"] });
}
export const XENOMIO_NAMES = ["ミオ", "Mio"];
export function xenomioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月歩の使い手", classId: "hero", elementId: "wind", subElementId: "light", hp: 150, atk: 28, spd: 34, form: "humanoid", species: "xenomio", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["双環の舞", 240, "wind"], s2: ["月光の残影", 220, "light"] });
}
export const XENOFEI_NAMES = ["フェイ・フォン・ウォン", "フェイ", "Fei Fong Wong", "Fei"];
export function xenofeiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ラハンの青年", classId: "hero", elementId: "battle", subElementId: "dark", hp: 166, atk: 32, spd: 29, form: "humanoid", species: "xenofei", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["烈火衝", 250, "battle"], s2: ["イドの覚醒", 270, "dark"] });
}
export const FATESABER_NAMES = ["アルトリア・ペンドラゴン", "セイバー", "Artoria"];
export function fatesaberCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "騎士王", classId: "hero", elementId: "light", subElementId: "battle", hp: 172, atk: 33, spd: 28, form: "humanoid", species: "fatesaber", skin: "#ffe0d0", hair: "#f4c92f", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["約束された勝利の剣", 280, "light"], s2: ["風王結界", 225, "wind"] });
}
export const FATEGILGAMESH_NAMES = ["ギルガメッシュ", "Gilgamesh"];
export function fategilgameshCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "英雄王", classId: "hero", elementId: "light", subElementId: "faker", hp: 176, atk: 34, spd: 26, form: "humanoid", species: "fategilgamesh", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["王の財宝", 110, "light"], s2: ["天地乖離す開闢の星", 290, "dark"] });
}
export const FATEEMIYA_NAMES = ["エミヤ", "アーチャー", "Emiya"];
export function fateemiyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "錬鉄の英霊", classId: "hero", elementId: "battle", subElementId: "metal", hp: 168, atk: 31, spd: 30, form: "humanoid", species: "fateemiya", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["干将・莫耶", 240, "battle"], s2: ["無限の剣製", 110, "metal"] });
}
export const FATERIN_NAMES = ["遠坂凛", "凛", "Rin Tohsaka"];
export function faterinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宝石魔術の継承者", classId: "mage", elementId: "faker", subElementId: "flame", hp: 146, atk: 27, spd: 28, form: "humanoid", species: "faterin", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["宝石魔術", 240, "faker"], s2: ["ガンド", 215, "dark"] });
}
export const FATECU_NAMES = ["クー・フーリン（Fate）", "Fateのクー・フーリン", "FGOのクー・フーリン", "ランサー", "Cu Chulainn"];
export function fatecuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光の御子", classId: "hero", elementId: "battle", subElementId: "wind", hp: 164, atk: 32, spd: 34, form: "humanoid", species: "fatecu", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["刺し穿つ死棘の槍", 265, "battle"], s2: ["避矢の加護", 210, "wind"] });
}
export const FATEJEANNE_NAMES = ["ジャンヌ・ダルク", "Jeanne"];
export function fatejeanneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "救国の聖女", classId: "hero", elementId: "light", subElementId: "lovely", hp: 158, atk: 28, spd: 26, form: "humanoid", species: "fatejeanne", skin: "#ffe0d0", hair: "#f6e3a1", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["聖女の旗", 230, "light"], s2: ["紅蓮の聖女", 270, "flame"] });
}
export const FATESHIROU_NAMES = ["衛宮士郎", "士郎", "Shirou Emiya"];
export function fateshirouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義の味方志望", classId: "hero", elementId: "metal", subElementId: "battle", hp: 150, atk: 27, spd: 29, form: "humanoid", species: "fateshirou", skin: "#ffe0d0", hair: "#c03a2a", primary: "#8a5a3a", secondary: "#ffffff", accent: "#8a5a3a", s1: ["投影魔術", 235, "metal"], s2: ["熾天覆う七つの円環", 200, "light"] });
}
export const FATEMEDEA_NAMES = ["メディア", "Medea"];
export function fatemedeaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "裏切りの魔女", classId: "mage", elementId: "dark", subElementId: "faker", hp: 152, atk: 29, spd: 27, form: "humanoid", species: "fatemedea", skin: "#ffe0d0", hair: "#bcd2e8", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["破戒すべき全ての符", 245, "dark"], s2: ["高速神言", 230, "faker"] });
}
export const CHIRAFAL_NAMES = ["ラファウ", "Rafal"];
export function chirafalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "知を求める少年", classId: "mage", elementId: "light", subElementId: "normal", hp: 138, atk: 25, spd: 27, form: "humanoid", species: "chirafal", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["アストロラーベ", 215, "light"], s2: ["地動説の閃き", 235, "normal"] });
}
export const CHIOCZY_NAMES = ["オクジー", "Oczy"];
export function chioczyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元決闘代理人", classId: "hero", elementId: "battle", subElementId: "dark", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "chioczy", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["決闘代理人の剣", 240, "battle"], s2: ["星空への憧れ", 205, "dark"] });
}
export const CHIBADENI_NAMES = ["バデーニ", "Badeni"];
export function chibadeniCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "異端の修道士", classId: "mage", elementId: "dark", subElementId: "light", hp: 156, atk: 29, spd: 25, form: "humanoid", species: "chibadeni", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["禁書の知識", 245, "dark"], s2: ["観測の眼", 220, "light"] });
}
export const CHIJOLENTA_NAMES = ["ヨレンタ", "Jolenta"];
export function chijolentaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "貴族の令嬢学者", classId: "mage", elementId: "light", subElementId: "wind", hp: 142, atk: 26, spd: 28, form: "humanoid", species: "chijolenta", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#8a5a3a", secondary: "#ffffff", accent: "#8a5a3a", s1: ["手稿の守護", 220, "light"], s2: ["受け継ぐ意志", 235, "wind"] });
}
export const CHIHUBERT_NAMES = ["フベルト", "Hubert"];
export function chihubertCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "異端の学者", classId: "mage", elementId: "dark", subElementId: "horror", hp: 150, atk: 28, spd: 24, form: "humanoid", species: "chihubert", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#3a2a1a", secondary: "#ffffff", accent: "#3a2a1a", s1: ["異端の囁き", 235, "dark"], s2: ["拷問にも屈さない意志", 215, "horror"] });
}
export const CHINOWAK_NAMES = ["ノヴァク", "Nowak"];
export function chinowakCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "異端審問官", classId: "hero", elementId: "dark", subElementId: "battle", hp: 166, atk: 31, spd: 26, form: "humanoid", species: "chinowak", skin: "#ffe0d0", hair: "#3a3f4a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["審問の剣", 250, "dark"], s2: ["信仰の鉄槌", 230, "battle"] });
}
export const THOR_NAMES = ["ソー", "そー", "Thor"];
export function thorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雷神", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 180, atk: 34, spd: 27, form: "humanoid", species: "thor", skin: "#ffe0d0", hair: "#f4c92f", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ムジョルニア", 265, "thunder"], s2: ["雷霆の嵐", 110, "thunder"] });
}
export const STITCH_NAMES = ["スティッチ", "Stitch"];
export function stitchCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "試作品626号", classId: "monster", elementId: "faker", subElementId: "water", hp: 128, atk: 26, spd: 32, form: "beast", species: "stitch", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#5a7fd9", secondary: "#ffffff", accent: "#5a7fd9", s1: ["怪力パンチ", 235, "battle"], s2: ["オハナアタック", 210, "lovely"] });
}
export const KIRYU_NAMES = ["桐生一馬", "Kiryu"];
export function kiryuCard(name: string): GeneratedCard {
  // Upgraded to the 龍が如く batch spec (2026-12-06): SPLR, the
  // guts ability 堂島の龍の根性, an all-target roar, and the
  // generated batch art under the rkkiryu species key.
  return { ...extraFixedCard(name, { epithet: "堂島の龍", classId: "hero", elementId: "battle", subElementId: "brave", hp: 210, atk: 34, spd: 27, form: "humanoid", species: "rkkiryu", skin: "#ffe0d0", hair: "#23232e", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["龍の鉄拳", 280, "battle"], s2: ["龍の咆哮", 105, "battle"], d1: "渾身の鉄拳で敵1体を殴り倒す。", d2: "龍の咆哮と共に衝撃波を放ち、敵全体を攻撃する。", ab: ["堂島の龍の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] }), rarity: "splr" };
}
export const RYU_NAMES = ["リュウ", "Ryu"];
export function ryuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "放浪の格闘家", classId: "hero", elementId: "battle", subElementId: "light", hp: 168, atk: 32, spd: 29, form: "humanoid", species: "ryu", skin: "#ffe0d0", hair: "#23232e", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["波動拳", 240, "battle"], s2: ["昇龍拳", 255, "battle"] });
}
export const CHUNLI_NAMES = ["春麗", "Chun-Li"];
export function chunliCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ICPOの捜査官", classId: "hero", elementId: "battle", subElementId: "wind", hp: 156, atk: 29, spd: 34, form: "humanoid", species: "chunli", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["百裂脚", 245, "battle"], s2: ["気功掌", 225, "wind"] });
}
export const JINKAZAMA_NAMES = ["風間仁", "Jin Kazama"];
export function jinkazamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "デビル因子の継承者", classId: "hero", elementId: "battle", subElementId: "dark", hp: 170, atk: 33, spd: 30, form: "humanoid", species: "jinkazama", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["雷神拳", 255, "battle"], s2: ["デビル化", 265, "dark"] });
}
export const LAMBALL_NAMES = ["ランバール", "Lamball"];
export function lamballCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "綿毛のパル", classId: "monster", elementId: "normal", subElementId: "lovely", hp: 112, atk: 19, spd: 22, form: "beast", species: "lamball", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["ふわふわ体当たり", 180, "normal"], s2: ["綿毛ロール", 195, "normal"] });
}
export const CHILLET_NAMES = ["オコチョ", "Chillet"];
export function chilletCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷鱗のパル", classId: "monster", elementId: "ice", subElementId: "dragon", hp: 136, atk: 24, spd: 31, form: "beast", species: "chillet", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["アイスミサイル", 225, "ice"], s2: ["ドラゴンバースト", 215, "dragon"] });
}
export const ANUBISPAL_NAMES = ["アヌビス", "Anubis"];
export function anubispalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "砂漠の守護者", classId: "monster", elementId: "earth", subElementId: "dark", hp: 168, atk: 31, spd: 28, form: "humanoid", species: "anubispal", skin: "#ffe0d0", hair: "#23232e", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["大地の裁き", 250, "earth"], s2: ["砂塵の渦", 100, "earth"] });
}
export const CUREBLACK_NAMES = ["キュアブラック", "美墨なぎさ"];
export function cureblackCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ふたりはプリキュア", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 152, atk: 30, spd: 30, form: "humanoid", species: "cureblack", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["マーブルスクリュー", 110, "lovely"], s2: ["プリキュアパンチ", 235, "battle"] });
}
export const CUREWHITE_NAMES = ["キュアホワイト", "雪城ほのか"];
export function curewhiteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ふたりはプリキュア", classId: "hero", elementId: "lovely", subElementId: "light", hp: 148, atk: 27, spd: 28, form: "humanoid", species: "curewhite", skin: "#ffe0d0", hair: "#2a3a6e", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["マーブルスクリュー", 110, "lovely"], s2: ["知性の光", 220, "light"] });
}
export const CUREBLOSSOM_NAMES = ["キュアブロッサム", "花咲つぼみ"];
export function cureblossomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハートキャッチプリキュア", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 146, atk: 27, spd: 29, form: "humanoid", species: "cureblossom", skin: "#ffe0d0", hair: "#f49ac1", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["ブロッサムシャワー", 100, "lovely"], s2: ["花びらアタック", 215, "wind"] });
}
export const RIDERICHIGO_NAMES = ["仮面ライダー1号", "本郷猛"];
export function riderichigoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最初の仮面ライダー", classId: "hero", elementId: "battle", subElementId: "wind", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "riderichigo", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d4f", secondary: "#ffffff", accent: "#2e7d4f", s1: ["ライダーキック", 260, "battle"], s2: ["ライダーパンチ", 235, "battle"] });
}
export const RIDERKUUGA_NAMES = ["仮面ライダークウガ", "五代雄介"];
export function riderkuugaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "笑顔を守る戦士", classId: "hero", elementId: "battle", subElementId: "flame", hp: 166, atk: 31, spd: 29, form: "humanoid", species: "riderkuuga", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["マイティキック", 250, "battle"], s2: ["超変身", 240, "flame"] });
}
export const SHADOWMOON_NAMES = ["シャドームーン", "Shadow Moon"];
export function shadowmoonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "世紀王の影", classId: "monster", elementId: "dark", subElementId: "metal", hp: 172, atk: 33, spd: 28, form: "humanoid", species: "shadowmoon", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["サタンサーベル", 260, "dark"], s2: ["シャドーフラッシュ", 235, "metal"] });
}
export const AKARANGER_NAMES = ["アカレンジャー", "Akarenger"];
export function akarangerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "秘密戦隊のリーダー", classId: "hero", elementId: "battle", subElementId: "flame", hp: 164, atk: 30, spd: 29, form: "humanoid", species: "akaranger", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["レッドビュート", 240, "battle"], s2: ["エンドボール", 110, "flame"] });
}
export const GOKAIRED_NAMES = ["ゴーカイレッド", "キャプテン・マーベラス"];
export function gokairedCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海賊戦隊船長", classId: "hero", elementId: "battle", subElementId: "faker", hp: 162, atk: 30, spd: 31, form: "humanoid", species: "gokaired", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ゴーカイサーベル", 245, "battle"], s2: ["ファイナルウェーブ", 110, "battle"] });
}
export const OSOMATSU_NAMES = ["おそ松", "松野おそ松"];
export function osomatsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "六つ子の長男", classId: "hero", elementId: "faker", subElementId: "normal", hp: 144, atk: 24, spd: 27, form: "humanoid", species: "osomatsu", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["長男パンチ", 215, "normal"], s2: ["パチンコ玉乱射", 205, "faker"] });
}
export const BAKABONPAPA_NAMES = ["バカボンのパパ"];
export function bakabonpapaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才バカボンの父", classId: "hero", elementId: "faker", subElementId: "normal", hp: 150, atk: 25, spd: 26, form: "humanoid", species: "bakabonpapa", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["これでいいのだ", 230, "faker"], s2: ["バカボン一家の日常", 200, "normal"] });
}
export const SHINCHAN_NAMES = ["しんのすけ", "野原しんのすけ"];
export function shinchanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "嵐を呼ぶ園児", classId: "hero", elementId: "faker", subElementId: "lovely", hp: 118, atk: 20, spd: 30, form: "humanoid", species: "shinchan", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ケツだけ星人", 210, "faker"], s2: ["アクション仮面ごっこ", 200, "battle"] });
}
export const BOCCHI_NAMES = ["後藤ひとり", "ぼっちちゃん"];
export function bocchiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "結束バンドのギター", classId: "hero", elementId: "faker", subElementId: "dark", hp: 136, atk: 23, spd: 25, form: "humanoid", species: "bocchi", skin: "#ffe0d0", hair: "#f49ac1", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["ギターヒーロー", 225, "metal"], s2: ["陰キャの本気", 215, "dark"] });
}
export const LIKO_NAMES = ["リコ（ポケモン）", "リコ", "Liko"];
export function likoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ペンダントの少女", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 140, atk: 24, spd: 28, form: "humanoid", species: "liko", skin: "#ffe0d0", hair: "#2a4d5e", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["ニャオハと一緒", 220, "wind"], s2: ["テラパゴスの輝き", 240, "light"] });
}
export const SANGO_NAMES = ["サンゴ", "Coral"];
export function sangoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エクスプローラーズ", classId: "hero", elementId: "faker", subElementId: "ice", hp: 144, atk: 25, spd: 29, form: "humanoid", species: "sango", skin: "#ffe0d0", hair: "#f49ac1", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["オニゴーリの吹雪", 235, "ice"], s2: ["かわいいは正義", 205, "lovely"] });
}
export const NOBITA_NAMES = ["野比のび太", "のび太"];
export function nobitaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダメ少年の代表", classId: "hero", elementId: "normal", subElementId: "faker", hp: 120, atk: 18, spd: 24, form: "humanoid", species: "nobita", skin: "#ffe0d0", hair: "#23232e", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["射撃の天才", 225, "normal"], s2: ["昼寝", 150, "normal"] });
}
export const ATOM_NAMES = ["アトム", "Astro Boy"];
export function atomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十万馬力の少年", classId: "hero", elementId: "metal", subElementId: "light", hp: 142, atk: 28, spd: 33, form: "robot", species: "atom", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["十万馬力パンチ", 245, "metal"], s2: ["マシン・ガン", 100, "metal"] });
}
export const ANPANMAN_NAMES = ["アンパンマン", "Anpanman"];
export function anpanmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "愛と勇気のヒーロー", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 156, atk: 29, spd: 28, form: "humanoid", species: "anpanman", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["アンパンチ", 250, "battle"], s2: ["顔を食べさせる", 180, "lovely"] });
}
export const BAIKINMAN_NAMES = ["ばいきんまん", "Baikinman"];
export function baikinmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バイキン星の悪役", classId: "monster", elementId: "dark", subElementId: "faker", hp: 150, atk: 27, spd: 29, form: "humanoid", species: "baikinman", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["バイキンパンチ", 235, "dark"], s2: ["メカ発明", 225, "metal"] });
}
export const TANJIRO_NAMES = ["竈門炭治郎", "炭治郎"];
export function tanjiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼殺隊の剣士", classId: "hero", elementId: "water", subElementId: "battle", hp: 158, atk: 30, spd: 29, form: "humanoid", species: "tanjiro", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#2e7d4f", secondary: "#ffffff", accent: "#2e7d4f", s1: ["水の呼吸・壱ノ型", 245, "water"], s2: ["ヒノカミ神楽", 260, "flame"] });
}
export const KASUGAIGARASU_NAMES = ["鎹鴉"];
export function kasugaigarasuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼殺隊の伝令", classId: "monster", elementId: "dark", subElementId: "wind", hp: 100, atk: 16, spd: 34, form: "bird", species: "kasugaigarasu", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["伝令の大声", 180, "dark"], s2: ["急降下つつき", 190, "wind"] });
}
export const HATSUNEMIKU_NAMES = ["初音ミク", "Hatsune Miku"];
export function hatsunemikuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "電子の歌姫", classId: "hero", elementId: "thunder", subElementId: "lovely", hp: 144, atk: 26, spd: 32, form: "humanoid", species: "hatsunemiku", skin: "#ffe0d0", hair: "#5ad2c8", primary: "#5ad2c8", secondary: "#ffffff", accent: "#5ad2c8", s1: ["ミクミクビーム", 240, "thunder"], s2: ["ワールドイズマイン", 100, "lovely"] });
}
export const NEWT_NAMES = ["ニュート・スキャマンダー", "Newt"];
export function newtCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法生物学者", classId: "mage", elementId: "wind", subElementId: "earth", hp: 148, atk: 25, spd: 27, form: "humanoid", species: "newt", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["ニフラーのお宝探し", 215, "faker"], s2: ["トランクの仲間たち", 100, "earth"] });
}
export const GANYU_NAMES = ["甘雨", "かんう", "Ganyu"];
export function ganyuCard(name: string): GeneratedCard {
  // Fixed SP per the player's spec (2026-12-10):
  // アイス単体, HP 340, atk 40, spd 38. Ability
  // 唯此一心: a 霜華の矢 fired right after another
  // 霜華の矢 hits 1.2x harder (battle.tsx
  // ganyuFrostLift / ganyuBloomOnHit). Skill 1
  // 霜華の矢 (far/single/ice/165; on hit, a frost
  // bloom deals a power-90 ice hit to every foe —
  // ganyuBloomOnHit), skill 2 降衆天華 (far/all/
  // ice/130, 20% freeze — STATUS_ON_HIT).
  return extraFixedCard(name, { epithet: "月海亭の秘書", classId: "ranger", elementId: "ice", subElementId: null, hp: 340, atk: 40, spd: 38, form: "humanoid", species: "ganyu", skin: "#ffe8e0", hair: "#7cc7ff", primary: "#e8ecf2", secondary: "#1a1a22", accent: "#d92b3a", s1: ["霜華の矢", 165, "ice"], d1: "霜華の矢で敵1体を遠距離から射る。命中後、氷の花が咲き、相手全体に追加で威力90のダメージを与える。", s2: ["降衆天華", 130, "ice"], d2: "空から氷の欠片を降らせ、相手全体を遠距離から攻撃する。20%の確率で相手を凍結状態にする。", ab: ["唯此一心", "霜華の矢を使用した次の霜華の矢は、威力が1.2倍になる。"] });
}
export const PAIMON_NAMES = ["パイモン", "Paimon"];
export function paimonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "非常食", classId: "mage", elementId: "light", subElementId: "wind", hp: 108, atk: 17, spd: 26, form: "humanoid", species: "paimon", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["パイモンアタック", 175, "light"], s2: ["案内人の知識", 195, "wind"] });
}
export const KAFKA_NAMES = ["カフカ（崩壊スターレイル）", "カフカ", "Kafka"];
export function kafkaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星核ハンター", classId: "mage", elementId: "thunder", subElementId: "dark", hp: 156, atk: 29, spd: 30, form: "humanoid", species: "kafka", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["言霊の糸", 245, "thunder"], s2: ["糸繰りの処刑", 235, "dark"] });
}
export const MONIKA_NAMES = ["モニカ", "Monika"];
export function monikaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "文芸部部長", classId: "mage", elementId: "faker", subElementId: "dark", hp: 146, atk: 26, spd: 28, form: "humanoid", species: "monika", skin: "#ffe0d0", hair: "#c98a5a", primary: "#e8b48c", secondary: "#ffffff", accent: "#e8b48c", s1: ["詩の改変", 240, "faker"], s2: ["ファイル削除", 255, "dark"] });
}
export const SAYORI_NAMES = ["サヨリ", "Sayori"];
export function sayoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幼なじみの副部長", classId: "hero", elementId: "lovely", subElementId: "light", hp: 142, atk: 24, spd: 27, form: "humanoid", species: "sayori", skin: "#ffe0d0", hair: "#e8862a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["元気いっぱい", 215, "lovely"], s2: ["朝の目覚まし", 195, "light"] });
}
export const NATSUKIDDLC_NAMES = ["ナツキ", "Natsuki"];
export function natsukiddlcCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "文芸部の最年少", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 134, atk: 23, spd: 30, form: "humanoid", species: "natsukiddlc", skin: "#ffe0d0", hair: "#f49ac1", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["マンガ棚アタック", 215, "lovely"], s2: ["ツンデレパンチ", 220, "battle"] });
}
export const YURIDDLC_NAMES = ["ユリ", "Yuri"];
export function yuriddlcCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "文学少女", classId: "mage", elementId: "dark", subElementId: "horror", hp: 148, atk: 25, spd: 26, form: "humanoid", species: "yuriddlc", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["ホラー小説の世界", 235, "horror"], s2: ["紅茶の香り", 195, "dark"] });
}
export const SANS_NAMES = ["サンズ", "Sans"];
export function sansCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怠け者の骨", classId: "monster", elementId: "dark", subElementId: "battle", hp: 130, atk: 30, spd: 35, form: "humanoid", species: "sans", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5a7fd9", secondary: "#ffffff", accent: "#5a7fd9", s1: ["骨攻撃", 100, "battle"], s2: ["ガスターブラスター", 265, "dark"] });
}
export const PAPYRUS_NAMES = ["パピルス", "Papyrus"];
export function papyrusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "偉大なる骨戦士", classId: "monster", elementId: "battle", subElementId: "ice", hp: 150, atk: 26, spd: 28, form: "humanoid", species: "papyrus", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["骨の罠", 230, "battle"], s2: ["青攻撃", 215, "ice"] });
}
export const CAIM_NAMES = ["カイム", "Caim"];
export function caimCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "契約の剣士", classId: "hero", elementId: "battle", subElementId: "dragon", hp: 170, atk: 33, spd: 27, form: "humanoid", species: "caim", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["契約の剣", 255, "battle"], s2: ["竜の咆哮", 110, "dragon"] });
}
export const JILL_NAMES = ["ジル・バレンタイン", "Jill"];
export function jillCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "S.T.A.R.S.隊員", classId: "hero", elementId: "battle", subElementId: "metal", hp: 156, atk: 29, spd: 30, form: "humanoid", species: "jill", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["サムライエッジ", 240, "battle"], s2: ["グレネードランチャー", 250, "flame"] });
}
export const TYRANT_NAMES = ["タイラント", "Tyrant"];
export function tyrantCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "究極の生物兵器", classId: "monster", elementId: "dark", subElementId: "battle", hp: 196, atk: 36, spd: 20, form: "golem", species: "tyrant", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["鉤爪の一閃", 270, "dark"], s2: ["暴走突進", 250, "battle"] });
}
export const MONOKUMA_NAMES = ["モノクマ", "Monokuma"];
export function monokumaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "希望ヶ峰学園学園長", classId: "monster", elementId: "faker", subElementId: "dark", hp: 140, atk: 26, spd: 29, form: "beast", species: "monokuma", skin: "#ffe0d0", hair: "#23232e", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["おしおき", 110, "faker"], s2: ["絶望の宣告", 235, "dark"] });
}
export const NAEGI_NAMES = ["苗木誠", "Naegi"];
export function naegiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "超高校級の幸運", classId: "hero", elementId: "normal", subElementId: "light", hp: 144, atk: 24, spd: 28, form: "humanoid", species: "naegi", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["論破", 245, "normal"], s2: ["希望の言霊", 220, "light"] });
}
export const SUDA_NAMES = ["須田恭也", "Suda"];
export function sudaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "羽生蛇村の教師", classId: "hero", elementId: "horror", subElementId: "dark", hp: 150, atk: 25, spd: 25, form: "humanoid", species: "suda", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["視界ジャック", 230, "horror"], s2: ["懐中電灯", 200, "light"] });
}
export const KAMAITORU_NAMES = ["透", "Toru"];
export function kamaitoruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ペンションの客", classId: "hero", elementId: "ice", subElementId: "normal", hp: 146, atk: 24, spd: 26, form: "humanoid", species: "kamaitoru", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["吹雪の推理", 220, "ice"], s2: ["ランタンの灯り", 195, "normal"] });
}
export const BASILOMORI_NAMES = ["バジル", "Basil"];
export function basilomoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花の少年", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 138, atk: 22, spd: 27, form: "humanoid", species: "basilomori", skin: "#ffe0d0", hair: "#bfe8c8", primary: "#7ed07e", secondary: "#ffffff", accent: "#7ed07e", s1: ["園芸ばさみ", 210, "wind"], s2: ["花冠の回復", 175, "lovely"] });
}
export const SHIROGANE_NAMES = ["白銀武", "武"];
export function shiroganeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "衛士候補生", classId: "hero", elementId: "metal", subElementId: "battle", hp: 158, atk: 29, spd: 29, form: "humanoid", species: "shirogane", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["戦術機格闘", 245, "metal"], s2: ["世界を救う意志", 255, "battle"] });
}
export const KERORO_NAMES = ["ケロロ軍曹", "ケロロ"];
export function keroroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケロン軍軍曹", classId: "hero", elementId: "faker", subElementId: "wind", hp: 126, atk: 22, spd: 30, form: "beast", species: "keroro", skin: "#ffe0d0", hair: "#3ecf5a", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["ガンプラアタック", 215, "faker"], s2: ["ケロン軍の侵略", 205, "wind"] });
}
export const GIRORO_NAMES = ["ギロロ伍長", "ギロロ"];
export function giroroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケロン軍伍長", classId: "hero", elementId: "battle", subElementId: "flame", hp: 140, atk: 27, spd: 28, form: "beast", species: "giroro", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ビームライフル", 240, "battle"], s2: ["戦場の焚き火", 200, "flame"] });
}
export const ANLUCIA_NAMES = ["アンルシア", "勇者姫アンルシア", "Anlucia"];
export function anluciaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グランゼドーラの勇者姫", classId: "hero", elementId: "brave", subElementId: "thunder", hp: 340, atk: 40, spd: 30, form: "humanoid", species: "anlucia", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ギガデイン", 270, "thunder"], s2: ["ベホイミ", 150, "light"], d1: "巨大な雷で敵1体を遠距離から撃つ。クールタイム3。", d2: "回復の光で味方1体のHPを150回復する。", ab: ["勇者の覚醒", "戦闘開始時、自分のこうげき段階が1上がる。HPが最大HPの1/2以下になると覚醒し、エレキタイプのわざの威力が1.2倍になる。"] });
}
export const HYUZA_NAMES = ["ヒューザ", "Hyuza"];
export function hyuzaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "放浪の剣士", classId: "hero", elementId: "battle", subElementId: "dark", hp: 162, atk: 31, spd: 30, form: "humanoid", species: "hyuza", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["大剣一閃", 255, "battle"], s2: ["クールな斬撃", 230, "dark"] });
}
export const ESTELLA_NAMES = ["エステラ", "Estella"];
export function estellaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜族の巫女", classId: "mage", elementId: "dragon", subElementId: "light", hp: 150, atk: 27, spd: 27, form: "humanoid", species: "estella", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["竜の祈り", 240, "dragon"], s2: ["天空の回復ヒール", 180, "light"] });
}
export const YOROI_NAMES = ["鎧さん", "ヨロイさん"];
export function yoroiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ちいかわ世界の鎧", classId: "hero", elementId: "metal", subElementId: "normal", hp: 130, atk: 22, spd: 22, form: "humanoid", species: "yoroi", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["鎧の剣", 205, "metal"], s2: ["草むしり検定応援", 180, "normal"] });
}
export const ANOKO_NAMES = ["あのこ", "Anoko"];
export function anokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎のキメラ", classId: "monster", elementId: "horror", subElementId: "dark", hp: 124, atk: 21, spd: 26, form: "beast", species: "anoko", skin: "#ffe0d0", hair: "#8a7a5a", primary: "#8a7a5a", secondary: "#ffffff", accent: "#8a7a5a", s1: ["キメラの爪", 205, "horror"], s2: ["森の気配", 195, "dark"] });
}
export const ODE_NAMES = ["オデ", "Ode"];
export function odeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大きな鬼", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 170, atk: 28, spd: 18, form: "golem", species: "ode", skin: "#ffe0d0", hair: "#8a9aab", primary: "#8a9aab", secondary: "#ffffff", accent: "#8a9aab", s1: ["オデパンチ", 240, "earth"], s2: ["大きな体当たり", 225, "earth"] });
}
export const NYANKO_NAMES = ["ネコ", "にゃんこ"];
export function nyankoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "にゃんこ軍団の基本", classId: "monster", elementId: "normal", subElementId: "battle", hp: 120, atk: 20, spd: 26, form: "cat", species: "nyanko", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["にゃんこパンチ", 200, "normal"], s2: ["大戦争突撃", 100, "battle"] });
}
export const TANKNEKO_NAMES = ["タンクネコ", "たんくねこ", "タンクネコ（にゃんこ大戦争）"];
export function tanknekoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "壁役にゃんこ", classId: "monster", elementId: "normal", subElementId: "earth", hp: 180, atk: 22, spd: 16, form: "cat", species: "tankneko", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["壁の意地", 195, "earth"], s2: ["体当たりブロック", 185, "normal"] });
}
export const OOETAKAYUKI_NAMES = ["おおえのたかゆき", "大江の孝之"];
export function ooetakayukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人気ゲーム配信者", classId: "hero", elementId: "normal", subElementId: "light", hp: 150, atk: 25, spd: 27, form: "humanoid", species: "ooetakayuki", skin: "#ffe0d0", hair: "#23232e", primary: "#3a6bd9", secondary: "#ffffff", accent: "#3a6bd9", s1: ["実況リアクション", 228, "normal"], s2: ["同時接続アタック", 78, "light"] });
}
export const KATOJUN_NAMES = ["加藤純一", "うんこちゃん"];
export function katojunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の男", classId: "hero", elementId: "battle", subElementId: "flame", hp: 158, atk: 28, spd: 26, form: "humanoid", species: "katojun", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["絶叫シャウト", 238, "battle"], s2: ["視聴者の大声援", 76, "lovely"] });
}
export const KIYO_NAMES = ["キヨ", "キヨ.", "キヨ。", "きよ"];
export function kiyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最終兵器実況者", classId: "hero", elementId: "horror", subElementId: "dark", hp: 152, atk: 26, spd: 29, form: "humanoid", species: "kiyo", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["ホラー実況", 232, "horror"], s2: ["最終兵器", 248, "battle"] });
}
export const SHINEHARU_NAMES = ["青天国春", "ナバタメハル"];
export function shineharuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "TiNgSのリーダー", classId: "hero", elementId: "lovely", subElementId: "light", hp: 144, atk: 24, spd: 28, form: "humanoid", species: "shineharu", skin: "#ffe0d0", hair: "#4a2a3a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["シャインポスト", 242, "light"], s2: ["全力ステージ", 78, "lovely"] });
}
export const SHINEKYOKA_NAMES = ["玉城杏夏", "タマキキョウカ"];
export function shinekyokaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "TiNgSの元気印", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 140, atk: 23, spd: 30, form: "humanoid", species: "shinekyoka", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["笑顔のステージ", 226, "lovely"], s2: ["ダンスアタック", 216, "battle"] });
}
export const TITANNEKO_NAMES = ["巨神ネコ", "きょしんねこ", "巨神ネコ（にゃんこ大戦争）"];
export function titannekoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説の巨神", classId: "monster", elementId: "battle", subElementId: "earth", hp: 198, atk: 35, spd: 17, form: "golem", species: "titanneko", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["巨神のパンチ", 270, "battle"], s2: ["大地揺らし", 110, "earth"] });
}
