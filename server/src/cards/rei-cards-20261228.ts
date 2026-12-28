// @ts-nocheck
// nda-rei-cards-v1 レイのカード3枚＋エレキビー／サラマンドを召喚固定カード化 (2026-12-28、未來指示)
// もぐらねこN・つよつよドラゴンSR・さいきょーペンギンRは新規生成ドット絵（文字なし）。
// エレキビーSR／サラマンドRはチュートリアルレンタルと同仕様・同絵で召喚でもヒット。
import { extraFixedCard } from "../card-core";
export const REI_CARDS_RARITY = { "moguraneko": "normal", "tsuyotsuyo-dragon": "sr", "saikyo-penguin": "rare", "elekibee": "sr", "salamand": "rare", "turtle-king": "sr", "omatsuri-man": "rare", "ultra-bird": "sr" }; // nda-ep2-wave2-v1 // nda-rei-cards-v1 指定レアリティ（強さ再判定で上書きされないよう actions へピン）
export const REI_CARDS_HP = { "moguraneko": 820, "tsuyotsuyo-dragon": 980, "saikyo-penguin": 900, "elekibee": 950, "salamand": 850, "turtle-king": 700, "omatsuri-man": 640, "ultra-bird": 780 }; // nda-ep2-wave2-v1
const DEFS = [
  { name: "もぐらねこ", aliases: ["もぐらねこ", "モグラネコ", "もぐら猫"], rarity: "normal", def: 30,
    cfg: { epithet: "土の中のねこ", classId: "monster", elementId: "earth", subElementId: "leaf", hp: 820, atk: 30, spd: 26, form: "beast", species: "moguraneko",
      skin: "#f3e2c7", hair: "#8a5a33", primary: "#8a5a33", secondary: "#f3e2c7", accent: "#7fb069",
      s1: ["どろんこひっかき", 190, "earth"], d1: "土まみれの爪で相手1体に近距離からひっかく。",
      s2: ["土かぶせ", 120, "earth"], d2: "相手全体に遠距離から土をかける。使った後は1ターン使えない。",
      ab: ["あなほり上手", "攻撃した敵を20%の確率でひるみ状態にする。"] } },
  { name: "つよつよドラゴン", aliases: ["つよつよドラゴン", "ツヨツヨドラゴン", "つよつよどらごん"], rarity: "sr", def: 34,
    cfg: { epithet: "小さくてもつよつよ", classId: "monster", elementId: "dragon", subElementId: "flame", hp: 980, atk: 42, spd: 38, form: "beast", species: "tsuyotsuyo-dragon",
      skin: "#e2483a", hair: "#f4b92f", primary: "#e2483a", secondary: "#ffd166", accent: "#fb8500",
      s1: ["つよつよフレイム", 260, "flame"], d1: "つよつよな炎を相手1体に遠距離から吹きつける。",
      s2: ["ドラゴンダイブ", 150, "dragon"], d2: "翼を広げて相手全体へ近距離から突っ込む。使った後は2ターン使えない。",
      ab: ["つよつよの炎", "攻撃した敵を20%の確率でやけど状態にする。"] } },
  { name: "さいきょーペンギン", aliases: ["さいきょーペンギン", "サイキョーペンギン", "さいきょうペンギン", "最強ペンギン"], rarity: "rare", def: 40,
    cfg: { epithet: "氷のさいきょー", classId: "monster", elementId: "ice", subElementId: "brave", hp: 900, atk: 36, spd: 24, form: "beast", species: "saikyo-penguin",
      skin: "#ffffff", hair: "#20242e", primary: "#20242e", secondary: "#ffffff", accent: "#e2483a",
      s1: ["さいきょーパンチ", 240, "brave"], d1: "さいきょーの翼パンチで相手1体に近距離から攻撃する。",
      s2: ["こおりのいかく", 0, "ice"], d2: "冷たい威圧で相手全体のこうげきを1段階下げる。使った後は1ターン使えない。",
      ab: ["さいきょーの構え", "受けるダメージが20%軽減される。"] } },
  { name: "エレキビー", aliases: ["エレキビー", "えれきびー"], rarity: "sr", def: 28,
    cfg: { epithet: "雷針のハチ", classId: "monster", elementId: "thunder", subElementId: null, hp: 950, atk: 38, spd: 46, form: "beast", species: "elekibee",
      skin: "#f6cf2e", hair: "#f6cf2e", primary: "#f6cf2e", secondary: "#20242e", accent: "#ffe95e",
      s1: ["サンダーニードル", 220, "thunder"], d1: "電気を帯びた針で敵1体に近距離から突き刺す。",
      s2: ["いかく", 0, "normal"], d2: "羽音と威圧で敵全体のこうげきを1段階下げる。10%の確率ですくみ状態にする。",
      ab: ["麻痺針", "攻撃した敵を25%の確率で麻痺状態にする。"] } },
  { name: "サラマンド", aliases: ["サラマンド", "さらまんど"], rarity: "rare", def: 30,
    cfg: { epithet: "炎のサラマンダー", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 850, atk: 36, spd: 34, form: "beast", species: "salamand",
      skin: "#d94f2a", hair: "#d94f2a", primary: "#d94f2a", secondary: "#f49a3c", accent: "#ffb703",
      s1: ["火炎ブレス", 130, "flame"], d1: "炎の息を敵全体に遠距離から吹きつける。25%の確率でやけど状態にする。",
      s2: ["噛みつき", 230, "dark"], d2: "鋭い牙で敵1体に近距離から噛みつく。30%の確率で拘束状態にする。",
      ab: ["火耐性", "ヒート属性のわざで受けるダメージが50%軽減される。"] } },
  { name: "タートルキング", aliases: ["タートルキング", "たーとるきんぐ"], rarity: "sr", def: 42,
    cfg: { epithet: "川辺の長老", classId: "monster", elementId: "water", subElementId: "earth", hp: 700, atk: 35, spd: 28, form: "beast", species: "turtle-king",
      skin: "#7a9a5b", hair: "#f4b92f", primary: "#1f7a8c", secondary: "#f7e7bd", accent: "#ffd166",
      s1: ["キングスピン", 250, "normal"], d1: "甲羅で回転して相手1体に近距離からぶつかる。自分のすばやさが1段階上昇する。",
      s2: ["ウォーターブレス", 130, "water"], d2: "水の息を相手全体に遠距離から吹きつける。30%の確率ですばやさが1段階下がる。",
      ab: ["年の功", "2ターン目のターン開始時にぼうぎょが1段階上昇する。"] } },
  { name: "お祭り男", aliases: ["お祭り男", "おまつりおとこ", "おまつり男"], rarity: "rare", def: 28,
    cfg: { epithet: "祭りの担ぎ手", classId: "human", elementId: "brave", subElementId: "fire", hp: 640, atk: 34, spd: 36, form: "human", species: "omatsuri-man",
      skin: "#f2c49b", hair: "#20242e", primary: "#274690", secondary: "#ffffff", accent: "#e2483a",
      s1: ["神輿アタック", 220, "brave"], d1: "神輿を担いで相手1体に近距離から突っ込む。20%の確率でひるみ状態にする。",
      s2: ["提灯投げ", 140, "fire"], d2: "燃える提灯を相手全体に遠距離から投げる。20%の確率でやけど状態にする。使った後は1ターン使えない。",
      ab: ["祭り囃子", "攻撃した敵を20%の確率で興奮状態にする。"] } },
  { name: "ウルトラバード", aliases: ["ウルトラバード", "うるとらばーど"], rarity: "sr", def: 30,
    cfg: { epithet: "虹翼の大鳥", classId: "monster", elementId: "wind", subElementId: "light", hp: 780, atk: 40, spd: 48, form: "beast", species: "ultra-bird",
      skin: "#f7e7bd", hair: "#e2483a", primary: "#7c4dff", secondary: "#ffd166", accent: "#35c4b5",
      s1: ["ウルトラダイブ", 250, "wind"], d1: "急降下して相手1体に近距離から突っ込む。自分のすばやさが1段階上昇する。",
      s2: ["虹色の羽根", 140, "light"], d2: "虹色の羽根を相手全体に遠距離から降らせる。20%の確率で幻状態にする。使った後は1ターン使えない。",
      ab: ["虹の羽衣", "攻撃した敵を20%の確率で幻状態にする。"] } },
];
export function reiCards20261228Card(name) {
  const d = DEFS.find((x) => x.aliases.includes(name));
  if (!d) return null;
  const c = extraFixedCard(d.name, d.cfg);
  return { ...c, rarity: d.rarity, def: d.def };
}
