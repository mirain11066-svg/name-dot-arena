// @ts-nocheck
// バッチ40: にゃんこ大戦争残り8枚＋にじさんじ12枚
// カードデータ（作品別ファイル。旧 generate.ts L14122-L14230）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ40: にゃんこ大戦争残り8枚＋にじさんじ12枚 ----
// にゃんこ大戦争（ネコダラボッチ〜アシルガ）8枚と
// にじさんじ（樋口楓〜不破湊）12枚で新規20枚。月ノ美兎は
// 追加済みのため無視し、桃太郎／ももたろうは同名重複
// （同一ユニット）のため、ももたろう1枚に桃太郎を別名登録
// して、加賀美ハヤト・不破湊を繰り上げ。楓・かえで・
// ハヤト・かぐやは他作品の同名があるため裸名は登録せず、
// フルネーム・ふりがな・フリガナ・作品名つきで召喚。
// 生成ドット絵（背景あり・顔可視）19枚を sprite.tsx
// FULL_CARD_ART に所有（剣持刀也は絵未生成）。
export const NCDARABO_NAMES = ["ネコダラボッチ", "ねこだらぼっち", "ネコダラボッチ（にゃんこ大戦争）"];
export function ncdaraboCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒斑の巨神猫", classId: "monster", elementId: "earth", subElementId: "dark", hp: 278, atk: 39, spd: 24, form: "cat", species: "ncdarabo", skin: "#ffffff", hair: "#1a1a22", primary: "#ffffff", secondary: "#1a1a22", accent: "#f47a2a", s1: ["ダラボッチの大踏み", 232, "earth"], d1: "巨体で地面を踏み鳴らし、敵全体を近距離から揺らす。20%の確率で相手を恐怖状態にする。", s2: ["山脈の咆哮", 156, "dark"], d2: "山脈に響く咆哮で敵全体を遠距離から威圧する。20%の確率で相手を混乱状態にする。", ab: ["ダラボッチの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const NCKASAJIZO_NAMES = ["かさじぞう", "カサジゾウ", "かさじぞう（にゃんこ大戦争）"];
export function nckasajizoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "笠を被る地蔵猫", classId: "priest", elementId: "earth", subElementId: "light", hp: 262, atk: 33, spd: 27, form: "cat", species: "nckasajizo", skin: "#ffffff", hair: "#c8a86a", primary: "#7a3aa0", secondary: "#c8a86a", accent: "#d92b3a", s1: ["かさじぞうの恩返し", 176, "light"], d1: "地蔵の恩返しで味方全体のHPを回復する。", s2: ["笠の雪払い", 188, "earth"], d2: "雪を払った笠を投げて敵1体を遠距離から打つ。25%の確率で相手を混乱状態にする。", ab: ["かさじぞうの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const NCMOMOTARO_NAMES = ["ももたろう", "桃太郎", "モモタロウ", "ももたろう（にゃんこ大戦争）", "桃太郎（にゃんこ大戦争）"];
export function ncmomotaroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日本一を目指す桃尻猫", classId: "hero", elementId: "brave", subElementId: "battle", hp: 258, atk: 37, spd: 34, form: "cat", species: "ncmomotaro", skin: "#ffffff", hair: "#8a8a96", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["桃尻の日本一斬り", 226, "battle"], d1: "刀を振るって敵1体を近距離から斬る。25%の確率で相手を凍結状態にする。", s2: ["きびだんごの号令", 0, "brave"], d2: "きびだんごを分け合って味方全体のこうげきを1段階アップさせる。", ab: ["ももたろうの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const NCURASHIMA_NAMES = ["浦島太郎", "うらしまたろう", "ウラシマタロウ", "うらしま", "浦島太郎（にゃんこ大戦争）"];
export function ncurashimaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜宮帰りの猫漁師", classId: "hero", elementId: "water", subElementId: "brave", hp: 256, atk: 35, spd: 30, form: "cat", species: "ncurashima", skin: "#ffffff", hair: "#2a4d9b", primary: "#2f9df4", secondary: "#ffffff", accent: "#f4c92f", s1: ["玉手箱の煙", 168, "water"], d1: "玉手箱の煙を敵全体に遠距離から漂わせる。20%の確率で相手を幻状態にする。", s2: ["亀の背の釣り竿撃ち", 204, "water"], d2: "亀の背から釣り竿を振るい、敵1体を遠距離から打つ。25%の確率で相手を麻痺状態にする。", ab: ["浦島の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const NCKAGUYA_NAMES = ["かぐやひめ", "カグヤヒメ", "かぐやひめ（にゃんこ大戦争）"];
export function nckaguyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月へ帰る猫姫", classId: "mage", elementId: "light", subElementId: "leaf", hp: 250, atk: 36, spd: 33, form: "cat", species: "nckaguya", skin: "#ffffff", hair: "#1a1a22", primary: "#f2a0c0", secondary: "#ffffff", accent: "#f6df8e", s1: ["月の羽衣の光", 182, "light"], d1: "月の羽衣の光で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", s2: ["竹取の剣撃", 214, "leaf"], d2: "竹林で磨いた剣撃で敵1体を近距離から斬る。", ab: ["かぐやの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const NCTSURU_NAMES = ["ツルの恩返し", "つるのおんがえし", "ツルの恩返し（にゃんこ大戦争）"];
export function nctsuruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "機織る鶴猫", classId: "priest", elementId: "wind", subElementId: "lovely", hp: 252, atk: 34, spd: 36, form: "bird", species: "nctsuru", skin: "#ffffff", hair: "#1a1a22", primary: "#ffffff", secondary: "#f2a0c0", accent: "#d92b3a", s1: ["恩返しの反物", 172, "lovely"], d1: "織り上げた反物で味方1体のHPを回復する。", s2: ["鶴の羽ばたき返し", 196, "wind"], d2: "大きな羽ばたきで敵1体を遠距離から吹き飛ばす。25%の確率で相手を混乱状態にする。", ab: ["ツルの先手", "常に先手で攻撃する。"] });
}
export const NCNEKOLUGA_NAMES = ["ネコルガ", "ねこるが", "ネコルガ（にゃんこ大戦争）"];
export function ncnekolugaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説のルガ族", classId: "monster", elementId: "creepy", subElementId: "dark", hp: 270, atk: 38, spd: 26, form: "cat", species: "ncnekoluga", skin: "#ffffff", hair: "#e8e2d0", primary: "#ffffff", secondary: "#5e2a8a", accent: "#f2a0c0", s1: ["ケサランパサランの吹き飛ばし", 190, "creepy"], d1: "不思議な力で敵全体を遠距離から吹き飛ばす。20%の確率で相手を恐怖状態にする。", s2: ["ルガ族の怪力", 236, "dark"], d2: "ルガ族の怪力で敵1体を近距離から叩き潰す。", ab: ["ネコルガの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const NCASHIRUGA_NAMES = ["アシルガ", "あしるが", "アシルガ（にゃんこ大戦争）"];
export function ncashirugaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "長脚のルガ族", classId: "monster", elementId: "creepy", subElementId: "wind", hp: 254, atk: 35, spd: 38, form: "cat", species: "ncashiruga", skin: "#ffffff", hair: "#e8e2d0", primary: "#ffffff", secondary: "#23232e", accent: "#7cc7ff", s1: ["アシランの跳躍踏み", 218, "creepy"], d1: "長い脚で跳躍して敵1体を近距離から踏みつける。25%の確率で相手を麻痺状態にする。", s2: ["超射程の遅延波", 158, "wind"], d2: "超射程の波動で敵全体を遠距離から遅らせる。20%の確率で相手を混乱状態にする。", ab: ["アシルガの急所", "クリティカル率が30%になる。"] });
}
export const NJKAEDE_NAMES = ["樋口楓", "ひぐちかえで", "ヒグチカエデ", "樋口楓（にじさんじ）"];
export function njkaedeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "銀髪の歌姫", classId: "mage", elementId: "lovely", subElementId: "light", hp: 252, atk: 35, spd: 32, form: "humanoid", species: "njkaede", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#8a5a3a", secondary: "#d92b3a", accent: "#7a3aa0", s1: ["楓の歌声", 178, "lovely"], d1: "透き通る歌声で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["薔薇のマイクスタンド撃ち", 206, "light"], d2: "薔薇飾りのマイクスタンドで敵1体を近距離から打つ。", ab: ["樋口楓の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const NJTOYA_NAMES = ["剣持刀也", "けんもちとうや", "ケンモチトウヤ", "剣持刀也（にじさんじ）"];
export function njtoyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "制服の剣士", classId: "swordsman", elementId: "battle", subElementId: "dark", hp: 256, atk: 37, spd: 35, form: "humanoid", species: "njtoya", skin: "#ffe0d0", hair: "#3a2a5e", primary: "#26355e", secondary: "#d92b3a", accent: "#3ecf5a", s1: ["刀也の居合斬り", 224, "battle"], d1: "居合の斬撃で敵1体を近距離から斬る。", s2: ["制服の毒舌", 164, "dark"], d2: "鋭い毒舌で敵全体を遠距離から刺す。20%の確率で相手を混乱状態にする。", ab: ["剣持刀也の急所", "クリティカル率が30%になる。"] });
}
export const NJGAKU_NAMES = ["伏見ガク", "ふしみがく", "フシミガク", "伏見ガク（にじさんじ）"];
export function njgakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陰陽のエンターテイナー", classId: "hero", elementId: "light", subElementId: "dark", hp: 258, atk: 36, spd: 34, form: "humanoid", species: "njgaku", skin: "#ffe0d0", hair: "#c89a62", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["ガクの陰陽ショー", 186, "light"], d1: "陰陽のショーで敵全体を遠距離から沸かせる。20%の確率で相手を興奮状態にする。", s2: ["トップハットの奇術", 208, "dark"], d2: "トップハットの奇術で敵1体を遠距離から惑わす。25%の確率で相手を幻状態にする。", ab: ["伏見ガクの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const NJKANAE_NAMES = ["叶", "かなえ", "カナエ", "叶（にじさんじ）"];
export function njkanaeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猫クッションの天使", classId: "priest", elementId: "lovely", subElementId: "water", hp: 254, atk: 34, spd: 33, form: "humanoid", species: "njkanae", skin: "#ffe0d0", hair: "#b89a7a", primary: "#a8d8e0", secondary: "#23232e", accent: "#abd3d8", s1: ["ロトの猫パンチ", 198, "lovely"], d1: "猫クッションのロトと一緒に敵1体を近距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["天使の囁き", 0, "water"], d2: "天使のような囁きで味方全体のこうげきを1段階アップさせる。", ab: ["叶の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const NJKUZUHA_NAMES = ["葛葉", "くずは", "クズハ", "葛葉（にじさんじ）"];
export function njkuzuhaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "吸血鬼の貴公子", classId: "monster", elementId: "dark", subElementId: "horror", hp: 266, atk: 38, spd: 36, form: "humanoid", species: "njkuzuha", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#23232e", secondary: "#a01828", accent: "#d92b3a", s1: ["葛葉の吸血剣", 230, "dark"], d1: "吸血鬼の剣で敵1体を近距離から斬る。", s2: ["紅い月の魔弾", 192, "horror"], d2: "紅い月の魔力を込めた弾で敵1体を遠距離から撃つ。25%の確率で相手を恐怖状態にする。", ab: ["葛葉の吸収", "与えたダメージの25%分、自分のHPを回復する。"] });
}
export const NJSAKU_NAMES = ["笹木咲", "ささきさく", "ササキサク", "笹木咲（にじさんじ）"];
export function njsakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パンダ好きの少女", classId: "hero", elementId: "lovely", subElementId: "leaf", hp: 248, atk: 34, spd: 37, form: "humanoid", species: "njsaku", skin: "#ffe0d0", hair: "#f49ac1", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["笹木のパンダラッシュ", 210, "lovely"], d1: "パンダパーカーで突進して敵1体を近距離から打つ。", s2: ["笹の葉シャワー", 154, "leaf"], d2: "笹の葉を敵全体に遠距離から降らせる。20%の確率で相手を混乱状態にする。", ab: ["笹木咲の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。"] });
}
export const NJHIMAWARI_NAMES = ["本間ひまわり", "ほんまひまわり", "ホンマヒマワリ", "本間ひまわり（にじさんじ）"];
export function njhimawariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "向日葵の少女", classId: "mage", elementId: "leaf", subElementId: "light", hp: 250, atk: 35, spd: 32, form: "humanoid", species: "njhimawari", skin: "#ffe0d0", hair: "#c89a62", primary: "#26355e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ひまわりの陽射し", 180, "light"], d1: "向日葵のような陽射しで敵全体を遠距離から照らす。20%の確率で相手を火傷状態にする。", s2: ["本間ひまわりの手当て", 168, "leaf"], d2: "元気な手当てで味方1体のHPを回復する。", ab: ["本間ひまわりの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const NJYUIKA_NAMES = ["椎名唯華", "しいなゆいか", "シイナユイカ", "椎名唯華（にじさんじ）"];
export function njyuikaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハート瞳の少女", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 246, atk: 36, spd: 38, form: "humanoid", species: "njyuika", skin: "#ffe0d0", hair: "#f2e8f0", primary: "#f6e3c0", secondary: "#f2a0c0", accent: "#d92b3a", s1: ["唯華のハートビーム", 196, "lovely"], d1: "ハートのビームで敵1体を遠距離から射抜く。25%の確率で相手を興奮状態にする。", s2: ["椎名のいたずら電話", 152, "faker"], d2: "いたずら電話の声で敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", ab: ["椎名唯華の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const NJRIRIMU_NAMES = ["魔界ノりりむ", "まかいのりりむ", "マカイノリリム", "魔界ノりりむ（にじさんじ）"];
export function njririmuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲーム好きサキュバス", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 252, atk: 37, spd: 35, form: "humanoid", species: "njririmu", skin: "#ffe0d0", hair: "#e8c85a", primary: "#f2a0c0", secondary: "#26355e", accent: "#d44968", s1: ["りりむの魔界キック", 216, "dark"], d1: "魔界仕込みのキックで敵1体を近距離から蹴る。", s2: ["サキュバスの誘惑", 170, "lovely"], d2: "サキュバスの誘惑で敵全体を遠距離から惑わす。20%の確率で相手を興奮状態にする。", ab: ["魔界ノりりむの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。"] });
}
export const NJKIZUKU_NAMES = ["社築", "やしろきづく", "ヤシロキヅク", "社築（にじさんじ）"];
export function njkizukuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "働く社畜", classId: "hero", elementId: "normal", subElementId: "metal", hp: 264, atk: 35, spd: 29, form: "humanoid", species: "njkizuku", skin: "#ffe0d0", hair: "#2a2320", primary: "#7cc7ff", secondary: "#23232e", accent: "#d92b3a", s1: ["社築の書類投げ", 188, "metal"], d1: "山積みの書類を投げて敵1体を遠距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["残業の号令", 0, "normal"], d2: "残業の号令で味方全体のこうげきを1段階アップさせる。", ab: ["社築の執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const NJHAYATO_NAMES = ["加賀美ハヤト", "かがみはやと", "カガミハヤト", "加賀美ハヤト（にじさんじ）"];
export function njhayatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "加賀美インダストリア社長", classId: "hero", elementId: "metal", subElementId: "brave", hp: 268, atk: 38, spd: 30, form: "humanoid", species: "njhayato", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#6b4a2a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["加賀美の軍服剣", 228, "metal"], d1: "軍服姿で剣を振るい、敵1体を近距離から斬る。", s2: ["加賀美社長の号令", 0, "brave"], d2: "社長の号令で味方全体のこうげきを1段階アップさせる。", ab: ["加賀美ハヤトの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const NJMINATO_NAMES = ["不破湊", "ふわみなと", "フワミナト", "不破湊（にじさんじ）"];
export function njminatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜のホスト", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 254, atk: 36, spd: 36, form: "humanoid", species: "njminato", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#7a3aa0", accent: "#d92b3a", s1: ["湊のシャンパンコール", 184, "lovely"], d1: "シャンパンコールで敵全体を遠距離から沸かせる。20%の確率で相手を興奮状態にする。", s2: ["紫の薔薇投げ", 202, "dark"], d2: "紫の薔薇を投げて敵1体を遠距離から刺す。25%の確率で相手を幻状態にする。", ab: ["不破湊の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const BATCH40_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [NCDARABO_NAMES, ncdaraboCard], [NCKASAJIZO_NAMES, nckasajizoCard],
  [NCMOMOTARO_NAMES, ncmomotaroCard], [NCURASHIMA_NAMES, ncurashimaCard],
  [NCKAGUYA_NAMES, nckaguyaCard], [NCTSURU_NAMES, nctsuruCard],
  [NCNEKOLUGA_NAMES, ncnekolugaCard], [NCASHIRUGA_NAMES, ncashirugaCard],
  [NJKAEDE_NAMES, njkaedeCard], [NJTOYA_NAMES, njtoyaCard],
  [NJGAKU_NAMES, njgakuCard], [NJKANAE_NAMES, njkanaeCard],
  [NJKUZUHA_NAMES, njkuzuhaCard], [NJSAKU_NAMES, njsakuCard],
  [NJHIMAWARI_NAMES, njhimawariCard], [NJYUIKA_NAMES, njyuikaCard],
  [NJRIRIMU_NAMES, njririmuCard], [NJKIZUKU_NAMES, njkizukuCard],
  [NJHAYATO_NAMES, njhayatoCard], [NJMINATO_NAMES, njminatoCard],
];
export function batch40Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH40_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
