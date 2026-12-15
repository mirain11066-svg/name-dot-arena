// @ts-nocheck
// ドラクエ残り + サルゲッチュ先頭 batch
// カードデータ（作品別ファイル。旧 generate.ts L11256-L11370）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ドラクエ残り + サルゲッチュ先頭 batch
// (auto queue batch 13, 2026-12-11): 水竜ギルギッシュ /
// 黒き花婿 / 狂鬼ジーガンフ / 若葉の精霊 /
// 怪獣プスゴン / 大怨霊マアモン / ウルベア魔神兵 /
// やみわらし / 悪魔ザイガス / カケル /
// ヒカル（サルゲッチュ） / サトル / ナツミ /
// ハカセ / チャル / スペクター / ピポサル /
// ピポトロン / ピポトロンJ / ピポトロンG.
// ヒカルは配信者・進藤ヒカルと同名のため作品名つき
// 正規名で登録し、collisions.ts の候補にも追加。
// Fixed SP cards with generated full-card dot art
// (species dq* / sg* in sprite.tsx FULL_CARD_ART);
// HP pinned exact in FINAL_HP_PIN. Battle riders
// live in battle.tsx ogomOnHit + STATUS_ON_HIT;
// ranged / all-target marks and cooldowns live in
// game.ts.
export const DQGILGISH_NAMES = ["水竜ギルギッシュ", "すいりゅうぎるぎっしゅ", "スイリュウギルギッシュ", "ギルギッシュ", "Gilguish"];
export function dqGilgishCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海原の水竜", classId: "monster", elementId: "dragon", subElementId: "water", hp: 560, atk: 38, spd: 30, form: "dragon", species: "dqgilgish", skin: "#7a5af5", hair: "#f4c92f", primary: "#7a5af5", secondary: "#ffffff", accent: "#2e7fd9", s1: ["ギルギッシュの水流砲", 250, "water"], d1: "水流の砲撃で敵1体を遠距離から撃ち抜く。25%の確率で相手をすくみ状態にする。", s2: ["大津波ブレス", 165, "water"], d2: "大津波のようなブレスで敵全体を遠距離から押し流す。25%の確率で相手のすばやさが1段階低下する。", ab: ["水竜の逆鱗", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const DQHANAMUKO_NAMES = ["黒き花婿", "くろきはなむこ", "クロキハナムコ", "黒き花婿（ドラクエ）"];
export function dqHanamukoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇に染まる花婿", classId: "monster", elementId: "dark", subElementId: "horror", hp: 545, atk: 37, spd: 34, form: "humanoid", species: "dqhanamuko", skin: "#5e2a8a", hair: "#1a1a22", primary: "#23232e", secondary: "#5e2a8a", accent: "#d92b3a", s1: ["黒き花婿の抱擁", 240, "dark"], d1: "闇の抱擁で敵1体を近距離から蝕む。30%の確率で相手を呪い状態にする。", s2: ["闇の婚礼行進", 160, "horror"], d2: "闇の婚礼行進で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["花婿の執念", "攻撃を受けたとき、20%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DQJIGANF_NAMES = ["狂鬼ジーガンフ", "きょうきじーがんふ", "キョウキジーガンフ", "ジーガンフ"];
export function dqJiganfCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狂える鬼", classId: "monster", elementId: "battle", subElementId: "flame", hp: 570, atk: 40, spd: 33, form: "humanoid", species: "dqjiganf", skin: "#8a5af5", hair: "#ffffff", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ジーガンフの狂爪", 260, "battle"], d1: "狂鬼の爪で敵1体を近距離から引き裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["狂鬼の咆哮", 170, "flame"], d2: "炎をまとう咆哮で敵全体を遠距離から焼き尽くす。25%の確率で相手をやけど状態にする。", ab: ["狂鬼の血", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const DQWAKABA_NAMES = ["若葉の精霊", "わかばのせいれい", "ワカバノセイレイ", "若葉の精霊（ドラクエ）"];
export function dqWakabaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "若葉の守り手", classId: "monster", elementId: "leaf", subElementId: "light", hp: 480, atk: 30, spd: 38, form: "beast", species: "dqwakaba", skin: "#7ac74f", hair: "#2e7d32", primary: "#7ac74f", secondary: "#8a5a34", accent: "#f49ac1", s1: ["新緑の突風", 220, "wind"], d1: "新緑の突風で敵1体を遠距離から翻弄する。25%の確率で相手を混乱状態にする。", s2: ["若葉の恵み", 155, "leaf"], d2: "若葉の恵みで味方全体のHPを回復する。", ab: ["精霊の恵み", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const DQPUSUGON_NAMES = ["怪獣プスゴン", "かいじゅうぷすごん", "カイジュウプスゴン", "プスゴン"];
export function dqPusugonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魅惑の怪獣", classId: "monster", elementId: "normal", subElementId: "lovely", hp: 555, atk: 35, spd: 26, form: "beast", species: "dqpusugon", skin: "#c8ccd8", hair: "#f49ac1", primary: "#c8ccd8", secondary: "#f4c92f", accent: "#f49ac1", s1: ["プスゴンの体当たり", 235, "normal"], d1: "丸い体で敵1体に近距離から体当たりする。25%の確率で相手をすくみ状態にする。", s2: ["魅惑のまなざし", 150, "lovely"], d2: "魅惑のまなざしで敵全体を遠距離からときめかせる。30%の確率で相手を興奮状態にする。", ab: ["怪獣の愛嬌", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const DQMAAMON_NAMES = ["大怨霊マアモン", "だいおんりょうまあもん", "ダイオンリョウマアモン", "マアモン"];
export function dqMaamonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大いなる怨霊", classId: "monster", elementId: "horror", subElementId: "dark", hp: 565, atk: 39, spd: 31, form: "beast", species: "dqmaamon", skin: "#5e2a8a", hair: "#2e7fd9", primary: "#5e2a8a", secondary: "#23232e", accent: "#d92b3a", s1: ["マアモンの怨念", 255, "dark"], d1: "大怨霊の怨念で敵1体を遠距離から蝕む。30%の確率で相手を呪い状態にする。使用後は1ターン休む。", s2: ["怨霊の慟哭", 170, "horror"], d2: "怨霊の慟哭で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["怨霊の呪縛", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DQURUBEAR_NAMES = ["ウルベア魔神兵", "うるべあまじんへい", "ウルベアマジンヘイ", "ウルベア魔神兵（ドラクエ）"];
export function dqUrubearCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ウルベアの魔神兵", classId: "monster", elementId: "metal", subElementId: "earth", hp: 575, atk: 38, spd: 24, form: "humanoid", species: "dqurubear", skin: "#8a8f9a", hair: "#5a5e6a", primary: "#8a8f9a", secondary: "#3a3f52", accent: "#f4c92f", s1: ["魔神兵の鉄拳", 250, "metal"], d1: "石の鉄拳で敵1体を近距離から叩き潰す。30%の確率で相手をすくみ状態にする。", s2: ["魔神兵の砲撃", 165, "earth"], d2: "魔神兵の砲撃で敵全体を遠距離から押し潰す。25%の確率で相手のすばやさが1段階低下する。", ab: ["魔神兵の装甲", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const DQYAMIWARASHI_NAMES = ["やみわらし", "ヤミワラシ", "やみわらし（ドラクエ）", "Yamiwarashi"];
export function dqYamiwarashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の童", classId: "monster", elementId: "dark", subElementId: "creepy", hp: 470, atk: 32, spd: 45, form: "beast", species: "dqyamiwarashi", skin: "#23232e", hair: "#1a3a3a", primary: "#23232e", secondary: "#d92b3a", accent: "#2e7fd9", s1: ["やみわらしの影踏み", 225, "dark"], d1: "影を踏んで敵1体を近距離から翻弄する。30%の確率で相手のすばやさが1段階低下する。", s2: ["闇夜のいたずら", 150, "faker"], d2: "闇夜のいたずらで敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["闇に紛れる", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const DQZAIGAS_NAMES = ["悪魔ザイガス", "あくまざいがす", "アクマザイガス", "ザイガス"];
export function dqZaigasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "槍を持つ悪魔", classId: "monster", elementId: "dark", subElementId: "flame", hp: 560, atk: 40, spd: 32, form: "humanoid", species: "dqzaigas", skin: "#2e7d32", hair: "#1a1a22", primary: "#2e7d32", secondary: "#5e2a8a", accent: "#d92b3a", s1: ["ザイガスの槍", 255, "dark"], d1: "悪魔の槍で敵1体を近距離から貫く。25%の確率で相手をすくみ状態にする。", s2: ["悪魔の業火", 175, "flame"], d2: "悪魔の業火で敵全体を遠距離から焼き尽くす。25%の確率で相手をやけど状態にする。", ab: ["悪魔の威圧", "攻撃を受けたとき、20%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const SGKAKERU_NAMES = ["カケル", "かける", "カケル（サルゲッチュ）", "サルゲッチュのカケル", "Spike (Ape Escape)"];
export function sgKakeruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サルを追う少年", classId: "hero", elementId: "brave", subElementId: "wind", hp: 520, atk: 36, spd: 42, form: "humanoid", species: "sgkakeru", skin: "#ffe0d0", hair: "#e8c85a", primary: "#d92b3a", secondary: "#ffffff", accent: "#2e7fd9", s1: ["カケルのメカボー", 240, "battle"], d1: "メカボーを振るって敵1体を近距離から叩く。25%の確率で相手をすくみ状態にする。", s2: ["ゲッチュアミー", 160, "wind"], d2: "ゲッチュアミーを広げて敵全体を遠距離から捕らえる。25%の確率で相手のすばやさが1段階低下する。", ab: ["ゲッチュの勘", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const SGHIKARU_NAMES = ["ヒカル（サルゲッチュ）", "ひかる（サルゲッチュ）", "サルゲッチュのヒカル", "Hikaru (Ape Escape)"];
export function sgHikaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鼻の絆創膏", classId: "hero", elementId: "normal", subElementId: "brave", hp: 500, atk: 34, spd: 40, form: "humanoid", species: "sghikaru", skin: "#ffe0d0", hair: "#8a4a2a", primary: "#2e7fd9", secondary: "#ffffff", accent: "#d92b3a", s1: ["ヒカルのメカボー", 230, "battle"], d1: "メカボーを振るって敵1体を近距離から叩く。20%の確率で相手をすくみ状態にする。", s2: ["ピポッチの応援", 0, "brave"], d2: "ピポッチの応援で味方全体のこうげきを1段階アップさせる。", ab: ["天然ボケ", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const SGSATORU_NAMES = ["サトル", "さとる", "サトル（サルゲッチュ）", "サルゲッチュのサトル", "Kei (Ape Escape)"];
export function sgSatoruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "双子の弟", classId: "hero", elementId: "wind", subElementId: "battle", hp: 510, atk: 35, spd: 43, form: "humanoid", species: "sgsatoru", skin: "#ffe0d0", hair: "#3a2a5e", primary: "#d92b3a", secondary: "#ffffff", accent: "#2e7d32", s1: ["サトルのバケルギア", 235, "wind"], d1: "バケルギアで変身して敵1体を近距離から翻弄する。25%の確率で相手のすばやさが1段階低下する。", s2: ["給食パワー", 155, "normal"], d2: "大好きな給食で味方全体のHPを回復する。", ab: ["体育大好き", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const SGNATSUMI_NAMES = ["ナツミ", "なつみ", "ナツミ（サルゲッチュ）", "サルゲッチュのナツミ", "Natalie (Ape Escape)"];
export function sgNatsumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勝気なヒロイン", classId: "hero", elementId: "lovely", subElementId: "psycho", hp: 505, atk: 33, spd: 39, form: "humanoid", species: "sgnatsumi", skin: "#ffe0d0", hair: "#8a5a34", primary: "#f49ac1", secondary: "#ffffff", accent: "#d92b3a", s1: ["ナツミの叱咤", 225, "psycho"], d1: "勝気な叱咤で敵1体を遠距離から封じ込める。30%の確率で相手を封印状態にする。", s2: ["ナツミの笑顔", 150, "lovely"], d2: "明るい笑顔で敵全体を遠距離からときめかせる。25%の確率で相手を興奮状態にする。", ab: ["おてんば娘", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const SGHAKASE_NAMES = ["ハカセ", "はかせ", "ハカセ（サルゲッチュ）", "サルゲッチュのハカセ", "Professor (Ape Escape)"];
export function sgHakaseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピポヘルの発明者", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 495, atk: 32, spd: 30, form: "humanoid", species: "sghakase", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#c8ccd8", accent: "#d92b3a", s1: ["ハカセのガチャメカ", 230, "metal"], d1: "発明したガチャメカで敵1体を遠距離から痺れさせる。25%の確率で相手をまひ状態にする。", s2: ["ハカセのダジャレ", 155, "faker"], d2: "渾身のダジャレで敵全体を遠距離から混乱させる。30%の確率で相手を混乱状態にする。", ab: ["発明家の閃き", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const SGCHARU_NAMES = ["チャル", "ちゃる", "チャル（サルゲッチュ）", "サルゲッチュのチャル", "Casi (Ape Escape)"];
export function sgCharuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サポートコンピュータ", classId: "mage", elementId: "psycho", subElementId: "light", hp: 490, atk: 31, spd: 41, form: "humanoid", species: "sgcharu", skin: "#ffe0d0", hair: "#7fd8b8", primary: "#ffffff", secondary: "#2e7d32", accent: "#7cc7ff", s1: ["チャルの解析", 220, "psycho"], d1: "弱点を解析して敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["チャルのサポート", 160, "light"], d2: "サポートプログラムで味方全体のHPを回復する。", ab: ["自律プログラム", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const SGSPECTER_NAMES = ["スペクター", "すぺくたー", "スペクター（サルゲッチュ）", "サルゲッチュのスペクター", "Specter (Ape Escape)"];
export function sgSpecterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピポサルの王", classId: "monster", elementId: "dark", subElementId: "psycho", hp: 570, atk: 40, spd: 44, form: "beast", species: "sgspecter", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["スペクターの念力", 260, "psycho"], d1: "ピポヘルで増幅した念力で敵1体を遠距離から押し潰す。25%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["ピポサル軍団号令", 0, "dark"], d2: "ピポサル軍団への号令で味方全体のこうげきを1段階アップさせる。", ab: ["白き王の威圧", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const SGPIPOSARU_NAMES = ["ピポサル", "ぴぽさる", "ピポサル（サルゲッチュ）", "Pipo Monkey"];
export function sgPiposaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピポヘルのサル", classId: "monster", elementId: "normal", subElementId: "wind", hp: 465, atk: 30, spd: 46, form: "beast", species: "sgpiposaru", skin: "#8a5a34", hair: "#8a5a34", primary: "#f4c92f", secondary: "#c8ccd8", accent: "#d92b3a", s1: ["ピポサルのバナナ投げ", 215, "normal"], d1: "バナナの皮を投げて敵1体を遠距離から滑らせる。30%の確率で相手のすばやさが1段階低下する。", s2: ["ピポサルの大騒ぎ", 145, "wind"], d2: "群れの大騒ぎで敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["ピポヘルの知能", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const SGPIPOTRON_NAMES = ["ピポトロン", "ぴぽとろん", "ピポトロン三人衆", "Pipotron"];
export function sgPipotronCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三人衆のロボット", classId: "monster", elementId: "metal", subElementId: "dark", hp: 540, atk: 37, spd: 36, form: "beast", species: "sgpipotron", skin: "#c8ccd8", hair: "#d92b3a", primary: "#d92b3a", secondary: "#2e7fd9", accent: "#f4c92f", s1: ["ピポトロン三連撃", 245, "metal"], d1: "三人衆の連携で敵1体を近距離から連撃する。25%の確率で相手をすくみ状態にする。", s2: ["ピポトロンの合体砲", 170, "dark"], d2: "合体砲で敵全体を遠距離から薙ぎ払う。20%の確率で相手を恐怖状態にする。", ab: ["三人衆の連携", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const SGPIPOTRONJ_NAMES = ["ピポトロンJ", "ぴぽとろんじぇい", "ピポトロンジェイ", "Pipotron J"];
export function sgPipotronJCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ネオピポトロンのリーダー", classId: "monster", elementId: "metal", subElementId: "psycho", hp: 555, atk: 38, spd: 42, form: "beast", species: "sgpipotronj", skin: "#3a3f52", hair: "#23232e", primary: "#23232e", secondary: "#2e7fd9", accent: "#7cc7ff", s1: ["Jのブレード", 250, "metal"], d1: "エネルギーブレードで敵1体を近距離から斬り裂く。30%の確率で相手をすくみ状態にする。", s2: ["Jのエネルギー波", 165, "psycho"], d2: "エネルギー波で敵全体を遠距離から痺れさせる。25%の確率で相手をまひ状態にする。", ab: ["リーダーの矜持", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const SGPIPOTRONG_NAMES = ["ピポトロンG", "ぴぽとろんじー", "ピポトロンジー", "Pipotron G"];
export function sgPipotronGCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怪力の巨漢", classId: "monster", elementId: "metal", subElementId: "earth", hp: 575, atk: 40, spd: 25, form: "beast", species: "sgpipotorong", skin: "#5a6a5e", hair: "#3a4a3e", primary: "#5a6a5e", secondary: "#8a8f9a", accent: "#f4c92f", s1: ["Gの怪力パンチ", 260, "battle"], d1: "怪力のパンチで敵1体を近距離から吹き飛ばす。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["Gの大地砕き", 170, "earth"], d2: "大地を砕く衝撃で敵全体を近距離から揺らす。25%の確率で相手のすばやさが1段階低下する。", ab: ["優しい巨漢", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const BATCH13_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [DQGILGISH_NAMES, dqGilgishCard], [DQHANAMUKO_NAMES, dqHanamukoCard],
  [DQJIGANF_NAMES, dqJiganfCard], [DQWAKABA_NAMES, dqWakabaCard],
  [DQPUSUGON_NAMES, dqPusugonCard], [DQMAAMON_NAMES, dqMaamonCard],
  [DQURUBEAR_NAMES, dqUrubearCard], [DQYAMIWARASHI_NAMES, dqYamiwarashiCard],
  [DQZAIGAS_NAMES, dqZaigasCard], [SGKAKERU_NAMES, sgKakeruCard],
  [SGHIKARU_NAMES, sgHikaruCard], [SGSATORU_NAMES, sgSatoruCard],
  [SGNATSUMI_NAMES, sgNatsumiCard], [SGHAKASE_NAMES, sgHakaseCard],
  [SGCHARU_NAMES, sgCharuCard], [SGSPECTER_NAMES, sgSpecterCard],
  [SGPIPOSARU_NAMES, sgPiposaruCard], [SGPIPOTRON_NAMES, sgPipotronCard],
  [SGPIPOTRONJ_NAMES, sgPipotronJCard], [SGPIPOTRONG_NAMES, sgPipotronGCard],
];
export function batch13Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH13_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
