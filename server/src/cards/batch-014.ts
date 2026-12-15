// @ts-nocheck
// 自動作品タスク バッチ14 (2026-12-11): サルゲッチュ残り +
// カードデータ（作品別ファイル。旧 generate.ts L11371-L11473）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 自動作品タスク バッチ14 (2026-12-11): サルゲッチュ残り +
// 真・女神転生先頭。人修羅は既存 (smtdemifiend) のため
// 重複として飛ばし、フリン・イザボー・ワルター・ヨナタンも既存のためナホビノへ繰り上げ。ザインはフリーレンの
// ザインと同名のため作品名つきで登録し、衝突候補にも追加。
export const SGPIPOTRONK_NAMES = ["ピポトロンK", "ぴぽとろんけー", "ピポトロンケー", "Pipotron K"];
export function sgPipotronKCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ネオピポトロンの紅一点", classId: "monster", elementId: "metal", subElementId: "lovely", hp: 545, atk: 37, spd: 43, form: "beast", species: "sgpipotoronk", skin: "#f49ac1", hair: "#d92b3a", primary: "#d92b3a", secondary: "#f49ac1", accent: "#7cc7ff", s1: ["Kのビームガン", 235, "metal"], d1: "ビームガンで敵1体を遠距離から撃つ。25%の確率で相手をまひ状態にする。", s2: ["Kのミサイル", 165, "flame"], d2: "ミサイルで敵全体を遠距離から爆撃する。20%の確率で相手をやけど状態にする。", ab: ["紅の射手", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const SGUKKIPINK_NAMES = ["ウッキーピンク", "うっきーぴんく", "ウッキーピンク（サルゲッチュ）", "Ukki Pink"];
export function sgUkkiPinkCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ウッキーファイブの紅一点", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 480, atk: 31, spd: 44, form: "beast", species: "sgukkipink", skin: "#8a5a34", hair: "#f49ac1", primary: "#f49ac1", secondary: "#ffffff", accent: "#d92b3a", s1: ["ピンクの投げキッス", 220, "lovely"], d1: "投げキッスで敵1体を遠距離からときめかせる。30%の確率で相手を興奮状態にする。", s2: ["ピンクの応援歌", 0, "lovely"], d2: "応援歌で味方全体のこうげきを1段階アップさせる。", ab: ["アイドルサル", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const SGUKKIBLUE_NAMES = ["ウッキーブルー", "うっきーぶるー", "ウッキーブルー（サルゲッチュ）", "Ukki Blue"];
export function sgUkkiBlueCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷静な青のサル", classId: "monster", elementId: "water", subElementId: "psycho", hp: 505, atk: 35, spd: 38, form: "beast", species: "sgukkiblue", skin: "#8a5a34", hair: "#2e7fd9", primary: "#2e7fd9", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ブルーのウォーターガン", 230, "water"], d1: "ウォーターガンで敵1体を遠距離から押し流す。25%の確率で相手のすばやさが1段階低下する。", s2: ["ブルーの冷静な号令", 0, "psycho"], d2: "冷静な号令で味方全体のこうげきを1段階アップさせる。", ab: ["冷静沈着", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const SGUKKIRED_NAMES = ["ウッキーレッド", "うっきーれっど", "ウッキーレッド（サルゲッチュ）", "Ukki Red"];
export function sgUkkiRedCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熱血の赤のサル", classId: "monster", elementId: "flame", subElementId: "battle", hp: 540, atk: 39, spd: 36, form: "beast", species: "sgukkired", skin: "#8a5a34", hair: "#d92b3a", primary: "#d92b3a", secondary: "#f4c92f", accent: "#f28c28", s1: ["レッドの炎パンチ", 250, "flame"], d1: "炎のパンチで敵1体を近距離から殴る。25%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["レッドの雄叫び", 160, "battle"], d2: "雄叫びで敵全体を近距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["熱血リーダー", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const SGUKKIWHITE_NAMES = ["ウッキーホワイト", "うっきーほわいと", "ウッキーホワイト（サルゲッチュ）", "Ukki White"];
export function sgUkkiWhiteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "知恵者の白のサル", classId: "monster", elementId: "light", subElementId: "psycho", hp: 515, atk: 34, spd: 34, form: "beast", species: "sgukkiwhite", skin: "#8a5a34", hair: "#ffffff", primary: "#ffffff", secondary: "#c8ccd8", accent: "#2e7fd9", s1: ["ホワイトの光線銃", 225, "light"], d1: "光線銃で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["ホワイトの作戦", 155, "psycho"], d2: "練り上げた作戦で敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["知恵者", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const SGUKKIYELLOW_NAMES = ["ウッキーイエロー", "うっきーいえろー", "ウッキーイエロー（サルゲッチュ）", "Ukki Yellow"];
export function sgUkkiYellowCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "食いしん坊の黄のサル", classId: "monster", elementId: "earth", subElementId: "normal", hp: 530, atk: 36, spd: 28, form: "beast", species: "sgukkiyellow", skin: "#8a5a34", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#f28c28", s1: ["イエローのバナナ爆弾", 240, "earth"], d1: "バナナ爆弾で敵1体を遠距離から吹き飛ばす。25%の確率で相手をすくみ状態にする。", s2: ["イエローのおやつ", 150, "normal"], d2: "山盛りのおやつで味方全体のHPを回復する。", ab: ["食いしん坊", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const SGUKKIGREEN_NAMES = ["ウッキーグリーン", "うっきーぐりーん", "ウッキーグリーン（サルゲッチュ）", "Ukki Green"];
export function sgUkkiGreenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "森の緑のサル", classId: "monster", elementId: "leaf", subElementId: "wind", hp: 495, atk: 33, spd: 40, form: "beast", species: "sgukkigreen", skin: "#8a5a34", hair: "#2e7d32", primary: "#2e7d32", secondary: "#7ac74f", accent: "#f4c92f", s1: ["グリーンのツタ鞭", 225, "leaf"], d1: "ツタの鞭で敵1体を近距離から絡め取る。30%の確率で相手のすばやさが1段階低下する。", s2: ["グリーンの葉っぱ嵐", 155, "wind"], d2: "葉っぱの嵐で敵全体を遠距離から翻弄する。20%の確率で相手を混乱状態にする。", ab: ["森のサル", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const SGUKKIORANGE_NAMES = ["ウッキーオレンジ", "うっきーおれんじ", "ウッキーオレンジ（サルゲッチュ）", "Ukki Orange"];
export function sgUkkiOrangeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気な橙のサル", classId: "monster", elementId: "battle", subElementId: "flame", hp: 510, atk: 35, spd: 41, form: "beast", species: "sgukkiorange", skin: "#8a5a34", hair: "#f28c28", primary: "#f28c28", secondary: "#ffffff", accent: "#f4c92f", s1: ["オレンジの回転アタック", 235, "battle"], d1: "回転アタックで敵1体に近距離から突っ込む。25%の確率で相手をすくみ状態にする。", s2: ["オレンジの夕焼け弾", 160, "flame"], d2: "夕焼け色の弾で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["元気いっぱい", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const SGUKKIKING_NAMES = ["ウッキーキング", "うっきーきんぐ", "ウッキーキング（サルゲッチュ）", "Ukki King"];
export function sgUkkiKingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サルの王", classId: "monster", elementId: "battle", subElementId: "earth", hp: 575, atk: 40, spd: 26, form: "beast", species: "sgukkiking", skin: "#8a5a34", hair: "#f4c92f", primary: "#d92b3a", secondary: "#f4c92f", accent: "#5e2a8a", s1: ["キングの王冠プレス", 260, "battle"], d1: "巨大な体で敵1体を近距離から押し潰す。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["キングの号令", 0, "earth"], d2: "王の号令で味方全体のこうげきを1段階アップさせる。", ab: ["サルの王の威厳", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const SMTHERO_NAMES = ["ザ・ヒーロー", "ざ・ひーろー", "ザヒーロー", "真・女神転生の主人公", "Hero (Shin Megami Tensei)"];
export function smtHeroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪魔召喚士", classId: "hero", elementId: "brave", subElementId: "metal", hp: 535, atk: 37, spd: 38, form: "humanoid", species: "smthero", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f52", secondary: "#c8ccd8", accent: "#2e7fd9", s1: ["ヒーローの剣", 245, "battle"], d1: "剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。", s2: ["悪魔召喚プログラム", 165, "dark"], d2: "召喚した悪魔の力で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["召喚士の素質", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const SMTLAWHERO_NAMES = ["ロウヒーロー", "ろうひーろー", "ロウ・ヒーロー", "Law Hero"];
export function smtLawHeroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "秩序に殉じる者", classId: "hero", elementId: "light", subElementId: "brave", hp: 520, atk: 35, spd: 36, form: "humanoid", species: "smtlawhero", skin: "#ffe0d0", hair: "#8a5a34", primary: "#ffffff", secondary: "#2e7fd9", accent: "#f4c92f", s1: ["ロウの聖剣", 240, "light"], d1: "聖剣で敵1体を近距離から裁く。25%の確率で相手を封印状態にする。", s2: ["メシアの祈り", 155, "light"], d2: "メシアへの祈りで味方全体のHPを回復する。", ab: ["秩序への信仰", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const SMTCHAOSHERO_NAMES = ["カオスヒーロー", "かおすひーろー", "カオス・ヒーロー", "Chaos Hero"];
export function smtChaosHeroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自由に殉じる者", classId: "hero", elementId: "dark", subElementId: "battle", hp: 530, atk: 38, spd: 37, form: "humanoid", species: "smtchaoshero", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#5e2a8a", accent: "#d92b3a", s1: ["カオスの魔剣", 255, "dark"], d1: "魔剣で敵1体を近距離から斬り裂く。25%の確率で相手を呪い状態にする。使用後は1ターン休む。", s2: ["カオスの咆哮", 165, "dark"], d2: "自由への咆哮で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["自由への渇望", "攻撃を受けたとき、20%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const SMTALEPH_NAMES = ["アレフ", "あれふ", "アレフ（真・女神転生）", "Aleph"];
export function smtAlephCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真の救世主", classId: "hero", elementId: "brave", subElementId: "psycho", hp: 545, atk: 38, spd: 40, form: "humanoid", species: "smtaleph", skin: "#ffe0d0", hair: "#3a2a5e", primary: "#23232e", secondary: "#5e2a8a", accent: "#f4c92f", s1: ["アレフの剣", 250, "battle"], d1: "剣で敵1体を近距離から斬る。30%の確率で相手をすくみ状態にする。", s2: ["ヒノカグツチの炎", 170, "flame"], d2: "ヒノカグツチの炎で敵全体を遠距離から焼き尽くす。25%の確率で相手をやけど状態にする。", ab: ["救世主の宿命", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const SMTHIROKO_NAMES = ["ヒロコ", "ひろこ", "ヒロコ（真・女神転生）", "Hiroko"];
export function smtHirokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "救世主を支える者", classId: "hero", elementId: "lovely", subElementId: "light", hp: 500, atk: 33, spd: 39, form: "humanoid", species: "smthiroko", skin: "#ffe0d0", hair: "#23232e", primary: "#f49ac1", secondary: "#ffffff", accent: "#2e7fd9", s1: ["ヒロコの銃撃", 225, "metal"], d1: "銃撃で敵1体を遠距離から狙う。25%の確率で相手のすばやさが1段階低下する。", s2: ["ヒロコの看護", 160, "light"], d2: "献身的な看護で味方全体のHPを回復する。", ab: ["献身的な心", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const SMTZAYIN_NAMES = ["ザイン（真・女神転生）", "ざいん（真・女神転生）", "真・女神転生のザイン", "偽メシア・ザイン", "Zayin"];
export function smtZayinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "偽りの救世主", classId: "hero", elementId: "light", subElementId: "dark", hp: 555, atk: 39, spd: 33, form: "humanoid", species: "smtzayin", skin: "#ffe0d0", hair: "#8a5a34", primary: "#ffffff", secondary: "#f4c92f", accent: "#5e2a8a", s1: ["偽メシアの光", 255, "light"], d1: "人工の聖光で敵1体を遠距離から封じ込める。30%の確率で相手を封印状態にする。使用後は1ターン休む。", s2: ["センターの号令", 0, "dark"], d2: "センターの号令で味方全体のこうげきを1段階アップさせる。", ab: ["偽りの威光", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const SMTYUKO_NAMES = ["高尾裕子", "たかおゆうこ", "タカオユウコ", "Yuko Takao"];
export function smtYukoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新世界の創造者", classId: "mage", elementId: "psycho", subElementId: "light", hp: 505, atk: 34, spd: 35, form: "humanoid", species: "smtyuko", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#7cc7ff", accent: "#2e7fd9", s1: ["裕子の説得", 230, "psycho"], d1: "静かな説得で敵1体を遠距離から惑わせる。30%の確率で相手を混乱状態にする。", s2: ["創世の祈り", 155, "light"], d2: "創世への祈りで味方全体のHPを回復する。", ab: ["世界の創造者", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const SMTCHIAKI_NAMES = ["橘千晶", "たちばなちあき", "タチバナチアキ", "Chiaki Tachibana"];
export function smtChiakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨスガの担い手", classId: "hero", elementId: "dark", subElementId: "flame", hp: 525, atk: 37, spd: 38, form: "humanoid", species: "smtchiaki", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f52", secondary: "#d92b3a", accent: "#f28c28", s1: ["千晶のヨスガの力", 250, "dark"], d1: "ヨスガの力で敵1体を近距離から蝕む。25%の確率で相手を呪い状態にする。", s2: ["ヨスガの炎", 165, "flame"], d2: "ヨスガの炎で敵全体を遠距離から焼き尽くす。25%の確率で相手をやけど状態にする。", ab: ["ヨスガの理念", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const SMTISAMU_NAMES = ["新田勇", "にったいさむ", "ニッタイサム", "Isamu Nitta"];
export function smtIsamuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ムスビの担い手", classId: "hero", elementId: "faker", subElementId: "psycho", hp: 490, atk: 32, spd: 42, form: "humanoid", species: "smtisamu", skin: "#ffe0d0", hair: "#8a5a34", primary: "#7ac74f", secondary: "#ffffff", accent: "#f4c92f", s1: ["勇のジャーナリズム", 220, "psycho"], d1: "鋭い取材で敵1体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", s2: ["ムスビの誘い", 150, "faker"], d2: "ムスビへの誘いで敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["好奇心旺盛", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const SMTHIKAWA_NAMES = ["氷川", "ひかわ", "ヒカワ", "氷川（真・女神転生）", "Hikawa"];
export function smtHikawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シジマの担い手", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 550, atk: 39, spd: 34, form: "humanoid", species: "smthikawa", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#3a3f52", accent: "#c8ccd8", s1: ["氷川の静寂", 255, "dark"], d1: "静寂の力で敵1体を遠距離から封じ込める。30%の確率で相手を封印状態にする。使用後は1ターン休む。", s2: ["シジマの世界", 170, "dark"], d2: "シジマの世界で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["静寂の理想", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const SMTNAHOBINO_NAMES = ["ナホビノ", "なほびの", "ナホビノ（真・女神転生）", "Nahobino"];
export function smtNahobinoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "禁じられた存在", classId: "hero", elementId: "dark", subElementId: "brave", hp: 560, atk: 40, spd: 42, form: "humanoid", species: "smtnahobino", skin: "#ffe0d0", hair: "#2e7fd9", primary: "#23232e", secondary: "#2e7fd9", accent: "#7cc7ff", s1: ["ナホビノの光刃", 260, "light"], d1: "光の刃で敵1体を近距離から斬り裂く。25%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["荒神の雷", 170, "thunder"], d2: "荒神の雷で敵全体を遠距離から撃つ。25%の確率で相手をまひ状態にする。", ab: ["神と人の融合", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const BATCH14_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [SGPIPOTRONK_NAMES, sgPipotronKCard], [SGUKKIPINK_NAMES, sgUkkiPinkCard],
  [SGUKKIBLUE_NAMES, sgUkkiBlueCard], [SGUKKIRED_NAMES, sgUkkiRedCard],
  [SGUKKIWHITE_NAMES, sgUkkiWhiteCard], [SGUKKIYELLOW_NAMES, sgUkkiYellowCard],
  [SGUKKIGREEN_NAMES, sgUkkiGreenCard], [SGUKKIORANGE_NAMES, sgUkkiOrangeCard],
  [SGUKKIKING_NAMES, sgUkkiKingCard], [SMTHERO_NAMES, smtHeroCard],
  [SMTLAWHERO_NAMES, smtLawHeroCard], [SMTCHAOSHERO_NAMES, smtChaosHeroCard],
  [SMTALEPH_NAMES, smtAlephCard], [SMTHIROKO_NAMES, smtHirokoCard],
  [SMTZAYIN_NAMES, smtZayinCard], [SMTYUKO_NAMES, smtYukoCard],
  [SMTCHIAKI_NAMES, smtChiakiCard], [SMTISAMU_NAMES, smtIsamuCard],
  [SMTHIKAWA_NAMES, smtHikawaCard], [SMTNAHOBINO_NAMES, smtNahobinoCard],
];
export function batch14Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH14_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
