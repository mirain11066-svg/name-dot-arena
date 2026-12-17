// @ts-nocheck
// バッチ52: ラスト・オブ・アス残り2枚＋ゴースト・オブ・ツシマ18枚
// カードデータ（作品別ファイル。旧 generate.ts L15344-L15439）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ52: ラスト・オブ・アス残り2枚＋ゴースト・オブ・ツシマ18枚 ----
// ふりがな・フリガナ・中黒なしでも召喚可。アイザックの裸名は
// 他作品と衝突するため collisions.ts に候補登録。各キャラ画像を
// 1人ずつ調べ、生成ドット絵20枚（背景あり・顔可視）を sprite.tsx
// FULL_CARD_ART に所有。ラスト・オブ・アス「生存者の本能」と
// ツシマ「対峙の型」（HP満タンで与ダメージ+12%、battle.tsx
// gotStandoffMult）。
export const TLMANNY_NAMES = ["マニー", "まにー", "マニー・アルバレス", "マニーアルバレス", "まにー・あるばれす", "まにーあるばれす", "マニー（ラスト・オブ・アス）", "ラスト・オブ・アスのマニー", "Manny Alvarez"];
export function tlmannyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "WLFの狙撃手", classId: "ranger", elementId: "battle", subElementId: "metal", hp: 266, atk: 38, spd: 34, form: "humanoid", species: "tlmanny", skin: "#c98a5a", hair: "#1a1a22", primary: "#5a6b3a", secondary: "#c9a86a", accent: "#8d99b8", s1: ["マニーのライフル", 236, "metal"], d1: "ライフルで敵1体を遠距離から撃ち抜く。", s2: ["マニーの手榴弾", 160, "flame"], d2: "手榴弾を投げ込んで敵全体を遠距離から爆破する。20%の確率で相手をやけど状態にする。", ab: ["マニーの急所", "クリティカル率が30%になる。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLISAAC_NAMES = ["アイザック・ディクソン", "アイザックディクソン", "あいざっく・でぃくそん", "あいざっくでぃくそん", "アイザック（ラスト・オブ・アス）", "ラスト・オブ・アスのアイザック", "Isaac Dixon"];
export function tlisaacCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "WLFの指導者", classId: "knight", elementId: "dark", subElementId: "metal", hp: 284, atk: 40, spd: 28, form: "humanoid", species: "tlisaac", skin: "#6d4c2a", hair: "#1a1a22", primary: "#5a6b3a", secondary: "#23232e", accent: "#c0c8d4", s1: ["アイザックの号令", 0, "dark"], d1: "WLF総司令の号令で敵全体のこうげきを1段階低下させる。", s2: ["アイザックの拳銃", 238, "metal"], d2: "拳銃で敵1体を遠距離から撃ち抜く。", ab: ["アイザックの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const GOTJIN_NAMES = ["境井仁", "さかいじん", "サカイジン", "境井 仁", "冥人", "めいじん", "境井仁（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの境井仁", "Jin Sakai"];
export function gotjinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "対馬の冥人", classId: "knight", elementId: "brave", subElementId: "wind", hp: 286, atk: 40, spd: 38, form: "humanoid", species: "gotjin", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#3a4a5a", accent: "#d92b3a", s1: ["冥人の太刀", 248, "battle"], d1: "冥人の太刀で敵1体を近距離から斬り裂く。使用後は1ターン休む。", s2: ["くない投げ", 168, "metal"], d2: "くないを投げつけて敵全体を遠距離から切り裂く。20%の確率で相手を麻痺状態にする。", ab: ["境井仁の先手", "常に先手で攻撃する。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTSHIMURA_NAMES = ["志村", "しむら", "シムラ", "志村（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの志村", "Lord Shimura"];
export function gotshimuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "対馬の地頭", classId: "knight", elementId: "brave", subElementId: "metal", hp: 280, atk: 39, spd: 30, form: "humanoid", species: "gotshimura", skin: "#f2c79b", hair: "#3a2a1a", primary: "#8a6a2a", secondary: "#ffffff", accent: "#d92b3a", s1: ["志村の太刀", 242, "battle"], d1: "地頭の太刀で敵1体を近距離から斬り裂く。", s2: ["地頭の号令", 0, "brave"], d2: "地頭の号令で味方全体のこうげきを1段階アップさせる。", ab: ["志村の絆", "味方全員が立っている間、こうげきが1.2倍になる。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTYUNA_NAMES = ["ゆな", "ユナ", "ゆな（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマのゆな", "Yuna (Ghost of Tsushima)"];
export function gotyunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鑓川の盗賊", classId: "ranger", elementId: "wind", subElementId: "dark", hp: 254, atk: 36, spd: 42, form: "humanoid", species: "gotyuna", skin: "#ffe0d0", hair: "#1a1a22", primary: "#a83232", secondary: "#5a5a72", accent: "#f4c92f", s1: ["ゆなの弓矢", 224, "wind"], d1: "弓矢で敵1体を遠距離から射抜く。", s2: ["ゆなの短刀", 214, "battle"], d2: "短刀で敵1体を近距離から切りつける。", ab: ["ゆなの身捌き", "25%の確率で攻撃を回避する。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTTAKA_NAMES = ["たか", "タカ（ゴースト・オブ・ツシマ）", "たか（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマのたか", "Taka (Ghost of Tsushima)"];
export function gottakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鑓川の鍛冶屋", classId: "hero", elementId: "flame", subElementId: "metal", hp: 248, atk: 34, spd: 32, form: "humanoid", species: "gottaka", skin: "#f2c79b", hair: "#1a1a22", primary: "#e8dcc0", secondary: "#5a4a3a", accent: "#f07f2e", s1: ["たかの金槌", 212, "metal"], d1: "鍛冶屋の金槌で敵1体を近距離から叩きつける。20%の確率で相手をすくみ状態にする。", s2: ["たかの手当て", 168, "light"], d2: "姉を思う手当てで味方1体のHPを回復する。", ab: ["たかの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTMASAKO_NAMES = ["政子", "まさこ", "マサコ", "安達政子", "あだちまさこ", "政子（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの政子", "Lady Masako"];
export function gotmasakoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "安達家の女武者", classId: "knight", elementId: "battle", subElementId: "leaf", hp: 272, atk: 39, spd: 33, form: "humanoid", species: "gotmasako", skin: "#ffe0d0", hair: "#8a8a9a", primary: "#2e5a3a", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["政子の薙刀", 238, "battle"], d1: "薙刀で敵1体を近距離から薙ぎ払う。", s2: ["政子の弓矢", 218, "wind"], d2: "弓矢で敵1体を遠距離から射抜く。", ab: ["政子の執念", "ダメージを受けるたび、こうげきが1段階アップする。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTISHIKAWA_NAMES = ["石川先生", "いしかわせんせい", "イシカワセンセイ", "石川先生（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの石川先生", "Sensei Ishikawa"];
export function gotishikawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "弓の達人", classId: "ranger", elementId: "wind", subElementId: "brave", hp: 258, atk: 38, spd: 34, form: "humanoid", species: "gotishikawa", skin: "#f2c79b", hair: "#3a2a1a", primary: "#23232e", secondary: "#e8dcc0", accent: "#2e7d32", s1: ["石川先生の長弓", 244, "wind"], d1: "長弓の一射で敵1体を遠距離から射抜く。使用後は1ターン休む。", s2: ["石川先生の矢雨", 162, "wind"], d2: "矢の雨で敵全体を遠距離から射抜く。", ab: ["石川先生の急所", "クリティカル率が30%になる。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTRYUZO_NAMES = ["竜三", "りゅうぞう", "リュウゾウ", "竜三（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの竜三", "Ryuzo"];
export function gotryuzoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "麦藁帽子の浪人", classId: "knight", elementId: "dark", subElementId: "wind", hp: 270, atk: 39, spd: 36, form: "humanoid", species: "gotryuzo", skin: "#f2c79b", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#c9a86a", accent: "#d92b3a", s1: ["竜三の太刀", 240, "battle"], d1: "浪人の太刀で敵1体を近距離から斬り裂く。", s2: ["竜三の牽制", 0, "psycho"], d2: "麦藁帽子衆の牽制で敵全体のすばやさを1段階低下させる。", ab: ["竜三の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTNORIO_NAMES = ["典雄", "のりお", "ノリオ", "典雄（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの典雄", "Norio"];
export function gotnorioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鑓川の僧兵", classId: "priest", elementId: "light", subElementId: "brave", hp: 274, atk: 38, spd: 30, form: "humanoid", species: "gotnorio", skin: "#f2c79b", hair: "#1a1a22", primary: "#7ab648", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["典雄の薙刀", 236, "battle"], d1: "僧兵の薙刀で敵1体を近距離から薙ぎ払う。", s2: ["典雄の読経", 0, "light"], d2: "力強い読経で味方全体のこうげきを1段階アップさせる。", ab: ["典雄の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTHARUNOBU_NAMES = ["安達晴信", "あだちはるのぶ", "アダチハルノブ", "安達晴信（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの安達晴信", "Harunobu Adachi"];
export function gotharunobuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "安達家の当主", classId: "knight", elementId: "brave", subElementId: "flame", hp: 276, atk: 40, spd: 31, form: "humanoid", species: "gotharunobu", skin: "#f2c79b", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["晴信の太刀", 246, "battle"], d1: "当主の太刀で敵1体を近距離から斬り裂く。使用後は1ターン休む。", s2: ["一騎打ちの名乗り", 0, "brave"], d2: "一騎打ちの名乗りで敵全体のこうげきを1段階低下させる。", ab: ["晴信の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTKHOTUN_NAMES = ["コトゥン・ハーン", "コトゥンハーン", "ことぅん・はーん", "ことぅんはーん", "ハーン", "コトゥン・ハーン（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマのコトゥン・ハーン", "Khotun Khan"];
export function gotkhotunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蒙古軍の総大将", classId: "knight", elementId: "dark", subElementId: "flame", hp: 288, atk: 40, spd: 34, form: "humanoid", species: "gotkhotun", skin: "#c98a5a", hair: "#1a1a22", primary: "#8a8a9a", secondary: "#5a4a3a", accent: "#d92b3a", s1: ["ハーンの関刀", 250, "battle"], d1: "巨大な関刀で敵1体を近距離から薙ぎ払う。使用後は1ターン休む。", s2: ["火矢の雨", 170, "flame"], d2: "火矢の雨で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["ハーンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTKHANCLOSE_NAMES = ["ハーンの側近", "はーんのそっきん", "コトゥン・ハーンの側近", "ことぅんはーんのそっきん", "ハーンの側近（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマのハーンの側近"];
export function gotkhancloseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蒙古軍の将軍", classId: "knight", elementId: "metal", subElementId: "dark", hp: 272, atk: 39, spd: 32, form: "humanoid", species: "gotkhanclose", skin: "#c98a5a", hair: "#1a1a22", primary: "#5a4a3a", secondary: "#8a8a9a", accent: "#d92b3a", s1: ["側近の槍", 234, "battle"], d1: "蒙古の槍で敵1体を近距離から突き刺す。", s2: ["騎馬隊の突撃", 166, "earth"], d2: "騎馬隊の突撃で敵全体を遠距離から蹴散らす。", ab: ["側近の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTADACHISAMURAI_NAMES = ["安達家の侍", "あだちけのさむらい", "安達家の侍（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの安達家の侍"];
export function gotadachisamuraiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "安達家に仕える侍", classId: "knight", elementId: "brave", subElementId: "metal", hp: 260, atk: 37, spd: 33, form: "humanoid", species: "gotadachisamurai", skin: "#f2c79b", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["安達家の太刀", 228, "battle"], d1: "安達家の太刀で敵1体を近距離から斬り裂く。", s2: ["安達家の弓矢", 212, "wind"], d2: "弓矢で敵1体を遠距離から射抜く。", ab: ["安達家の絆", "味方全員が立っている間、こうげきが1.2倍になる。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTYURIKO_NAMES = ["百合", "ゆり", "ユリ", "百合（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの百合", "Yuriko (Ghost of Tsushima)"];
export function gotyurikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "境井家の世話役", classId: "priest", elementId: "lovely", subElementId: "leaf", hp: 242, atk: 32, spd: 28, form: "humanoid", species: "gotyuriko", skin: "#ffe0d0", hair: "#5a5a72", primary: "#e8dcc0", secondary: "#23232e", accent: "#f49ac1", s1: ["百合の手当て", 176, "light"], d1: "世話役の手当てで味方1体のHPを回復する。", s2: ["百合の薬草", 158, "light"], d2: "薬草の香りで味方全体のHPを回復する。", ab: ["百合の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTTOMOE_NAMES = ["巴", "ともえ", "トモエ", "巴（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの巴", "Tomoe (Ghost of Tsushima)"];
export function gottomoeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "石川先生の弟子", classId: "ranger", elementId: "wind", subElementId: "dark", hp: 256, atk: 37, spd: 39, form: "humanoid", species: "gottomoe", skin: "#ffe0d0", hair: "#1a1a22", primary: "#e07a2e", secondary: "#2a4d9b", accent: "#ffffff", s1: ["巴の長弓", 232, "wind"], d1: "長弓で敵1体を遠距離から射抜く。", s2: ["巴の炎矢", 164, "flame"], d2: "炎矢で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["巴の悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTYARIKAWAMONK_NAMES = ["鑓川の僧兵", "やりかわのそうへい", "鑓川の僧兵（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの鑓川の僧兵"];
export function gotyarikawamonkCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鑓川を守る僧兵", classId: "priest", elementId: "light", subElementId: "earth", hp: 268, atk: 38, spd: 29, form: "humanoid", species: "gotyarikawamonk", skin: "#f2c79b", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#6d4c41", accent: "#f4c92f", s1: ["僧兵の薙刀", 230, "battle"], d1: "僧兵の薙刀で敵1体を近距離から薙ぎ払う。", s2: ["僧兵の読経", 0, "light"], d2: "読経の響きで敵全体のすばやさを1段階低下させる。", ab: ["僧兵の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTKENJI_NAMES = ["堅二", "けんじ", "ケンジ", "堅二（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの堅二", "Kenji (Ghost of Tsushima)"];
export function gotkenjiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "酒売りの商人", classId: "hero", elementId: "faker", subElementId: "water", hp: 246, atk: 33, spd: 36, form: "humanoid", species: "gotkenji", skin: "#f2c79b", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#c9a86a", accent: "#38bdf8", s1: ["堅二の酒樽", 198, "water"], d1: "酒樽を投げつけて敵1体を遠距離から酔わせる。20%の確率で相手を混乱状態にする。", s2: ["堅二の口車", 0, "faker"], d2: "巧みな口車で味方全体のこうげきを1段階アップさせる。", ab: ["堅二の身捌き", "25%の確率で攻撃を回避する。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTMANZO_NAMES = ["万蔵", "まんぞう", "マンゾウ", "万蔵（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの万蔵", "Manzo (Ghost of Tsushima)"];
export function gotmanzoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蝮の兄弟", classId: "hero", elementId: "horror", subElementId: "dark", hp: 262, atk: 38, spd: 31, form: "humanoid", species: "gotmanzo", skin: "#f2c79b", hair: "#1a1a22", primary: "#3a3a2a", secondary: "#5a4a3a", accent: "#7a2a2a", s1: ["万蔵の棍棒", 226, "battle"], d1: "棍棒で敵1体を近距離から殴りつける。20%の確率で相手を恐怖状態にする。", s2: ["万蔵の脅し", 0, "horror"], d2: "蝮の兄弟の脅しで敵全体のこうげきを1段階低下させる。", ab: ["万蔵の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const GOTBIWA_NAMES = ["浮世草の琵琶法師", "うきよぐさのびわほうし", "琵琶法師", "びわほうし", "浮世草の琵琶法師（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの浮世草の琵琶法師"];
export function gotbiwaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "浮世草を語る法師", classId: "priest", elementId: "psycho", subElementId: "light", hp: 250, atk: 35, spd: 33, form: "humanoid", species: "gotbiwa", skin: "#6d4c2a", hair: "#1a1a22", primary: "#e8dcc0", secondary: "#2a3a5a", accent: "#f4c92f", s1: ["琵琶の音色", 218, "psycho"], d1: "琵琶の音色で敵1体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", s2: ["浮世草の語り", 0, "light"], d2: "浮世草の語りで味方全体のこうげきを1段階アップさせる。", ab: ["琵琶法師の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const BATCH52_CARDS: [string[], (name: string) => GeneratedCard][] = [[TLMANNY_NAMES, tlmannyCard], [TLISAAC_NAMES, tlisaacCard], [GOTJIN_NAMES, gotjinCard], [GOTSHIMURA_NAMES, gotshimuraCard], [GOTYUNA_NAMES, gotyunaCard], [GOTTAKA_NAMES, gottakaCard], [GOTMASAKO_NAMES, gotmasakoCard], [GOTISHIKAWA_NAMES, gotishikawaCard], [GOTRYUZO_NAMES, gotryuzoCard], [GOTNORIO_NAMES, gotnorioCard], [GOTHARUNOBU_NAMES, gotharunobuCard], [GOTKHOTUN_NAMES, gotkhotunCard], [GOTKHANCLOSE_NAMES, gotkhancloseCard], [GOTADACHISAMURAI_NAMES, gotadachisamuraiCard], [GOTYURIKO_NAMES, gotyurikoCard], [GOTTOMOE_NAMES, gottomoeCard], [GOTYARIKAWAMONK_NAMES, gotyarikawamonkCard], [GOTKENJI_NAMES, gotkenjiCard], [GOTMANZO_NAMES, gotmanzoCard], [GOTBIWA_NAMES, gotbiwaCard]];
export function batch52Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH52_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
