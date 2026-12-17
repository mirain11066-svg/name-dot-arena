// @ts-nocheck
// バッチ28: MARVEL残り9 + 黒神話：悟空先頭11
// カードデータ（作品別ファイル。旧 generate.ts L12841-L12946）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ28: MARVEL残り9 + 黒神話：悟空先頭11 ----
// ロキ・孫悟空は既存カード（ダンまち／ドラゴンボール等）と
// 同名のため作品名つき正規名＋collisions.ts候補選択に登録
// （裸名・ふりがなで候補表示）。ローガンも大帽子ローガンと
// 衝突するため候補選択へ。MARVEL勢9枚は絵が生成できず
// 未生成（通常スプライト表示）、黒神話勢11枚は生成ドット絵
// （背景あり・顔可視）を sprite.tsx FULL_CARD_ART に所有。
export const MVCAPTAINMARVEL_NAMES = ["キャプテン・マーベル", "きゃぷてん・まーべる", "キャプテンマーベル", "Captain Marvel", "キャロル・ダンヴァース", "きゃろる・だんゔぁーす"];
export function mvCaptainMarvelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バイナリーの光", classId: "hero", elementId: "light", subElementId: "flame", hp: 285, atk: 39, spd: 42, form: "humanoid", species: "mvcaptainmarvel", skin: "#ffe0d0", hair: "#f6c945", primary: "#26355e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["フォトンブラスト", 255, "light"], d1: "両手のフォトンブラストで敵1体を遠距離から撃つ。25%の確率で相手をやけど状態にする。", s2: ["コズミックバースト", 175, "flame"], d2: "宇宙エネルギーの爆発で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["バイナリーの輝き", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const MVSCARLETWITCH_NAMES = ["スカーレット・ウィッチ", "すかーれっと・うぃっち", "スカーレットウィッチ", "Scarlet Witch", "ワンダ・マキシモフ", "わんだ・まきしもふ"];
export function mvScarletWitchCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "混沌魔法の魔女", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 260, atk: 38, spd: 36, form: "humanoid", species: "mvscarletwitch", skin: "#ffe0d0", hair: "#6d4c41", primary: "#d92b3a", secondary: "#23232e", accent: "#e583c8", s1: ["カオスマジック", 260, "dark"], d1: "緋色の混沌魔法で敵1体を遠距離から貫く。25%の確率で相手を呪い状態にする。", s2: ["ワンダの現実改変", 165, "psycho"], d2: "現実を書き換える波動で敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", ab: ["緋色の混沌", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const MVVISION_NAMES = ["ヴィジョン", "ゔぃじょん", "ヴィジョン（MARVEL）", "Vision"];
export function mvVisionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マインドストーンの心", classId: "robot", elementId: "psycho", subElementId: "metal", hp: 280, atk: 37, spd: 38, form: "humanoid", species: "mvvision", skin: "#d92b3a", hair: "#1a6d5a", primary: "#1a6d5a", secondary: "#8a2a4a", accent: "#f4c92f", s1: ["マインドストーン光線", 250, "psycho"], d1: "額の石から光線を敵1体へ遠距離から放つ。25%の確率で相手を麻痺状態にする。", s2: ["密度操作", 0, "metal"], d2: "密度を操る構えで味方全体のこうげきを1段階アップさせる。", ab: ["密度操作の体", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const MVLOKI_NAMES = ["ロキ（MARVEL）", "ろき（MARVEL）", "ロキ（マーベル）", "マーベルのロキ", "Loki (Marvel)"];
export function mvLokiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪戯の神", classId: "mage", elementId: "faker", subElementId: "dark", hp: 265, atk: 37, spd: 44, form: "humanoid", species: "mvloki", skin: "#ffe0d0", hair: "#23232e", primary: "#1a6d5a", secondary: "#23232e", accent: "#f4c92f", s1: ["幻影の短剣", 245, "faker"], d1: "幻影とともに現れ敵1体を近距離から刺す。25%の確率で相手を混乱状態にする。", s2: ["ロキの幻術", 170, "dark"], d2: "分身の幻術で敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", ab: ["アスガルドの悪戯神", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。"] });
}
export const MVDEADPOOL_NAMES = ["デッドプール", "でっどぷーる", "Deadpool", "ウェイド・ウィルソン", "うぇいど・うぃるそん"];
export function mvDeadpoolCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "俺ちゃん", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 270, atk: 38, spd: 45, form: "humanoid", species: "mvdeadpool", skin: "#d92b3a", hair: "#23232e", primary: "#d92b3a", secondary: "#23232e", accent: "#ffffff", s1: ["二刀流カタナ", 255, "battle"], d1: "二刀のカタナで敵1体を近距離から斬りつける。25%の確率で相手を恐怖状態にする。", s2: ["俺ちゃんの銃撃", 170, "dark"], d2: "二丁拳銃の乱射で敵全体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", ab: ["超再生", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const MVWOLVERINE_NAMES = ["ウルヴァリン", "うるゔぁりん", "Wolverine", "ローガン（MARVEL）", "ろーがん（MARVEL）"];
export function mvWolverineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アダマンチウムの爪", classId: "hero", elementId: "battle", subElementId: "metal", hp: 290, atk: 40, spd: 40, form: "humanoid", species: "mvwolverine", skin: "#f2c79b", hair: "#6d4c41", primary: "#f4c92f", secondary: "#26355e", accent: "#c0c8d4", s1: ["アダマンチウムクロー", 265, "metal"], d1: "鋼の爪で敵1体を近距離から切り裂く。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["ベルセルクバラージ", 175, "battle"], d2: "野生の連撃で敵全体を近距離から薙ぎ払う。20%の確率で相手を混乱状態にする。", ab: ["野生の怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const MVCYCLOPS_NAMES = ["サイクロップス", "さいくろっぷす", "Cyclops", "スコット・サマーズ", "すこっと・さまーず"];
export function mvCyclopsCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オプティックブラスト", classId: "hero", elementId: "flame", subElementId: "brave", hp: 255, atk: 37, spd: 38, form: "humanoid", species: "mvcyclops", skin: "#ffe0d0", hair: "#6d4c41", primary: "#26355e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["オプティックブラスト", 260, "flame"], d1: "バイザーから熱線を敵1体へ遠距離から放つ。25%の確率で相手をやけど状態にする。", s2: ["Xメンの号令", 0, "brave"], d2: "リーダーの号令で味方全体のこうげきを1段階アップさせる。", ab: ["Xメンのリーダー", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const MVMAGNETO_NAMES = ["マグニートー", "まぐにーとー", "Magneto", "エリック・レーンシャー", "えりっく・れーんしゃー"];
export function mvMagnetoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "磁力の支配者", classId: "mage", elementId: "metal", subElementId: "dark", hp: 275, atk: 39, spd: 34, form: "humanoid", species: "mvmagneto", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#d92b3a", secondary: "#5e2a8a", accent: "#7cc7ff", s1: ["磁力の槍", 255, "metal"], d1: "磁力で操る金属の槍で敵1体を遠距離から貫く。25%の確率で相手を麻痺状態にする。", s2: ["金属の嵐", 175, "metal"], d2: "金属片の嵐で敵全体を遠距離から襲う。20%の確率で相手を麻痺状態にする。", ab: ["磁場の守り", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const MVTHANOS_NAMES = ["サノス", "さのす", "Thanos"];
export function mvThanosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙の暴君", classId: "knight", elementId: "dark", subElementId: "earth", hp: 320, atk: 40, spd: 28, form: "humanoid", species: "mvthanos", skin: "#8a6ac9", hair: "#23232e", primary: "#26355e", secondary: "#f4c92f", accent: "#e583c8", s1: ["インフィニティガントレット", 270, "dark"], d1: "無限の石の力で敵1体を近距離から殴りつける。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["指パッチン", 180, "dark"], d2: "指を鳴らす波動で敵全体を遠距離から消し去ろうとする。20%の確率で相手を呪い状態にする。", ab: ["タイタンの威圧", "自分が場にいる間、敵全体の与えるダメージが10%減る。"] });
}
export const BMWTENMEIJIN_NAMES = ["天命人", "てんめいじん", "テンメイジン", "天命人（黒神話：悟空）", "Destined One"];
export function bmwTenmeijinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大聖の継承者", classId: "hero", elementId: "battle", subElementId: "wind", hp: 285, atk: 39, spd: 44, form: "humanoid", species: "bmwtenmeijin", skin: "#a9744f", hair: "#6d4c41", primary: "#5d4037", secondary: "#f4c92f", accent: "#d92b3a", s1: ["如意金箍棒", 260, "battle"], d1: "如意金箍棒の一撃で敵1体を近距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["定身術", 165, "psycho"], d2: "定身の法術で敵全体を遠距離から縛る。20%の確率で相手を麻痺状態にする。", ab: ["六根の継承", "味方全員が健在な間、自分の与えるダメージが1.2倍になる。"] });
}
export const BMWSONGOKU_NAMES = ["孫悟空（黒神話：悟空）", "そんごくう（黒神話：悟空）", "黒神話の孫悟空", "斉天大聖", "せいてんたいせい", "Sun Wukong (Black Myth)"];
export function bmwSongokuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "斉天大聖", classId: "hero", elementId: "battle", subElementId: "light", hp: 310, atk: 40, spd: 46, form: "humanoid", species: "bmwsongoku", skin: "#8a6a4a", hair: "#e8ecf2", primary: "#c9862a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["大聖の金箍棒", 270, "battle"], d1: "大聖の金箍棒で敵1体を近距離から叩き潰す。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["大聖の分身", 180, "light"], d2: "分身の群れで敵全体を遠距離から襲う。20%の確率で相手を幻状態にする。", ab: ["火眼金睛", "クリティカル率が30%に上がる。"] });
}
export const BMWERLANG_NAMES = ["二郎神", "にろうしん", "ニロウシン", "二郎真君", "にろうしんくん", "楊戩", "ようせん", "Erlang Shen"];
export function bmwErlangCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "清源妙道真君", classId: "knight", elementId: "light", subElementId: "brave", hp: 300, atk: 40, spd: 42, form: "humanoid", species: "bmwerlang", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["三尖両刃刀", 265, "light"], d1: "三尖両刃刀で敵1体を近距離から斬る。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["天眼の光", 175, "light"], d2: "額の天眼から光を敵全体へ遠距離から放つ。20%の確率で相手を麻痺状態にする。", ab: ["天庭の威光", "自分が場にいる間、敵全体の与えるダメージが10%減る。"] });
}
export const BMWZHUBAJIE_NAMES = ["猪八戒", "ちょはっかい", "チョハッカイ", "天蓬元帥", "てんぽうげんすい", "Zhu Bajie"];
export function bmwZhubajieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天蓬元帥", classId: "hero", elementId: "earth", subElementId: "water", hp: 295, atk: 38, spd: 30, form: "humanoid", species: "bmwzhubajie", skin: "#a9744f", hair: "#6d4c41", primary: "#2e7d32", secondary: "#5d4037", accent: "#f4c92f", s1: ["九歯釘耙", 255, "earth"], d1: "九歯釘耙で敵1体を近距離から打つ。25%の確率で相手を麻痺状態にする。", s2: ["八戒の応援", 170, "lovely"], d2: "八戒の応援で味方全体のHPを回復する。", ab: ["天蓬の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const BMWLAOHOUZI_NAMES = ["老猴子", "ろうこうし", "ロウコウシ", "老猿", "ろうえん", "Old Monkey"];
export function bmwLaohouziCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "語り部の老猿", classId: "mage", elementId: "normal", subElementId: "faker", hp: 240, atk: 33, spd: 32, form: "humanoid", species: "bmwlaohouzi", skin: "#c9a06a", hair: "#e8ecf2", primary: "#8a7a6a", secondary: "#5d4037", accent: "#f6e3c0", s1: ["老猿の昔話", 235, "faker"], d1: "大聖の昔話で敵1体を遠距離から惑わす。25%の確率で相手を混乱状態にする。", s2: ["猿の導き", 0, "normal"], d2: "老猿の導きで味方全体のこうげきを1段階アップさせる。", ab: ["語り部の知恵", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const BMWYUANSHOUCHENG_NAMES = ["袁守誠", "えんしゅせい", "エンシュセイ", "Yuan Shoucheng"];
export function bmwYuanshouchengCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "龍宮の占い師", classId: "mage", elementId: "psycho", subElementId: "water", hp: 245, atk: 34, spd: 36, form: "humanoid", species: "bmwyuanshoucheng", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#8a6a4a", secondary: "#26355e", accent: "#7cc7ff", s1: ["占いの水鏡", 240, "water"], d1: "水鏡の占いで敵1体を遠距離から惑わす。25%の確率で相手を幻状態にする。", s2: ["運命の卦", 160, "psycho"], d2: "運命の卦で敵全体を遠距離から占う。20%の確率で相手を呪い状態にする。", ab: ["占い師の眼", "クリティカル率が30%に上がる。"] });
}
export const BMWKANGJINLOONG_NAMES = ["亢金龍", "こうきんりゅう", "コウキンリュウ", "Kang-Jin Loong"];
export function bmwKangjinloongCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雪原の白龍", classId: "monster", elementId: "dragon", subElementId: "ice", hp: 315, atk: 40, spd: 36, form: "dragon", species: "bmwkangjinloong", skin: "#e8ecf2", hair: "#7cc7ff", primary: "#e8ecf2", secondary: "#7cc7ff", accent: "#26355e", s1: ["亢金龍の爪", 265, "dragon"], d1: "白龍の爪で敵1体を近距離から切り裂く。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["亢金龍の氷息", 180, "ice"], d2: "凍てつく吐息で敵全体を遠距離から包む。20%の確率で相手を凍結状態にする。", ab: ["白龍の鱗", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const BMWKANGJINSTAR_NAMES = ["亢金星君", "こうきんせいくん", "コウキンセイクン", "Kang-Jin Star"];
export function bmwKangjinstarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "亢宿の星君", classId: "mage", elementId: "thunder", subElementId: "light", hp: 270, atk: 38, spd: 40, form: "humanoid", species: "bmwkangjinstar", skin: "#ffe8e0", hair: "#23232e", primary: "#d92b3a", secondary: "#26355e", accent: "#f4c92f", s1: ["星君の雷針", 255, "thunder"], d1: "星君の雷針で敵1体を遠距離から貫く。25%の確率で相手を麻痺状態にする。", s2: ["亢宿の星光", 170, "light"], d2: "亢宿の星光で敵全体を遠距離から照らす。20%の確率で相手を幻状態にする。", ab: ["星宿の加護", "毎ターン、味方全体のHPが最大HPの1/20回復する。"] });
}
export const BMWSIMEI_NAMES = ["四妹", "すーめい", "スーメイ", "しめい", "四妹（黒神話：悟空）", "Fourth Sister"];
export function bmwSimeiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盤糸洞の四女", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 250, atk: 35, spd: 43, form: "humanoid", species: "bmwsimei", skin: "#ffe0d0", hair: "#23232e", primary: "#1a3a2a", secondary: "#23232e", accent: "#9a7bff", s1: ["紫の符", 245, "dark"], d1: "紫の符を敵1体へ遠距離から貼り付ける。25%の確率で相手を呪い状態にする。", s2: ["四妹の手当て", 170, "lovely"], d2: "四妹の手当てで味方1体のHPを回復する。", ab: ["四妹の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const BMWERJIE_NAMES = ["二姐", "にかい", "ニカイ", "あるじぇ", "アルジェ", "二姐（黒神話：悟空）", "Second Sister"];
export function bmwErjieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盤糸洞の二女", classId: "monster", elementId: "creepy", subElementId: "dark", hp: 280, atk: 38, spd: 38, form: "humanoid", species: "bmwerjie", skin: "#e8dcc8", hair: "#23232e", primary: "#1a6d5a", secondary: "#23232e", accent: "#f4c92f", s1: ["蜘蛛の顎", 255, "creepy"], d1: "蜘蛛の顎で敵1体を近距離から噛みつく。25%の確率で相手を毒状態にする。", s2: ["毒糸の網", 175, "creepy"], d2: "毒糸の網で敵全体を遠距離から絡める。20%の確率で相手を毒状態にする。", ab: ["毒糸の呪い", "攻撃が命中したとき、25%の確率で相手を毒状態にする。"] });
}
export const BMWSANJIE_NAMES = ["三姐", "さんかい", "サンカイ", "さんじぇ", "サンジェ", "三姐（黒神話：悟空）", "Third Sister"];
export function bmwSanjieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "織物の三女", classId: "mage", elementId: "lovely", subElementId: "creepy", hp: 245, atk: 34, spd: 37, form: "humanoid", species: "bmwsanjie", skin: "#ffe0d0", hair: "#23232e", primary: "#f6e3c0", secondary: "#e583c8", accent: "#7cc7ff", s1: ["織物の糸", 235, "creepy"], d1: "織物の糸で敵1体を遠距離から絡める。25%の確率で相手を麻痺状態にする。", s2: ["三姐の織物", 165, "lovely"], d2: "三姐の織物の温もりで味方全体のHPを回復する。", ab: ["織物の加護", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const BATCH28_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [MVCAPTAINMARVEL_NAMES, mvCaptainMarvelCard], [MVSCARLETWITCH_NAMES, mvScarletWitchCard],
  [MVVISION_NAMES, mvVisionCard], [MVLOKI_NAMES, mvLokiCard],
  [MVDEADPOOL_NAMES, mvDeadpoolCard], [MVWOLVERINE_NAMES, mvWolverineCard],
  [MVCYCLOPS_NAMES, mvCyclopsCard], [MVMAGNETO_NAMES, mvMagnetoCard],
  [MVTHANOS_NAMES, mvThanosCard], [BMWTENMEIJIN_NAMES, bmwTenmeijinCard],
  [BMWSONGOKU_NAMES, bmwSongokuCard], [BMWERLANG_NAMES, bmwErlangCard],
  [BMWZHUBAJIE_NAMES, bmwZhubajieCard], [BMWLAOHOUZI_NAMES, bmwLaohouziCard],
  [BMWYUANSHOUCHENG_NAMES, bmwYuanshouchengCard], [BMWKANGJINLOONG_NAMES, bmwKangjinloongCard],
  [BMWKANGJINSTAR_NAMES, bmwKangjinstarCard], [BMWSIMEI_NAMES, bmwSimeiCard],
  [BMWERJIE_NAMES, bmwErjieCard], [BMWSANJIE_NAMES, bmwSanjieCard],
];
export function batch28Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH28_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
