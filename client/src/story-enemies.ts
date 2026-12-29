// nda-story-hadi-loop-fix-v1: 空島編末尾の二重カンマで配列に穴ができ、
// ハディ編以降の敵id検索が例外→出現画面/Tipsループになっていたのを修正。
// nda-story-enemies-v2 (2026-12-29 未來指示「敵のバリエーション
// 少ないので全種一新作り直し」「名前までも」「癖のないいい感じの
// 名前で。面白みは持たせてもいい」「邪霊はなし」): 旧208種
// (36原種×色相変異+新規20種)を全廃し、12エリア×4種=48種を
// 見た目・名前・わざ・アビリティ全部新規に作り直した。絵は
// 新規生成シート3枚(4x4)を、絵にない色マゼンタ背景で生成して
// クロマキー透過し、1種ずつ embedded-art へ切り分けたもの。
// 名前は読みやすい平仮名・片仮名中心で、旧名との重なりなし。
// 話ごとの背景・Lv・報酬導線は不変(エリア対応だけ維持)。
import art01 from "./assets/story-enemy-v2-01.webp";
import art02 from "./assets/story-enemy-v2-02.webp";
import art03 from "./assets/story-enemy-v2-03.webp";
import art04 from "./assets/story-enemy-v2-04.webp";
import art05 from "./assets/story-enemy-v2-05.webp";
import art06 from "./assets/story-enemy-v2-06.webp";
import art07 from "./assets/story-enemy-v2-07.webp";
import art08 from "./assets/story-enemy-v2-08.webp";
import art09 from "./assets/story-enemy-v2-09.webp";
import art10 from "./assets/story-enemy-v2-10.webp";
import art11 from "./assets/story-enemy-v2-11.webp";
import art12 from "./assets/story-enemy-v2-12.webp";
import art13 from "./assets/story-enemy-v2-13.webp";
import art14 from "./assets/story-enemy-v2-14.webp";
import art15 from "./assets/story-enemy-v2-15.webp";
import art16 from "./assets/story-enemy-v2-16.webp";
import art17 from "./assets/story-enemy-v2-17.webp";
import art18 from "./assets/story-enemy-v2-18.webp";
import art19 from "./assets/story-enemy-v2-19.webp";
import art20 from "./assets/story-enemy-v2-20.webp";
import art21 from "./assets/story-enemy-v2-21.webp";
import art22 from "./assets/story-enemy-v2-22.webp";
import art23 from "./assets/story-enemy-v2-23.webp";
import art24 from "./assets/story-enemy-v2-24.webp";
import art25 from "./assets/story-enemy-v2-25.webp";
import art26 from "./assets/story-enemy-v2-26.webp";
import art27 from "./assets/story-enemy-v2-27.webp";
import art28 from "./assets/story-enemy-v2-28.webp";
import art29 from "./assets/story-enemy-v2-29.webp";
import art30 from "./assets/story-enemy-v2-30.webp";
import art31 from "./assets/story-enemy-v2-31.webp";
import art32 from "./assets/story-enemy-v2-32.webp";
import art33 from "./assets/story-enemy-v2-33.webp";
import art34 from "./assets/story-enemy-v2-34.webp";
import art35 from "./assets/story-enemy-v2-35.webp";
import art36 from "./assets/story-enemy-v2-36.webp";
import art37 from "./assets/story-enemy-v2-37.webp";
import art38 from "./assets/story-enemy-v2-38.webp";
import art39 from "./assets/story-enemy-v2-39.webp";
import art40 from "./assets/story-enemy-v2-40.webp";
import art41 from "./assets/story-enemy-v2-41.webp";
import art42 from "./assets/story-enemy-v2-42.webp";
import art43 from "./assets/story-enemy-v2-43.webp";
import art44 from "./assets/story-enemy-v2-44.webp";
import art45 from "./assets/story-enemy-v2-45.webp";
import art46 from "./assets/story-enemy-v2-46.webp";
import art47 from "./assets/story-enemy-v2-47.webp";
import art48 from "./assets/story-enemy-v2-48.webp";
import art49 from "./assets/story-enemy-v2-49.webp"; // nda-story-hadi-v1
import art50 from "./assets/story-enemy-v2-50.webp"; // nda-story-hadi-v1
import art51 from "./assets/story-enemy-v2-51.webp"; // nda-story-hadi-v1
import art52 from "./assets/story-enemy-v2-52.webp"; // nda-story-hadi-v1
import art53 from "./assets/story-enemy-v2-53.webp"; // nda-story-hadi-v1
import art54 from "./assets/story-enemy-v2-54.webp"; // nda-story-hadi-v1
import art55 from "./assets/story-enemy-v2-55.webp"; // nda-story-hadi-v1
import art56 from "./assets/story-enemy-v2-56.webp"; // nda-story-hadi-v1
import art57 from "./assets/story-enemy-v2-57.webp"; // nda-story-hadi-v1
import art58 from "./assets/story-enemy-v2-58.webp"; // nda-story-hadi-v1
import art59 from "./assets/story-enemy-v2-59.webp"; // nda-story-hadi-v1
import art60 from "./assets/story-enemy-v2-60.webp"; // nda-story-hadi-v1
import art61 from "./assets/story-enemy-v2-61.webp"; // nda-story-hadi-oasis-v1 隊商宿の荷物モンスター
import art62 from "./assets/story-enemy-v2-62.webp"; // nda-story-hadi-oasis-v1
import art63 from "./assets/story-enemy-v2-63.webp"; // nda-story-hadi-oasis-v1
import art64 from "./assets/story-enemy-v2-64.webp"; // nda-story-hadi-oasis-v1
import artQueenBoss from "./assets/hadiopatra-boss.webp"; // nda-story-hadi-oasis-v1 女王ハディオパトラ（ボス敵・透過・レアリティなし）

export type StoryEnemyKind = {
  id: string; area: string; name: string; epithet: string;
  sheet: number; idx: number; hue: number;
  el: string; sub: string; hp: number; atk: number; spd: number;
  rarity: string;
  art?: string;
  s1: [string, number, string, string];
  s2: [string, number, string, string];
  ab: [string, string];
};
type Row = [string,string,string,string,string,number,number,number,string,[string,number,string,string],[string,number,string,string],[string,string]];
const ART = [art01,art02,art03,art04,art05,art06,art07,art08,art09,art10,art11,art12,art13,art14,art15,art16,art17,art18,art19,art20,art21,art22,art23,art24,art25,art26,art27,art28,art29,art30,art31,art32,art33,art34,art35,art36,art37,art38,art39,art40,art41,art42,art43,art44,art45,art46,art47,art48,art49,art50,art51,art52,art53,art54,art55,art56,art57,art58,art59,art60,art61,art62,art63,art64,artQueenBoss];
const ROWS: Row[] = [
["forest", "きのこのこ", "森の小さな案内人", "leaf", "lovely", 0.92, 0.9, 34, "sr", ["かさパンチ", 150, "leaf", "敵1体に近距離から攻撃する。"], ["ほうしシャワー", 90, "leaf", "敵全体に遠距離から攻撃する。30%の確率で毒状態にする。"], ["かさの守り", "大きなかさで雨も攻撃も受け止める。"]],
["forest", "はっぱうさぎ", "葉っぱ耳の跳ねっ子", "leaf", "wind", 0.88, 1.02, 52, "sr", ["はっぱキック", 160, "brave", "敵1体に近距離から攻撃する。"], ["このはの舞", 100, "wind", "敵全体に遠距離から攻撃する。相手のすばやさを1段階下げる。"], ["耳は葉っぱ", "日光を浴びると元気になる。"]],
["forest", "つるへび", "花をのせた巻きつき名人", "leaf", "creepy", 1.0, 1.0, 38, "ssr", ["つるしめ", 170, "leaf", "敵1体に近距離から攻撃する。30%の確率で拘束状態にする。"], ["はなの香り", 0, "lovely", "敵全体のこうげきを1段階下げる。"], ["巻きつく体", "木にも敵にもぴったり巻きつく。"]],
["forest", "もりふくろう", "夜の森の見張り番", "wind", "dark", 1.05, 1.08, 42, "ssr", ["つめダイブ", 180, "wind", "敵1体に近距離から攻撃する。"], ["よるの鳴き声", 110, "horror", "敵全体に遠距離から攻撃する。30%の確率で恐怖状態にする。"], ["まんまる目", "暗い森でも全部見えている。"]],
["nidia", "くさねこ", "草原のひなたぼっこ名人", "leaf", "brave", 0.95, 1.05, 48, "sr", ["くさつめ", 160, "leaf", "敵1体に近距離から攻撃する。"], ["はなふぶき", 100, "leaf", "敵全体に遠距離から攻撃する。30%の確率で幻状態にする。"], ["しっぽの花", "うれしいと花が開く。"]],
["nidia", "はなひつじ", "ひまわりみたいな羊", "flame", "leaf", 1.12, 0.95, 30, "ssr", ["ひまわりタックル", 170, "brave", "敵1体に近距離から攻撃する。"], ["たいようの光", 0, "light", "味方全体のこうげきを1段階上げる。"], ["ふかふか花毛", "太陽の匂いがする毛並み。"]],
["nidia", "つちもぐら", "穴掘りヘルメット隊長", "earth", "metal", 1.08, 1.0, 28, "sr", ["あなほりアタック", 160, "earth", "敵1体に近距離から攻撃する。30%の確率でひるみ状態にする。"], ["つちかけ", 90, "earth", "敵全体に遠距離から攻撃する。相手のこうげきを1段階下げる。"], ["地下の近道", "地面の下は自由自在。"]],
["nidia", "かぜしか", "青いマフラーの子鹿", "wind", "lovely", 0.9, 1.1, 56, "ssr", ["かぜのつの", 180, "wind", "敵1体に近距離から攻撃する。"], ["そよかぜステップ", 0, "wind", "味方全体のすばやさを1段階上げる。"], ["マフラー自慢", "風にたなびくのがお気に入り。"]],
["gloria", "いわがめ", "水晶を背負う山の亀", "earth", "metal", 1.35, 0.92, 18, "ur", ["いわプレス", 190, "earth", "敵1体に近距離から攻撃する。30%の確率でひるみ状態にする。"], ["すいしょうの光", 0, "metal", "味方全体のぼうぎょを1段階上げる。"], ["岩の甲羅", "山が崩れてもへっちゃら。"]],
["gloria", "やまやぎ", "崖の上のバンダナ番長", "earth", "brave", 1.1, 1.12, 40, "ssr", ["つのアタック", 190, "brave", "敵1体に近距離から攻撃する。"], ["がけの声", 110, "earth", "敵全体に遠距離から攻撃する。30%の確率で恐怖状態にする。"], ["崖っぷち平気", "どんな崖でも立っていられる。"]],
["gloria", "すいしょうとり", "透き通る羽の山鳥", "ice", "wind", 0.92, 1.12, 54, "ur", ["すいしょう羽根", 180, "ice", "敵1体に遠距離から攻撃する。30%の確率で凍結状態にする。"], ["きらめく羽ばたき", 120, "wind", "敵全体に遠距離から攻撃する。"], ["透ける羽", "光を受けて七色に光る。"]],
["gloria", "がけとかげ", "岩の背びれの昼寝好き", "earth", "flame", 1.05, 1.05, 36, "sr", ["しっぽスイープ", 170, "earth", "敵1体に近距離から攻撃する。"], ["いわなだれ", 120, "earth", "敵全体に遠距離から攻撃する。"], ["ひなたの岩", "温かい岩の上が定位置。"]],
["gari", "ゆきペンギン", "赤いマフラーの雪原案内人", "ice", "water", 1.0, 0.98, 36, "sr", ["おなかスライディング", 160, "ice", "敵1体に近距離から攻撃する。"], ["ゆきだま連投", 110, "ice", "敵全体に遠距離から攻撃する。相手のすばやさを1段階下げる。"], ["マフラー二重巻き", "寒さ対策は完璧。"]],
["gari", "こおりきつね", "水晶しっぽの雪狐", "ice", "wind", 0.95, 1.12, 52, "ssr", ["こおりの牙", 180, "ice", "敵1体に近距離から攻撃する。30%の確率で凍結状態にする。"], ["ふぶきの幻", 100, "ice", "敵全体に遠距離から攻撃する。30%の確率で幻状態にする。"], ["雪に溶ける毛", "吹雪の中では姿が見えにくい。"]],
["gari", "ゆきだるまくん", "バケツ帽子の元気者", "ice", "lovely", 1.15, 0.95, 26, "sr", ["ゆきだま投げ", 150, "ice", "敵1体に遠距離から攻撃する。"], ["こおりの盾", 0, "ice", "味方全体のぼうぎょを1段階上げる。"], ["溶けない心", "春が来ても元気いっぱい。"]],
["gari", "ふぶきおおかみ", "氷の模様の子狼", "ice", "brave", 1.05, 1.15, 50, "ur", ["ふぶきの牙", 200, "ice", "敵1体に近距離から攻撃する。"], ["とおぼえ", 120, "horror", "敵全体に遠距離から攻撃する。30%の確率で恐怖状態にする。"], ["群れの声", "遠くの仲間まで声が届く。"]],
["rugaria-mt", "つららりす", "氷のしっぽの貯め込み屋", "ice", "leaf", 0.92, 1.05, 54, "ssr", ["つらら投げ", 170, "ice", "敵1体に遠距離から攻撃する。"], ["こおりの実", 0, "leaf", "味方全体のこうげきを1段階上げる。"], ["ほっぺの倉庫", "木の実をたくさん隠している。"]],
["rugaria-mt", "ゆきぐま", "青いマフラーの子熊", "ice", "brave", 1.25, 1.08, 28, "ssr", ["ゆきぐまパンチ", 200, "brave", "敵1体に近距離から攻撃する。30%の確率でひるみ状態にする。"], ["ゆきけむり", 100, "ice", "敵全体に遠距離から攻撃する。相手のこうげきを1段階下げる。"], ["ふかふか毛皮", "見た目よりずっと温かい。"]],
["rugaria-mt", "こおりこうもり", "氷の翼の夜の使者", "ice", "dark", 0.88, 1.1, 56, "sr", ["こおりバイト", 160, "ice", "敵1体に近距離から攻撃する。30%の確率で凍結状態にする。"], ["ちょうおんぱ", 100, "wind", "敵全体に遠距離から攻撃する。30%の確率で混乱状態にする。"], ["氷の翼", "羽ばたくたび雪が舞う。"]],
["rugaria-mt", "さむがりサル", "厚着の山猿", "brave", "flame", 1.0, 1.05, 44, "sr", ["さむがりパンチ", 170, "brave", "敵1体に近距離から攻撃する。"], ["ゆきがっせん", 110, "ice", "敵全体に遠距離から攻撃する。"], ["厚着自慢", "コートは三枚重ね。"]],
["rugaria", "ゆきあかり", "王都を照らす提灯", "flame", "light", 0.95, 1.0, 38, "ssr", ["あかりの炎", 170, "flame", "敵1体に遠距離から攻撃する。30%の確率でやけど状態にする。"], ["あたたかい光", 0, "light", "味方全体のこうげきを1段階上げる。"], ["消えない灯", "吹雪でも明かりが消えない。"]],
["rugaria", "とけいとり", "歯車羽根の時報係", "metal", "wind", 1.0, 1.08, 46, "ur", ["はぐるま羽根", 180, "metal", "敵1体に遠距離から攻撃する。"], ["じほうの鐘", 110, "metal", "敵全体に遠距離から攻撃する。30%の確率で封印状態にする。"], ["正確な時計", "一秒も狂わない。"]],
["rugaria", "ふんすいカエル", "噴水の水しぶき名人", "water", "ice", 1.05, 1.0, 40, "ssr", ["みずしぶき", 170, "water", "敵1体に遠距離から攻撃する。30%の確率で凍結状態にする。"], ["つめたい霧", 90, "ice", "敵全体に遠距離から攻撃する。相手のこうげきを1段階下げる。"], ["頭の噴水", "うれしいと水が噴き出す。"]],
["rugaria", "ゆきかきロボ", "王都の雪かき係", "metal", "ice", 1.2, 0.98, 24, "sr", ["シャベルアタック", 170, "metal", "敵1体に近距離から攻撃する。"], ["ゆきとばし", 110, "ice", "敵全体に遠距離から攻撃する。相手のすばやさを1段階下げる。"], ["キャタピラ走行", "雪道でも止まらない。"]],
["castle", "よろいおばけ", "空っぽの鎧の騎士", "dark", "metal", 1.2, 1.12, 32, "ur", ["たてアタック", 190, "metal", "敵1体に近距離から攻撃する。30%の確率で封印状態にする。"], ["あおい炎", 130, "dark", "敵全体に遠距離から攻撃する。30%の確率で恐怖状態にする。"], ["空の鎧", "中身はもういない。"]],
["castle", "ろうそくのこ", "城の明かり係", "flame", "lovely", 0.92, 1.05, 42, "sr", ["ろうの炎", 170, "flame", "敵1体に遠距離から攻撃する。30%の確率でやけど状態にする。"], ["あかりの輪", 0, "light", "味方全体のぼうぎょを1段階上げる。"], ["とける体", "熱くなると少し溶ける。"]],
["castle", "ほんのこ", "羽根つきの古い本", "psycho", "wind", 0.95, 1.08, 48, "ssr", ["ページカッター", 170, "wind", "敵1体に遠距離から攻撃する。"], ["ものがたりの霧", 100, "psycho", "敵全体に遠距離から攻撃する。30%の確率で混乱状態にする。"], ["しおりの舌", "読んだページを覚えている。"]],
["castle", "かぎのこ", "城の鍵の妖精", "metal", "light", 0.9, 1.02, 54, "ssr", ["かぎアタック", 160, "metal", "敵1体に近距離から攻撃する。30%の確率で封印状態にする。"], ["きらめく粉", 0, "light", "味方全体のすばやさを1段階上げる。"], ["開かない扉なし", "どんな鍵穴にも合う。"]],
["gacha-room", "カプセルくん", "中身が気になる丸い子", "metal", "creepy", 1.1, 1.05, 36, "ur", ["カプセル砲", 180, "metal", "敵1体に遠距離から攻撃する。"], ["ころころ体当たり", 160, "brave", "敵1体に近距離から攻撃する。30%の確率でひるみ状態にする。"], ["中身は秘密", "開けるまで分からない。"]],
["gacha-room", "コインゴーレム", "コイン積み上げ巨人", "metal", "earth", 1.35, 1.05, 20, "ur", ["コインパンチ", 200, "metal", "敵1体に近距離から攻撃する。"], ["コインシャワー", 120, "metal", "敵全体に遠距離から攻撃する。"], ["貯金箱の頭", "コインを入れると喜ぶ。"]],
["gacha-room", "ダイヤルロボ", "回すのが仕事のロボ", "metal", "thunder", 1.05, 1.08, 40, "ssr", ["ダイヤルビーム", 180, "thunder", "敵1体に遠距離から攻撃する。30%の確率で麻痺状態にする。"], ["ぐるぐる回転", 130, "metal", "敵全体に近距離から攻撃する。"], ["回し放題", "おなかのダイヤルは回し放題。"]],
["gacha-room", "あたりリボン", "当たりの勲章", "light", "lovely", 0.95, 1.0, 44, "ssr", ["リボンアタック", 160, "light", "敵1体に近距離から攻撃する。"], ["あたりの光", 0, "light", "味方全体のこうげきを1段階上げる。"], ["誇らしい勲章", "胸を張って歩く。"]],
["ice-cave", "ひかりくらげ", "洞窟を照らす水晶くらげ", "ice", "water", 0.95, 1.0, 40, "sr", ["すいしょう触手", 160, "ice", "敵1体に近距離から攻撃する。30%の確率で麻痺状態にする。"], ["つめたい雨", 110, "water", "敵全体に遠距離から攻撃する。"], ["ゆらゆら浮遊", "洞窟の天井を漂う。"]],
["ice-cave", "つららカニ", "氷のハサミの洞窟番", "ice", "metal", 1.2, 1.08, 26, "ssr", ["つららハサミ", 200, "ice", "敵1体に近距離から攻撃する。"], ["こおりの泡", 100, "water", "敵全体に遠距離から攻撃する。相手のすばやさを1段階下げる。"], ["氷の甲羅", "ハサミまで凍っている。"]],
["ice-cave", "ほたるいしくん", "温かい光の石", "earth", "flame", 1.25, 0.95, 22, "sr", ["いしプレス", 180, "earth", "敵1体に近距離から攻撃する。30%の確率でひるみ状態にする。"], ["あたたかい光の輪", 0, "flame", "味方全体のぼうぎょを1段階上げる。"], ["苔の帽子", "頭の苔が自慢。"]],
["ice-cave", "こおりカタツムリ", "雪の結晶の殻", "ice", "water", 1.1, 0.92, 20, "sr", ["こおりの殻アタック", 160, "ice", "敵1体に近距離から攻撃する。"], ["ゆきの結晶", 100, "ice", "敵全体に遠距離から攻撃する。30%の確率で凍結状態にする。"], ["のんびり屋", "急ぐことは決してない。"]],
["port", "かもめのこ", "船乗り帽子の港の子", "wind", "water", 0.92, 1.05, 54, "sr", ["くちばしダイブ", 170, "wind", "敵1体に近距離から攻撃する。"], ["しおかぜ", 100, "wind", "敵全体に遠距離から攻撃する。相手のこうげきを1段階下げる。"], ["港の見張り", "船が来るとすぐ分かる。"]],
["port", "たこのこ", "バンダナの船乗りたこ", "water", "creepy", 1.0, 1.08, 42, "ssr", ["たこ足パンチ", 180, "water", "敵1体に近距離から攻撃する。"], ["すみスプラッシュ", 110, "dark", "敵全体に遠距離から攻撃する。30%の確率で幻状態にする。"], ["八本の腕", "荷物運びが得意。"]],
["port", "ヒトデくん", "ブーツの星型モンスター", "water", "light", 1.05, 1.0, 34, "sr", ["ほし型アタック", 160, "light", "敵1体に近距離から攻撃する。"], ["しおのきらめき", 0, "water", "味方全体のすばやさを1段階上げる。"], ["ブーツ自慢", "港で買ったお気に入り。"]],
["port", "わかめのこ", "貝殻飾りの海の子", "water", "leaf", 1.08, 0.98, 32, "ssr", ["わかめムチ", 170, "water", "敵1体に近距離から攻撃する。30%の確率で拘束状態にする。"], ["うみの歌", 100, "lovely", "敵全体に遠距離から攻撃する。30%の確率でねむけ状態にする。"], ["貝殻コレクション", "集めた貝殻を身につけている。"]],
["volcano", "マグマスライム", "溶岩のぷるぷる", "flame", "earth", 1.15, 1.05, 30, "ur", ["マグマプレス", 190, "flame", "敵1体に近距離から攻撃する。30%の確率でやけど状態にする。"], ["ようがんしぶき", 120, "flame", "敵全体に遠距離から攻撃する。"], ["冷めない体", "いつも熱々。"]],
["volcano", "ひのこのこ", "炎の髪のいたずらっ子", "flame", "creepy", 0.9, 1.15, 52, "ssr", ["ひのこキック", 180, "flame", "敵1体に近距離から攻撃する。30%の確率でやけど状態にする。"], ["ほのおの悪戯", 120, "flame", "敵全体に遠距離から攻撃する。"], ["燃える髪", "怒るともっと燃える。"]],
["volcano", "すみのこ", "炭の丸い火の玉", "flame", "dark", 1.05, 1.1, 38, "ssr", ["すみアタック", 180, "dark", "敵1体に近距離から攻撃する。"], ["はいの煙", 100, "flame", "敵全体に遠距離から攻撃する。30%の確率で幻状態にする。"], ["燃える目", "暗闇で目だけ光る。"]],
["volcano", "ようがんイノシシ", "岩の背中の突進屋", "flame", "earth", 1.25, 1.15, 36, "ur", ["ようがん突進", 210, "flame", "敵1体に近距離から攻撃する。30%の確率でひるみ状態にする。"], ["じめんゆらし", 130, "earth", "敵全体に近距離から攻撃する。"], ["止まれない突進", "走り出したら止まれない。"]],
["sky", "くものこ", "虹のマフラーの雲", "wind", "water", 1.05, 0.95, 40, "sr", ["くももくもく", 0, "wind", "味方全体のすばやさを1段階上げる。"], ["あまぐもシャワー", 140, "water", "敵全体に遠距離から攻撃する。"], ["ふわふわ体", "雲の上を泳ぐ。"]],
["sky", "にじのとり", "虹色の羽根の空の鳥", "wind", "light", 0.95, 1.12, 56, "ur", ["にじ色ダイブ", 200, "wind", "敵1体に近距離から攻撃する。"], ["にじの羽ばたき", 130, "light", "敵全体に遠距離から攻撃する。30%の確率で幻状態にする。"], ["虹の尾羽根", "飛ぶと虹がかかる。"]],
["sky", "そらドラゴン", "雲の翼の子竜", "dragon", "wind", 1.1, 1.15, 48, "ur", ["そらブレス", 190, "dragon", "敵全体に遠距離から攻撃する。"], ["つめアタック", 190, "brave", "敵1体に近距離から攻撃する。"], ["雲の翼", "雲みたいに柔らかい翼。"]],
["sky", "ほしのこ", "眠そうな星の子", "light", "psycho", 0.98, 1.05, 44, "ssr", ["ほしくずビーム", 180, "light", "敵1体に遠距離から攻撃する。30%の確率でねむけ状態にする。"], ["きらきらシャワー", 120, "light", "敵全体に遠距離から攻撃する。"], ["眠そうな顔", "いつも少し眠い。"]],
["hadi-desert", "すなサソリ", "金色の甲羅の砂漠の主", "earth", "creepy", 1.15, 1.12, 40, "ur", ["ハサミプレス", 200, "earth", "敵1体に近距離から攻撃する。30%の確率で拘束状態にする。"], ["どくばり", 170, "creepy", "敵1体に近距離から攻撃する。30%の確率で毒状態にする。"], ["金色の甲羅", "砂漠の太陽で甲羅が輝く。"]],
["hadi-desert", "サボテンのこ", "花をのせた砂漠の番人", "leaf", "brave", 1.1, 1.05, 30, "ssr", ["とげパンチ", 190, "leaf", "敵1体に近距離から攻撃する。30%の確率でひるみ状態にする。"], ["はなの香り", 0, "lovely", "味方全体のこうげきを1段階上げる。"], ["水をためる体", "体の中に水をためている。"]],
["hadi-desert", "らくだのこ", "空色の鞍の砂漠の子", "earth", "wind", 1.05, 1.08, 44, "ssr", ["らくだキック", 190, "brave", "敵1体に近距離から攻撃する。"], ["すなけむり", 110, "earth", "敵全体に遠距離から攻撃する。相手のこうげきを1段階下げる。"], ["砂漠の足", "熱い砂の上でも平気で歩ける。"]],
["hadi-desert", "ミイラのこ", "包帯まみれのいたずらっ子", "dark", "creepy", 1.0, 1.1, 42, "ur", ["ほうたいしめ", 190, "dark", "敵1体に近距離から攻撃する。30%の確率で拘束状態にする。"], ["のろいの声", 120, "horror", "敵全体に遠距離から攻撃する。30%の確率で恐怖状態にする。"], ["ほどけない包帯", "包帯は自分で巻き直せる。"]],
["quicksand-cave", "すなへび", "金の模様の洞窟の主", "earth", "dark", 1.08, 1.14, 48, "ur", ["すなの牙", 200, "earth", "敵1体に近距離から攻撃する。30%の確率で毒状態にする。"], ["まきつき", 180, "brave", "敵1体に近距離から攻撃する。30%の確率で拘束状態にする。"], ["金の模様", "暗い洞窟でも模様が光る。"]],
["quicksand-cave", "いわガニ", "砂岩の甲羅の洞窟番", "earth", "metal", 1.3, 1.05, 24, "ssr", ["いわハサミ", 200, "earth", "敵1体に近距離から攻撃する。"], ["すなかけ", 110, "earth", "敵全体に遠距離から攻撃する。相手のすばやさを1段階下げる。"], ["砂岩の甲羅", "岩と見分けがつかない。"]],
["quicksand-cave", "つぼのこ", "古代の壺の守り手", "earth", "psycho", 1.12, 1.08, 34, "ssr", ["つぼプレス", 190, "earth", "敵1体に近距離から攻撃する。30%の確率でひるみ状態にする。"], ["ふるい呪文", 120, "psycho", "敵全体に遠距離から攻撃する。30%の確率で混乱状態にする。"], ["割れない壺", "何百年も割れずに残っている。"]],
["quicksand-cave", "すなコウモリ", "砂色の翼の夜の使者", "wind", "dark", 0.92, 1.12, 56, "ssr", ["すなバイト", 180, "wind", "敵1体に近距離から攻撃する。"], ["ちょうおんぱ", 110, "wind", "敵全体に遠距離から攻撃する。30%の確率で混乱状態にする。"], ["砂色の翼", "洞窟の壁に溶け込める。"]],
["pyramid", "スフィンクスのこ", "石像の子ライオン", "light", "brave", 1.12, 1.14, 46, "ur", ["ライオンの爪", 210, "brave", "敵1体に近距離から攻撃する。"], ["なぞかけの声", 120, "psycho", "敵全体に遠距離から攻撃する。30%の確率で混乱状態にする。"], ["石像の子", "石像の前で昼寝するのが好き。"]],
["pyramid", "ファラオのこ", "金と空色の仮面の子", "light", "dark", 1.05, 1.16, 44, "ur", ["かりめんビーム", 200, "light", "敵1体に遠距離から攻撃する。30%の確率で封印状態にする。"], ["ほうたいの舞", 130, "dark", "敵全体に遠距離から攻撃する。"], ["輝く仮面", "仮面はいつも磨かれている。"]],
["pyramid", "スカラベ", "金色の甲虫の守り手", "metal", "light", 1.0, 1.1, 50, "ssr", ["きんの角", 190, "metal", "敵1体に近距離から攻撃する。"], ["たいようの光", 0, "light", "味方全体のこうげきを1段階上げる。"], ["太陽の甲虫", "朝日を浴びると元気になる。"]],
["pyramid", "せきぞうゴーレム", "古代の石像の番人", "earth", "metal", 1.4, 1.12, 20, "ur", ["せきぞうパンチ", 220, "earth", "敵1体に近距離から攻撃する。30%の確率でひるみ状態にする。"], ["じめんゆらし", 140, "earth", "敵全体に近距離から攻撃する。"], ["模様の体", "体に古い模様が刻まれている。"]],
// nda-story-hadi-oasis-v1 隊商宿のオアシス専用敵4種（荷物モンスター・透過・レアリティなし表示はバトル側共通）
["caravan-oasis", "ランタンのこ", "隊商宿の明かり番", "flame", "metal", 1.05, 1.14, 42, "ur", ["ほのおの眼光", 210, "flame", "敵1体に遠距離から攻撃する。30%の確率でやけど状態にする。"], ["ランタンの熱波", 130, "flame", "敵全体に遠距離から攻撃する。"], ["消えない明かり", "砂嵐の中でも明かりが消えない。"]],
["caravan-oasis", "じゅうたんのこ", "空色絨毯の巻きつき名人", "wind", "lovely", 1.12, 1.1, 40, "ur", ["じゅうたんしめ", 200, "wind", "敵1体に近距離から攻撃する。30%の確率で拘束状態にする。"], ["すなの舞", 120, "earth", "敵全体に遠距離から攻撃する。相手のすばやさを1段階下げる。"], ["ふさふさの房", "房を揺らして砂を払う。"]],
["caravan-oasis", "すいとうのこ", "泉の水を守る水筒", "water", "earth", 1.18, 1.08, 34, "ssr", ["みずしぶきプレス", 200, "water", "敵1体に近距離から攻撃する。"], ["オアシスのしぶき", 120, "water", "敵全体に遠距離から攻撃する。相手のこうげきを1段階下げる。"], ["たっぷりの水", "体の中に泉の水をためている。"]],
["caravan-oasis", "ふくろのこ", "香辛料袋のいたずらっ子", "leaf", "creepy", 1.0, 1.12, 46, "ssr", ["こうしんりょうパンチ", 200, "leaf", "敵1体に近距離から攻撃する。30%の確率で混乱状態にする。"], ["色とりどりの粉", 120, "psycho", "敵全体に遠距離から攻撃する。30%の確率で幻状態にする。"], ["香りの袋", "近づくとスパイスの香りがする。"]],
// nda-story-hadi-oasis-v1 ピラミッド最奥ボス。女王ハディオパトラ
// 本人が呪いのカードに魅入られた姿（通常の敵プールには混ぜない）。
["pyramid-boss", "ハディオパトラ", "呪いのカードに魅入られた女王", "dark", "psycho", 1.35, 1.18, 44, "ur", ["蛇の女王の眼光", 230, "dark", "敵1体に遠距離から攻撃する。30%の確率で恐怖状態にする。"], ["呪いのカードの波動", 140, "psycho", "敵全体に遠距離から攻撃する。30%の確率で封印状態にする。"], ["娘への愛情", "大事な娘を守りたい気持ちが、呪いの力に変えられている。"]],
];
export const STORY_ENEMY_KINDS: StoryEnemyKind[] = ROWS.map((r, i) => ({
  id: `se-v2-${i + 1}`, area: r[0], name: r[1], epithet: r[2],
  sheet: 0, idx: 4, hue: 0,
  el: r[3], sub: r[4], hp: r[5], atk: r[6], spd: r[7], rarity: r[8],
  s1: r[9], s2: r[10], ab: r[11], art: ART[i],
}));
export function storyEnemyPool(areaId: string): StoryEnemyKind[] {
  const pool = STORY_ENEMY_KINDS.filter((k) => k.area === areaId);
  return pool.length ? pool : STORY_ENEMY_KINDS.filter((k) => k.area === "forest");
}
export function storyEnemyKindById(id: string | undefined | null): StoryEnemyKind | null {
  if (!id) return null;
  return STORY_ENEMY_KINDS.find((k) => k?.id === id) ?? null; // nda-story-hadi-loop-fix-v1: 配列の穴があっても例外にしない
}
// 敵スロットごとにプールから決定的に選ぶ（seedで訪問ごとに変わる）
export function pickStoryEnemyKind(areaId: string, seed: number): StoryEnemyKind {
  const pool = storyEnemyPool(areaId);
  let h = Math.abs(Math.floor(seed)) % 2147483647;
  h = (h * 48271) % 2147483647;
  return pool[h % pool.length]!;
}
// 主敵＋取り巻きが同じ種に被らないよう、重複なしで count 種選ぶ
export function pickStoryEnemyKinds(areaId: string, seed: number, count: number): StoryEnemyKind[] {
  const pool = storyEnemyPool(areaId);
  const picked: StoryEnemyKind[] = [];
  for (let k = 0; picked.length < Math.min(count, pool.length) && k < 64; k++) {
    const kind = pickStoryEnemyKind(areaId, seed + k * 997);
    if (!picked.some((x) => x.id === kind.id)) picked.push(kind);
  }
  return picked;
}
// nda-story-enemies-v2: 旧シート絵は廃止。全種 art を持つため
// シート読み込みは不要だが、呼び出し側互換のため残す。
export function storySheetUrl(_sheet: number): string | null { return null; }
export function loadStorySheet(_sheet: number): Promise<string | null> { return Promise.resolve(null); }
export function preloadStorySheets(): void { /* 全種 art 済み */ }

