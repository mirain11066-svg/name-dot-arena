// @ts-nocheck
// バッチ36: ブルアカ残り13枚＋第五人格7枚
// カードデータ（作品別ファイル。旧 generate.ts L13694-L13800）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ36: ブルアカ残り13枚＋第五人格7枚 ----
// 小鳥遊ホシノ・黒見セリカ・十六夜ノノミ・奥空アヤネ・
// 陸八魔アル・空崎ヒナ・阿慈谷ヒフミは既存のため無視し、
// 第五人格（幸運児〜冒険家）を繰り上げて新規20枚。
// ハルカ・イオリ・アズサ・ミカの裸名は他作品カードと衝突
// するため登録せず、フルネーム＋ふりがな・フリガナで召喚。
// 砂狼シロコ・浅黄ムツキ・伊草ハルカは絵が生成できず未生成
// （通常スプライト表示）、他17枚は生成ドット絵（背景あり・
// 顔可視）を sprite.tsx FULL_CARD_ART に所有。
export const BASHIROKO_NAMES = ["砂狼シロコ", "すなおおかみしろこ", "スナオオカミシロコ", "シロコ", "しろこ", "Shiroko"];
export function baShirokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アビドスの狼", classId: "hero", elementId: "battle", subElementId: "wind", hp: 262, atk: 35, spd: 38, form: "humanoid", species: "bashiroko", skin: "#ffe0d0", hair: "#b8bcc8", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ドローン支援射撃", 228, "battle"], d1: "ドローンの支援射撃で敵1体を遠距離から撃つ。25%の確率で相手を恐怖状態にする。", s2: ["砂嵐の掃射", 164, "wind"], d2: "砂嵐の中の掃射で敵全体を遠距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["シロコの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const BAKAYOKO_NAMES = ["鬼方カヨコ", "おにかたかよこ", "オニカタカヨコ", "カヨコ", "かよこ", "Kayoko"];
export function baKayokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷静な便利屋", classId: "hero", elementId: "dark", subElementId: "faker", hp: 254, atk: 33, spd: 34, form: "humanoid", species: "bakayoko", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["カヨコの威圧射撃", 218, "dark"], d1: "威圧感のある射撃で敵1体を遠距離から撃つ。25%の確率で相手を恐怖状態にする。", s2: ["便利屋の号令", 0, "faker"], d2: "便利屋の号令で味方全体のこうげきを1段階アップさせる。", ab: ["カヨコの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const BAMUTSUKI_NAMES = ["浅黄ムツキ", "あさぎむつき", "アサギムツキ", "ムツキ", "むつき", "Mutsuki"];
export function baMutsukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小悪魔な爆弾魔", classId: "hero", elementId: "flame", subElementId: "creepy", hp: 248, atk: 34, spd: 36, form: "humanoid", species: "bamutsuki", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#5e2a8a", accent: "#f06292", s1: ["ムツキの爆弾袋", 176, "flame"], d1: "爆弾袋を投げて敵全体を遠距離から吹き飛ばす。20%の確率で相手を火傷状態にする。", s2: ["いたずら掃射", 222, "creepy"], d2: "いたずら掃射で敵1体を遠距離から撃つ。25%の確率で相手を興奮状態にする。", ab: ["ムツキの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。"] });
}
export const BAHARUKA_NAMES = ["伊草ハルカ", "いぐさはるか", "イグサハルカ", "Haruka Igusa"];
export function baHarukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "便利屋の新人", classId: "hero", elementId: "dark", subElementId: "battle", hp: 258, atk: 36, spd: 27, form: "humanoid", species: "baharuka", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#23232e", secondary: "#ffffff", accent: "#b39ddb", s1: ["ハルカの散弾", 238, "battle"], d1: "散弾で敵1体を近距離から撃つ。25%の確率で相手を恐怖状態にする。", s2: ["アル様への忠誠", 0, "lovely"], d2: "アル様への忠誠で味方全体のこうげきを1段階アップさせる。", ab: ["ハルカの執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const BAAKO_NAMES = ["天雨アコ", "あまうあこ", "アマウアコ", "アコ", "あこ", "Ako"];
export function baAkoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風紀委員会の行政官", classId: "hero", elementId: "psycho", subElementId: "dark", hp: 252, atk: 31, spd: 33, form: "humanoid", species: "baako", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#23232e", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["アコの情報撹乱", 206, "psycho"], d1: "情報撹乱で敵1体を遠距離から惑わす。25%の確率で相手を混乱状態にする。", s2: ["行政官の号令", 0, "dark"], d2: "行政官の号令で味方全体のこうげきを1段階アップさせる。", ab: ["アコの采配", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const BAIORI_NAMES = ["銀鏡イオリ", "しろみいおり", "シロミイオリ", "Iori Shiromi"];
export function baIoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風紀委員会の突撃隊長", classId: "hero", elementId: "flame", subElementId: "battle", hp: 260, atk: 37, spd: 35, form: "humanoid", species: "baiori", skin: "#c98a5a", hair: "#e8e8f0", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["イオリの狙撃", 246, "flame"], d1: "狙撃で敵1体を遠距離から撃ち抜く。25%の確率で相手を火傷状態にする。", s2: ["突撃掃射", 168, "battle"], d2: "突撃掃射で敵全体を遠距離から薙ぐ。20%の確率で相手を恐怖状態にする。", ab: ["イオリの先手", "常に先手で攻撃する。"] });
}
export const BACHINATSU_NAMES = ["火宮チナツ", "ひのみやちなつ", "ヒノミヤチナツ", "チナツ", "ちなつ", "Chinatsu"];
export function baChinatsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風紀委員会の救護担当", classId: "priest", elementId: "lovely", subElementId: "light", hp: 250, atk: 29, spd: 31, form: "humanoid", species: "bachinatsu", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["チナツの救護", 186, "lovely"], d1: "味方1体のHPを回復する。", s2: ["救護の射撃", 198, "light"], d2: "援護射撃で敵1体を遠距離から撃つ。", ab: ["チナツの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const BAAZUSA_NAMES = ["白洲アズサ", "しらすあずさ", "シラスアズサ", "Azusa Shirasu"];
export function baAzusaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "補習授業部の転校生", classId: "hero", elementId: "ice", subElementId: "brave", hp: 264, atk: 36, spd: 34, form: "humanoid", species: "baazusa", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7cc7ff", s1: ["アズサの精密射撃", 234, "ice"], d1: "精密射撃で敵1体を遠距離から撃つ。25%の確率で相手を凍結状態にする。", s2: ["氷の掃射", 158, "ice"], d2: "氷の掃射で敵全体を遠距離から薙ぐ。20%の確率で相手を凍結状態にする。", ab: ["アズサの急所", "クリティカル率が30%になる。"] });
}
export const BAKOHARU_NAMES = ["下江コハル", "しもえこはる", "シモエコハル", "コハル", "こはる", "Koharu"];
export function baKoharuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義実現委員会の見習い", classId: "hero", elementId: "light", subElementId: "lovely", hp: 246, atk: 32, spd: 36, form: "humanoid", species: "bakoharu", skin: "#ffe0d0", hair: "#f2a0c0", primary: "#ffffff", secondary: "#2a4d9b", accent: "#f06292", s1: ["コハルの狙撃", 226, "light"], d1: "狙撃で敵1体を遠距離から撃つ。25%の確率で相手を興奮状態にする。", s2: ["正義の声援", 172, "lovely"], d2: "正義の声援で味方全体のHPを回復する。", ab: ["コハルの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const BAHANAKO_NAMES = ["浦和ハナコ", "うらわはなこ", "ウラワハナコ", "ハナコ", "はなこ", "Hanako"];
export function baHanakoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "補習授業部の優等生", classId: "hero", elementId: "water", subElementId: "lovely", hp: 256, atk: 33, spd: 30, form: "humanoid", species: "bahanako", skin: "#ffe0d0", hair: "#f2a0c0", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7cc7ff", s1: ["ハナコの掃射", 214, "water"], d1: "掃射で敵1体を遠距離から撃つ。", s2: ["優等生の手当て", 192, "lovely"], d2: "味方1体のHPを回復する。", ab: ["ハナコの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const BAUUI_NAMES = ["古関ウイ", "こせきうい", "コセキウイ", "ウイ", "うい", "Ui"];
export function baUiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "図書委員会の司書", classId: "mage", elementId: "psycho", subElementId: "normal", hp: 248, atk: 30, spd: 29, form: "humanoid", species: "bauui", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a4d9b", accent: "#b39ddb", s1: ["ウイの知識の圧", 202, "psycho"], d1: "知識の圧で敵1体を遠距離から惑わす。25%の確率で相手を混乱状態にする。", s2: ["古書の朗読", 0, "normal"], d2: "古書の朗読で味方全体のこうげきを1段階アップさせる。", ab: ["ウイの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const BAMIKA_NAMES = ["聖園ミカ", "みそのみか", "ミソノミカ", "Mika Misono"];
export function baMikaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ティーパーティーの天使", classId: "hero", elementId: "light", subElementId: "lovely", hp: 272, atk: 38, spd: 37, form: "humanoid", species: "bamika", skin: "#ffe0d0", hair: "#f2a0c0", primary: "#ffffff", secondary: "#f6e3c0", accent: "#f4c92f", s1: ["ミカの星の掃射", 252, "light"], d1: "星の掃射で敵1体を遠距離から撃つ。25%の確率で相手を興奮状態にする。", s2: ["ティーパーティーの号令", 0, "lovely"], d2: "ティーパーティーの号令で味方全体のこうげきを1段階アップさせる。", ab: ["ミカの星の守り", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const BATSURUGI_NAMES = ["剣先ツルギ", "けんざきつるぎ", "ケンザキツルギ", "ツルギ", "つるぎ", "Tsurugi"];
export function baTsurugiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義実現委員会の委員長", classId: "hero", elementId: "battle", subElementId: "dark", hp: 268, atk: 39, spd: 40, form: "humanoid", species: "batsurugi", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["ツルギの散弾乱射", 244, "battle"], d1: "散弾乱射で敵1体を近距離から撃つ。25%の確率で相手を恐怖状態にする。", s2: ["委員長の咆哮", 162, "dark"], d2: "委員長の咆哮で敵全体を遠距離からすくませる。20%の確率で相手を恐怖状態にする。", ab: ["ツルギの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const IDVLUCKY_NAMES = ["幸運児", "こううんじ", "コウウンジ", "幸運児（第五人格）", "ラッキーガイ", "らっきーがい"];
export function idvLuckyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幸運な青年", classId: "hero", elementId: "normal", subElementId: "faker", hp: 244, atk: 28, spd: 34, form: "humanoid", species: "idvlucky", skin: "#f2c79b", hair: "#6b4a2a", primary: "#2e7d4f", secondary: "#ffffff", accent: "#f4c92f", s1: ["幸運の箱開け", 0, "faker"], d1: "箱から良いアイテムを引き当て、味方全体のこうげきを1段階アップさせる。", s2: ["幸運の一撃", 210, "normal"], d2: "幸運の一撃で敵1体を近距離から打つ。25%の確率で相手を興奮状態にする。", ab: ["幸運児の勘", "クリティカル率が30%になる。"] });
}
export const IDVDOCTOR_NAMES = ["医師", "いし", "イシ", "医師（第五人格）", "エミリー・ダイアー", "えみりー・だいあー", "エミリーダイアー"];
export function idvDoctorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の医師", classId: "priest", elementId: "lovely", subElementId: "light", hp: 252, atk: 27, spd: 30, form: "humanoid", species: "idvdoctor", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#ffffff", secondary: "#2e7d4f", accent: "#d92b3a", s1: ["医師の治療", 198, "lovely"], d1: "味方1体のHPを回復する。", s2: ["荘園の応急処置", 164, "light"], d2: "応急処置で味方全体のHPを回復する。", ab: ["医師の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const IDVLAWYER_NAMES = ["弁護士", "べんごし", "ベンゴシ", "弁護士（第五人格）", "フレディ・ライリー", "ふれでぃ・らいりー", "フレディライリー"];
export function idvLawyerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の弁護士", classId: "hero", elementId: "normal", subElementId: "psycho", hp: 250, atk: 29, spd: 28, form: "humanoid", species: "idvlawyer", skin: "#f2c79b", hair: "#3a2a1a", primary: "#5d4037", secondary: "#ffffff", accent: "#f4c92f", s1: ["地図の解析", 0, "psycho"], d1: "地図の解析で味方全体のこうげきを1段階アップさせる。", s2: ["弁護士の弁論", 204, "normal"], d2: "弁論で敵1体を遠距離から惑わす。25%の確率で相手を混乱状態にする。", ab: ["弁護士の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const IDVTHIEF_NAMES = ["泥棒", "どろぼう", "ドロボウ", "泥棒（第五人格）", "クリーチャー・ピアソン", "くりーちゃー・ぴあそん", "クリーチャーピアソン"];
export function idvThiefCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の泥棒", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 254, atk: 32, spd: 38, form: "humanoid", species: "idvthief", skin: "#f2c79b", hair: "#23232e", primary: "#3a3f4a", secondary: "#5d4037", accent: "#f4c92f", s1: ["懐中電灯の眩光", 196, "dark"], d1: "懐中電灯の眩光で敵1体を遠距離から惑わす。25%の確率で相手を幻状態にする。", s2: ["泥棒の奇襲", 224, "faker"], d2: "奇襲で敵1体を近距離から打つ。", ab: ["泥棒の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const IDVGARDENER_NAMES = ["庭師", "にわし", "ニワシ", "庭師（第五人格）", "エマ・ウッズ", "えま・うっず", "エマウッズ"];
export function idvGardenerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の庭師", classId: "hero", elementId: "earth", subElementId: "lovely", hp: 258, atk: 30, spd: 32, form: "humanoid", species: "idvgardener", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2e7d4f", secondary: "#f6e3c0", accent: "#f06292", s1: ["工具箱の修理", 178, "earth"], d1: "工具箱で味方1体のHPを回復する。", s2: ["庭師の声援", 0, "lovely"], d2: "庭師の声援で味方全体のこうげきを1段階アップさせる。", ab: ["庭師の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const IDVMAGICIAN_NAMES = ["マジシャン", "まじしゃん", "マジシャン（第五人格）", "セルヴェ・ル・ロワ", "せるゔぇ・る・ろわ", "セルヴェルロワ"];
export function idvMagicianCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園のマジシャン", classId: "mage", elementId: "faker", subElementId: "psycho", hp: 248, atk: 31, spd: 36, form: "humanoid", species: "idvmagician", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["マジシャンの幻術", 212, "faker"], d1: "幻術で敵1体を遠距離から惑わす。25%の確率で相手を幻状態にする。", s2: ["奇術の煙幕", 156, "psycho"], d2: "奇術の煙幕で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["マジシャンの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const IDVEXPLORER_NAMES = ["冒険家", "ぼうけんか", "ボウケンカ", "冒険家（第五人格）", "カート・フランク", "かーと・ふらんく", "カートフランク"];
export function idvExplorerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の冒険家", classId: "hero", elementId: "wind", subElementId: "normal", hp: 246, atk: 28, spd: 35, form: "humanoid", species: "idvexplorer", skin: "#f2c79b", hair: "#6b4a2a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#2e7d4f", s1: ["冒険家の探索", 188, "wind"], d1: "探索の勢いで敵1体を遠距離から打つ。", s2: ["物語の朗読", 0, "normal"], d2: "物語の朗読で味方全体のこうげきを1段階アップさせる。", ab: ["冒険家の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const BATCH36_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [BASHIROKO_NAMES, baShirokoCard], [BAKAYOKO_NAMES, baKayokoCard],
  [BAMUTSUKI_NAMES, baMutsukiCard], [BAHARUKA_NAMES, baHarukaCard],
  [BAAKO_NAMES, baAkoCard], [BAIORI_NAMES, baIoriCard],
  [BACHINATSU_NAMES, baChinatsuCard], [BAAZUSA_NAMES, baAzusaCard],
  [BAKOHARU_NAMES, baKoharuCard], [BAHANAKO_NAMES, baHanakoCard],
  [BAUUI_NAMES, baUiCard], [BAMIKA_NAMES, baMikaCard],
  [BATSURUGI_NAMES, baTsurugiCard], [IDVLUCKY_NAMES, idvLuckyCard],
  [IDVDOCTOR_NAMES, idvDoctorCard], [IDVLAWYER_NAMES, idvLawyerCard],
  [IDVTHIEF_NAMES, idvThiefCard], [IDVGARDENER_NAMES, idvGardenerCard],
  [IDVMAGICIAN_NAMES, idvMagicianCard], [IDVEXPLORER_NAMES, idvExplorerCard],
];
export function batch36Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH36_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
