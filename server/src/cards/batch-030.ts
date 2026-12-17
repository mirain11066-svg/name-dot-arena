// @ts-nocheck
// バッチ30: FGO残り4 + ホロライブ14 + テラフォーマーズ先頭2
// カードデータ（作品別ファイル。旧 generate.ts L13053-L13159）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ30: FGO残り4 + ホロライブ14 + テラフォーマーズ先頭2 ----
// さくらみこ・星街すいせい・白上フブキ・戌神ころね・
// 兎田ぺこら・宝鐘マリンは既存カードのため無視し、
// ホロライブ続き（角巻わため〜獅白ぼたん）と
// テラフォーマーズ先頭2枚を繰り上げて20枚。
// イシュタル／オベロンは他作品の同名カードがあるため
// 作品名つき正規名＋collisions.ts候補選択に登録（裸名・
// ふりがなで候補表示）。全20枚とも生成ドット絵（背景あり・
// 顔可視）を sprite.tsx FULL_CARD_ART に所有。
export const FGOISHTAR_NAMES = ["イシュタル（FGO）", "いしゅたる（FGO）", "イシュタル（Fate）", "FGOのイシュタル", "Ishtar (FGO)"];
export function fgoIshtarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金星の女神", classId: "mage", elementId: "light", subElementId: "lovely", hp: 265, atk: 38, spd: 40, form: "humanoid", species: "fgoishtar", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#f4c92f", s1: ["山脈震撼す明星の薪", 270, "light"], d1: "金星の光を敵1体へ遠距離から放つ。25%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["天舟マアンナ", 165, "wind"], d2: "天舟の疾走で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["金星の加護", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const FGOERESHKIGAL_NAMES = ["エレシュキガル", "えれしゅきがる", "エレシュキガル", "エレシュキガル（FGO）", "エレちゃん", "Ereshkigal"];
export function fgoEreshkigalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冥界の女王", classId: "mage", elementId: "dark", subElementId: "earth", hp: 275, atk: 37, spd: 34, form: "humanoid", species: "fgoereshkigal", skin: "#ffe0d0", hair: "#f6c945", primary: "#23232e", secondary: "#5e2a8a", accent: "#f4c92f", s1: ["エレシュキガルの槍", 240, "dark"], d1: "冥界の槍で敵1体を遠距離から貫く。25%の確率で相手を呪い状態にする。", s2: ["冥界の霧", 0, "dark"], d2: "場を3ターンの間『冥界』にする。冥界では回復がダメージになる。使用後は2ターン休む。", ab: ["冥界の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const FGOMORDRED_NAMES = ["モードレッド", "もーどれっど", "モードレッド", "モードレッド（FGO）", "モーさん", "Mordred"];
export function fgoMordredCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "叛逆の騎士", classId: "knight", elementId: "battle", subElementId: "flame", hp: 285, atk: 40, spd: 38, form: "humanoid", species: "fgomordred", skin: "#ffe0d0", hair: "#f6c945", primary: "#ffffff", secondary: "#c0272d", accent: "#d92b3a", s1: ["我が麗しき父への叛逆", 275, "battle"], d1: "赤雷をまとった剣で敵1体を近距離から斬り伏せる。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["クラレントの赤雷", 170, "thunder"], d2: "赤い雷で敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["叛逆の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const FGOOBERON_NAMES = ["オベロン（FGO）", "おべろん（FGO）", "オベロン（Fate）", "FGOのオベロン", "Oberon (FGO)"];
export function fgoOberonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢の妖精王", classId: "mage", elementId: "faker", subElementId: "dark", hp: 260, atk: 36, spd: 42, form: "humanoid", species: "fgooberon", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#26355e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["夜の帳に落ちよ金色の夢", 235, "faker"], d1: "金色の夢で敵1体を遠距離から惑わす。25%の確率で相手を幻状態にする。", s2: ["妖精王の羽ばたき", 180, "wind"], d2: "蝶の羽ばたきで敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", ab: ["夢魔の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const HLSORA_NAMES = ["ときのそら", "ときのそら", "トキノソラ", "そらちゃん", "Tokino Sora"];
export function hlSoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空のアイドル", classId: "hero", elementId: "lovely", subElementId: "light", hp: 255, atk: 34, spd: 38, form: "humanoid", species: "hlsora", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#26355e", secondary: "#ffffff", accent: "#f49ac1", s1: ["そらの歌声", 215, "lovely"], d1: "歌声で敵1体を遠距離から魅了する。25%の確率で相手を興奮状態にする。", s2: ["空色のステージ", 185, "light"], d2: "空色のステージの輝きで味方全体のHPを回復する。", ab: ["ときのそらの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const HLROBOCO_NAMES = ["ロボ子さん", "ろぼこさん", "ロボ子", "ろぼこ", "ロボコサン", "Robocosan"];
export function hlRobocoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "高性能ロボット", classId: "robot", elementId: "metal", subElementId: "thunder", hp: 270, atk: 36, spd: 36, form: "humanoid", species: "hlroboco", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#ffffff", secondary: "#23232e", accent: "#f06292", s1: ["ロボ子のレーザー", 255, "thunder"], d1: "レーザーで敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", s2: ["ロボ子の応援", 0, "metal"], d2: "高性能な応援で味方全体のこうげきを1段階アップさせる。", ab: ["高性能ボディ", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const HLAZKI_NAMES = ["AZKi", "あずき", "アズキ", "AZKi（ホロライブ）", "あずき（ホロライブ）"];
export function hlAzkiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "開拓者の歌姫", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 250, atk: 35, spd: 40, form: "humanoid", species: "hlazki", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#7cc7ff", accent: "#f49ac1", s1: ["AZKiの歌声", 225, "wind"], d1: "歌声で敵1体を遠距離から惑わす。25%の確率で相手を混乱状態にする。", s2: ["開拓のメロディ", 155, "lovely"], d2: "開拓のメロディで味方全体のHPを回復する。", ab: ["開拓者の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const HLMATSURI_NAMES = ["夏色まつり", "なついろまつり", "ナツイロマツリ", "まつり", "まつりちゃん", "Natsuiro Matsuri"];
export function hlMatsuriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夏色のチアリーダー", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 260, atk: 36, spd: 39, form: "humanoid", species: "hlmatsuri", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f4c92f", secondary: "#23232e", accent: "#e07b2a", s1: ["まつりのチアダンス", 250, "flame"], d1: "チアダンスの勢いで敵1体を近距離から弾く。25%の確率で相手を興奮状態にする。", s2: ["夏色の声援", 0, "lovely"], d2: "夏色の声援で味方全体のこうげきを1段階アップさせる。", ab: ["まつりの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const HLAYAME_NAMES = ["百鬼あやめ", "なきりあやめ", "ナキリアヤメ", "あやめ（ホロライブ）", "Nakiri Ayame"];
export function hlAyameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼神の巫女", classId: "swordsman", elementId: "dark", subElementId: "flame", hp: 265, atk: 38, spd: 42, form: "humanoid", species: "hlayame", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#23232e", secondary: "#c0272d", accent: "#f49ac1", s1: ["羅刹・阿修羅", 265, "dark"], d1: "双刀で敵1体を近距離から斬る。25%の確率で相手を恐怖状態にする。", s2: ["鬼火の舞", 160, "flame"], d2: "鬼火の舞で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["鬼神の急所", "クリティカル率が30%になる。"] });
}
export const HLSUBARU_NAMES = ["大空スバル", "おおぞらすばる", "オオゾラスバル", "スバル（ホロライブ）", "Oozora Subaru"];
export function hlSubaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気なマネージャー", classId: "hero", elementId: "battle", subElementId: "wind", hp: 270, atk: 37, spd: 40, form: "humanoid", species: "hlsubaru", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["スバルのタックル", 235, "battle"], d1: "全力のタックルで敵1体を近距離から吹き飛ばす。25%の確率で相手を麻痺状態にする。", s2: ["大空の声援", 180, "wind"], d2: "大空へ響く声援で味方全体のHPを回復する。", ab: ["スバルの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const HLMIO_NAMES = ["大神ミオ", "おおかみみお", "オオカミミオ", "ミオ（ホロライブ）", "Ookami Mio"];
export function hlMioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "森の占い師", classId: "mage", elementId: "earth", subElementId: "lovely", hp: 260, atk: 35, spd: 36, form: "humanoid", species: "hlmio", skin: "#ffe0d0", hair: "#23232e", primary: "#c0272d", secondary: "#ffffff", accent: "#f4c92f", s1: ["ミオの占い", 220, "psycho"], d1: "占いの力で敵1体を遠距離から惑わす。25%の確率で相手を幻状態にする。", s2: ["森の手当て", 190, "lovely"], d2: "森の手当てで味方1体のHPを回復する。", ab: ["大神の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const HLOKAYU_NAMES = ["猫又おかゆ", "ねこまたおかゆ", "ネコマタオカユ", "おかゆ", "Nekomata Okayu"];
export function hlOkayuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "おにぎりゃー", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 250, atk: 36, spd: 43, form: "humanoid", species: "hlokayu", skin: "#ffe0d0", hair: "#c9a8e8", primary: "#5e2a8a", secondary: "#8a8a9a", accent: "#f49ac1", s1: ["おかゆの爪", 245, "dark"], d1: "鋭い爪で敵1体を近距離から切り裂く。25%の確率で相手を毒状態にする。", s2: ["おにぎりの誘惑", 155, "lovely"], d2: "おにぎりの誘惑で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", ab: ["猫又の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const HLFLARE_NAMES = ["不知火フレア", "しらぬいふれあ", "シラヌイフレア", "フレア（ホロライブ）", "Shiranui Flare"];
export function hlFlareCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハーフエルフの弓手", classId: "ranger", elementId: "flame", subElementId: "wind", hp: 255, atk: 37, spd: 41, form: "humanoid", species: "hlflare", skin: "#ffe0d0", hair: "#f6c945", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["フレアの弓", 260, "flame"], d1: "炎の矢で敵1体を遠距離から射抜く。25%の確率で相手をやけど状態にする。", s2: ["炎の矢雨", 170, "flame"], d2: "炎の矢の雨で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["エルフの急所", "クリティカル率が30%になる。"] });
}
export const HLNOEL_NAMES = ["白銀ノエル", "しろがねのえる", "シロガネノエル", "ノエル（ホロライブ）", "Shirogane Noel"];
export function hlNoelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白銀の騎士", classId: "knight", elementId: "metal", subElementId: "light", hp: 290, atk: 38, spd: 34, form: "humanoid", species: "hlnoel", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["ノエルのメイス", 240, "metal"], d1: "メイスで敵1体を近距離から叩く。25%の確率で相手を麻痺状態にする。", s2: ["白銀騎士の号令", 0, "light"], d2: "騎士の号令で味方全体のこうげきを1段階アップさせる。", ab: ["白銀の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const HLWATAME_NAMES = ["角巻わため", "つのまきわため", "ツノマキワタメ", "わため", "Tsunomaki Watame"];
export function hlWatameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "つのまきの吟遊詩人", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 255, atk: 34, spd: 37, form: "humanoid", species: "hlwatame", skin: "#ffe0d0", hair: "#f6e3a1", primary: "#ffffff", secondary: "#f49ac1", accent: "#c0272d", s1: ["わための歌声", 215, "wind"], d1: "歌声で敵1体を遠距離から惑わす。25%の確率で相手を混乱状態にする。", s2: ["角巻の子守唄", 175, "lovely"], d2: "子守唄の響きで味方全体のHPを回復する。", ab: ["わための癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const HLTOWA_NAMES = ["常闇トワ", "とこやみとわ", "トコヤミトワ", "トワ", "Tokoyami Towa"];
export function hlTowaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小悪魔の歌姫", classId: "mage", elementId: "dark", subElementId: "flame", hp: 260, atk: 37, spd: 40, form: "humanoid", species: "hltowa", skin: "#ffe0d0", hair: "#f49ac1", primary: "#ffffff", secondary: "#23232e", accent: "#f06292", s1: ["トワの歌声", 255, "dark"], d1: "歌声で敵1体を遠距離から蝕む。25%の確率で相手を呪い状態にする。", s2: ["常闇の炎", 165, "flame"], d2: "常闇の炎で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["小悪魔の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。"] });
}
export const HLLAMY_NAMES = ["雪花ラミィ", "ゆきはならみぃ", "ユキハナラミィ", "ラミィ", "Yukihana Lamy"];
export function hlLamyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雪のエルフ", classId: "mage", elementId: "ice", subElementId: "water", hp: 255, atk: 36, spd: 38, form: "humanoid", species: "hllamy", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#7cc7ff", secondary: "#ffffff", accent: "#26355e", s1: ["ラミィの氷雪", 235, "ice"], d1: "氷雪で敵1体を遠距離から凍らせる。25%の確率で相手を凍結状態にする。", s2: ["雪花の吹雪", 185, "ice"], d2: "吹雪で敵全体を遠距離から凍らせる。20%の確率で相手を凍結状態にする。", ab: ["雪花の吸収", "与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const HLBOTAN_NAMES = ["獅白ぼたん", "ししろぼたん", "シシロボタン", "ぼたん（ホロライブ）", "Shishiro Botan"];
export function hlBotanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白獅子の狙撃手", classId: "assassin", elementId: "metal", subElementId: "wind", hp: 265, atk: 38, spd: 42, form: "humanoid", species: "hlbotan", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#23232e", accent: "#7cc7ff", s1: ["ぼたんの狙撃", 270, "metal"], d1: "狙撃で敵1体を遠距離から撃ち抜く。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["ライオンの咆哮", 160, "wind"], d2: "咆哮で敵全体を近距離から怯ませる。20%の確率で相手を混乱状態にする。", ab: ["白獅子の急所", "クリティカル率が30%になる。"] });
}
export const TFAKARI_NAMES = ["膝丸燈", "ひざまるあかり", "ヒザマルアカリ", "燈（テラフォーマーズ）", "Hizamaru Akari"];
export function tfAkariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "火星の手術者", classId: "hero", elementId: "battle", subElementId: "thunder", hp: 275, atk: 38, spd: 39, form: "humanoid", species: "tfakari", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["膝丸の蹴撃", 255, "battle"], d1: "手術の力を込めた蹴りで敵1体を近距離から弾く。25%の確率で相手を麻痺状態にする。", s2: ["燈の手当て", 175, "lovely"], d2: "燈の手当てで味方1体のHPを回復する。", ab: ["燈の吸収", "与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const TFSHOKICHI_NAMES = ["小町小吉", "こまちしょうきち", "コマチショウキチ", "小吉", "Komachi Shokichi"];
export function tfShokichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オオスズメバチの手術", classId: "hero", elementId: "battle", subElementId: "flame", hp: 285, atk: 39, spd: 38, form: "humanoid", species: "tfshokichi", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#f4c92f", s1: ["小吉の針", 265, "battle"], d1: "スズメバチの針で敵1体を近距離から刺す。25%の確率で相手を毒状態にする。", s2: ["スズメバチの羽音", 175, "wind"], d2: "羽音の振動で敵全体を近距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["小吉の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const BATCH30_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [FGOISHTAR_NAMES, fgoIshtarCard], [FGOERESHKIGAL_NAMES, fgoEreshkigalCard],
  [FGOMORDRED_NAMES, fgoMordredCard], [FGOOBERON_NAMES, fgoOberonCard],
  [HLSORA_NAMES, hlSoraCard], [HLROBOCO_NAMES, hlRobocoCard],
  [HLAZKI_NAMES, hlAzkiCard], [HLMATSURI_NAMES, hlMatsuriCard],
  [HLAYAME_NAMES, hlAyameCard], [HLSUBARU_NAMES, hlSubaruCard],
  [HLMIO_NAMES, hlMioCard], [HLOKAYU_NAMES, hlOkayuCard],
  [HLFLARE_NAMES, hlFlareCard], [HLNOEL_NAMES, hlNoelCard],
  [HLWATAME_NAMES, hlWatameCard], [HLTOWA_NAMES, hlTowaCard],
  [HLLAMY_NAMES, hlLamyCard], [HLBOTAN_NAMES, hlBotanCard],
  [TFAKARI_NAMES, tfAkariCard], [TFSHOKICHI_NAMES, tfShokichiCard],
];
export function batch30Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH30_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
