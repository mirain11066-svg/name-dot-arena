// @ts-nocheck
// バッチ41: にじさんじ残り6枚＋ペルソナ3 14枚
// カードデータ（作品別ファイル。旧 generate.ts L14231-L14338）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ41: にじさんじ残り6枚＋ペルソナ3 14枚 ----
// にじさんじ（甲斐田晴〜リゼ・ヘルエスタ）6枚と
// ペルソナ3（タカヤ〜神木秋成）14枚で新規20枚。
// 剣持刀也・幾月修司・望月綾時は追加済みのため無視し、
// 末光望美・早瀬護・神木秋成を繰り上げ。ジン・ベベは
// 他作品の同名があるため裸名は登録せず作品名つき＋
// 候補選択（collisions.ts）。中黒なし表記・ふりがな・
// フリガナでも召喚可。生成ドット絵（背景あり・顔可視）
// 19枚を sprite.tsx FULL_CARD_ART に所有（宮本一志は
// 絵未生成）。
export const NJHARU_NAMES = ["甲斐田晴", "かいだはる", "カイダハル", "甲斐田晴（にじさんじ）"];
export function njharuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌う花の魔法使い", classId: "mage", elementId: "wind", subElementId: "light", hp: 252, atk: 35, spd: 34, form: "humanoid", species: "njharu", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#2a9d8f", accent: "#f4c92f", s1: ["花束の歌声", 176, "wind"], d1: "花束を抱えて歌い、敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["晴のギター撃ち", 204, "battle"], d2: "ギターを振り回して敵1体を近距離から打つ。", ab: ["甲斐田晴の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const NJSARA_NAMES = ["星川サラ", "ほしかわさら", "ホシカワサラ", "星川サラ（にじさんじ）"];
export function njsaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星空のツインテール", classId: "hero", elementId: "lovely", subElementId: "light", hp: 246, atk: 34, spd: 38, form: "humanoid", species: "njsara", skin: "#ffe0d0", hair: "#f6c945", primary: "#ffffff", secondary: "#f2a0c0", accent: "#7cc7ff", s1: ["星川の星屑シャワー", 168, "light"], d1: "星屑を敵全体に遠距離から降らせる。20%の確率で相手を興奮状態にする。", s2: ["サラのツインテール回転", 208, "lovely"], d2: "長いツインテールを回転させて敵1体を近距離から打つ。", ab: ["星川サラの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。"] });
}
export const NJSALOME_NAMES = ["壱百満天原サロメ", "ひゃくまんてんばらさろめ", "ヒャクマンテンバラサロメ", "サロメ", "さろめ", "サロメ（にじさんじ）", "壱百満天原サロメ（にじさんじ）"];
export function njsalomeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お嬢様", classId: "priest", elementId: "lovely", subElementId: "dark", hp: 254, atk: 35, spd: 30, form: "humanoid", species: "njsalome", skin: "#ffe8e0", hair: "#e8d8f2", primary: "#a01828", secondary: "#23232e", accent: "#f2a0c0", s1: ["サロメの優雅な笑い", 172, "lovely"], d1: "優雅な笑い声で敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["お嬢様の手当て", 170, "light"], d2: "お嬢様らしい手当てで味方1体のHPを回復する。", ab: ["サロメの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const NJANGE_NAMES = ["アンジュ・カトリーナ", "アンジュカトリーナ", "あんじゅ・かとりーな", "あんじゅかとりーな", "アンジュカトリーナ（にじさんじ）", "アンジュ・カトリーナ（にじさんじ）"];
export function njangeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔界の錬金術師", classId: "mage", elementId: "flame", subElementId: "dark", hp: 248, atk: 37, spd: 33, form: "humanoid", species: "njange", skin: "#ffe0d0", hair: "#d92b3a", primary: "#23232e", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["アンジュの錬金爆弾", 186, "flame"], d1: "錬金術の爆弾を敵全体に遠距離から投げる。20%の確率で相手をやけど状態にする。", s2: ["カトリーナの魔弾", 212, "dark"], d2: "魔力を込めた弾で敵1体を遠距離から撃つ。25%の確率で相手を恐怖状態にする。", ab: ["アンジュの急所", "クリティカル率が30%になる。"] });
}
export const NJTOKO_NAMES = ["戌亥とこ", "いぬいとこ", "イヌイトコ", "戌亥とこ（にじさんじ）"];
export function njtokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケルベロスのメイド", classId: "priest", elementId: "lovely", subElementId: "earth", hp: 250, atk: 33, spd: 32, form: "humanoid", species: "njtoko", skin: "#ffe0d0", hair: "#4a2c14", primary: "#d92b3a", secondary: "#ffffff", accent: "#23232e", s1: ["とこの手料理", 174, "lovely"], d1: "心のこもった手料理で味方1体のHPを回復する。", s2: ["ケルベロスの三連噛み", 214, "dark"], d2: "ケルベロスの三つの頭で敵1体を近距離から噛む。", ab: ["戌亥とこの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const NJLIZE_NAMES = ["リゼ・ヘルエスタ", "リゼヘルエスタ", "りぜ・へるえすた", "りぜへるえすた", "リゼヘルエスタ（にじさんじ）", "リゼ・ヘルエスタ（にじさんじ）"];
export function njlizeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヘルエスタ王国の第二皇女", classId: "hero", elementId: "ice", subElementId: "light", hp: 256, atk: 36, spd: 34, form: "humanoid", species: "njlize", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#26355e", accent: "#2f9df4", s1: ["リゼの氷結剣", 220, "ice"], d1: "氷の剣で敵1体を近距離から斬る。25%の確率で相手を凍結状態にする。", s2: ["皇女の号令", 0, "light"], d2: "皇女の号令で味方全体のこうげきを1段階アップさせる。", ab: ["リゼの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const P3TAKAYA_NAMES = ["タカヤ", "たかや", "タカヤ（ペルソナ3）", "坂木タカヤ", "さかきたかや", "サカキタカヤ", "ペルソナ3のタカヤ"];
export function p3takayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ストレガのリーダー", classId: "monster", elementId: "dark", subElementId: "horror", hp: 262, atk: 38, spd: 32, form: "humanoid", species: "p3takaya", skin: "#f2c79b", hair: "#c0c8d4", primary: "#2a4d9b", secondary: "#a01828", accent: "#f4c92f", s1: ["ヒュプノスの悪夢", 188, "dark"], d1: "ペルソナ・ヒュプノスの悪夢で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", s2: ["タカヤのリボルバー", 226, "metal"], d2: "リボルバーで敵1体を遠距離から撃ち抜く。", ab: ["タカヤの吸収", "与えたダメージの25%分、自分のHPを回復する。"] });
}
export const P3JIN_NAMES = ["ジン（ペルソナ3）", "ペルソナ3のジン", "白戸ジン", "しらとじん", "シラトジン"];
export function p3jinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ストレガの情報屋", classId: "mage", elementId: "thunder", subElementId: "faker", hp: 250, atk: 35, spd: 36, form: "humanoid", species: "p3jin", skin: "#ffe0d0", hair: "#26355e", primary: "#3ecf5a", secondary: "#23232e", accent: "#7a3aa0", s1: ["モロスの雷撃", 198, "thunder"], d1: "ペルソナ・モロスの雷撃で敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", s2: ["ジンの手榴弾", 164, "flame"], d2: "アタッシュケースから手榴弾を敵全体に遠距離から投げる。20%の確率で相手をやけど状態にする。", ab: ["ジンの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const P3CHIDORI_NAMES = ["チドリ", "ちどり", "チドリ（ペルソナ3）", "吉野千鳥", "よしのちどり", "ヨシノチドリ", "ペルソナ3のチドリ"];
export function p3chidoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ストレガの巫女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 246, atk: 33, spd: 30, form: "humanoid", species: "p3chidori", skin: "#ffe8e0", hair: "#d92b3a", primary: "#ffffff", secondary: "#f2a0c0", accent: "#d92b3a", s1: ["メデイアの癒し", 178, "light"], d1: "ペルソナ・メデイアの癒しで味方全体のHPを回復する。", s2: ["チドリのスケッチ", 0, "lovely"], d2: "スケッチブックに描いた絵で味方全体のこうげきを1段階アップさせる。", ab: ["チドリの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const P3PHAROS_NAMES = ["ファルロス", "ふぁるろす", "ファルロス（ペルソナ3）", "ペルソナ3のファルロス"];
export function p3pharosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "囚人服の少年", classId: "hero", elementId: "dark", subElementId: "light", hp: 248, atk: 34, spd: 28, form: "humanoid", species: "p3pharos", skin: "#ffe8e0", hair: "#26355e", primary: "#ffffff", secondary: "#23232e", accent: "#7cc7ff", s1: ["ファルロスの囁き", 170, "dark"], d1: "真夜中の囁きで敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", s2: ["デスの予言", 216, "horror"], d2: "死の予言を告げて敵1体を遠距離から呪う。25%の確率で相手を呪い状態にする。", ab: ["ファルロスの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。"] });
}
export const P3TORIUMI_NAMES = ["鳥海いさ子", "とりうみいさこ", "トリウミイサコ", "鳥海いさ子（ペルソナ3）", "鳥海先生"];
export function p3toriumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "国語教師", classId: "mage", elementId: "normal", subElementId: "faker", hp: 244, atk: 32, spd: 29, form: "humanoid", species: "p3toriumi", skin: "#ffe0d0", hair: "#c89a62", primary: "#7a3aa0", secondary: "#ffffff", accent: "#d92b3a", s1: ["鳥海先生の講釈", 166, "normal"], d1: "古典の講釈で敵全体を遠距離から眠らせる。20%の確率で相手を混乱状態にする。", s2: ["漢字テストの赤ペン", 196, "faker"], d2: "赤ペンを投げて敵1体を遠距離から打つ。", ab: ["鳥海先生の執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const P3KENJI_NAMES = ["友近健二", "ともちかけんじ", "トモチカケンジ", "友近健二（ペルソナ3）"];
export function p3kenjiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "親友", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 254, atk: 35, spd: 33, form: "humanoid", species: "p3kenji", skin: "#f2c79b", hair: "#4a2c14", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["友近の拳", 210, "battle"], d1: "親友の拳で敵1体を近距離から打つ。", s2: ["健二のナンパ声援", 0, "lovely"], d2: "元気な声援で味方全体のこうげきを1段階アップさせる。", ab: ["友近健二の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const P3YUKO_NAMES = ["西脇結子", "にしわきゆうこ", "ニシワキユウコ", "西脇結子（ペルソナ3）"];
export function p3yukoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陸上部のエース", classId: "hero", elementId: "wind", subElementId: "battle", hp: 252, atk: 34, spd: 38, form: "humanoid", species: "p3yuko", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#f2a0c0", s1: ["結子の全力疾走", 204, "wind"], d1: "全力疾走の勢いで敵1体を近距離から打つ。", s2: ["西脇のバトン投げ", 188, "wind"], d2: "バトンを投げて敵1体を遠距離から打つ。25%の確率で相手を麻痺状態にする。", ab: ["西脇結子の先手", "常に先手で攻撃する。"] });
}
export const P3KAZUSHI_NAMES = ["宮本一志", "みやもとかずし", "ミヤモトカズシ", "宮本一志（ペルソナ3）"];
export function p3kazushiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣道部の主将", classId: "hero", elementId: "battle", subElementId: "earth", hp: 260, atk: 37, spd: 30, form: "humanoid", species: "p3kazushi", skin: "#f2c79b", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#d92b3a", s1: ["宮本の竹刀一閃", 224, "battle"], d1: "竹刀の一閃で敵1体を近距離から打つ。", s2: ["宮本の気合薙ぎ", 168, "battle"], d2: "気合の薙ぎ払いで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["宮本一志の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const P3CHIHIRO_NAMES = ["伏見千尋", "ふしみちひろ", "フシミチヒロ", "伏見千尋（ペルソナ3）"];
export function p3chihiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会の書記", classId: "priest", elementId: "light", subElementId: "normal", hp: 244, atk: 31, spd: 28, form: "humanoid", species: "p3chihiro", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#ffffff", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["千尋の手当て", 172, "light"], d1: "丁寧な手当てで味方1体のHPを回復する。", s2: ["伏見の書類整理", 158, "normal"], d2: "書類の束を敵全体に遠距離から投げる。20%の確率で相手を混乱状態にする。", ab: ["伏見千尋の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const P3KEISUKE_NAMES = ["平賀慶介", "ひらがけいすけ", "ヒラガケイスケ", "平賀慶介（ペルソナ3）"];
export function p3keisukeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美術部の部長", classId: "mage", elementId: "light", subElementId: "faker", hp: 246, atk: 33, spd: 31, form: "humanoid", species: "p3keisuke", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#2e7d5b", accent: "#f4c92f", s1: ["平賀の絵筆撃ち", 192, "light"], d1: "絵筆から絵の具を飛ばして敵1体を遠距離から打つ。25%の確率で相手を幻状態にする。", s2: ["慶介の美術鑑賞", 0, "faker"], d2: "美術鑑賞の感動で味方全体のこうげきを1段階アップさせる。", ab: ["平賀慶介の急所", "クリティカル率が30%になる。"] });
}
export const P3BEBE_NAMES = ["ベベ（ペルソナ3）", "ペルソナ3のベベ", "アンドレ・ローラン・ジャン・ジェラール", "アンドレローランジャンジェラール", "あんどれ・ろーらん・じゃん・じぇらーる"];
export function p3bebeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日本大好き留学生", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 248, atk: 32, spd: 34, form: "humanoid", species: "p3bebe", skin: "#ffe8e0", hair: "#f6e3c0", primary: "#d94f70", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["ベベの着物回転", 200, "lovely"], d1: "自作の着物で回転して敵1体を近距離から打つ。25%の確率で相手を興奮状態にする。", s2: ["和の心の手当て", 168, "wind"], d2: "和の心の手当てで味方1体のHPを回復する。", ab: ["ベベの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const P3NOZOMI_NAMES = ["末光望美", "すえみつのぞみ", "スエミツノゾミ", "末光望美（ペルソナ3）"];
export function p3nozomiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テニス部の少女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 250, atk: 34, spd: 35, form: "humanoid", species: "p3nozomi", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#ffffff", secondary: "#f2a0c0", accent: "#3ecf5a", s1: ["望美のテニススマッシュ", 208, "lovely"], d1: "テニスのスマッシュで敵1体を遠距離から打つ。", s2: ["末光のロブ", 162, "light"], d2: "高く上げたロブを敵全体に遠距離から落とす。20%の確率で相手を興奮状態にする。", ab: ["末光望美の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const P3MAMORU_NAMES = ["早瀬護", "はやせまもる", "ハヤセマモル", "早瀬護（ペルソナ3）"];
export function p3mamoruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ライバルの陸上選手", classId: "hero", elementId: "wind", subElementId: "battle", hp: 258, atk: 36, spd: 40, form: "humanoid", species: "p3mamoru", skin: "#f2c79b", hair: "#23232e", primary: "#7cc7ff", secondary: "#23232e", accent: "#ffffff", s1: ["早瀬のスプリント蹴り", 218, "wind"], d1: "スプリントの勢いで敵1体を近距離から蹴る。", s2: ["護の長距離走", 0, "wind"], d2: "長距離走の粘りで味方全体のこうげきを1段階アップさせる。", ab: ["早瀬護の先手", "常に先手で攻撃する。"] });
}
export const P3AKINARI_NAMES = ["神木秋成", "かみきあきなり", "カミキアキナリ", "神木秋成（ペルソナ3）"];
export function p3akinariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太陽の青年", classId: "priest", elementId: "light", subElementId: "dark", hp: 252, atk: 33, spd: 27, form: "humanoid", species: "p3akinari", skin: "#ffe8e0", hair: "#c0c8d4", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["神木の太陽の光", 180, "light"], d1: "太陽のような光で敵全体を遠距離から包む。20%の確率で相手をやけど状態にする。", s2: ["秋成の手当て", 176, "light"], d2: "穏やかな手当てで味方1体のHPを回復する。", ab: ["神木秋成の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const BATCH41_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [NJHARU_NAMES, njharuCard], [NJSARA_NAMES, njsaraCard],
  [NJSALOME_NAMES, njsalomeCard], [NJANGE_NAMES, njangeCard],
  [NJTOKO_NAMES, njtokoCard], [NJLIZE_NAMES, njlizeCard],
  [P3TAKAYA_NAMES, p3takayaCard], [P3JIN_NAMES, p3jinCard],
  [P3CHIDORI_NAMES, p3chidoriCard], [P3PHAROS_NAMES, p3pharosCard],
  [P3TORIUMI_NAMES, p3toriumiCard], [P3KENJI_NAMES, p3kenjiCard],
  [P3YUKO_NAMES, p3yukoCard], [P3KAZUSHI_NAMES, p3kazushiCard],
  [P3CHIHIRO_NAMES, p3chihiroCard], [P3KEISUKE_NAMES, p3keisukeCard],
  [P3BEBE_NAMES, p3bebeCard], [P3NOZOMI_NAMES, p3nozomiCard],
  [P3MAMORU_NAMES, p3mamoruCard], [P3AKINARI_NAMES, p3akinariCard],
];
export function batch41Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH41_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
