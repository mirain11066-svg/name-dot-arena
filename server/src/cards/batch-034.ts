// @ts-nocheck
// バッチ34: UNDERTALEその他残り＋さらにその他20
// カードデータ（作品別ファイル。旧 generate.ts L13480-L13587）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ34: UNDERTALEその他残り＋さらにその他20 ----
// ガーソンは既存ゲルソン・ブーム、ロイヤル・ガードは既存
// ロイヤル・ガード1号、スノードレイク・マッド・ミュウミュウ・
// グレータードッグは既存、ナプスタブークのおじさんは既存
// ナプスタブルークの別名として登録し、いずれも重複扱いで
// 無視して繰り上げ、新規20枚。フォトショップフラウィーは
// SPLR。ふりがな・フリガナ・中黒なし表記でも召喚ヒット
// するよう各名前リストに読みを登録。20枚全て生成ドット絵
// （背景あり・顔可視）を sprite.tsx FULL_CARD_ART に所有。
export const UTSHYREN_NAMES = ["シャイレーン", "しゃいれーん", "Shyren"];
export function utShyrenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恥ずかしがり屋の歌姫", classId: "mage", elementId: "water", subElementId: "lovely", hp: 244, atk: 30, spd: 33, form: "fish", species: "utshyren", skin: "#b8ece8", hair: "#2a9d8f", primary: "#2a9d8f", secondary: "#7cc7ff", accent: "#f2a0b5", s1: ["シャイレーンの歌声", 214, "water"], d1: "澄んだ歌声で敵1体を遠距離から魅了する。25%の確率で相手を興奮状態にする。", s2: ["シャイレーンの子守歌", 176, "lovely"], d2: "優しい子守歌で味方全体のHPを回復する。", ab: ["シャイレーンの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const UTBIBLIOFIL_NAMES = ["ビブリオフィル", "びぶりおふぃる", "Bibliofil"];
export function utBibliofilCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "本を愛する賢者", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 250, atk: 33, spd: 27, form: "bird", species: "utbibliofil", skin: "#f2e3c8", hair: "#6b4a2a", primary: "#6b4a2a", secondary: "#26355e", accent: "#f4c92f", s1: ["本の知識の圧", 238, "psycho"], d1: "膨大な知識の圧で敵1体を遠距離から追い詰める。25%の確率で相手を混乱状態にする。", s2: ["ビブリオフィルの朗読", 0, "psycho"], d2: "朗読の声で味方全体のこうげきを1段階アップさせる。", ab: ["ビブリオフィルの急所", "クリティカル率が30%になる。"] });
}
export const UTFINALFROGGIT_NAMES = ["ファイナル・フロギット", "ふぁいる・ふろぎっと", "ファイナルフロギット", "ふぁいるふろぎっと", "Final Froggit"];
export function utFinalFroggitCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最終形態のカエル", classId: "monster", elementId: "normal", subElementId: "battle", hp: 272, atk: 36, spd: 30, form: "beast", species: "utfinalfroggit", skin: "#e8e8f0", hair: "#8a8a9a", primary: "#c8ccd8", secondary: "#5a5a72", accent: "#f4c92f", s1: ["ファイナルフロギットの跳躍", 266, "normal"], d1: "大きく跳躍して敵1体へ近距離から飛びかかる。25%の確率で相手を恐怖状態にする。", s2: ["ハエの群れ", 158, "normal"], d2: "ハエの群れを敵全体へ遠距離から放つ。20%の確率で相手を毒状態にする。", ab: ["ファイナルフロギットの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const UTAMALGAMATE_NAMES = ["アマルガム", "あまるがむ", "Amalgamate", "メモリーヘッド", "めもりーへっど", "Memoryhead"];
export function utAmalgamateCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "溶け合った者たち", classId: "monster", elementId: "horror", subElementId: "dark", hp: 268, atk: 35, spd: 24, form: "slime", species: "utamalgamate", skin: "#ffffff", hair: "#c8d8e8", primary: "#e8e8f0", secondary: "#8a8a9a", accent: "#9a5cf0", s1: ["溶けた顔の囁き", 252, "horror"], d1: "溶けた顔の囁きで敵1体を遠距離から惑わす。25%の確率で相手を幻状態にする。", s2: ["アマルガムのうめき", 166, "dark"], d2: "重なったうめき声で敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["アマルガムの吸収", "与えたダメージの25%だけ自分のHPを回復する。"] });
}
export const UTREAPERBIRD_NAMES = ["リーパー・バード", "りーぱー・ばーど", "リーパーバード", "りーぱーばーど", "Reaper Bird"];
export function utReaperBirdCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死神の鳥", classId: "monster", elementId: "horror", subElementId: "wind", hp: 264, atk: 37, spd: 36, form: "bird", species: "utreaperbird", skin: "#e8e8f0", hair: "#23232e", primary: "#ffffff", secondary: "#5a5a72", accent: "#d92b3a", s1: ["リーパーバードのくちばし", 258, "horror"], d1: "鋭いくちばしで敵1体を近距離からつつく。25%の確率で相手を呪い状態にする。", s2: ["リーパーの蝶", 170, "wind"], d2: "蝶の群れを敵全体へ遠距離から放つ。20%の確率で相手を混乱状態にする。", ab: ["リーパーバードの先手", "常に先手で攻撃する。"] });
}
export const UTSNOWMOM_NAMES = ["スノードレイクの母", "すのーどれいくのはは", "クリスタル", "くりすたる", "Snowdrake's Mother", "Crystal"];
export function utSnowMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷の母", classId: "monster", elementId: "ice", subElementId: "horror", hp: 260, atk: 34, spd: 28, form: "bird", species: "utsnowmom", skin: "#ffffff", hair: "#bcd2e8", primary: "#bcd2e8", secondary: "#7cc7ff", accent: "#ffffff", s1: ["氷の刃", 244, "ice"], d1: "氷の刃を敵1体へ遠距離から落とす。25%の確率で相手を凍結状態にする。", s2: ["溶けた翼", 186, "ice"], d2: "溶けた翼で敵全体へ近距離から薙ぎ払う。20%の確率で相手を混乱状態にする。", ab: ["母の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const UTCATTY_NAMES = ["キャティ", "きゃてぃ", "Catty"];
export function utCattyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガラクタ屋の猫娘", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 246, atk: 29, spd: 32, form: "cat", species: "utcatty", skin: "#9a5cf0", hair: "#23232e", primary: "#f2a0b5", secondary: "#f4c92f", accent: "#f06292", s1: ["キャティのじゃれつき", 208, "lovely"], d1: "じゃれついて敵1体を近距離から引っかく。25%の確率で相手を興奮状態にする。", s2: ["キャティの手当て", 164, "lovely"], d2: "味方1体のHPを回復する。", ab: ["キャティの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const UTFROGGIT_NAMES = ["フロギット", "ふろぎっと", "Froggit"];
export function utFroggitCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "遺跡のカエル", classId: "monster", elementId: "normal", subElementId: "wind", hp: 238, atk: 27, spd: 31, form: "beast", species: "utfroggit", skin: "#ffffff", hair: "#c8ccd8", primary: "#ffffff", secondary: "#8a8a9a", accent: "#6abe30", s1: ["フロギットの体当たり", 196, "normal"], d1: "体当たりで敵1体を近距離から弾く。25%の確率で相手を混乱状態にする。", s2: ["フロギットの舌", 218, "wind"], d2: "長い舌で敵1体を遠距離から打つ。25%の確率で相手を麻痺状態にする。", ab: ["フロギットの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const UTWHIMSUN_NAMES = ["ウィムサム", "うぃむさむ", "Whimsun"];
export function utWhimsunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "臆病な蛾の妖精", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 236, atk: 26, spd: 40, form: "bird", species: "utwhimsun", skin: "#e8f4f8", hair: "#bcd2e8", primary: "#ffffff", secondary: "#bcd2e8", accent: "#f2a0b5", s1: ["ウィムサムの鱗粉", 188, "wind"], d1: "鱗粉を敵1体へ遠距離から振りかける。25%の確率で相手を幻状態にする。", s2: ["ウィムサムの羽音", 146, "wind"], d2: "羽音で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["ウィムサムの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const UTMIGOSP_NAMES = ["ミゴスプ", "みごすぷ", "Migosp"];
export function utMigospCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一匹狼の虫", classId: "monster", elementId: "creepy", subElementId: "normal", hp: 248, atk: 32, spd: 29, form: "beast", species: "utmigosp", skin: "#c98a54", hair: "#6b4a2a", primary: "#8a5a2a", secondary: "#3a2a1a", accent: "#6abe30", s1: ["ミゴスプの群れ", 178, "creepy"], d1: "仲間を呼んで敵全体へ近距離から襲いかかる。20%の確率で相手を混乱状態にする。", s2: ["ミゴスプの牙", 226, "creepy"], d2: "牙で敵1体を近距離から噛む。25%の確率で相手を毒状態にする。", ab: ["ミゴスプの執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const UTLOOX_NAMES = ["ルークス", "るーくす", "Loox"];
export function utLooxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一つ目のいじめっ子", classId: "monster", elementId: "psycho", subElementId: "faker", hp: 252, atk: 31, spd: 26, form: "humanoid", species: "utloox", skin: "#ffffff", hair: "#23232e", primary: "#ffffff", secondary: "#8a8a9a", accent: "#d92b3a", s1: ["ルークスの視線", 232, "psycho"], d1: "鋭い視線で敵1体を遠距離から射抜く。25%の確率で相手を恐怖状態にする。", s2: ["ルークスのにらみ", 154, "psycho"], d2: "にらみで敵全体を遠距離からすくませる。20%の確率で相手を麻痺状態にする。", ab: ["ルークスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const UTVEGETOID_NAMES = ["ベジトイド", "べじといど", "Vegetoid"];
export function utVegetoidCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "健康野菜モンスター", classId: "monster", elementId: "leaf", subElementId: "normal", hp: 254, atk: 30, spd: 25, form: "plant", species: "utvegetoid", skin: "#f07f2e", hair: "#2e7d32", primary: "#f07f2e", secondary: "#6abe30", accent: "#ffffff", s1: ["ベジトイドの噛みつき", 202, "leaf"], d1: "噛みついて敵1体を近距離からかじる。25%の確率で相手を毒状態にする。", s2: ["野菜の手当て", 172, "leaf"], d2: "新鮮な野菜で味方1体のHPを回復する。", ab: ["ベジトイドの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const UTMOLDSMAL_NAMES = ["モールドスモール", "もーるどすもーる", "Moldsmal"];
export function utMoldsmalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "うねるゼリー", classId: "monster", elementId: "water", subElementId: "normal", hp: 258, atk: 28, spd: 22, form: "slime", species: "utmoldsmal", skin: "#6abe30", hair: "#2e7d32", primary: "#6abe30", secondary: "#b8e986", accent: "#ffffff", s1: ["モールドスモールの粘液", 184, "water"], d1: "粘液で敵1体を近距離から包む。25%の確率で相手を麻痺状態にする。", s2: ["モールドスモールのうねり", 148, "water"], d2: "うねって敵全体へ近距離から押し寄せる。20%の確率で相手を混乱状態にする。", ab: ["モールドスモールの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const UTNAKIGUTO_NAMES = ["ナキグト", "なきぐと", "Nakiguto"];
export function utNakigutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "泣き虫モンスター", classId: "monster", elementId: "horror", subElementId: "lovely", hp: 242, atk: 29, spd: 34, form: "ghost", species: "utnakiguto", skin: "#bcd2e8", hair: "#7cc7ff", primary: "#bcd2e8", secondary: "#ffffff", accent: "#3e9be8", s1: ["ナキグトの涙", 222, "horror"], d1: "大粒の涙で敵1体を遠距離から濡らす。25%の確率で相手を幻状態にする。", s2: ["泣き声の波紋", 150, "horror"], d2: "泣き声の波紋で敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["ナキグトの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。"] });
}
export const UTMAGICPOT_NAMES = ["マジックポット", "まじっくぽっと", "Magic Pot"];
export function utMagicPotCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法の大釜", classId: "mage", elementId: "flame", subElementId: "psycho", hp: 256, atk: 34, spd: 27, form: "golem", species: "utmagicpot", skin: "#3a3f4a", hair: "#5e2a8a", primary: "#3a3f4a", secondary: "#5e2a8a", accent: "#f06292", s1: ["魔法のポットの噴出", 246, "flame"], d1: "魔法の液体を敵1体へ遠距離から噴出させる。25%の確率で相手を火傷状態にする。", s2: ["ポットの泡", 168, "psycho"], d2: "泡を敵全体へ遠距離から飛ばす。20%の確率で相手を混乱状態にする。", ab: ["マジックポットの身代わり", "1回だけ、受けるダメージを完全に無効化する。"] });
}
export const UTTSUNDERPLANE_NAMES = ["ツンデレひこうき", "つんでれひこうき", "ツンデレ飛行機", "つんでれひこうき（UNDERTALE）", "Tsunderplane"];
export function utTsunderplaneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ツンデレな飛行機", classId: "monster", elementId: "wind", subElementId: "metal", hp: 262, atk: 35, spd: 42, form: "bird", species: "uttsunderplane", skin: "#ffffff", hair: "#c8ccd8", primary: "#ffffff", secondary: "#7cc7ff", accent: "#f2a0b5", s1: ["ツンデレひこうきの突撃", 254, "wind"], d1: "照れ隠しに敵1体へ近距離から突撃する。25%の確率で相手を興奮状態にする。", s2: ["飛行機雲の舞", 174, "wind"], d2: "飛行機雲で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["ツンデレひこうきの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const UTENDOGENY_NAMES = ["エンドジェニ", "えんどじぇに", "Endogeny"];
export function utEndogenyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "溶けた犬たち", classId: "monster", elementId: "horror", subElementId: "normal", hp: 276, atk: 38, spd: 33, form: "beast", species: "utendogeny", skin: "#ffffff", hair: "#c8ccd8", primary: "#ffffff", secondary: "#8a8a9a", accent: "#23232e", s1: ["エンドジェニのじゃれつき", 262, "horror"], d1: "巨大な体で敵1体へ近距離からじゃれつく。25%の確率で相手を混乱状態にする。", s2: ["溶けた犬の群れ", 182, "normal"], d2: "溶けた犬の群れで敵全体へ近距離から押し寄せる。20%の確率で相手を恐怖状態にする。", ab: ["エンドジェニの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const UTGRAPHICPLANT_NAMES = ["グラフィック・プラント", "ぐらふぃっく・ぷらんと", "グラフィックプラント", "ぐらふぃっくぷらんと", "Graphic Plant", "Ficus Licker"];
export function utGraphicPlantCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "模様鮮やかな鉢植え", classId: "monster", elementId: "leaf", subElementId: "psycho", hp: 248, atk: 31, spd: 24, form: "plant", species: "utgraphicplant", skin: "#2e7d32", hair: "#6abe30", primary: "#2e7d32", secondary: "#f4c92f", accent: "#f06292", s1: ["グラフィックプラントの舌", 228, "leaf"], d1: "長い舌で敵1体を遠距離から打つ。25%の確率で相手を毒状態にする。", s2: ["色鮮やかな花粉", 156, "psycho"], d2: "花粉を敵全体へ遠距離から撒く。20%の確率で相手を幻状態にする。", ab: ["グラフィックプラントの悪戯", "攻撃が命中したとき、25%の確率で相手を毒状態にする。"] });
}
export const UTMUFFETPET_NAMES = ["マフェットのペット", "まふぇっとのぺっと", "Muffet's Pet"];
export function utMuffetPetCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蜘蛛カップケーキ", classId: "monster", elementId: "creepy", subElementId: "lovely", hp: 270, atk: 37, spd: 30, form: "beast", species: "utmuffetpet", skin: "#f2a0b5", hair: "#ffffff", primary: "#f2a0b5", secondary: "#5e2a8a", accent: "#d92b3a", s1: ["ペットの噛みつき", 248, "creepy"], d1: "大きな口で敵1体を近距離から噛む。25%の確率で相手を毒状態にする。", s2: ["糸の巣", 190, "creepy"], d2: "糸の巣で敵全体を近距離から絡め取る。20%の確率で相手を麻痺状態にする。", ab: ["ペットの執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const UTPHOTOSHOPFLOWEY_NAMES = ["フォトショップフラウィー", "ふぉとしょっぷふらうぃー", "フォトショップ・フラウィー", "ふぉとしょっぷ・ふらうぃー", "オメガフラウィー", "おめがふらうぃー", "Photoshop Flowey", "Omega Flowey"];
export function utPhotoshopFloweyCard(name: string): GeneratedCard {
  return { ...extraFixedCard(name, { epithet: "六つのソウルを喰らう花", classId: "monster", elementId: "horror", subElementId: "dark", hp: 640, atk: 40, spd: 38, form: "plant", species: "utphotoshopflowey", skin: "#3a3f4a", hair: "#2e7d32", primary: "#3a3f4a", secondary: "#6abe30", accent: "#d92b3a", s1: ["フォトショップフラウィーのビーム", 292, "horror"], d1: "画面から放つビームで敵1体を遠距離から焼く。25%の確率で相手を呪い状態にする。", s2: ["六つのソウル", 198, "dark"], d2: "六つのソウルの力で敵全体を遠距離から襲う。20%の確率で相手を恐怖状態にする。", ab: ["フォトショップフラウィーの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] }), rarity: "splr" };
}
export const BATCH34_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [UTSHYREN_NAMES, utShyrenCard], [UTBIBLIOFIL_NAMES, utBibliofilCard],
  [UTFINALFROGGIT_NAMES, utFinalFroggitCard], [UTAMALGAMATE_NAMES, utAmalgamateCard],
  [UTREAPERBIRD_NAMES, utReaperBirdCard], [UTSNOWMOM_NAMES, utSnowMomCard],
  [UTCATTY_NAMES, utCattyCard], [UTFROGGIT_NAMES, utFroggitCard],
  [UTWHIMSUN_NAMES, utWhimsunCard], [UTMIGOSP_NAMES, utMigospCard],
  [UTLOOX_NAMES, utLooxCard], [UTVEGETOID_NAMES, utVegetoidCard],
  [UTMOLDSMAL_NAMES, utMoldsmalCard], [UTNAKIGUTO_NAMES, utNakigutoCard],
  [UTMAGICPOT_NAMES, utMagicPotCard], [UTTSUNDERPLANE_NAMES, utTsunderplaneCard],
  [UTENDOGENY_NAMES, utEndogenyCard], [UTGRAPHICPLANT_NAMES, utGraphicPlantCard],
  [UTMUFFETPET_NAMES, utMuffetPetCard], [UTPHOTOSHOPFLOWEY_NAMES, utPhotoshopFloweyCard],
];
export function batch34Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH34_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
