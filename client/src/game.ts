import { KAMEN_RIDER_EFFECTS } from "./kamen-rider-effects";
import { SENTAI_EFFECTS } from "./sentai-effects";
import { PRECURE_EFFECTS } from "./precure-effects";
import { BSD_EFFECTS } from "./bsd-effects"; // nda-bsd50-v1
import { YAIBA_EFFECTS } from "./yaiba-effects"; // nda-yaiba30-v1
import { FFX_EFFECTS } from "./ffx-effects"; // nda-ffx-c-v1
import { DQM4_EFFECTS } from "./dqm4-effects"; // nda-dqm4-580-v1
import { DQM3_EFFECTS } from "./dqm3-effects"; // nda-dqm3-120-v1
import { DQMSL_EFFECTS } from "./dqmsl-effects"; // nda-dqmsl-910-v1
import { IRURUKA_EFFECTS } from "./iruruka-effects"; // nda-iruruka-476-v1
import { FF20261219_EFFECTS } from "./ff20261219-effects"; // nda-ff20261219-v1
import { YW3_EFFECTS } from "./yw3-effects"; // nda-yw3-100-v1
import { BLEACH_EFFECTS } from "./bleach-effects"; // nda-bleach-100-v1
import { BLEACH2_EFFECTS } from "./bleach2-effects"; // nda-bleach-200-v1
import { HEROACA_EFFECTS } from "./heroaca-effects"; // nda-heroaca-99-v1
import { HEROACA2_EFFECTS } from "./heroaca2-effects"; // nda-heroaca-200-v1
import { KIMETSU_EFFECTS } from "./kimetsu-effects"; // nda-kimetsu-100-v1
import { HAIKYUU_EFFECTS } from "./haikyuu-effects"; // nda-haikyuu-99-v1
const TABLE_EFFECTS = { ...KAMEN_RIDER_EFFECTS, ...SENTAI_EFFECTS, ...PRECURE_EFFECTS, ...BSD_EFFECTS, ...YAIBA_EFFECTS, ...FFX_EFFECTS, ...FF20261219_EFFECTS, ...DQM4_EFFECTS, ...DQM3_EFFECTS, ...IRURUKA_EFFECTS, ...DQMSL_EFFECTS, ...YW3_EFFECTS, ...BLEACH_EFFECTS, ...BLEACH2_EFFECTS, ...HEROACA_EFFECTS, ...HEROACA2_EFFECTS, ...KIMETSU_EFFECTS, ...HAIKYUU_EFFECTS }; // nda-yw3-100-v1

// 表記統一 (2026-12-14): stored cards may still carry the
// old wording; normalize at display / detection time.
// 詳細表示の説明補完: 説明が欠けたカードにもわざ/アビリティ説明を出す。
export function fallbackSkillDescText(skillName: string): string {
  if (/蘇生|復活/.test(skillName)) return "倒れた味方を蘇生する。";
  if (/回復|癒|手当|治癒|ヒール/.test(skillName)) {
    return /全体|嵐/.test(skillName) ? "味方全体のHPを回復する。" : "味方1人のHPを回復する。";
  }
  return /全体|嵐/.test(skillName) ? `${skillName}で敵全体を打つ。` : `${skillName}で敵1体を打つ。`;
}
export function skillDescOrFallback(desc: string | null | undefined, skillName: string): string {
  return desc && desc.trim() ? desc : fallbackSkillDescText(skillName);
}
export function abilityDescOrFallback(desc: string | null | undefined): string {
  return desc && desc.trim() ? desc : "攻撃後に追加で1ダメージを与える。";
}
// ぼうぎょ (2026-12-17): every card carries a ぼうぎょ stat.
// It is derived deterministically from the card's own stats /
// class / elements / name, so stored cards, fixed cards,
// transform forms and online snapshots all agree without a
// data migration. The server (card-core defenseForCard) uses
// the identical formula and sends the same value as `def`.
// Reference ぼうぎょ is 30: damage taken scales by
// 60 / (30 + effective ぼうぎょ), where effective ぼうぎょ is
// the base value times the ぼうぎょ stage multiplier
// (-3..+3). Former 被ダメアップ/ダウン effects are all
// expressed as ぼうぎょ rising/falling (see normalizeDescText).
const YW3_DEF: Record<string, number> = {"アチャー": 22, "枕返し": 34, "ぶようじん坊": 20, "がらあきん坊": 24, "さきがけの助": 26, "ダラケ刀": 27, "ザンバラ刀": 31, "ダララだんびら": 34, "かたづ家来": 29, "アライ魔将": 38, "獅子まる": 24, "万尾獅子": 33, "おこ武者": 21, "くしゃ武者": 36, "なまなまはげ": 24, "ちからモチ": 38, "やきモチ": 36, "一瞬ボーイ": 22, "寝ブタ": 34, "ねぶた": 26, "ひつま武士": 26, "ひまつ武士": 32, "ダメジャー": 21, "ダメジャナイン": 27, "カブトさん": 38, "ゲンマ将軍": 40, "黄泉ゲンスイ": 42, "おにぎり侍": 24, "焼きおに斬り": 31, "あかなめ": 22, "総ナメ": 33, "ガチン小僧": 23, "天下無僧": 28, "ニクヤ鬼": 34, "シラ切りスズメ": 21, "ベンケイ": 36, "からくりベンケイ": 38, "グラグライオン": 30, "とどろき獅子": 34, "しょうブシ": 25, "まさむね": 27, "むらまさ": 31, "くさなぎ": 30, "フユニャン": 24, "妖怪ガッツK": 26, "妖怪ガッツF": 27, "いばる〜ん": 28, "やまと": 25, "カブキ猿": 22, "クワノ武士": 32, "クワガ大将": 34, "オオクワノ神": 36, "マスクドニャーン": 33, "モモタロニャン": 40, "ニャン騎士": 45, "ブリー隊長": 28, "ブリー元帥": 35, "鬼食い": 38, "いのちとり": 36, "ヒカリオロチ": 24, "鬼蜘蛛": 38, "ハンゾウ": 27, "コタロウ": 29, "椿姫": 24, "さかさっ傘": 22, "化け草履": 26, "パッカー": 32, "口すべらし": 21, "ズルズルづる": 25, "かぜカモ": 28, "つづかな僧": 20, "やめたい師": 24, "もうせん和尚": 27, "わすれん帽": 20, "メゾン・ドワスレ": 30, "ばか頭巾": 20, "そらミミズク": 23, "じごくミミズク": 42, "ナンデナン": 26, "そーナンだー": 36, "のっぺら坊": 31, "ハナホ人": 21, "ひじょうぐち": 26, "まるナゲット": 29, "ピントコーン": 34, "カラヤブリ": 38, "わらえ姉": 24, "青くちびる": 23, "ババァーン": 30, "ドクロ婆": 22, "モテモ天": 25, "モテマクール": 29, "モテヌス": 35, "一旦ゴメン": 27, "あやまり倒し": 36, "こえんら": 20, "えんらえんら": 28, "でんぱく小僧": 26, "でんじん": 39, "おでんじん": 41,"はつでんしん": 34,"U.S.O.": 27,"アペリカン": 24,"フウ2": 26,"スットン卿": 22,"家ーイ": 31,"レインボーン": 20,"ペラペライオン": 30,"まぼ老師": 25,"かげ老師": 23,"ほう老師": 29,"さとりちゃん": 28,"よつめ": 33,"うんがい鏡": 30,"うんがい三面鏡": 38,"ヤミ鏡": 36,"セバスチャン": 27,"せいでん鬼": 26,"なぞトキ": 25,"紙かくし": 28,"ヒマ神": 24,"ミス・テリー": 28,"ニャン魔女": 25,"オトナカイ": 27,"天狗": 36,"ほむら天狗": 33,"犬神": 38,"ぬえ": 32,"風魔猿": 31,"鬼ガマ": 30,"バニー・ミント": 26,"スノーラビィ": 29,"マイッカー": 34,"だるだるま": 40,"だるまっちょ": 38,"ゴリだるま": 35,"うらや飯": 36,"プライ丼": 42,"迷い車": 37,"だっせんしゃ": 39,"ドキ土器": 30,"怒気ドキ土器": 38,"ムリカベ": 36,"むりだ城": 44,"シロカベ": 45,"ゴクドー": 31,"アニ鬼": 34,"ブルックりん": 33,"あまん汁": 27,"ギュウ汁": 35,"ポン骨": 24,"リボーン": 36,"ヨロイさん": 38,"モノマネキン": 32,"オーバーガー": 29,"魔ウンテン": 39,"トオセンボン": 37,"くろがねセンボン": 41,"すもうどん": 31,"横綱うどん": 38,"あっそう山": 38,"あそっ火山": 40,"モレゾウ": 26,"プルファント": 33,"ガマンモス": 44,"雷蔵": 24,"ヒライ神": 34,"あっけら艦": 32,"シレイ艦": 42,"あせっか鬼": 31,"シングコング": 30,"カメッパ": 34,"おくらいり": 36,"カクさん": 29,"ふじのやま": 38,"さくらのじま": 39,"ドウカク": 37,"ギンカク": 40,"キンカク": 41,"プラチナカク": 45,"イヌニャン": 24,"武者かぶと": 37,"かぶと無双": 39,"オオツノノ神": 43,"キンタロニャン": 31,"ステーキング": 38,"ロボニャンF型": 40,"ロボニャンUSA": 34,"だいだらぼっち": 41,"うみぼうず": 44,"大ガマ": 36,"大やもり": 39,"赤鬼": 35,"青鬼": 37,"黒鬼": 42,"ザ・シャーク": 40,"エル・シャクレロ": 43,"スカイシャリマン": 45,"びきゃく": 21,"ピヨピヨコ": 22,"ほっとけーキ": 24,"いきあたりバッタ": 21,"しゃれこ婦人": 26,"カラカラさん": 28,"ほね美人": 31,"セミまる": 22,"カゲまる": 27,"ヒグラシまる": 29,"こてんパン": 30,"大化ケット": 36,"ガリ王子": 33,"アンビリバ坊": 20,"バッド坊や": 30,"激辛ボーイ": 28,"つらがわり": 25,"コンたん": 22,"わかランナー": 26,"寝コロンブス": 27,"デモネード": 29,"バク": 30,"ハク": 26,"おバク様": 31,"江戸っ子パンダ": 24,"大江戸忍者パンダ": 28,"カンペちゃん": 23,"無茶ぶりっ子": 25,"たびガッパ": 30,"なみガッパ": 33,"Bジバニャン": 29,"ジバニャンS": 32,"ジバニャン劉備": 36,"アカマル": 27,"トゲニャン": 34,"ワルニャン": 30,"Bコマさん": 28,"コマさんS": 35,"コマさん孫策": 38,"ジバコマ": 29,"とらじろう": 37,"コマじろうS": 40,"雨女": 27,"ばくそく": 24,"ナンスカンク": 26,"おきラクーン": 32,"おとなブル": 25,"たまのこし": 36,"キュン太郎": 28,"ズキュキュン太": 30,"裏キュン太": 29,"ケマモン": 31,"ワンダーニャン": 33,"ジェットニャン": 26,"サルニャン": 24,"トムニャン": 30,"KKブラザーズ": 29,"ゆきおんな": 32,"百鬼姫": 38,"メロンニャン": 35,"ミカンニャン": 31,"キウイニャン": 40,"ブドウニャン": 24,"イチゴニャン": 21,"スイカニャン": 38,"ルビーニャン": 29,"ロボガッパ": 36,"ロボコマ": 34,"セーラーニャン": 25,"レッドJ": 27,"マイティードッグ": 41,"かまいたち": 26,"チョコボニャン": 28,"モーグリニャン": 24,"ぷにニャン": 30,"ぷにコマ": 31,"スシジバ": 26,"天コマ": 33,"河童": 32,"水虎": 38,"マスターニャーダ": 35,"烏天狗": 30,"カルラ": 28,"モ作": 34,"ハーモリー": 24,"うらやましろう": 20,"つまみぐいのすけ": 25,"ワカメ☆スター": 23,"モズク先生": 21,"くいい爺": 30,"こめ爺": 31,"ハングリーG": 29,"キズナメコ": 22,"キズナース": 27,"砂夫": 28,"大山砂夫": 38,"風呂ずきん": 30,"ふろーラル": 36,"アフロ13": 35,"テンテコ米": 33,"あしたガール": 26,"どっちつかず": 24,"ポチッ": 26, "ウキウキビ": 24, "トキメキビ": 29, "びんボーイ": 22, "お金ナイダー": 28, "らくてん童": 27, "ざしきわらし": 30, "ざしきわら神": 36, "ぜっこう蝶": 23, "ゼッコウ蝶": 24, "サイコウ蝶": 31, "アゲアゲハ": 34, "くだん": 28, "大くだん": 38, "どんちゃん": 30, "晴れ男": 26, "サンタク老師": 32, "ふくろじじい": 34, "カンガエルー": 33, "はなしカミ": 25, "サンデーパパ": 34, "ガッテンマイヤー": 30, "エコロ爺": 25, "イーセンイッテル": 27, "カントリーバァバ": 32, "ホノボーノ": 29, "ヒョウヘンヌ": 28, "ヒョウヘンナ": 26, "キジニャン": 29, "ハッピィさん": 27, "歯磨貴婦人": 31, "ロボG": 38, "さいの目入道": 33, "ゾロ目大明神": 35, "から傘魔人": 42, "ウラシマニャン": 30, "いたれりつくせり": 34, "雷オトン": 36, "絶オジイ": 38, "聖オカン": 37, "心オバア": 36, "麒麟": 34, "イッカク": 38, "スピーディーW": 27, "カンフーマッハ": 30, "やるせナス": 28, "チクリ魔": 22, "ちらかし家来": 24, "みちび鬼": 25, "えこひい鬼": 27, "かたのり小僧": 21, "かたのり親方": 29, "ぎっくり男": 32, "草くいおとこ": 26, "肉くいおとこ": 28, "TETSUYA": 23, "KANTETSU": 27, "つぶや木": 33, "ツリート": 39, "ネガティブーン": 20, "ジャネガブーン": 27, "かゆかゆ": 30, "ジミー": 24, "カゲロー": 28, "カイム": 29, "カリカリベーコン": 26, "ぎしんあん鬼": 31, "ガ鬼": 25, "あまのじゃく": 33, "ジンギスギスカン": 28, "チンギスギスハン": 34, "トジコウモリ": 32, "ヤドコウモリ": 30, "かりパックン": 27, "泥ボックン": 35, "ギーくん": 29, "ハッキング": 36, "ひとまか仙人": 30, "りもこんかくし": 28, "ジコチュウ": 26, "じこけん王": 33, "インチキン": 24, "あんのジョー": 26, "アイタタタイムズ": 29, "ゴジダツ爺": 25, "ネクラマテング": 28, "ヨミテング": 30, "まてんし": 26, "リー夫人": 38, "カッパー": 27, "ダリス": 24, "USAピョン(アメフトスタイル)": 36, "USAピョン(マリンスタイル)": 31, "USAピョン(ミリタリースタイル)": 40, "USAピョン(ドライビングスタイル)": 28, "B-USAピョン": 30, "USAピョン仲達": 36, "ミツマタノヅチ": 37, "魔ガサス": 29, "ウ魔": 34,"ガシャどくろ": 33, "デビビル": 27, "デビビラン": 35, "虫歯伯爵": 30, "百々目鬼": 40, "きらめ鬼": 37, "ドケチング": 38, "ヤミまろ": 39, "どんどろ": 43, "ヤミキュウビ": 36, "ゼロ博士（ゼロはかせ）": 32, "Dr.カゲムラ": 34, "魔天王": 28, "かえりタイ": 24, "やぶレター": 22, "てのひらがえし": 23, "あしでまとい": 29, "イガイガグリ": 31, "チクチクウニ": 33, "じめりんぼう": 26, "雨ふらし": 31, "こおりんぼう": 29, "化けあられ": 39, "たらりん": 24, "ヨコドリ": 23, "ぶんぶん鳥": 30, "はらおドリ": 32, "おともらし": 22, "爆音ならし": 28, "ブカッコウ": 27, "死神鳥": 29, "じんめん犬": 25, "かおベロス": 34, "三途の犬": 36, "けうけげん": 33, "ふさふさん": 40, "たいこモチ": 31, "ごまスリー": 37, "認MEN（みとメン）": 26, "黄ばんドール（きばんドール）": 24, "ふあんかん": 27, "たらいまわし": 36, "口だけおんな": 23, "おつぼね様": 28, "ドンヨリーヌ": 34, "シメッポイーナ": 32, "砂ン丘入道": 35, "ノー砂ン丘入道（ノーさんきゅうにゅうどう）": 40, "じがじぃさん": 26, "のらりくらり": 29, "おすべり様": 27, "おしっしょう": 30, "おひとり様": 25, "テンパるンバ": 24, "こしパンダ": 31, "おならず者": 26, "へこ鬼神": 33, "呪野花子": 29, "ロボメン犬（ロボメンけん）": 37, "けちらし": 39, "アンラッキィさん": 29, "ヨッチャ〜": 27, "しわくちゃん": 30, "老いらん": 34, "ふじみ御前": 37, "のぼせトンマン": 38, "決めて魔王": 36, "おとろし": 42, "フゥミン": 31, "おねむの精": 33, "女郎蜘蛛": 35, "オリジン": 40, "ファントム": 38, "サキちゃん": 32, "ねちがえる": 26, "バンジーきゅうす": 28, "マイマイペース": 34, "ダソックス": 24, "アーダコンダ": 30, "フクリュウ": 29, "ツチノコパンダ": 31, "ツチノコ星人（ツチノコせいじん）": 28, "からみぞん": 22, "こんがらギャル": 26, "オッタマゲーター": 29, "ナンモナイト": 35, "カイーギョ": 25, "笑ウツボ（わらウツボ）": 32, "歌ウナギ（うたウナギ）": 27, "大蛇のツボ（だいじゃのツボ）": 34, "たこやっ鬼": 24, "たこや鬼神": 33, "キライギョ": 23, "ゾウオ": 30, "ギャクジョウオ": 28, "おもいだスッポン": 31, "おもいだ神": 36, "ムカムカデ": 26, "激ドラゴン（げきドラゴン）": 34, "りゅーくん": 28,"龍神": 41,"青龍": 36,"にんぎょ": 27,"八百比丘尼": 34,"イザナミ": 42,"ダイナシー": 29,"D-レックス": 40,"ドジラ": 43,"ウィスベェ": 26,"キリスギリス": 24,"ひっぱりダコ": 30,"たこうらみ": 25,"ボー坊": 27,"しどろもどろ": 29,"ミチクサメ": 35,"トーシロザメ": 32,"はらわシェル": 38,"ナガバナ": 26,"ナガバナナ": 28,"チョコバナーナ": 30,"ホリュウ": 27,"ロボノコ": 41,"ロボりゅーくん": 35,"油すまし": 36,"しきるん蛇": 26,"すねスネーク": 24,"まむし行司": 29,"つられたろう丸": 28,"おれリュウ": 34,"影オロチ": 26,"マッサラニャン": 24,"アンドロイド山田": 38,"厄怪": 42,"不怪": 27,"豪怪": 39,"難怪": 30,"破怪": 33,"あかなめ・怪": 25,"泥田坊・怪": 38,"えんらえんら・怪": 24,"河童・怪": 34,"から傘お化け・怪": 30,"ざしきわらし・怪": 29,"くだん・怪": 32,"けうけげん・怪": 35,"にんぎょ・怪": 27,"ろくろ首・怪": 30,"ジバニャンK": 33,"USAピョンQ": 31,"コマさんJ": 30,"コマじゅうろう": 32,"フユニャンエース": 28,"ウィスババ": 26,"弁財天": 31,"布袋尊": 36,"大黒天": 48,"恵比寿": 38,"毘沙門天": 36,"コロンブス": 34,"エジソン": 35,"ダーウィン": 36,"ラストブシニャン": 30,"キラコマ": 29,"プラチナ鬼": 44,"ブルジョワG": 33,"しゅらコマ": 32,"山吹鬼": 45,"ネタバレリーナ": 27,"花さか爺": 31,"うんちく魔": 36,"イケメン犬": 28,"やまタン": 38,"ばたんQ": 37,"乙姫": 30,"あしゅら": 35,"ニャーミネーター": 40,"ヒーローニャン": 29,"フユニャンS": 30,"フユニャン曹操": 32,"ひとりよがり": 34,"ウォール・ガイ": 42,"ガランドゥ": 40,"バケルトン": 30,"メカオロチ": 38,"黒鬼呂布": 36,"メカキュウビ": 39,"Uロボニャン": 41,"デバミ": 22,"しらんプリン": 26,"ミーフー": 28,"コアラニャン": 27,"Tジバニャン": 29,"Tコマさん": 34,"卵の君": 38,"ワルノリン": 27,"サニーレタスさん": 25,"テレテル坊主": 24,"モルラ": 30,"ミカエリ": 28,"一旦ソーリー": 23,"ヨドム": 36,"まんまミーラ": 28,"ダークコマー": 27,"USA豆腐": 30,"夜行": 29,"ゴージャス大使": 35,"日ノ神": 38,"さきのばし": 26,"オタカラもどき": 38,"ジャンクコシノ": 28,"ウィスパー孔明": 25,"寿老人": 33,"福禄寿": 31,"マジンカーメン": 42,"ゴーキングデッド": 40,"パンドラ": 29,"リアクション大王": 37,"ニャステト": 34,"ズラビス": 33,"スピーチ姫": 28,"トリベア": 29,"ジェントル面犬": 33,"自慢ハッタン": 34,"難陀竜王": 38,"ぬらり神": 31,"覚醒日ノ神": 42,"先代閻魔大王": 28,"覚醒エンマ": 36,"ノストラダマス": 30,"シヴァラク": 33,"銅拍子": 36,"吽形": 44,"阿形": 35,"おんもらき": 27,"ちょうちんお化け": 22,"馬頭": 40,"イソノナミ": 41,"ヤマオカミ": 38,"ツキノヤミ": 24,"ふぶきちゃん": 29,"KJ": 27,"太陽神エンマ": 38,"時空神エンマ": 37,"暗黒神エンマ": 40,"インディ・J": 28,"Mr.スコップ": 36,"ゾン・ビー・C": 26,"ネコ2世": 34,"クレクレパトラ": 31,"ヤマトボケル": 42,"エルドラゴーン": 35,"日ノ鳥": 29,"黒崎一護": 32,"朽木ルキア": 28,"井上織姫": 36,"茶渡泰虎": 41,"石田雨竜": 27,"浦原喜助": 36,"四楓院夜一": 29,"握菱テッサイ": 44,"黒崎一心": 37,"志波空鶴": 27,"山本元柳斎重國": 38,"京楽春水": 33,"砕蜂": 28,"市丸ギン": 27,"鳳橋楼十郎": 31,"卯ノ花烈": 34,"藍染惣右介": 38,"平子真子": 29,"朽木白哉": 33,"狛村左陣": 41,"東仙要": 33,"六車拳西": 36,"日番谷冬獅郎": 35,"更木剣八": 31,"涅マユリ": 34,"浮竹十四郎": 37,"虎徹勇音": 36,"愛川羅武": 38,"雀部長次郎": 35,"伊勢七緒": 33,"大前田希千代": 34,"吉良イヅル": 30,"雛森桃": 29,"阿散井恋次": 34,"檜佐木修兵": 32,"松本乱菊": 30,"草鹿やちる": 27,"斑目一角": 33,"綾瀬川弓親": 29,"涅ネム": 34,"志波海燕": 29,"虎徹清音": 31,"矢胴丸リサ": 30,"猿柿ひよ里": 26,"有昭田鉢玄": 42,"久南白": 27,"沖牙源志郎": 36,"小椿仙太郎": 28,"兵主部一兵衛": 41,"二枚屋王悦": 34,"麒麟寺天示郎": 33,"修多羅千手丸": 38,"曳舟桐生": 40,"コヨーテ・スターク": 35,"リリネット・ジンジャーバック": 25,"バラガン・ルイゼンバーン": 43,"ティア・ハリベル": 37,"ウルキオラ・シファー": 36,"ノイトラ・ジルガ": 44,"グリムジョー・ジャガージャック": 32,"ゾマリ・ルルー": 31,"ザエルアポロ・グランツ": 28,"アーロニーロ・アルルエリ": 34,"ヤミー・リヤルゴ": 42,"ネリエル・トゥ・オーデルシュヴァンク": 36,"ペッシェ・ガティーシェ": 27,"ドンドチャッカ・ビルスタン": 38,"ルピ・アンテノール": 31,"ワンダーワイス・マルジェラ": 42,"シャーロット・クールホーン": 35,"アビラマ・レッダー": 31,"フィンドール・キャリアス": 38,"チーノン・ポウ": 42,"ジオ・ヴェガ": 27,"ニルゲ・パルドゥック": 40,"エミルー・アパッチ": 29,"フランチェスカ・ミラ・ローズ": 33,"シャンスン": 31,"テスラ・リンドクルツ": 38,"ユーハバッハ": 43,"ユーグラム・ハッシュヴァルト": 41,"ペルニダ・パルンカジャス": 38,"アスキン・ナックルヴァール": 40,"ジェラルド・ヴァルキリー": 44,"リジェ・バロ": 37,"バズビー": 33,"エス・ノト": 35,"リルトット・ランパード": 29,"バンビエッタ・バスターバイン": 31,"ジゼル・ジュエル": 34,"ミニーニャ・マカロン": 36,"キャンディス・キャットニップ": 28,"グレミィ・トゥミュー": 32,"ロバート・アキュートロン": 30,"ドリスコール・ベルチ": 37,"蒼都": 43,"BG9": 42,"ナナナ・ナジャークープ": 29,"キルゲ・オピー": 38,"マスク・ド・マスキュリン": 39,"黒崎真咲": 39,"黒崎夏梨": 26,"黒崎遊子": 29,"石田竜弦": 34,"石田宗弦": 35,"片桐叶絵": 31,"有沢竜貴": 30,"浅野啓吾": 25,"小島水色": 24,"本匠千鶴": 27,"ドン・観音寺": 28,"紬屋雨": 32,"花刈ジン太": 27,"銀城空吾": 36,"月島秀九郎": 30,"雪緒・ハンス・フォラルルベルナ": 29,"毒ヶ峰リルカ": 28,"沓澤ギリコ": 34,"獅子河原萌笑": 31,"ジャッキー・トリスタン": 33,"射場鉄左衛門": 39,"山田花太郎": 31,"阿近": 33,"戸隠李空": 29,"一貫坂慈楼坊": 27,"円乗寺辰房": 36,"車谷善之助": 30,"可城丸秀朝": 26,"行木竜ノ介": 25,"荒巻真木造": 28,"鵯州": 35,"壷府リン": 29,"由嶌欧許": 34,"伊江村八十千和": 34,"荻堂春信": 32,"志波岩鷲": 35,"志波都": 30,"朽木緋真": 26,"四楓院夕四郎咲宗": 31,"朽木銀嶺": 38,"綱彌代時灘": 36,"刳屋敷剣八": 38,"痣城剣八": 40,"鬼厳城剣八": 42,"霊王": 45,"ミミハギ": 43,"産絹彦禰": 34,"道羽根アウラ": 37,"綱彌代歌匡": 31,"霞大路瑠璃千代": 30,"ドルドーニ・アレッサンドロ・デル・ソカッチオ": 35,"チルッチ・サンダーウィッチ": 30,"ガンテンバイン・モスケーダ": 39,"イールフォルト・グランツ": 36,"シャウロン・クーファン": 34,"エドラド・リオネス": 37,"ナキーム・グリンディーナ": 41,"ディ・ロイ・リンカー": 28,"ロリ・アイヴァーン": 29,"メノリ・マリア": 32,"アイスリンガー・ウェルナール": 29,"デモウラ・ゾッド": 38,"ルドボーン・チェルート": 35,"バワバワ": 36,"グランドフィッシャー": 30,"メタスタシア": 32,"ホワイト": 40,"アシッドワイヤー": 27,"ヘキサポダス": 30,"バルバスG": 34,"シュリーカー": 26,"ナム・シャンデリア": 25,"ルヌガンガ": 42,"アヨン": 39,"フィッシュボーンD": 28,"ペペ・ワキャブラーダ": 34,"ニャンゾル・ワイゾル": 33,"ジェローム・ギズバット": 36,"ベレニケ・ガブリエリ": 28,"“L”のロイド・ロイド": 34,"“R”のロイド・ロイド": 36,"シャズ・ドミノ": 33,"天貝繍助": 35,"貴船理": 29,"村正": 34,"朽木響河": 33,"狩矢神": 38,"相馬芳野": 30,"宇田川稜": 31,"沢渡": 34,"馬橋": 27,"古賀剛": 40,"一之瀬真樹": 30,"茜雫": 28,"厳龍": 37,"草冠宗次郎": 36,"朱蓮": 34,"群青": 32,"太金": 41,"黒刀": 39,"泡瀬洋雪": 31,"回原旋": 28,"鎌切尖": 29,"黒色支配": 30,"拳藤一佳": 36,"小大唯": 27,"小森希乃子": 29,"塩崎茨": 37,"宍田獣郎太": 38,"庄田二連撃": 34,"角取ポニー": 28,"円場硬成": 35,"鉄哲徹鐵": 44,"取蔭切奈": 27,"吹出漫我": 30,"骨抜柔造": 33,"凡戸固次郎": 34,"物間寧人": 32,"柳レイ子": 28,"鱗飛竜": 39,"発目明": 27,"心操人使": 30,"夜嵐イナサ": 33,"現見ケミィ": 26,"肉倉精児": 32,"真堂揺": 35,"毛原長昌": 34,"根津": 28,"ブラドキング": 38,"セメントス": 41,"エクトプラズム": 31,"パワーローダー": 36,"13号": 34,"ハウンドドッグ": 33,"エッジショット": 35,"シンリンカムイ": 37,"Mt.レディ": 36,"ギャングオルカ": 39,"リューキュウ": 40,"クラスト": 44,"ウォッシュ": 35,"ヨロイムシャ": 42,"ロックロック": 34,"バーニン": 29,"マニュアル": 33,"セルキー": 36,"エアジェット": 28,"デステゴロ": 38,"スライディン・ゴー": 30,"マンダレイ": 31,"ピクシーボブ": 34,"ラグドール": 27,"茶虎柔": 35,"飯田天晴": 36,"バブルガール": 28,"センチピーダー": 37,"シシド": 38,"黒霧": 39,"マグネ": 34,"ムーンフィッシュ": 29,"マスキュラー": 41,"ギガントマキア": 44,"殻木球大": 33,"リ・デストロ": 39,"トランペット": 30,"キュリオス": 32,"スケプティック": 31,"外典": 34,"レディ・ナガン": 33,"ジェントル・クリミナル": 36,"ラブラバ": 26,"活瓶力也": 35,"酒木泥泥": 27,"窃野トウヤ": 29,"天蓋壁慈": 41,"宝生結": 42,"乱波肩動": 34,"音本真": 28,"脳無": 41,"ハイエンド脳無": 38,"ウーマン": 33,"ナイン": 37,"緑谷引子": 27,"轟冬美": 28,"轟夏雄": 29,"メリッサ・シールド": 30,"デイヴ・シールド": 33,"ロディ・ソウル": 26,"塚内直正": 32,"死柄木与一": 30,"四ノ森避影": 37,"万縄大悟郎": 35,"煙": 32,"志村菜奈": 34,"多部空満": 29,"スターアンドストライプ": 40,"ウワバミ": 30,"フォースカインド": 38,"ガンヘッド": 37,"バックドラフト": 34,"マジェスティック": 35,"Ms.ジョーク": 29,"Mr.ブレイブ": 30,"スナッチ": 36,"エクスレス": 31,"ケサギリマン": 27,"ネイティヴ": 32,"スラッガー": 29,"デスアームズ": 39,"ランチラッシュ": 30,"シリウス（僕のヒーローアカデミア）": 28,"ミック（僕のヒーローアカデミア）": 34,"キドウ": 30,"オニマー": 33,"エニグマ（僕のヒーローアカデミア）": 34,"サラーム": 33,"ビッグ・レッド・ドット": 36,"クレア・ボヤンス": 28,"玉川三茶": 30,"目良善見": 29,"ヘドロヴィラン": 31,"ディクテイター": 30,"エンディング": 27,"義爛": 28,"恥樫照夫": 32,"デストロ": 36,"張間歐児": 33,"キメラ（僕のヒーローアカデミア）": 42,"マミー（僕のヒーローアカデミア）": 34,"スライス（僕のヒーローアカデミア）": 31,"フレクト・ターン": 41,"ベロス": 30,"シデロ": 35,"レヴィアタン（僕のヒーローアカデミア）": 38,"サーペンターズ": 30,"ロゴン": 38,"ダークマイト": 40,"デボラ・ゴリーニ": 29,"サイモン・ゴリーニ": 27,"ブルーノ・ゴリーニ": 33,"パウロ・ゴリーニ": 37,"カミル・ゴリーニ": 28,"ジル・ゴリーニ": 36,"蜂須賀九印": 26,"ナンバー6": 34,"甲矢有弓": 27,"不和真綿": 26,"絢爛崎美々美": 30,"普良巣舞奈": 25,"永白風統": 24,"桝駒子": 23,"蹴上露今努": 25,"顎大和筒隆": 28,"棘池築稚": 24,"塚内真": 28,"中瓶畳": 33,"真壁漆喰": 40,"投擲射手次郎": 29,"爆豪光己": 28,"爆豪勝": 27,"轟冷": 30,"緑谷久": 29,"蛙吹頑馬": 34,"蛙吹鈴": 27,"蛙吹五月雨": 25,"蛙吹さつき": 24,"耳郎響徳": 26,"耳郎美香": 27,"志村弧太朗": 29,"出水洸汰": 26,"ソードキル": 34,"大悟": 38,"エレクプラント": 35,"島乃真幌": 26,"島乃活真": 26,"アンナ・シェルビーノ": 30,"ジュリオ・ガンディーニ": 35,"灰廻航一": 32,"羽根山和歩": 26,"雄黒巌": 39,"クリストファー・スカイライン": 36,"印照才子": 29,"ゴジロ": 42,"トイトイ": 30,"紅頼雄斗": 36,"竹下くん": 28,"イールボーイ": 30,"マスター・ドリラー": 37,"ザ・フライ": 27,"面構犬嗣": 34,"志村華": 26,"志村奈々": 27,"志村千寿": 25,"センターマン": 31,"竈門禰豆子": 34,"我妻善逸": 28,"嘴平伊之助": 30,"栗花落カナヲ": 32,"不死川玄弥": 33,"冨岡義勇": 38,"胡蝶しのぶ": 30,"煉獄杏寿郎": 37,"宇髄天元": 36,"時透無一郎": 33,"甘露寺蜜璃": 34,"伊黒小芭内": 33,"不死川実弥": 35,"悲鳴嶼行冥": 42,"産屋敷耀哉": 28,"産屋敷あまね": 26,"鱗滝左近次": 35,"桑島慈悟郎": 32,"神崎アオイ": 27,"寺内きよ": 24,"中原すみ": 27,"高田なほ": 26,"村田": 31,"後藤": 32,"胡蝶カナエ": 34,"鬼舞辻無惨": 42,"黒死牟": 40,"童磨": 36,"猗窩座": 38,"半天狗": 35,"玉壺": 37,"妓夫太郎": 34,"堕姫": 33,"鳴女": 32,"獪岳": 35,"魘夢": 31,"轆轤": 36,"病葉": 30,"零余子": 33,"累": 32,"釜鵺": 31,"響凱": 35,"手鬼": 38,"沼の鬼": 30,"朱紗丸": 33,"矢琶羽": 32,"母蜘蛛": 29,"父蜘蛛": 40,"兄蜘蛛": 28,"姉蜘蛛": 30,"鋼鐵塚蛍": 30,"鉄穴森鋼蔵": 31,"鉄地河原鉄珍": 32,"小鉄": 26,"鉄井戸": 30,"珠世": 33,"愈史郎": 31,"茶々丸": 25,"竈門炭十郎": 32,"竈門葵枝": 27,"竈門竹雄": 27,"竈門花子": 28,"竈門茂": 25,"竈門六太": 24,"煉獄槇寿郎": 36,"煉獄瑠火": 30,"煉獄千寿郎": 29,"時透有一郎": 28,"継国縁壱": 42,"うた": 25,"炭吉": 30,"すやこ": 26,"すみれ（鬼滅の刃）": 24,"真菰": 30,"錆兎": 33,"冨岡蔦子": 27,"不死川志津": 30,"不死川就也": 25,"不死川弘": 24,"不死川こと": 25,"不死川貞子": 25,"不死川寿美": 26,"雛鶴": 31,"まきを": 30,"須磨": 27,"産屋敷輝利哉": 28,"産屋敷くいな": 25,"産屋敷かなた": 26,"産屋敷ひなき": 27,"産屋敷にちか": 27,"天王寺松右衛門": 26,"うこぎ": 22,"どんぐり丸": 24,"寛三郎": 28,"要": 28,"銀子": 26,"艶": 27,"虹丸": 29,"縁壱零式": 40,"嘴平琴葉": 26,"黒尾鉄朗": 41,"海信行": 34,"夜久衛輔": 40,"山本猛虎": 31,"孤爪研磨": 30,"福永招平": 33,"犬岡走": 29,"灰羽リエーフ": 32,"木兎光太郎": 36,"赤葦京治": 34,"木葉秋紀": 35,"猿杙大和": 34,"鷲尾辰生": 39,"小見春樹": 36,"尾長渉": 32,"大将優": 33,"沼井和馬": 32,"先島伊澄": 30,"高千穂恵也": 31,"広尾倖児": 37,"潜尚保": 29,"飯綱掌": 35,"佐久早聖臣": 36,"古森元也": 40,"猫又育史": 30,"北信介": 38,"大耳練": 41,"尾白アラン": 34,"銀島結": 30,"宮侑": 33,"角名倫太郎": 37,"宮治": 34,"小作裕渡": 27,"理石平介": 28,"赤木路成": 39,"黒須法宗": 29,"諏訪愛吉": 32,"野沢出": 31,"星海光来": 35,"昼神幸郎": 42,"別所千源": 38,"白馬芽生": 33,"上林鯨一郎": 34,"添川仁": 29,"瀬見英太": 28,"川西太一": 37,"鷲匠鍛治": 32,"松川一静": 38,"花巻貴大": 31,"渡親治": 33,"青根高伸": 44,"二口堅治": 36,"茂庭要": 31,"鎌先靖志": 36,"笹谷武仁": 32,"黄金川貫至": 34,"作並浩輔": 33,"中島猛": 34,"川渡瞬己": 30,"花山一雅": 29,"鳴子哲平": 34,"秋保和光": 33,"照島遊児": 31,"母畑和馬": 33,"二岐丈春": 30,"沼尻凛太郎": 28,"飯坂信義": 35,"百沢雄大": 38,"古牧譲": 30,"南田大志": 32,"十和田良樹": 32,"池尻隼人": 29,"駒木輝": 28,"小鹿野大樹": 31,"強羅昌己": 33,"烏養一繋": 36,"宇内天満": 32,"嶋田誠": 30,"滝ノ上祐輔": 30,"月島明光": 29,"田中冴子": 28,"日向夏": 23,"谷地円": 27,"道宮結": 29,"影山美羽": 26,"千鹿谷栄吉": 38,"桐生八": 40,"臼利満": 34,"蝦夷田泉": 32,"雲南恵介": 36,"越後栄": 32,"寺泊基希": 35,"姫川葵": 28,"丸山一喜": 30,"舞子侑志": 29,"芝山優生": 34,"矢巾秀": 31,"京谷賢太郎": 33,"斉藤明": 32}; // nda-haikyuu-99-v1
export function defenseOf(c: {
  name: string; hp: number; atk: number; spd: number;
  classId?: string; elementId?: string; subElementId?: string | null;
}): number {
  const yw3Def = YW3_DEF[c.name]; if (yw3Def) return yw3Def; // nda-yw3-100-v1 指定ぼうぎょ
  const classBonus: Record<string, number> = {
    knight: 8, golem: 8, fighter: 5, dragoon: 5, robot: 5,
    swordsman: 3, monster: 3, hero: 2, priest: 1, trainer: 0,
    ranger: -2, alchemist: -2, mage: -3, assassin: -4,
  };
  const elemBonus: Record<string, number> = {
    metal: 4, earth: 3, dragon: 2, ice: 1, lovely: -1, wind: -2,
  };
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  let h = 0x811c9dc5;
  for (let i = 0; i < c.name.length; i++) {
    h ^= c.name.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  const vary = ((h >>> 0) % 7) - 3;
  const def =
    26 +
    (classBonus[c.classId ?? ""] ?? 0) +
    (elemBonus[c.elementId ?? ""] ?? 0) +
    Math.round((elemBonus[c.subElementId ?? ""] ?? 0) / 2) +
    clamp(Math.round((c.hp - 950) / 150), -3, 6) +
    clamp(Math.round((35 - c.spd) / 8), -3, 3) +
    clamp(Math.round((35 - c.atk) / 10), -2, 2) +
    vary;
  return clamp(def, 15, 48);
}

export function normalizeDescText(t: string | null | undefined): string {
  if (!t) return "";
  return t
    .replaceAll("％", "%")
    .replaceAll("ダメージアップ", "与ダメ")
    .replaceAll("与えるダメージ", "与ダメ")
    .replaceAll("段階アップしている", "段階上がっている")
    .replaceAll("段階上がる", "段階アップする")
    .replaceAll("段階下げる", "段階ダウンさせる")
    // ぼうぎょ統一 (2026-12-17): old 被ダメアップ/ダウン
    // wording (stored cards included) reads as ぼうぎょ
    // rising/falling everywhere, detection included.
    .replaceAll("被ダメ時", "ダメージを受けた時")
    .replace(/相手の被ダメージ軽減を無視/g, "相手のぼうぎょを無視")
    .replace(/被ダメージ軽減/g, "ぼうぎょ")
    .replace(/被ダメを(\d+(?:\.\d+)?)%軽減(?:する)?/g, "ぼうぎょが上がって受けるダメージを$1%減らす")
    .replace(/被ダメが(\d+(?:\.\d+)?)%軽減(?:される|する)?/g, "ぼうぎょが上がって受けるダメージが$1%減る")
    .replace(/被ダメ(\d+(?:\.\d+)?)%軽減/g, "ぼうぎょが上がって受けるダメージ$1%減")
    .replace(/被ダメが(\d+(?:\.\d+)?)%ダウンし/g, "ぼうぎょが上がって受けるダメージが$1%減り")
    .replace(/被ダメが(\d+(?:\.\d+)?)%アップし/g, "ぼうぎょが下がって受けるダメージが$1%増え")
    .replace(/被ダメが(\d+(?:\.\d+)?)%ダウン(?:する)?/g, "ぼうぎょが上がって受けるダメージが$1%減る")
    .replace(/被ダメが(\d+(?:\.\d+)?)%アップ(?:する)?/g, "ぼうぎょが下がって受けるダメージが$1%増える")
    .replace(/被ダメを(\d+(?:\.\d+)?)%減/g, "ぼうぎょが上がって受けるダメージを$1%減")
    .replace(/被ダメが(\d+(?:\.\d+)?)%減/g, "ぼうぎょが上がって受けるダメージが$1%減")
    .replace(/被ダメ(\d+(?:\.\d+)?)%減/g, "ぼうぎょが上がって受けるダメージ$1%減")
    .replace(/被ダメが(\d+(?:\.\d+)?)%少なく/g, "ぼうぎょが上がって受けるダメージが$1%少なく")
    .replace(/被ダメが(\d+(?:\.\d+)?)%ずつアップしていく/g, "ぼうぎょが下がって受けるダメージが$1%ずつ増えていく")
    .replace(/被ダメが(\d+(?:\.\d+)?)%ずつアップ(?:する)?/g, "ぼうぎょが下がって受けるダメージが$1%ずつ増える")
    .replace(/被ダメが半減(?:する)?/g, "ぼうぎょが大きく上がって受けるダメージが半減")
    .replace(/被ダメを半減(?:する)?/g, "ぼうぎょが大きく上がって受けるダメージを半減")
    .replace(/被ダメ半減/g, "ぼうぎょアップで受けるダメージ半減")
    .replace(/被ダメが(\d+(?:\.\d+)?)倍/g, "ぼうぎょが下がって受けるダメージが$1倍")
    .replace(/被ダメ(\d+(?:\.\d+)?)倍/g, "ぼうぎょダウンで受けるダメージ$1倍")
    .replace(/被ダメが減/g, "ぼうぎょが上がって受けるダメージが減")
    .replace(/被ダメを減/g, "ぼうぎょが上がって受けるダメージを減")
    .replace(/被ダメが増/g, "ぼうぎょが下がって受けるダメージが増")
    .replace(/被ダメ増/g, "ぼうぎょダウン")
    .replaceAll("被ダメ", "受けるダメージ")
    .replace(/固定(\d+)ダメージ/g, "$1ダメージ")
    .replaceAll("固定ダメージ", "ダメージ")
    .replaceAll("上昇", "アップ")
    .replaceAll("減少", "ダウン");
}
// Shared display constants and card types for the client.

import type { ApiResponse } from "./api";
import { api } from "./api";

export type Card = ApiResponse<typeof api, "listCards">["cards"][number];
export type Fighter = ApiResponse<typeof api, "createEnemy">["enemies"][number];
export type CardScene = Fighter["scene"];

export const CLASS_NAMES: Record<string, string> = {
  item: "アイテム",
  monster: "モンスター",
  trainer: "トレーナー",
  hero: "ヒーロー",
  swordsman: "剣士",
  mage: "魔法使い",
  knight: "騎士",
  ranger: "弓使い",
  priest: "僧侶",
  assassin: "暗殺者",
  dragoon: "竜騎士",
  alchemist: "錬金術師",
  robot: "ロボット",
};

export const ELEMENT_NAMES: Record<string, string> = {
  normal: "ノーン",
  flame: "ファイア",
  fire: "ヒート",
  water: "ウォータ",
  wind: "ウィンド",
  leaf: "リーフ",
  // 森 (forest) was long substituted by ウィンド; it is the
  // plant element, so legacy forest cards now read as リーフ.
  forest: "リーフ",
  thunder: "エレキ",
  // ホーリー is a living element again (restored at the
  // player's request, reversing its abolition): the "light"
  // id every holy card and skill carries reads as ホーリー,
  // and the even older "holy" id reads the same.
  light: "ホーリー",
  holy: "ホーリー",
  // サイコ (added at the player's request): the psychic
  // element — ESP, telekinesis and mind powers.
  psycho: "サイコ",
  dark: "ダークネス",
  metal: "メタル",
  lovely: "ラブリー",
  horror: "ホラー",
  brave: "ブレイブ",
  // バトル属性はブレイブに統一 (player 2026-12-18):
  // legacy battle ids read as ブレイブ everywhere.
  battle: "ブレイブ",
  faker: "フェイカー",
  creepy: "クリーピー",
  dragon: "ドラゴン",
  earth: "グラウンド",
  ice: "アイス",
  // nda-element-alias-fix-v1 (2026-12-19): 仮面ライダー100枚等で
  // electric/ground/none/poison という存在しない属性idが混入し
  // 生表示になっていた。所持済みカードも正しく読めるよう別名で受ける
  // (electric=エレキ、ground=グラウンド、none=ノーン、poison=クリーピー)。
  electric: "エレキ",
  ground: "グラウンド",
  none: "ノーン",
  poison: "クリーピー",
};

export const ELEMENT_COLORS: Record<string, string> = {
  normal: "#c8ccd8",
  flame: "#f4532a",
  fire: "#f4532a",
  water: "#2f9df4",
  wind: "#5ad2c8",
  leaf: "#5cc94a",
  forest: "#5cc94a",
  thunder: "#f4c92f",
  light: "#f6df8e",
  holy: "#f6df8e",
  psycho: "#e583c8",
  dark: "#9a5cf0",
  metal: "#b8c4d8",
  lovely: "#ff8fc7",
  horror: "#8a6ac8",
  brave: "#f5821f",
  battle: "#f5821f",
  // フェイカー holds both ホーリー and ダークネス: a pale violet
  // between holy gold and darkness purple.
  faker: "#b39ddb",
  creepy: "#9b7ede",
  dragon: "#7038f8",
  earth: "#c9a227",
  ice: "#7fd4e8",
  electric: "#f4c92f",
  ground: "#c9a227",
  none: "#c8ccd8",
  poison: "#9b7ede",
};

// Healing skills show their power number in light green (not the
// usual orange) on the card face and the battle skill buttons.
// 高田健志's ability てーん hides its effect: tapping the ability
// (on the card face or in battle) opens this YouTube video instead
// of the usual ability detail.
export const TAKADA_YOUTUBE_URL = "https://youtu.be/SW3GGXbLDv4?si=pxxLreZgKcmt8v1H";
export const TAKADA_YOUTUBE_APP_URL = "youtube://watch?v=SW3GGXbLDv4";

// Share / video targets open in their native app, not the
// browser (user request): the tap first tries the app's URL
// scheme; if the app does not take over (the page is still
// visible shortly after), the same target opens as a normal
// web link in a new tab instead.
export function openViaApp(appUrl: string, webUrl: string): void {
  // nda-xshare-app-first-v1: PCはアプリスキームを試さずWebへ、スマホはアプリ優先
  if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    window.open(webUrl, "_blank", "noopener,noreferrer");
    return;
  }
  let left = false;
  const markLeft = () => {
    left = true;
  };
  document.addEventListener("visibilitychange", markLeft);
  window.addEventListener("pagehide", markLeft);
  try {
    window.location.href = appUrl;
  } catch {
    // scheme refused outright; the fallback below still runs
  }
  window.setTimeout(() => {
    document.removeEventListener("visibilitychange", markLeft);
    window.removeEventListener("pagehide", markLeft);
    if (left || document.hidden) return;
    const a = document.createElement("a");
    a.href = webUrl;
    a.target = "_blank";
    a.rel = "noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }, 1200);
}

// Status-ailment reference: the Japanese name of each status
// and what it actually does in battle (mirrors the battle
// engine's mechanics). Skill and ability descriptions render
// these names in purple with a dot icon, and tapping one opens this
// explanation. Keep the wording in step with battle.tsx.
export const STATUS_INFO: Record<string, string> = {
  "すくみ": "2ターンのあいだ、攻撃わざが使えなくなる。",
  "ひるみ": "2ターンのあいだ、攻撃わざが使えなくなる。", // nda-yw3-500-v1 ひるみ紫+アイコン
  "まひ": "2ターンのあいだ、攻撃わざを使うとき1/4の確率で体がしびれて失敗する。", // nda-yw3-500-v1
  "麻痺": "2ターンのあいだ、攻撃わざを使うとき1/4の確率で体がしびれて失敗する。",
  "混乱": "2ターンのあいだ、攻撃わざを使うとき1/4の確率で自分を攻撃してしまう。",
  "幻": "3ターンのあいだ、自分の攻撃が当たる確率が70%になる（外れやすくなる）。",
  "ずぶ濡れ": "バトルが終わるまで、すばやさが1段階下がり、受けるエレキ属性のダメージが1.2倍になる。",
  "やけど": "ターン終了時に、最大HPの1/8のダメージを受ける。",
  "毒": "ターン終了時に、最大HPの1/8のダメージを受ける。",
  "呪い": "ターン終了時に、最大HPの1/6のダメージを受ける。",
  "出血": "2ターンのあいだ、ターン終了時に最大HPの1/8のダメージを受ける。",
  "凍結": "2ターンのあいだ、攻撃わざが使えなくなる。",
  "封印": "2ターンのあいだ、封印される前に使ったわざが使えなくなる。",
  "激怒": "2ターンのあいだ、攻撃わざしか使えなくなる。威力なしのわざや回復わざは使えない。",
  "冥界": "場効果。3ターンのあいだ、回復がダメージになる。",
  "リバース": "場効果。3ターンのあいだ、すばやさの低い順に行動する。",
  "天界": "場効果。3ターンのあいだ、回復効果が1.5倍になる。",
  "拘束": "次のターンのあいだ、近距離わざが使えなくなる。",
  "恐怖": "2ターンのあいだ、攻撃わざが使えなくなる。",
  "ねむけ": "2ターンのあいだ、攻撃わざが1/3の確率で失敗する。",
  "ずっこけ": "2ターンのあいだ、行動が1/2の確率で失敗する。",
  "風圧": "2ターンのあいだ、攻撃が外れやすくなり、先制の効果がすべて無効になる。",
  "興奮": "2ターンのあいだ、すばやさが1段階上がる。ただし興奮しすぎて、自分の攻撃が1/3の確率で外れてしまう。",
  "石化": "1ターンのあいだ、行動できなくなる。石化中に攻撃を受けると解除される。",
  "死の宣告": "受けてから7ターン経過すると、HPが0になる。ニュクス・コアのDEATHは、状態異常無効や回避などを無視して付与される。",
};

// The pattern StatusText uses to find status names inside a
// description. 幻 and 毒 are matched only in their status
// forms so ordinary words （幻想・毒々しい等） are left alone.
export const STATUS_NAME_PATTERN =
  /(死の宣告|ずぶ濡れ|すくみ|ひるみ|麻痺|まひ|混乱|やけど|出血|凍結|封印|激怒|恐怖|呪い|ねむけ|ずっこけ|風圧|興奮|冥界|リバース|天界|拘束(?=状態|にする|を付与|させる|になる|を与える|を与え)|石化(?=状態|にする|を付与|させる|になる|を与える|を与え)|幻(?=状態|にする|を付与|付与|させる|になる|を与える|を与え|が付く|にかかる)|(?<=で)幻(?=[。、）]|$)|毒(?=状態|にする|を付与|付与|させる|になる|を与える|を与え)|(?<=で)毒(?=[。、）]|$))/g; // nda-poison-10status-20261223 「30%で毒」短表記も紫+アイコン

// Field-effect reference (player 2026-12-19: 場は黄色。タップで
// 詳細確認できるように). Field names inside skill/ability
// descriptions render in yellow, and tapping one opens this
// explanation; the battle field badge is yellow and tappable
// too. Keep the wording in step with battle.tsx field rules:
// one field at a time, a new field overwrites the old one.
export const FIELD_INFO: Record<string, string> = {
  "冥界": "場効果。3ターンのあいだ、回復がダメージになる。新しい場が出ると上書きされる。",
  "リバース": "場効果。3ターンのあいだ、すばやさの低い順に行動する。新しい場が出ると上書きされる。",
  "天界": "場効果。3ターンのあいだ、回復効果が1.5倍になる。新しい場が出ると上書きされる。",
  "ひでり": "場効果。3ターンのあいだ、ファイアのわざの威力が1.5倍になり、ウォータのわざの威力が0.5倍になる。新しい場が出ると上書きされる。",
  "あめ": "場効果。3ターンのあいだ、ウォータのわざの威力が1.5倍になり、ファイアのわざの威力が0.5倍になる。新しい場が出ると上書きされる。",
};

// Field names are matched only in their field forms so place
// names and move names （冥界の門・天界の祈り・リバース・〇〇等）
// are left alone. ひでり is distinctive enough to match bare.
export const FIELD_NAME_PATTERN =
  /(冥界(?=[』」]?にする|状態|では|のとき|中|（)|リバース(?=[』」]?にする|状態|では|中|（|、|。)|天界(?=[』」]?にする|状態|では|のとき|中|（)|ひでり|あめ(?=状態|ふらし|のとき|中))/g;

export function isHealSkill(skillName: string): boolean {
  return (
    skillName === "兵糧配給（ひょうろうはいきゅう）" || // nda-christa-20261222 単体回復
    skillName === "掌仙術（しょうせんじゅつ）" || // nda-kjhgrk-20261223 単体回復220
    skillName === "レースプランナー" || // nda-ardan-20261222 単体回復
    skillName === "超音波エコー（ちょうおんぱエコー）" || // nda-cardsA-20261219 全体回復
    skillName === "君死にたまふこと勿れ・治療" ||
    skillName === "応援コール" ||
    skillName === "カレーライスの約束" ||
    skillName === "鏡獅子の改変" ||
    skillName === "おにぎりの差し入れ" || // nda-yaiba-bsd-heals-v1
    // バッチ165〜170 heals whose names carry no heal keyword.
    skillName === "けんじゃの石" ||
    skillName === "絆のいやし" ||
    skillName === "つきのひかり" ||
    skillName === "魔法美容師（マジカルエステ）" ||
    skillName === "酒場の料理" ||
    skillName === "お守りの力" ||
    skillName === "蛞蝓大活劇" ||
    skillName === "記憶の呼び覚まし" ||
    skillName === "単球の救援" ||
    skillName === "赤芽球の応援" ||
    skillName === "乳酸菌の応援" ||
    skillName === "白い翼の守護" ||
    skillName === "捜査本部の連携" ||
    skillName === "甘いものの差し入れ" ||
    skillName === "愛する者を守る翼" ||
    skillName === "モスラの守護" ||
    skillName === "正義の応援" ||
    skillName === "閉じ師の祈り" ||
    skillName === "母の手当て" ||
    skillName === "ママの励まし" ||
    skillName === "人類存亡の祈り" ||
    skillName === "末っ子の応援" ||
    skillName === "蓮の悟り" ||
    skillName === "盾の壁" ||
    skillName === "竪琴の調べ" ||
    skillName === "眼帯の奥の光" ||
    // メガタブンネ's ねがいごと (delayed heal) and
    // ナニカ's お願い (count-gated heal) carry no heal
    // keyword in their names.
    // バッチ110+109 heals whose names carry no heal keyword.
    // バッチ113 heals whose names carry no heal keyword.
    skillName === "ペッパー将軍の手当て" ||
    skillName === "ルーシーの手当て" ||
    skillName === "ロブの修理支援" ||
    skillName === "クリームの手当て" ||
    skillName === "オーボットの手当て" ||
    skillName === "スチュワートの手当て" ||
    skillName === "ゾイの血清" ||
    skillName === "レベッカの救急スプレー" ||
    skillName === "シェリーの再生嵐" ||
    skillName === "ミアの手当て" ||
    skillName === "ねがいごと" ||
    skillName === "生命戦維吸収" ||
    // バッチ106 heals whose names carry no heal keyword.
    // バッチ108 heals whose names carry no heal keyword.
    skillName === "コハクの手当て" ||
    skillName === "シーキョンの保健室" ||
    // バッチ107 heal whose name carries no heal keyword.
    skillName === "天子の祈り" ||
    skillName === "ピザの宴" ||
    skillName === "ナナリーの微笑み" ||
    skillName === "ユーフェミアの慈愛" ||
    // バッチ92 heal whose name carries no heal keyword.
    skillName === "小松のフルコース" ||
    skillName === "バタフライサニタテムズ" ||
    skillName === "お願い" ||
    // マリア（メタファー）のお手伝い (fixed SP,
    // player spec 2026-12-10) carries no heal
    // keyword in its name.
    skillName === "お手伝い" ||
    // バッチ86 heals whose names carry no heal keyword.
    skillName === "宮川の昆布茶" ||
    skillName === "新菜の手作り衣装" ||
    skillName === "心寿の手当て" ||
    skillName === "宗一郎の手料理" ||
    // バッチ23 heals whose names carry no heal keyword.
    skillName === "タルコットの応援" ||
    skillName === "星降る祈り" ||
    skillName === "風神の詩" ||
    skillName === "特製スープ" ||
    skillName === "レガリア整備" ||    // バッチ24 heals whose names carry no heal keyword.
    skillName === "仙法・寒病鬼差" ||
    skillName === "少女の決意" ||
    skillName === "乾坤の陣" ||
    // バッチ25 heals whose names carry no heal keyword.
    skillName === "龍女の吐息" ||
    skillName === "豊穣の結界" ||
    skillName === "厄除けの符" ||
    skillName === "道場の応援" ||
    // バッチ27 heals whose names carry no heal keyword.
    skillName === "応急手当" ||
    skillName === "セラフィムの盾" ||
    // バッチ53 heals whose names carry no heal keyword.
    skillName === "くちぱっちのおやつ分け" ||
    skillName === "ふらわっちの手当て" ||
    skillName === "ちゃまめっちの手当て" ||
    // バッチ57+56 heals whose names carry no heal keyword.
    // バッチ58 heals whose names carry no heal keyword.
    // バッチ76 heals whose names carry no heal keyword.
    skillName === "エミールのお菓子分け" ||
    skillName === "マーサの紅茶" ||
    skillName === "ジェブスの手当て" ||
    skillName === "シャロンの手当て" ||
    skillName === "雫の微笑み" ||
    // バッチ75 heals whose names carry no heal keyword.
    skillName === "タトラのお茶会" ||
    skillName === "雛の微笑み" ||
    skillName === "匡の手当て" ||
    skillName === "菖蒲の手当て" ||
    skillName === "千春の微笑み" ||
    skillName === "咲季の手料理" ||
    skillName === "大貴の手当て" ||
    skillName === "祖母の微笑み" ||
    // バッチ74 heals whose names carry no heal keyword.
    skillName === "ひろしの手当て" ||
    skillName === "プレセアの手当て" ||
    skillName === "風の癒しの風" ||
    skillName === "モコナの微笑み" ||
    skillName === "エメロードの祈り" ||
    // バッチ71 heals whose names carry no heal keyword.
    skillName === "レイファの手当て" ||
    skillName === "寿沙都の手当て" ||
    skillName === "アイリスの微笑み" ||
    skillName === "ジーナの手当て" ||
    skillName === "シキの手当て" ||
    skillName === "ライムの微笑み" ||
    // バッチ70 heals whose names carry no heal keyword.
    skillName === "真宵の手当て" ||
    skillName === "千尋の微笑み" ||
    skillName === "矢張の手当て" ||
    skillName === "心音の手当て" ||
    // バッチ69 heals whose names carry no heal keyword.
    skillName === "ミズ・パックマンの手当て" ||
    skillName === "ベイビー・パックマンの微笑み" ||
    skillName === "クライドの手当て" ||
    skillName === "パックマムの手料理" ||
    // バッチ68 heals whose names carry no heal keyword.
    skillName === "トレイのケーキ分け" ||
    skillName === "ジャックの手当て" ||
    skillName === "カリムの宴" ||
    skillName === "エペルの手当て" ||
    skillName === "オルトの手当て" ||
    // バッチ67 heals whose names carry no heal keyword.
    skillName === "日和の微笑み" ||
    skillName === "ジュンの手当て" ||
    skillName === "巽の祈り" ||
    skillName === "こはくの手当て" ||
    skillName === "陣の手当て" ||
    skillName === "デュースの手当て" ||
    // バッチ66 heals whose names carry no heal keyword.
    skillName === "翠のマスコット抱擁" ||
    skillName === "アドニスの肉料理" ||
    skillName === "創のラベンダーの手当て" ||
    skillName === "嵐のメイクアップ" ||
    skillName === "つむぎの手当て" ||
    // バッチ65 heals whose names carry no heal keyword.
    skillName === "合歓の手当て" ||
    skillName === "英智の紅茶の微笑み" ||
    skillName === "奏汰の海の手当て" ||
    // バッチ64 heals whose names carry no heal keyword.
    skillName === "クロエの微笑み" ||
    skillName === "理鶯の野営料理" ||
    skillName === "寂雷の回生ラップ" ||
    // バッチ63 heals whose names carry no heal keyword.
    skillName === "カーラの手当て" ||
    skillName === "サイモンの手当て" ||
    skillName === "アリスの祈り" ||
    skillName === "ローズの手当て" ||
    skillName === "カールの祝福" ||
    // バッチ60 heals whose names carry no heal keyword.
    skillName === "千恵の手当て" ||
    skillName === "理沙のお弁当" ||
    skillName === "美音の手当て" ||
    skillName === "里見の実りの祈り" ||
    skillName === "パル子の手当て" ||
    skillName === "タマの守りの祈り" ||
    skillName === "えりかの手当て" ||
    skillName === "道順の実験薬" ||
    skillName === "イイダの手当て" ||
    skillName === "九郎の竜胤の加護" ||
    skillName === "エマの傷薬" ||
    skillName === "ドロシーの研究薬" ||
    skillName === "ラプンツェルの癒しの杖" ||
    // バッチ55 heals whose names carry no heal keyword.
    skillName === "ラクスの手当て" ||
    skillName === "ミオリネの手当て" ||
    // バッチ54 heal whose name carries no heal keyword.
    skillName === "キャンディーの手当て" ||
    // バッチ51 heals whose names carry no heal keyword.
    skillName === "ヘンリーの手当て" ||
    skillName === "ディーナの手当て" ||
    skillName === "ヤーラの手当て" ||
    skillName === "メルの手当て" ||
    // バッチ50 heals whose names carry no heal keyword.
    skillName === "空の祝福" ||
    skillName === "紅白の祈り" ||
    skillName === "桜の結界" ||
    skillName === "ルカのランタン" ||
    skillName === "クラゲの癒し" ||
    // バッチ49 heals whose names carry no heal keyword.
    skillName === "ちぃの手当て" ||
    skillName === "穂乃香の手当て" ||
    skillName === "さなえの手料理" ||
    skillName === "エレノアの祈り" ||
    // バッチ48 heals whose names carry no heal keyword.
    skillName === "美姫の手当て" ||
    skillName === "母の手料理" ||
    skillName === "おにぎりの分け合い" ||
    // バッチ47 heals whose names carry no heal keyword.
    skillName === "ファットのスイカ分け" ||
    skillName === "沙織の手当て" ||
    skillName === "靖子の麦茶" ||
    skillName === "光の手当て" ||
    // バッチ46 heals whose names carry no heal keyword.
    skillName === "ベッツィーの手当て" ||
    skillName === "マーガレットの手料理" ||
    skillName === "ラリーの湖畔ランチ" ||
    skillName === "ペパロニのピザ" ||
    skillName === "ランキンの手当て" ||
    skillName === "萌の手当て" ||
    skillName === "おばちゃんのスイカ分け" ||
    // バッチ45 heals whose names carry no heal keyword.
    skillName === "ダグラスの救援" ||
    skillName === "オリバーの手当て" ||
    skillName === "ボコの手当て" ||
    skillName === "ピスゲッティのパスタ" ||
    skillName === "ニョッキの毛づくろい" ||
    // バッチ44 heals whose names carry no heal keyword.
    skillName === "カプチーナの手当て" ||
    skillName === "パタピムの手当て" ||
    skillName === "エドワードの手当て" ||
    // バッチ43 heals whose names carry no heal keyword.
    skillName === "アリの手当て" ||
    skillName === "ジヨンの祈り" ||
    skillName === "母への謝罪" ||
    skillName === "娘への手紙" ||
    // バッチ42 heals whose names carry no heal keyword.
    skillName === "舞子の手当て" ||
    skillName === "光子の手当て" ||
    skillName === "バスケ部の手当て" ||
    skillName === "綾音の手当て" ||
    skillName === "辰姫神社の御神木" ||
    // バッチ41 heals whose names carry no heal keyword.
    skillName === "お嬢様の手当て" ||
    skillName === "とこの手料理" ||
    skillName === "メデイアの癒し" ||
    skillName === "千尋の手当て" ||
    skillName === "和の心の手当て" ||
    skillName === "秋成の手当て" ||
    // バッチ40 heals whose names carry no heal keyword.
    skillName === "かさじぞうの恩返し" ||
    skillName === "恩返しの反物" ||
    skillName === "本間ひまわりの手当て" ||
    // バッチ39 heals whose names carry no heal keyword.
    skillName === "ジェシーの修理キット" ||
    skillName === "ポコのセレナーデ" ||
    skillName === "戦乙女の祝福" ||
    // バッチ38 heals whose names carry no heal keyword.
    skillName === "サボテンの手当て" ||
    // バッチ37 heals whose names carry no heal keyword.
    skillName === "聖なる門の加護" ||
    skillName === "香水の手当て" ||
    skillName === "死化粧の手当て" ||
    // バッチ36 heals whose names carry no heal keyword.
    skillName === "チナツの救護" ||
    skillName === "正義の声援" ||
    skillName === "優等生の手当て" ||
    skillName === "医師の治療" ||
    skillName === "荘園の応急処置" ||
    skillName === "工具箱の修理" ||
    // バッチ35 heals whose names carry no heal keyword.
    skillName === "ビデオ屋の声援" ||
    skillName === "蒼角のおにぎり分け" ||
    skillName === "整備の手当て" ||
    skillName === "メイドの手当て" ||
    skillName === "バーニスの特製ドリンク" ||
    // バッチ33 heals whose names carry no heal keyword.
    skillName === "テミーの手当て" ||
    skillName === "バーのもてなし" ||
    skillName === "ナイスクリームの手当て" ||
    skillName === "ドッグアミーの手当て" ||
    // バッチ32 heals whose names carry no heal keyword.
    skillName === "東条の手当て" ||
    skillName === "みんなと仲良く" ||
    skillName === "バタースコッチパイ" ||
    skillName === "アズリエルの手当て" ||
    // バッチ31 heals whose names carry no heal keyword.
    skillName === "プラナリアの再生" ||
    skillName === "八重子の手当て" ||
    skillName === "薫の手当て" ||
    skillName === "医療の祈り" ||
    // バッチ30 heals whose names carry no heal keyword.
    skillName === "空色のステージ" ||
    skillName === "開拓のメロディ" ||
    skillName === "大空の声援" ||
    skillName === "森の手当て" ||
    skillName === "角巻の子守唄" ||
    skillName === "燈の手当て" ||
    // バッチ29 heals whose names carry no heal keyword.
    skillName === "水辺の子守唄" ||
    skillName === "萍萍の手当て" ||
    skillName === "決意の盾" ||
    // バッチ28 heals whose names carry no heal keyword.
    skillName === "八戒の応援" ||
    skillName === "四妹の手当て" ||
    skillName === "三姐の織物" ||
    // バッチ26 heals whose names carry no heal keyword.
    skillName === "明美の声援" ||
    skillName === "平静の瞑想" ||
    skillName === "ネオーの祝福" ||

    // 医療忍術 （春野サクラ, fixed SP player spec
    // 2026-12-10): a single-target heal of 150 whose
    // name carries no heal keyword.
    skillName === "医療忍術" ||
    // 鎮魂の祈り （環古達, fixed SP player spec
    // 2026-12-10): an all-ally heal of 100.
    skillName === "鎮魂の祈り" ||
    // 霊妙なる祈り （ヤクモ（巫女姫霊装）, player spec
    // 2026-12-13): an all-ally heal of exactly 100.
    skillName === "霊妙なる祈り" ||
    // ベホマズン (マリベル / セレーナ / ロウ, player
    // spec 2026-12-10): the DQ full-party heal spell
    // carries no heal keyword in its name either.
    skillName === "ベホマズン" ||
    // メガメガニウム's こうごうせい (photosynthesis heal)
    // carries no heal keyword in its name.
    skillName === "こうごうせい" ||
    // ドラゴンクエスト batch 2: スライムベス's ホイミ
    // (the older ホイミスライム / キメラ share the spell).
    skillName === "ホイミ" ||
    // ドラゴンクエスト batch 11: ベホイミスライム's ベホイミ.
    skillName === "ベホイミ" ||
    skillName === "薬の調合（くすりのちょうごう）" ||
    skillName === "老いてなおの護身術（おいてなおのごしんじゅつ）" ||
    // ゼルダの伝説 batch 2 heals whose names carry no heal keyword.
    skillName === "かもめの歌声" ||
    skillName === "ソニアの祈り" ||
    skillName === "あたたかいスープ" ||
    // ゼルダの伝説 batch 3 heal whose name carries no heal keyword.
    skillName === "大妖精の加護" ||
    // ゼルダの伝説 batch 4 heal whose name carries no heal keyword.
    skillName === "牧場のミルク" ||
    // ゼルダの伝説 batch 5 heals whose names carry no heal keyword.
    skillName === "兄妹の鈴音" ||
    skillName === "復活の泉の光" ||
    // ゼルダの伝説 batch 6 heals whose names carry no heal keyword.
    skillName === "ゾーラの癒しの水" ||
    skillName === "女神の祝福" ||
    skillName === "新緑の加護" ||
    // ゼルダの伝説 batch 7 heals whose names carry no heal keyword.
    skillName === "看病の手当て" ||
    skillName === "バーの特製スープ" ||
    // 東京喰種バッチ#2: ニコ（東京喰種）'s 姐さんの手当て
    // (single-target heal of 150; "手当て" alone is not
    // a heal keyword, so it needs an explicit entry).
    skillName === "姐さんの手当て" ||

    // ゼルダの伝説 batch 8 heals whose names carry no heal keyword.
    skillName === "空の民の祈り" ||
    skillName === "妖精の慈愛" ||
    // ゼルダの伝説 batch 9 heals whose names carry no heal keyword.
    skillName === "シャトー・ロマーニ" ||
    skillName === "フクロウの導き" ||
    skillName === "時の砂の加護" ||
    skillName === "賢者の祈り" ||
    // ゼルダの伝説 batch 10 heals whose names carry no heal keyword.
    skillName === "卵への子守歌" ||
    skillName === "大地の歌の祈り" ||
    skillName === "秘密の加護" ||
    // ゼルダの伝説 batch 11 heals whose names carry no heal keyword.
    skillName === "ミルクの恵み" ||
    skillName === "ハテノの収穫祭" ||
    skillName === "女神の教え" ||
    skillName === "占いの加護" ||
    // ゼルダの伝説 batch 12 heals whose names carry no heal keyword.
    skillName === "癒しの子守歌" ||
    skillName === "マンボウのマンボ" ||
    // ゼルダの伝説 batch 13 heal whose name carries no heal keyword.
    skillName === "王子の癒しの水" ||
    // まめきちまめこ heal whose name carries no heal keyword.
    skillName === "のんびり毛づくろい" ||
    // 葬送のフリーレン batch 1 heals whose names carry no heal keyword.
    skillName === "花畑を出す魔法" ||
    skillName === "仲間の笑顔" ||
    skillName === "女神の加護" ||
    skillName === "花畑の結界" ||
    // 葬送のフリーレン batch 2 heals whose names carry no heal keyword.
    skillName === "女神の癒し" ||
    skillName === "呪い祓いの祈り" ||
    // ゼルダの伝説 batch 16 heals whose names carry no heal keyword.
    skillName === "焚き火の恵み" ||
    skillName === "右手の加護" ||
    skillName === "孫への特製スープ" ||
    skillName === "子守歌の調べ" ||
    skillName === "祈りの雨" ||
    // ゼルダの伝説 batch 17 heals whose names carry no heal keyword.
    skillName === "アップ気流の恵み" ||
    skillName === "リトの子守歌" ||
    skillName === "守りの旋律" ||
    skillName === "秘薬のスプレー" ||
    skillName.includes("ベホマ") ||
    skillName.includes("回復") ||
    skillName.includes("ヒール") ||
    skillName.includes("癒し") ||
    skillName.includes("ケア") ||
    skillName === "糸の縫合" ||
    skillName === "救済の光" ||
    // 呪術廻戦 batch heals whose names carry no heal keyword.
    skillName === "反転術式" ||
    // デュラララ!! batch heals whose names carry no heal keyword.
    skillName === "影の包帯" ||
    skillName === "京平の応援" ||
    skillName === "実験薬の投与" ||
    skillName === "羽島幽平の微笑み" ||
    skillName === "義理の盃" ||
    skillName === "平和の握り寿司" ||
    // 血界戦線 batch heals whose names carry no heal keyword.
    skillName === "再生の執事" ||
    skillName === "武器商人の修理" ||
    // VALORANT batch heals whose names carry no heal keyword.
    skillName === "リグロー" ||
    skillName === "ピック・ミー・アップ" ||
    // オーバーウォッチ batch heals whose names carry no heal keyword.
    skillName === "キャンプ飯" ||
    skillName === "バイオティック・フィールド" ||
    skillName === "リペア・パック" ||
    skillName === "再生バースト" ||
    skillName === "ヒーリング・ブロッサム" ||
    // 氷菓 batch heals whose names carry no heal keyword.
    skillName === "千反田家のおもてなし" ||
    skillName === "友情の応援" ||
    skillName === "親友への手紙" ||
    skillName === "豊作の恵み" ||
    // キノの旅 batch heals whose names carry no heal keyword.
    skillName === "旅の教え" ||
    skillName === "優しい国の祈り" ||
    // 新海誠作品 batch heals whose names carry no heal keyword.
    skillName === "祈りの晴れ間" ||
    skillName === "約束の場所の祈り" ||
    // ひぐらしのなく頃に batch heals whose names carry no heal keyword.
    skillName === "妹への想い" ||
    skillName === "媛乃の微笑み" ||
    // ばらかもん batch heals whose names carry no heal keyword.
    skillName === "げんきの応援" ||
    skillName === "郷の見守り" ||
    // ゆるキャン△ batch heals whose names carry no heal keyword.
    skillName === "みんなのキャンプ飯" ||
    // このすば batch heals whose names carry no heal keyword.
    skillName === "浄化の泉" ||
    // 都市伝説解体センター batch heals whose names carry no heal keyword.
    skillName === "花子の優しさ" ||
    // クロノトリガー batch heals whose names carry no heal keyword.
    skillName === "オーラ" ||
    skillName === "サラの祈り" ||
    skillName === "王妃の祈り" ||
    skillName === "森の祈り" ||
    skillName === "職人の手当て" ||
    skillName === "風の手当て" ||
    // ピクミン batch heals whose names carry no heal keyword.
    skillName === "コッパイの栄養食" ||
    skillName === "ヒカリツユの手当て" ||
    skillName === "レスキュー隊の激励" ||
    skillName === "人形の手当て" ||
    skillName === "女医の手当て" ||
    skillName === "血の恵み" ||
    skillName === "血の施し" ||
    skillName === "実験棟の血の施し" ||
    skillName === "火防女の祈り" ||
    skillName === "緑衣の祈り" ||
    skillName === "沈黙の祈り" ||
    skillName === "火の無い灰の祈り" ||
    skillName === "祭儀長の祈り" ||
    skillName === "火の巫女の祈り" ||
    skillName === "調霊の祈り" ||
    skillName === "黄金律の祈り" ||
    skillName === "死衾の抱擁" ||
    skillName === "指読みの祈り" ||
    skillName === "眠りの蜜" ||
    skillName === "竜餐の祈り" ||
    skillName === "夢の加護" ||
    // グランブルーファンタジー batch 回復技 (名前に回復/ヒール/癒し/ケア/ベホマを含まないため全件明示)
    skillName === "聖なる加護" ||
    skillName === "大地の守り" ||
    skillName === "氷の結界" ||
    skillName === "輝く守り" ||
    skillName === "光の加護" ||
    skillName === "雷の加護" ||
    skillName === "レナの風の加護" ||
    skillName === "白竜の守り" ||
    skillName === "青の守り" ||
    skillName === "土の守り" ||
    skillName === "歌姫の調べ" ||
    skillName === "アルベールの雷の加護" ||
    skillName === "錬金の妙技" ||
    skillName === "炎の加護" ||
    skillName === "老剣士の構え" ||
    skillName === "幽霊の加護" ||
    skillName === "歌の調べ" ||
    skillName === "水の加護" ||
    skillName === "ロミオの風の加護" ||
    skillName === "氷の加護" ||
    skillName === "月の加護" ||
    skillName === "ラスティナの光の加護" ||
    skillName === "ヴェインの白竜の守り" ||
    skillName === "バウタオーダの水の加護" ||
    skillName === "アンの水の加護" ||
    skillName === "影の加護" ||
    skillName === "テレーズの水の加護" ||
    skillName === "ロボットの加護" ||
    skillName === "職人の技" ||
    skillName === "ガイゼンの構え" ||
    skillName === "絵の加護" ||
    skillName === "騎士団の号令" ||
    skillName === "団長の号令" ||
    skillName === "バアルの雷の加護" ||
    skillName === "タヴィーナの光の加護" ||
    skillName === "コウの水の加護" ||
    skillName === "ルシウスの光の加護" ||
    skillName === "イルノートの水の加護" ||
    skillName === "ノイシュの風の加護" ||
    skillName === "ペンギンの守り" ||
    skillName === "アビーの水の加護" ||
    skillName === "フィオリトの守り" ||
    skillName === "フィルレインの氷" ||
    skillName === "ラムレッダの守り" ||
    skillName === "シオンの守り" ||
    skillName === "トルーの風" ||
    skillName === "エルモートの守り" ||
    skillName === "アーサーの守り" ||
    skillName === "ベンジャミンの祈り" ||
    skillName === "ランドルの守り" ||
    skillName === "フレイの守り" ||
    skillName === "ラグナの守り" ||
    skillName === "マナマルの祈り" ||
    skillName === "アンナの守り" ||
    skillName === "グウィンの守り" ||
    skillName === "アンダーソンの守り" ||
    skillName === "アダムの守り" ||
    skillName === "エミリアの守り" ||
    skillName === "ドロッセルの守り" ||
    skillName === "ローアインの風" ||
    skillName === "ティラの守り" ||
    skillName === "デリフォードの守り" ||
    skillName === "リチャードの守り" ||
    skillName === "執事の加護" ||
    skillName === "ウィルの守り" ||
    skillName === "ゴブリンの守り" ||
    skillName === "四象の守り" ||
    skillName === "メレアガンスの守り" ||
    skillName === "ベルソーの守り" ||
    skillName === "ジョエルの祈り" ||
    skillName === "ラモラックの守り" ||
    skillName === "ファラの守り" ||
    skillName === "ビィの応援" ||
    skillName === "水の騎士の守り" ||
    skillName === "レ・フィーエの聖なる光" ||
    skillName === "ウロボロスの輪" ||
    skillName === "アルルメイヤの星の加護" ||
    skillName === "聖なる祈り" ||
    skillName === "風の調べ" ||
    skillName === "ジャンヌダルクの聖なる祈り" ||
    skillName === "ペトラの風の加護" ||
    skillName === "竜の加護" ||
    skillName === "アンリエットの歌姫の調べ" ||
    skillName === "リルルの歌姫の調べ" ||
    skillName === "ザルハメリナの太陽の加護" ||
    skillName === "魔女の加護" ||
    skillName === "賢者の加護" ||
    skillName === "機械の加護" ||
    skillName === "世界樹の恵み" ||
    skillName === "従者の加護" ||
    skillName === "王の加護" ||
    skillName === "天司の加護" ||
    skillName === "マリア・テレサの賢者の加護" ||
    skillName === "水の調べ" ||
    skillName === "賢者の叡智" ||
    skillName === "セレフィラの光の加護" ||
    skillName === "フーちゃんの風の加護" ||
    skillName === "双騎士の守り" ||
    skillName === "三姉妹の調べ" ||
    skillName === "女神の加護" ||
    skillName === "主従の守り" ||
    skillName === "マキュラ・マリウスの水の加護" ||
    skillName === "コルルの光の加護" ||
    skillName === "勇者の守り" ||
    skillName === "シトリの光の加護" ||
    skillName === "ヘリヤの光の加護" ||
    skillName === "森の加護" ||
    skillName === "フロレンスの水の加護" ||
    skillName === "姉妹の守り" ||
    skillName === "スーテラの風" ||
    skillName === "マイシェラの祈り" ||
    skillName === "ネクターの恵み" ||
    skillName === "同期組の守り" ||
    skillName === "アイザックの叡智" ||
    skillName === "ティコの祈り" ||
    skillName === "ミランダの祈り" ||
    skillName === "エニュオの女神の加護" ||
    skillName === "風の星晶獣の加護" ||
    skillName === "精霊の加護" ||
    skillName === "エイレアの祈り" ||
    skillName === "エリカの祈り" ||
    skillName === "ジェシカの祈り" ||
    skillName === "アグロヴァル＆トーの主従の守り" ||
    skillName === "アリアの歌" ||
    skillName === "エリンの祈り" ||
    skillName === "サンドリヨンの祈り" ||
    skillName === "ヤイアの祈り" ||
    skillName === "ジャスミンの祈り" ||
    skillName === "カンターテの歌" ||
    skillName === "姉妹の祈り" ||
    skillName === "サビルバラの祈り" ||
    skillName === "師弟の祈り" ||
    skillName === "ボレミアの祈り" ||
    skillName === "ユーリの祈り" ||
    skillName === "ロベルティナの祈り" ||
    skillName === "サブリナの祈り" ||
    skillName === "光の星晶獣の加護" ||
    skillName === "スピナーの祈り" ||
    skillName === "四聖の加護" ||
    skillName === "クロエの祈り" ||
    skillName === "スイの祈り" ||
    skillName === "さとの祈り" ||
    skillName === "ミリンの祈り" ||
    skillName === "アミの祈り" ||
    skillName === "四象の加護" ||
    skillName === "ナーヴェの祈り" ||
    skillName === "ツクヨミの月の加護" ||
    skillName === "ジョイの祈り" ||
    skillName === "シュクラの祈り" ||
    skillName === "シェリーネの祈り" ||
    skillName === "ラヴィリタの祈り" ||
    skillName === "戦の加護" ||
    skillName === "師弟の加護" ||
    skillName === "スクルドの祈り" ||
    skillName === "ハウヘトの祈り" ||
    skillName === "ダリダラの祈り" ||
    skillName === "アマテラスの太陽の加護" ||
    skillName === "ルロウホロウの祈り" ||
    skillName === "コンスタンツィアの祈り" ||
    skillName === "アンジェの祈り" ||
    skillName === "星晶獣の加護" ||
    skillName === "フィルキスの祈り" ||
    skillName === "フェルルカの祈り" ||
    skillName === "マヌ＝ポヌマウの祈り" ||
    skillName === "シャオの祈り" ||
    skillName === "ノトスの風の星晶獣の加護" ||
    skillName === "ココピオの祈り" ||
    skillName === "アルバの祈り" ||
    skillName === "仲間の絆" ||
    skillName === "ジータの星の加護" ||
    skillName === "イオの祈り" ||
    skillName === "薔薇の加護" ||
    skillName === "商人の加護" ||
    skillName === "堕天司の加護" ||
    // シャドウバース batch 回復技 (名前に回復/ヒール/癒し/ケア/ベホマを含まないため全件明示)
    skillName === "妻の祈り" ||
    skillName === "罪の包容" ||
    skillName === "妹の祈り" ||
    skillName === "生命のルーン" ||
    skillName === "生命の樹の加護" ||
    skillName === "家族の歌" ||
    skillName === "栄光の加護" ||
    skillName === "テトラの願い" ||
    skillName === "機械の心" ||
    skillName === "守りの結界" ||
    skillName === "姉への想い" ||
    skillName === "聖女の祈り" ||
    skillName === "森の祝福" ||
    skillName === "龍鱗の守り" ||
    skillName === "天使の加護" ||
    skillName === "結びの祈り" ||
    // SCP batch 回復技 (名前に回復/癒しを含まないため明示)
    skillName === "最期の見守り" ||
    skillName === "壊れた神の祈り" ||
    skillName === "放浪者の図書館の加護" ||
    skillName === "至福の抱擁" ||
    // 北斗の拳＋キン肉マン batch heals whose names carry no heal keyword.
    skillName === "北斗の医術" ||
    skillName === "創始者の教え" ||
    skillName === "我が子への祈り" ||
    skillName === "命を賭した懇願" ||
    skillName === "北斗琉拳の医術" ||
    skillName === "慈母の祈り" ||
    skillName === "師父の教え" ||
    skillName === "北斗の軍の祈り" ||
    skillName === "村の絆の手当て" ||
    skillName === "天帝の祈り" ||
    skillName === "明日への種蒔き" ||
    skillName === "孤児たちへの愛" ||
    skillName === "王妃の手当て" ||
    skillName === "新王妃の手当て" ||
    skillName === "執事の手当て" ||
    skillName === "妻の手当て" ||
    skillName === "南斗最後の将の加護" ||
    skillName === "花嫁の祈り" ||
    skillName === "愛の祈り" ||
    skillName === "先生の手当て" ||
    // マクドナルド batch heals whose names carry no heal keyword.
    skillName === "ハッピーシティの応援" ||
    skillName === "聖パトリックの祝福" ||
    skillName === "おばさんの手料理" ||
    skillName === "ポジティブの魔法" ||
    skillName === "朝食の応援" ||
    skillName === "おばさんの看病" ||
    // マクドナルド後続バッチ#1 heal whose name carries no heal keyword.
    skillName === "紫のメガネの閃き" ||
    // GTA batch heals whose names carry no heal keyword.
    skillName === "ファミリーの絆" ||
    skillName === "ガレージの整備" ||
    skillName === "ヴァンス兄弟の絆" ||
    skillName === "家族の手当て" ||
    skillName === "ラマーの励まし" ||
    skillName === "従兄弟の応援" ||
    // GTA バッチ#2 第2弾 heal whose name carries no heal keyword.
    skillName === "店員のサービス" ||
    // GTA バッチ#2 第3弾 heal whose name carries no heal keyword.
    skillName === "父のような叱咤" ||
    // GTA バッチ#2 第4弾 heal whose name carries no heal keyword.
    skillName === "カウフマン・キャブの配車" ||
    // GTA バッチ#2 第5弾 heal whose name carries no heal keyword.
    skillName === "ジョンソン家の思い出" ||
    // GTA バッチ#2 第6弾 heal whose name carries no heal keyword.
    skillName === "ロメロの救急搬送" ||
    // GTA バッチ#2 第7弾 heal whose name carries no heal keyword.
    skillName === "ジョンソン家の祈り" ||
    // NARUTO batch heals whose names carry no heal keyword
    // (single-ally 150, plus the three self-target 150 heals).
    skillName === "科学忍具の修理" ||
    skillName === "殻の資金" ||
    skillName === "母の抱擁" ||
    skillName === "母の手料理" ||
    skillName === "傀儡の修理" ||
    skillName === "土遁・土流壁の守り" ||
    skillName === "雷影の秘書" ||
    skillName === "雲隠れの援護" ||
    skillName === "蛤蟆の盾守り" ||
    skillName === "蛤蟆の教え" ||
    skillName === "ミロクの祈り" ||
    skillName === "アマルの手当て" ||
    skillName === "女王の祈り" ||
    skillName === "女優の涙" ||
    skillName === "時空の遡行" ||
    skillName === "黄泉の蘇生術" ||
    skillName === "再生の体" ||
    // モンスト batch heals whose names carry no heal keyword.
    skillName === "ラミエルの守護" ||
    skillName === "ハレルヤの賛美" ||
    skillName === "アミダの慈悲" ||
    skillName === "アベルの純真" ||
    skillName === "エビスの福" ||
    skillName === "クシナダの贄" ||
    skillName === "卑弥呼の勾玉" ||
    skillName === "小野小町の桜" ||
    skillName === "フレイヤの愛" ||
    skillName === "ジャンヌ・ダルクの聖女の加護" ||
    skillName === "アラジンの願い" ||
    skillName === "ヘラの女王の加護" ||
    skillName === "デメテルの豊穣" ||
    skillName === "ペルセポネの春" ||
    skillName === "ヘスティアのかまど" ||
    skillName === "蓬莱の不死" ||
    skillName === "カナンの約束" ||
    skillName === "マグメルの歓喜" ||
    skillName === "オーポレンの黄金" ||
    skillName === "ママゴアシの母" ||
    skillName === "ベジテパラの菜の花" ||
    skillName === "クシャーンティの忍辱" ||
    skillName === "アリアの歌姫の歌" ||
    skillName === "レクイエムの鎮魂" ||
    skillName === "シュリンガーラの愛" ||
    skillName === "王昭君の塞外" ||
    skillName === "弁財天の弁天" ||
    skillName === "ルミナスの光" ||
    skillName === "オニャンコポンの招き猫" ||
    skillName === "帰蝶の蝶" ||
    skillName === "ルナの月" ||
    skillName === "ミロクの弥勒" ||
    skillName === "桜木リリィの桜" ||
    skillName === "白雪姫リボンの白雪" ||
    skillName === "蒲公英の花" ||
    skillName === "ベビーアークの方舟" ||
    skillName === "ウルズの運命" ||
    skillName === "紫苑の紫苑" ||
    skillName === "三千院ホトリの三千院" ||
    skillName === "いろはのいろは" ||
    skillName === "月麗の月" ||
    skillName === "ビナーの理解" ||
    // パズドラ batch heals whose names carry no heal keyword.
    skillName === "セレスの恵み" ||
    // パズドラ後続バッチ#1 single heal ("癒し" keyword
    // already matches, listed explicitly like the batch above).
    skillName === "天界の書記官の癒し" ||
    // グラブル後続バッチ#1 single heals.
    skillName === "王女の微笑み" ||
    skillName === "学び舎の回復" ||
    // シャドウバース後続バッチ#1 single heals.
    skillName === "優しい歌声" ||
    // ピクミン後続バッチ#1 single heal.
    skillName === "名医の手当て" ||
    skillName === "参謀の癒し" ||
    // SCP後続バッチ#1 single heals.
    skillName === "最後の希望の治療" ||
    skillName === "血肉の増生" ||
    skillName === "ペルセポネの冥界" ||
    skillName === "ヘスティアの家庭" ||
    skillName === "イズン＆イズーナの双星" ||
    skillName === "フレイヤの美" ||
    skillName === "アメノウズメの神楽" ||
    skillName === "クシナダヒメの稲田" ||
    skillName === "ラクシュミーの恵み" ||
    skillName === "サラスヴァティの知恵" ||
    skillName === "ガネーシャの招財" ||
    skillName === "大喬＆小喬の凛聖" ||
    skillName === "稲姫の姫" ||
    skillName === "ねねの慈愛" ||
    skillName === "ジャンヌ・ダルクの聖女の祈り" ||
    skillName === "スピカの虹" ||
    skillName === "ブリギットの詩" ||
    skillName === "ピクシーの妖精" ||
    skillName === "ジーニャの光" ||
    skillName === "カラットの輝き" ||
    skillName === "シルクの輝き" ||
    skillName === "カメオの輝き" ||
    skillName === "ソティスの星" ||
    skillName === "かぐや姫の竹" ||
    skillName === "ミルの猫" ||
    skillName === "ルシャナの導き" ||
    skillName === "ヘラ・ベオークの神妃" ||
    skillName === "ウルドの時" ||
    skillName === "ヴェルの時" ||
    skillName === "スクルドの時" ||
    skillName === "カミムスビの結び" ||
    skillName === "ナツルの精霊" ||
    skillName === "フィリスの精霊" ||
    skillName === "ロゼッタの精霊" ||
    skillName === "マリエルの楽士" ||
    // シャドウバース後続バッチ#2 single heals.
    skillName === "セブンスフレイムの加護" ||
    skillName === "災いの樹の祈り" ||
    // シャドウバース後続バッチ#3 single heal.
    skillName === "憎悪のアミュレット" ||
    // シャドウバース後続バッチ#4 single heal.
    skillName === "純白の聖女の祈り" ||
    // シャドウバース後続バッチ#5 single heal.
    skillName === "エスペランサの祈り" ||
    // シャドウバース後続バッチ#6 single heal.
    skillName === "熾天使の祈り" ||
    // 岳羽ゆかり (fixed SP) all-ally heal.
    skillName === "アムリタシャワー" ||
    // 天田乾 (fixed SP) all-ally heal.
    skillName === "メディアラハン" ||
    // シャドウバース後続バッチ#7 single heal.
    skillName === "女王の加護" ||
    // シャドウバース後続バッチ#8＋グラブル後続補充バッチ single heal.
    skillName === "天使の祈り" ||
    skillName === "浄化の清輝" ||
    skillName === "アクア・セレナータ" ||
    // グラブルSR枠バッチ single heal.
    skillName === "おたべ" ||
    skillName === "福音の風" ||
    skillName === "オーガニックヒール" ||
    // グラブルSR枠バッチ single heal.
    skillName === "おたべ" ||
    skillName === "福音の風" ||
    skillName === "オーガニックヒール" ||
    // SV11バッチ single heal.
    skillName === "落花流水" ||
    skillName === "ミイラの包帯" ||
    // SV12バッチ single heal.
    skillName === "プラクリティII" ||
    // Heal-set reconciliation (player steer 2026-12-10):
    // every skill in battle.tsx's SINGLE_HEAL_SKILLS /
    // ALL_HEAL_SKILLS that no keyword or entry above
    // caught. These ARE heal skills in the engine, so
    // their power numbers take the yellow-green heal
    // colour everywhere instead of orange. （バイキルト
    // rides the single-heal set as Bianca's ally-target
    // support; its power is 0, so no number is coloured.)
    skillName === "天使の歌" ||
    skillName === "仲間呼びの号令" ||
    skillName === "治癒の結界" ||
    skillName === "初代の加護" ||
    skillName === "オヤシロさまの加護" ||
    skillName === "治癒の雨" ||
    skillName === "ごほうびアイテム" ||
    skillName === "励ましの歌" ||
    skillName === "おいしく食べてね！" ||
    skillName === "癒やしの祈り" ||
    skillName === "探窟隊の料理" ||
    skillName === "同化の儀" ||
    skillName === "薨星宮の結界" ||
    skillName === "帳" ||
    skillName === "バイキルト" ||
    skillName === "食いしん坊の差し入れ" ||
    skillName === "沖縄、行きたい！" ||
    skillName === "美里の手料理" ||
    skillName === "津美紀の祈り" ||
    skillName === "沙織の手当て" ||
    skillName === "安全運転" ||
    skillName === "青い想い" ||
    skillName === "母の愛情" ||
    skillName === "おいしいごはん" ||
    skillName === "母の祈り" ||
    skillName === "治癒の光" ||
    skillName === "ラディアント・トランスファー" ||
    skillName === "励ましの言葉" ||
    skillName === "宝箱のプレゼント" ||
    skillName === "ファーストエイド" ||
    skillName === "海の歌" ||
    skillName === "ナース" ||
    skillName === "導きの光" ||
    skillName === "地下の声援" ||
    skillName === "検死医の手当て" ||
    skillName === "姫の祈り" ||
    skillName === "薬草" ||
    skillName === "健康グッズ" ||
    skillName === "ヒーリングオーブ" ||
    skillName === "アヒルの子の応援" ||
    skillName === "キャンプの焚き火" ||
    skillName === "ハロウィンのお菓子" ||
    skillName === "バーガー卿の晩餐" ||
    skillName === "ループの再起" ||
    skillName === "埠頭の修理" ||
    skillName === "大物のディルビット" ||
    skillName === "太陽の加護" ||
    skillName === "女神の月の光" ||
    skillName === "子猫の応援" ||
    skillName === "少女の応援" ||
    skillName === "工房の修理" ||
    skillName === "巫女の水の恵み" ||
    skillName === "引受人の補償" ||
    skillName === "技師の修理" ||
    skillName === "整備士の修理" ||
    skillName === "無人島の恵み" ||
    skillName === "発明品の修理" ||
    skillName === "看護師の手当" ||
    skillName === "職人の修理" ||
    skillName === "衛生兵の手当" ||
    skillName === "衛生兵の蘇生" ||
    skillName === "農場の恵み" ||
    skillName === "農夫の収穫" ||
    skillName === "逃亡者のピザパーティー" ||
    skillName === "金属の応援" ||
    skillName === "闇市場の取引" ||
    skillName === "難破船のラム酒" ||
    skillName === "魚のフライ定食" ||
    // ヒロアカ バッチ#3 single heals.
    skillName === "癒しのキス" ||
    skillName === "巻き戻しの光" ||
    // 有名配信者残り + ドラクエ batch all heals (2026-12-11).
    skillName === "スタンミのクッキー缶" ||
    skillName === "花畑の恵み" ||
    // ドラクエ残り + サルゲッチュ先頭 batch all heals
    // (2026-12-11).
    skillName === "若葉の恵み" ||
    skillName === "給食パワー" ||
    skillName === "チャルのサポート" ||
    // サルゲッチュ残り + 真・女神転生先頭 batch all heals
    // (2026-12-11).
    skillName === "イエローのおやつ" ||
    skillName === "メシアの祈り" ||
    skillName === "ヒロコの看護" ||
    skillName === "創世の祈り" ||
    // 真・女神転生残り + ドラゴンズドグマ先頭 batch all
    // heals (2026-12-11).
    skillName === "女神の祈り" ||
    skillName === "アノダイン" ||
    skillName === "領妃の祈り" ||
    skillName === "ユニオン宿の休息" ||
    skillName === "カサディスの恵み" ||
    // ドラゴンズドグマ残り + ドラッグオンドラグーン先頭 batch all
    // heals (2026-12-11).
    skillName === "神皇の加護" ||
    skillName === "封印の祈り" ||
    skillName === "隠者の祈り" ||
    skillName === "ハンチの結界" ||
    // ドラッグオンドラグーン残り + ニーアオートマタ先頭 batch all
    // heals (2026-12-11).
    skillName === "6Oの応援" ||
    skillName === "村の平和" ||
    skillName === "ポポルの子守歌" ||
    skillName === "森の王の恵み" ||
    // ニーアオートマタ残り + レプリカント + リィンカーネーション
    // batch all heals (2026-12-11).
    skillName === "ヨナへの想い" ||
    skillName === "ヨナの笑顔" ||
    skillName === "兄妹の歌" ||
    skillName === "P-33との絆" ||
    skillName === "ママの子守唄" ||
    // リィンカーネーション残り + 刃牙 batch all heals
    // (2026-12-11).
    skillName === "フィオの祈り" ||
    skillName === "ヒーラーの祈り" ||
    skillName === "誓いの歌" ||
    // バッチ20 all heal (2026-12-11).
    skillName === "羊飼いの応援" ||
    // バッチ83 heals.
    skillName === "木暮の癒し" ||
    skillName === "晴子の癒し" ||
    skillName === "安西の癒し" ||
    skillName === "大石の癒し" ||
    // バッチ82 heals.
    skillName === "諏佐の癒し" ||
    skillName === "木吉の癒し"
  );
}

// ---- Skill range / scope marks -------------------------------------------
// Every skill is marked next to its power: 近 for melee, 遠 for
// ranged, and 単 for single-target, 全 for all-target. Ranged is
// also the rule battle uses for reaching a fighter who has
// シフト-ed away (projectiles, cannons, shots, beams and the
// explicitly ranged signature skills).
const RANGED_SKILL_NAMES = new Set([
  // バッチ165〜170 ranged skills (登録漏れ修正含む)。
  "制御性Tの抑制", "免疫調節の号令", "樹状細胞の電話連絡", "抗原提示の写真", "NKの索敵", "抗体ミサイル", "抗体の一斉射撃", "メモリーTの記録", "記憶の呼び覚まし", "好酸球の奮闘", "好塩基球の謎の言葉", "ヒスタミンの霧", "ヒスタミン放出", "アレルギーの嵐", "赤芽球の配達練習", "無限増殖", "乳酸菌の大合唱", "デスノートに名前を書く", "キラの裁き", "Lの推理", "監視カメラの網", "ミサのデスノート", "死神の眼", "死神の笑い声", "レムのデスノート", "人形劇の推理", "SPKの包囲網", "マフィアの銃撃", "警察庁長官の号令", "松田の射撃", "相沢の洞察", "監視の目", "模木の粘り強い捜査", "捜査資料の山", "警察無線の連携", "削除！削除！", "キラの代行者", "キラの代弁者", "報道の嵐", "ワタリの発明品", "執念の追跡", "捜査官の銃撃", "シドウのデスノート", "ジェラスのデスノート", "ヨツバのキラ", "私利私欲の謀略", "放射熱線", "怪獣王の咆哮", "鱗粉の嵐", "引力光線", "衝撃波の旋風", "アイ・ビーム", "フィンガーミサイル", "酸の樹液", "コロナビーム", "クリスタルの結界", "オキシジェン・デストロイヤー", "硫酸ミスト", "雷撃の角", "プリズムの眼", "荒波の咆哮", "EMPパルス", "放射線流", "背びれの光線", "破局の熱線", "紅塵の嵐", "荷電粒子砲", "プラズマカッター", "若き王の咆哮", "光輪の熱線", "マゼンタの熱線", "漁協の連絡網", "要石の封印", "スナックのカラオケ", "友達の声援", "スマホの連絡", "夕日の教室", "小さな勇気", "ゲイルロード", "宇宙の雷", "ロンドンの霧", "正義の咆哮", "タンダヴァ", "零の福音", "兵馬俑の進軍", "冥府の門", "テスラコイル放電", "交流電流の嵐", "蠅の群れ", "嵐の神威", "幻影の群れ", "鴉の群れ", "冥界の審判", "死者の行進", "雷鳴の咆哮", "予言の書", "世紀末の予言", "狩人の弓", "夜の双子", "ライフル射撃", "行商人の駆け引き", "多眼の球", "狛犬の咆哮", "愛と誠の出し入れ", "御館様の微笑み", "黒白の上書き", "マヨイガの閉じ込め", "東村の抜け道", "天と地の爆撃", "西ノ村の襲撃", "多眼の咆哮", "文学賞の文章", "生徒会長の号令嵐", "会計の監査", "予算の圧縮嵐", "広報のポスター", "生意気な挑発嵐", "生物の授業", "ハッキングの嵐", "姉の帰国サプライズ", "コンセント髪の放電嵐", "ラジコンロボ操作", "蜂の巣相談嵐", "軽音部の演奏嵐",
  // バッチ164 ranged skills。
  "合理的な判断", "幼なじみの救援", "帽子の男の銃撃", "佐藤のゲーム", "戸崎の号令", "亜人管理委員会の圧", "下村の護衛", "奥山のハッキング", "ドローン爆弾", "平沢の射撃", "黒服チームの連携", "高橋のIBM嵐", "ゲンのIBM嵐", "曽我部の研究記録", "実験データの嵐", "オグラのIBM理論", "黒い幽霊の解析", "病室の窓辺回復", "黒い幽霊の咆哮", "赤血球の配達嵐", "フィブリン網", "キラーT部隊の斉射", "ヘルパーTの指令", "免疫司令の号令",
  // バッチ163 ranged skills。
  "星符「星空の大天狗」", "虹符「虹色の市場」", "所有権剥奪の嵐", "試験管の嵐", "血符「血の池地獄」", "炎の嵐", "黄泉「黄泉醜女の誘い」", "葡萄の嵐", "地獄の嵐", "疫病「散財の疫病神」", "金貨の嵐", "不幸の嵐", "石油の嵐", "春符「春ですよー！」", "日符「太陽の光」", "日光の嵐", "月符「月の静寂」", "静寂の嵐", "星符「星の瞬き」", "星屑の嵐", "弦楽「憂鬱なバイオリン」", "演奏の嵐", "管楽「陽気なトランペット」", "幻奏の嵐", "古道具の嵐", "記録「幻想郷縁起」",
  // バッチ162 ranged skills。
  "弾符「鷹は撃ち落とされた」", "月の兎の杵嵐", "団子「ダンゴインフルエンス」", "逆符「天下転覆」", "言霊の嵐", "狂気「地獄の狂気」", "星条旗の嵐", "蝶符「バタフライフェアリー」", "蝶の嵐", "山の霧嵐", "地蔵「石の加護」", "魔法の地蔵嵐", "扇子の嵐", "舞の嵐", "石符「石の赤子」", "賽の河原の嵐", "三途の川の嵐", "鶏符「庭の守り神」", "亀符「鬼傑組の組長」", "竜宮の嵐", "埴輪「弓兵の矢」", "埴輪軍団の嵐", "小判の嵐", "山童「賭場の女将」", "煙管の煙嵐", "勾玉「陰陽玉の輝き」", "虹色の嵐",
  // バッチ161 ranged skills。
  "探符「レアメタルディテクター」", "財宝の嵐", "雨符「置き傘の雨嵐」", "水難の嵐", "宝符「毘沙門天の宝塔」", "超人「聖白蓮」", "念写「花果子念報」", "鴉天狗の羽嵐", "怒面「怒れる忌狼の面」", "六十六の面嵐", "邪仙の霧嵐", "風水「物部布都の皿」", "炎の風水嵐", "聖徳「十人の声」", "聖人の光嵐", "水符「霧の湖の歌声」", "飛頭「マルチプリケイティブヘッド」", "ろくろ首の嵐", "弦楽「琵琶の音色」", "付喪神の演奏嵐", "弦楽「琴の音色」", "琴の演奏嵐", "太鼓「雷鼓のビート」", "パーカッション嵐",
  // バッチ160+159 ranged skills (159は登録漏れ修正)。
  "あやめの辛辣批評", "締切の催促嵐", "兄の説教嵐", "手作りお菓子嵐", "仙石の号令", "生徒会の書類嵐", "あだ名付け嵐", "桜のフォロー", "柳の美形", "爽やかな物腰嵐", "基子の頭脳", "静かな読書嵐", "梨絵の静けさ", "夕方の校舎嵐", "静かな湯気嵐", "映画製作の号令", "小道具の嵐", "映画の熱気嵐", "闇符「ディマーケイション」", "夜符「ナイトバード」", "霧の湖の光嵐", "寒符「リンガリングコールド」", "冬符「フラワーウィザラウェイ」", "騒符「ファントムディニング」", "合葬「プリズムコンチェルト」", "毒符「ポイズンブレス」", "霧符「ガシングガーデン」", "花符「幻想郷の開花」", "太陽の畑の向日葵嵐", "三途の川の渡し嵐", "審判「浄玻璃の鏡」", "説教の悔悟棒嵐", "紅葉の舞", "落葉の嵐", "稲穂の嵐", "厄符「バッドフォーチュン」", "水符「河童のポロロッカ」", "光学迷彩の道具嵐", "鬼火落とし", "地底の暗闇嵐", "瘴気の蜘蛛の巣嵐", "嫉妬「グリーンアイドモンスター」", "橋姫の嫉妬嵐",
  // バッチ158+157 ranged skills.
  "Bクラスの連携嵐", "エルフの小説", "エロマンガ先生の絵", "タイヘイの説教", "ヒカリのプライド", "フィギュア愛嵐", "世界を救う物語嵐", "世界制覇の野望嵐", "亜実の観察眼", "個人の実力嵐", "優等生の微笑み嵐", "八神の策謀", "南雲の実力主義", "国光の小説", "姉の彼氏探し嵐", "旅行土産嵐", "星の瞳嵐", "智恵のおすすめ", "書記の記録", "柳の妄想", "理事長代理の権力", "生徒会長の威圧", "神崎の策", "筋肉観察嵐", "紗霧のイラスト嵐", "茶柱の指導", "読書の世界", "退学の宣告", "退学工作",
  // バッチ156 ranged skills.
  "探知の装", "情報解析嵐", "風紀の怒号", "奏の装", "奏の装・最終楽章", "生命戦維を断つ針", "針の雨", "金の力", "大阪マネー嵐", "生命戦維の糸嵐", "氷の視線", "雫の撮影会", "平田の調停", "無人島サバイバル", "大げさな自慢話", "裏切りの密告", "チェスの駒回し", "天才の策謀", "葛城派の号令嵐", "みんなの味方",
  // バッチ155 ranged skills (登録漏れ修正).
  "血の扇舞", "超回復", "血の点滴", "死体操り細菌", "研究者の笑顔", "密室細菌ルーム", "圧縮ルーム", "八岐大蛇", "四丁拳銃斉射", "視界支配", "出世の謀略", "細菌蜘蛛の巣", "酸素斬り", "純潔神髄", "天種繭星", "虹色の支配", "生命戦維縫製", "ヌーディスト・ビーチ", "赤手甲", "心眼通", "タロット占い",
  // バッチ154 ranged skills.
  "風太郎の集中講義", "五つ子の指導", "長女の包容力", "二乃の毒舌", "三玖の抹茶ソーダ", "戦国武将クイズ", "四葉の応援", "五月の真面目な説教", "らいはの家計簿回復", "らいはの節約術", "マルオの診断", "院長の号令", "理事長の息子の圧", "江場のビデオ分析", "零奈のパンケーキ回復", "零奈の天界の祈り", "前田の眠そうな目", "彼女の微笑み回復", "勇也の牛乳配達", "銃葬神器", "炎鬼の咆哮", "繚乱時雨", "帆稀の怯え回復", "碇の怒号", "汝、何処へ", "従児の血のセンサー",
  // バッチ152 ranged skills.
  "影の軍団・起きよ", "雫の閃光剣", "我進ギルドの号令", "最上の炎槍", "ハンタースの炎嵐", "大虎の咆哮", "会長の裁き", "協会の号令", "犬飼の監視網", "絵里の癒やしの光", "観月の光弾", "泰星の狂笑", "勲の激励", "右京兄弟の圧", "右京の怒号", "アダムの交渉術", "ハンター局の支援", "スカベンジャーの威圧", "ジガンの龍嵐", "リードの雷撃", "クリストファーの雷嵐", "ミズアの霊視", "アップグレード", "蟻の王の咆哮", "影熊の咆哮",
  // バッチ143 ranged skills.
  "満願神社の笑顔", "古い民話の知恵", "丸太小屋の昔話", "エンマ界の裁き", "シャクを取り戻せ", "やる気吸い取り", "貧乏神の分身", "少女漫画の原稿", "優雅なバレエ", "乙女先生のレッスン", "ドラキュラの館長", "お化け屋敷の仕掛け", "マジックハンド", "オジャルマール", "地球をくれ", "オジャマール", "二本ちょん髷の母", "豪邸の当主", "金持ちの優しさ", "蟲煙草の煙", "光酒の蟲たち", "常闇の霧", "里医者の治療", "珍品コレクション", "禁種の蟲の封印", "蟲の話を書き記す", "雨が来る虹が立つ", "瞼の光", "暗闇の共有", "光脈筋の情報", "草を踏む音",
  // Generic-mechanic skills are ranged.
  "冥界の霧", "ぎゃくてんせかい", "リフレク", "ソニックペナルティ",
  // バッチ134 ranged skills.
  "全連結演算砲", "機凱種の斉射", "ニルヴァレンの森魔法", "エルヴン・ガルドの回復", "天翼の審判", "アヴァント・ヘイムの嵐", "夜闇の蝙蝠嵐", "投射ランチャー", "ディープダイブ", "メインの重火器嵐", "ドリオのリボルバー", "ピラルの悪ふざけ嵐", "シナプス過熱", "キーウィのハック嵐", "ファラデーの策謀", "ファラデーの取引嵐", "グロリアの救急回復", "母の叱咤嵐", "闇医者の応急回復", "サーシャのハック", "サーシャの侵入嵐", "タナカの権力", "アラサカの圧力嵐", "マテオのシャード嵐", "ジミーのBD体験", "ジミーの編集嵐", "スマッシャーの砲撃", "先生の説教", "先生の課題嵐",
  // バッチ133 ranged skills.
  "フェリスの微笑み回復", "オールストン家の花嵐", "お茶会の回復", "御崎家の小言嵐", "父の説教嵐", "みさきの毒舌", "母の策謀嵐", "空の読み切り", "人類種の逆転劇", "白の完全計算", "白の演算嵐", "ステフの内政回復", "ステフの書類嵐", "ジブリールの天撃", "ジブリールの知識嵐", "クラミーの策撃", "クラミーの記憶嵐", "フィールの六重魔法", "フィールの魔法嵐", "テトの神の一手", "テトの盤面反転", "アズリールの天撃", "アズリールの翼嵐", "コローネの灯火回復", "コローネの号令嵐", "ラフィールの翼嵐", "先王の盤面", "先王の遺志嵐", "巫女の神託", "巫女の結界嵐", "シンクの八重魔法", "シンクの魔法嵐",
  // バッチ132 ranged skills.
  "番犬の号令嵐", "伯爵夫人の祈り回復", "薔薇園の嵐", "ディーデリヒの射撃", "銀の盆嵐", "ジャグリング嵐", "猛獣の咆哮嵐", "白薔薇の嵐", "逆転のブランコ", "晩餐会の嵐", "ヴォルフラムの射撃", "鈍感ペナルティ", "みすずの毒舌", "みすずの策謀嵐", "キャロルの微笑み回復", "キャロルの花嵐", "光助の微笑み撃", "御曹司の反射", "師範の咆哮嵐", "あけみのからかい嵐", "お母さんのお茶回復", "お母さんの小言嵐",
  // バッチ131 ranged skills.
  "銀食器の投擲", "執事の銀食器嵐", "ファントムハイヴの銃撃", "女王の番犬の霧", "赤の死神嵐", "棺桶の嵐", "劉の針撃", "劉の反射の霧", "バルドロイの火炎放射", "爆発クッキング嵐", "庭師の石嵐", "メイリンの二丁拳銃", "メイドの乱射", "お茶の時間回復", "蛇たちの嵐", "魂回収の嵐", "記録の逆転", "残業ペナルティ", "ウィリアムの伸縮鎌", "残業命令の嵐", "アグニのカレー回復", "王子の号令嵐", "白の騎士嵐",
  // バッチ130 ranged skills.
  "殺せんせーの授業嵐", "渚の狙撃弾", "カルマの挑発嵐", "プリン爆弾嵐", "烏間の指揮射撃", "ビッチ先生の銃撃嵐", "磯貝の号令嵐", "前原の連携嵐", "神崎のゲーム弾", "神崎の癒しエール", "奥田の毒薬フラスコ", "奥田の化学嵐", "速水の精密狙撃", "速水の援護射撃嵐", "千葉の精密狙撃", "千葉の援護射撃嵐", "杉野の魔球", "杉野の野球嵐", "中村の英語弾", "中村の銃撃嵐", "片岡の号令回復", "糸成の触手嵐", "浅野の支配術", "浅野の威圧嵐", "柳沢の実験弾", "柳沢の触手嵐",
  // バッチ129 ranged skills.
  "うてなの憧れ弾", "キウィの自撮り弾", "こりすの人形弾", "はるかの笑顔弾", "小夜の水弾", "薫子の毒舌弾", "ネモの影弾", "真珠の歌弾", "ロコムジカの熱唱弾", "ヴェナリータの契約弾", "エノルメの魔物弾", "レオパルトの爆弾弾", "ネロアリスの人形弾", "サルファの雷弾", "マジックの星弾", "うてなの応援嵐", "キウィの炎上嵐", "はるかの回復エール", "小夜の氷嵐", "ネモの影嵐", "真珠の音波嵐", "ロコムジカのライブ嵐", "ルベルの影縛り嵐", "ヴェナリータの転移嵐", "エノルメの粘液嵐", "ベーゼの魔物嵐", "レオパルトの銃撃嵐", "ネロアリスのドールハウス嵐", "アズールの水嵐", "サルファの結界嵐", "マゼンタの回復ハート", "マジックの星嵐",
  // バッチ115 ranged skills.
  "ウルフのブラスター嵐", "カメレオンの狙撃", "レオンの毒霧嵐", "パンサーのブラスター嵐", "アンドルフの念力圧殺", "ベノムの瘴気嵐", "アンドリューのブラスター連射", "ジェームズの精密射撃", "伝説の援護嵐", "ペッパー将軍の号令砲撃", "ペッパー将軍の手当て", "ビルの援護射撃", "カティナ防衛嵐", "キャットのブラスター連射", "ミユのブラスター嵐", "ロブの補給コンテナ投げ", "ロブの修理支援", "ルーシーのブラスター射撃", "ルーシーの手当て", "ダッシュのブラスター嵐", "アパロイドの侵食光線", "女王の羽ばたき嵐", "めだかの号令嵐", "球磨川の巨大ネジ撃ち", "オールフィクション嵐", "雲仙の糸爆弾", "雲仙の爆弾嵐",
  // バッチ113 ranged skills.
  "サイコキネシス圧縮", "チーズアタック", "手裏剣・影縫い", "レンチブーメラン", "エッグモービル砲撃", "お茶の時間ビーム", "ゴールデンフォックス砲撃", "ハートボム嵐", "サイコウェーブ嵐", "ファイヤートルネード嵐", "探偵の号令嵐", "忍術・竜巻嵐", "ハニー嵐", "バビロンの旋風嵐", "ギアチューン嵐", "雷雲の突風嵐", "プラズマパルス嵐", "バドニック大進撃嵐", "故障回路スパーク嵐", "レーザーブラスター嵐", "サマーの援護射撃嵐",
  // バッチ112 ranged skills.
  "フォルテバスター", "ダークネスオーバーロード", "ラッシュの手当て", "ローリングカッター", "カッター嵐", "鉄骨投げ嵐", "アイススラッシャー", "吹雪の嵐", "ハイパーボム", "爆風嵐", "ファイヤーストーム", "サンダービーム", "落雷嵐", "メタルブレード", "鋸刃嵐", "エアーシューター", "竜巻嵐", "バブルリード", "泡の嵐", "クイックブーメラン", "クラッシュボム", "タイムストッパー", "閃光嵐", "アトミックファイヤー", "トルネードの手当て", "カオススピア", "カオスコントロール嵐",
  // ヤクモ（巫女姫霊装）'s ルミナス・レイ (player spec
  // 2026-12-13) is loosed from afar （遠・単）.
  "ルミナス・レイ",
  "大荒神の轟雷",
  // ゴジータ（超サイヤ人）/（超サイヤ人ブルー） (player
  // spec 2026-12-13): スターダストブレイカー, ゴッド
  // メテオ and スターダストフォール fly from afar
  // （ソウルパニッシャー is 近・単）.
  "スターダストブレイカー", "ゴッドメテオ", "スターダストフォール",
  // 風巻祭里（♂）/（♀） (player spec 2026-12-13):
  // 風遁・鎌鼬 and 風遁・旋風陣 fly from afar
  // （祓忍の体術 and 祓忍・風車 are 近・単）.
  "風遁・鎌鼬", "風遁・旋風陣",
  // バッチ110+109 (バイオハザード)
  "エンリコの号令射撃", "リチャードのショットガン", "書庫の死闘嵐", "Gウイルスのサンプル", "研究員の執念嵐", "ハンクのサブマシンガン", "アレクシアの炎", "女王アリの号令嵐", "スティーブの双拳銃", "ロス・イルミナドスの説教嵐", "サラザールの罠", "古城の仕掛け嵐", "マルガレットのランタン", "虫の群れ嵐", "ルーカスの爆弾トラップ", "誕生日パーティー嵐", "トレーラーの援護嵐", "エヴリンの精神支配", "菌糸の悪夢嵐", "カラス群の嵐", "ビリーのマグナム", "アルフレッドの狙撃", "アシュフォード家の狂気嵐", "ケンドのショットガン", "ベンのスクープ", "留置場の情報嵐", "ジョセフのショットガン", "ビデオカメラの記録嵐", "エイダのフックショット", "赤いドレスの魅了嵐", "レベッカの援護射撃", "バリーのマグナム", "ヘレナのショットガン", "ヘレナの贖罪嵐", "ピアーズの対物ライフル", "ルイスのレッド9", "ルイスの機転嵐", "アシュリーのランタン", "ネメシスのロケットランチャー", "Gウイルスの投与", "ウィリアムの研究嵐", "マーカスの復讐嵐", "シェバのロングボウ", "シェバの連携嵐", "カルロスのアサルトライフル", "ミハイルの号令射撃", "ニコライの取引嵐", "ブラッドの援護射撃", "ブラッドの脱出嵐",
  // バッチ108
  "教室の大騒ぎ", "ヲタの原稿嵐", "尊さの叫び", "微生物の培養", "ロボの論理嵐", "闇の眷属召喚嵐", "マジメの数学解法", "優等生の号令", "マジョの呪術", "オカルト嵐", "リリィの百合の香り", "小悪魔の微笑み嵐", "ワセダの数学講義", "低所得Pの楽曲嵐", "充電切れの嵐", "コハクの手当て", "琥珀色の光嵐", "お姫様の号令", "シーキョンの保健室", "眠気の嵐", "ぴーなっつの比喩", "即売会の熱気嵐", "交番の号令", "BSAAの援護射撃", "ジルの精密射撃", "大統領直属の援護嵐", "クレアのグレネード", "テラセイブの救援嵐",
  // バッチ108
  "教室の大騒ぎ", "ヲタの原稿嵐", "ロボの論理嵐", "かわいい言うな嵐", "闇の眷属召喚嵐", "優等生の号令", "オカルト嵐", "小悪魔の微笑み嵐", "低所得Pの楽曲嵐", "充電切れの嵐", "コハクの手当て", "琥珀色の光嵐", "野良猫の大集合嵐", "お姫様の号令", "シーキョンの保健室", "眠気の嵐", "即売会の熱気嵐", "交番の号令", "BSAAの援護射撃", "ラクーンシティ脱出嵐", "大統領直属の援護嵐", "テラセイブの救援嵐",
  // バッチ107
  "コーネリアの号令", "ダモクレスの策", "チェスの盤面", "ギルフォード連携", "不死の契約", "ギアス教団の闇", "心を読むギアス", "マオの絶叫", "天子の祈り", "朱禁城の光", "神虎の咆哮", "モルドレッド砲撃", "記録の嵐", "虐殺の炎嵐", "ナイトオブワンの号令", "ガニメデ連携", "嘘のない世界", "皇帝の威圧嵐", "神楽耶の采配", "桜花の舞嵐",
  // バッチ106
  "協会の審査印", "協会の通達嵐", "絶対遵守のギアス", "黒の騎士団号令", "生きろのギアス", "不老不死の契約", "ピザの宴", "折り鶴の願い", "ナナリーの微笑み", "時止めのギアス", "ヴィンセント突撃", "シャーリーの応援嵐", "生徒会長の号令", "学園祭カーニバル", "リヴァルの実況嵐", "フレイヤの理論", "ニーナの計算嵐", "ギアスキャンセラー", "ヴィレッタの狙撃", "紫の軍靴嵐", "扇の指揮", "黒の騎士団連携", "玉城の大声嵐", "ゼロの演出", "報道嵐", "輻射波動の設計", "ラクシャータの工房嵐", "ユーフェミアの慈愛", "行政特区の光",
  // バッチ105
  "かれんの妄想原稿", "かれんの同人誌嵐", "エリカの尊さ嵐", "白銀母の手紙", "白銀母の帰郷", "名夜竹の子守唄", "名夜竹の竹林嵐", "ナレーションの実況", "ナレーションの総括", "カナの魔法弾", "カナの広域魔法陣", "仁美の封印魔法", "重本の号令", "和央の魔法プログラミング", "和央のシステム嵐", "楓の営業トーク", "楓のスカウト嵐", "メイの効率魔法", "古賀の経営戦略", "古賀の号令", "あかねの炎魔法", "あかねの燦然嵐", "リリーの優雅な魔法", "リリーのおもてなし", "美弥子の化粧魔法", "美弥子の宣伝嵐", "ハナの工具嵐", "アストの企業魔法", "アストの総力嵐", "ナナの雷魔法", "ナナの七色嵐", "神田の書類審査", "神田の協会号令", "五条の連携嵐",
  // バッチ104
  "凛の原稿チェック", "締切の催促", "エルの小切手", "ブライトバニーのチップ", "ナツメのフォロー", "フユのチェス", "フユの腹話術", "カノの冗談", "あんずの噂話", "なっちゃんの警戒", "ミキの情報収集", "ミキの噂拡散", "保登家の味", "翼の恋愛相談", "ボランティアの号令", "白銀パパの配信", "白銀パパの人生相談", "雲鷹の策謀", "雲鷹の威圧演説", "黄光の買収", "黄光の号令", "青龍の書類攻め", "青龍の冷徹な指示", "雁庵の鶴の一声", "雁庵の財閥圧力", "眞妃のツンデレ", "眞妃の片思い嵐", "荻野の噂工作", "荻野の冷笑", "桃の天文観測", "桃の星空嵐",
  // バッチ103
  "ジェフリーの弟溺愛号令", "イアンの水魔法", "イアンの静かな読書", "スザンナの闇魔法", "セリーナの水魔法", "セリーナの祈り", "ルーファスの闇魔法", "王妃の祝福", "母の抱擁", "扇子の叱責", "トムの野菜投げ", "畑の水まき", "ココアのラテアート", "チノのカプチーノ", "ティッピーのもふもふ", "リゼのモデルガン", "甘兎庵のおもてなし", "シャロのハーブティー", "マヤのいたずら", "メグの応援", "青山の万年筆", "うさぎになったバリスタ", "お姉ちゃんの抱擁", "タカヒロのカクテル", "バーの号令", "甘兎庵の味",
  // バッチ102
  "レオの応援ステップ", "ぬいぐるみの癒し", "スン・ルーの四回転トウループ", "リリアのバレエ指導", "リリアの号令", "ヤコフの叱咤", "ヤコフの喝", "ミナコの応援", "マリアの花束", "マリアの祈り", "ジオルドの炎魔法", "キースの土魔法", "アランの水魔法", "アランの演奏", "ニコルの風魔法", "ニコルの微笑み", "メアリの水魔法", "ソフィアの風魔法", "ソフィアの読書会", "マリアの光魔法", "マリアのお菓子", "シリウスの闇魔法", "シリウスの暗躍",
  // バッチ101
  "ドレイクの狙撃", "義勇軍の斉射", "グランツの射撃", "グランツの手当て", "ビアントの狙撃", "共和国の斉射", "黒衣の斉射", "エレニウム九五式・試作", "宝珠の暴走", "オリヤの狙撃", "連邦の斉射", "南方軍団の号令", "ド・ルーゴの戦略", "共和国の号令", "神の試練", "信仰の嵐", "ハムスターの応援演技",
  // バッチ100
  "吸血姫の嵐", "鮮血帝の策謀", "帝国の号令", "フールーダの大魔法", "魔術師の嵐", "世界隔絶の結界", "白金の吐息", "絶死絶命の歌", "エレニウム九五式", "爆裂術式", "ヴィーシャの狙撃", "副官の手当て", "レルゲンの作戦", "参謀の号令", "ケーニッヒの射撃", "ノイマンの射撃", "ゼートゥーアの戦略", "参謀次長の号令", "総長の威圧射撃", "アンソンの狙撃", "復讐の嵐",
  // バッチ97
  "音無の狙撃", "音無の号令", "かなでの天使嵐", "ゆりのライフル", "ゆりの作戦嵐", "日向のムード嵐", "ユイの悪魔嵐", "My Song", "岩沢の歌声嵐", "ひさ子のギターソロ", "ひさ子の雷嵐", "入江の癒し", "関根の悪戯嵐", "椎名のクナイ", "椎名の忍術嵐", "藤巻の噛ませ嵐", "大山の号令", "TKの英語嵐", "高松の眼鏡光線", "魔王の魔力弾", "真奥の接客嵐", "恵美の聖剣嵐", "芦屋の号令", "漆原の魔力弾", "漆原のネット嵐",
  // バッチ95
  "メガブラスター", "ギガブラスター", "ポイズンアイビー", "パルモンの花嵐", "チクチクバンバン", "フラワーキャノン", "リリモンの花びら嵐", "マーチングフィッシュ", "ゴマモンの潮嵐", "ハープーンバルカン", "ズドモンの雷嵐", "エアショット", "パタモンの羽嵐", "ヘブンズナックル", "エンジェモンの聖光嵐", "ホーリーアロー", "エンジェウーモンの聖光嵐", "ガルルキャノン", "ポジトロンレーザー", "メガデス", "シャイニングVフォース", "グロリアスバースト", "シャイングレイモンの太陽嵐", "オメガシャウトモンの音波嵐", "ガンマモンの青炎嵐",
  // バッチ94
  "アルねこの一升瓶投げ", "キモねこの粘着視線", "タバねこの束煙幕", "ベビーフレイム", "メガフレイム", "ギガデストロイヤー", "ガイアフォース", "プチファイアー", "フォックスファイアー", "コキュートスブレス", "マジカルファイアー", "メテオウィング", "シャドーウィング", "プチサンダー", "アルねこの酔いどれ嵐", "オサねこの号令", "キモねこのねっとり嵐", "クソねこの悪態嵐", "サメねこの潮騒嵐", "タバねこの煙草嵐", "メタルグレイモンの翼嵐", "ガブモンの角嵐", "ワーガルルモンの月嵐", "メタルガルルモンのミサイル嵐", "ピヨモンの羽嵐", "バードラモンの炎嵐", "ガルダモンの翼嵐", "テントモンの電撃嵐",
  // バッチ93
  "ポイズンライフル", "ポイズンドレッシング", "ヘアトルネード", "ボイスミサイル", "サウンドバズーカ", "フレグランスバズーカ", "茂松の号令", "鉄平の癒し", "クックロード", "大圧力鍋", "与作の癒し", "刺し箸", "乱れ箸", "次郎坊の土煙嵐", "ハングリートング", "メテオスパイス", "金の皿", "皿手裏剣", "火炎旋風", "ブレスバズーカ", "ブレスミサイル", "ボムエッグ", "ボムエッグストーム", "ヤニねこの煙幕", "ヤニねこの灰皿嵐", "ハメねこの配信嵐",
  // バッチ92
  "カンシの旋風嵐", "ケイゴの号令", "ミハルの霧嵐", "天流の王道号令", "天流の生徒会嵐", "ネムの黒猫魔法", "ネムの回復魔法", "悠里先生の指導", "悠里の癒し", "荊の薔薇嵐", "小麦のパン魔法", "小麦の焼きたて嵐", "みつばの神楽鈴", "みつばの回復歌", "累の生徒会采配", "累の眼鏡嵐", "大我の咆哮嵐", "涼華の書道", "涼華の癒し", "シキの式神嵐", "フラン拳", "フランのステルス嵐", "ウルフの遠吠え嵐", "デスメタルの絶叫", "デスメタルの爆音嵐", "ウォーロックの黒魔導", "ウォーロックの闇嵐", "小松のフルコース",
  // バッチ91
  "ロシア語のデレ", "アーリャの号令", "政近のロシア語理解", "政近の癒し", "有希の小悪魔嵐", "乃々亜の心理分析", "乃々亜の魅惑嵐", "沙也加の癒し", "千里の氷弾", "千里の号令", "朝風の回復歌", "セルカの神聖術", "セルカの癒し", "熾焔弓", "デュソルバートの炎嵐", "ゼクシードの狙撃", "ゼクシードの号令", "フレニーカの癒し", "ニコの魔法弾", "ニコの回復魔法",
  // バッチ90
  "フィンの位置交換", "バタフライサニタテムズ", "グラビオル", "グラビオル・セクショナル", "エクスプロム", "ドットの爆発嵐", "レビオス・カフス", "レモンの癒し", "パルチザン", "レインの剣嵐", "カルドの号令", "マリオネス", "アベルの人形嵐", "アビスの邪眼", "アビスの深淵嵐", "サウンズ", "マーガレットの音嵐", "ウォールバーグの号令", "校長の結界嵐", "タイムズ", "イノセントの時間嵐", "カーボ", "セルの炭素嵐", "ドゥウムの鏡嵐", "オリハルコス", "ボックスマシンガン", "グロスの解析弾", "グロスの癒し", "トルネスの音符弾", "トルネスの旋律嵐", "インヴァリアブルレールガン", "マグネッツライトニングボール",
  // バッチ89
  "久遠の裏切り嵐", "今村の癒し", "絵心のエゴ宣言", "絵心の選別嵐", "凛のカーブシュート", "凛の破壊嵐", "冴のピンポイントパス", "冴の至宝嵐", "玲王の号令", "蟻生の煌めき嵐", "時光の回復歌", "雪宮のジャイロシュート", "雪宮の閃光嵐", "烏の号令", "氷織の超精密パス", "氷織の癒し",
  // バッチ88
  "ハートの転送弾", "彩の号令", "時間停止スマホ", "露乃の月嵐", "さりなの炎嵐", "にじみんの魅惑", "虹海のアイドル嵐", "瑠衣の氷弾", "瑠衣の癒し", "美晴の花嵐", "美晴の回復歌", "静香の潮弾", "静香の深海嵐", "ななの環弾", "ななの号令", "夏海の潮風嵐", "清春の神経リンク", "きよはるの癒し", "小雨の回復カッター", "小雨の雨嵐", "管理人の宣告弾", "管理人の不幸嵐", "ダイレクトシュート", "潔の号令", "國神の左足ミドル", "雷市の雷嵐",
  // バッチ86
  "諭吉のデータメモ", "諭吉の情報嵐", "勇樹の天才ショット", "難波江のAショット", "難波江の解析嵐", "岩佐のドロップ", "岩佐の軌道アート嵐", "門馬の大黒柱ショット", "門馬の号令", "宮川の七色球", "宮川の昆布茶", "清水の精密ショット", "清水の精密嵐", "青井の号令", "海夢のギャルスマイル", "海夢の好きパワー嵐", "新菜の手作り衣装", "紗寿叶の黒百合", "紗寿叶のゴスロリ嵐", "心寿のフラッシュ", "心寿の手当て", "乃羽のカラオケ", "乃羽のノリノリ嵐", "薫の号令", "宗一郎の手料理", "宗一郎の父の背中", "涼香のシャッター", "涼香の撮影嵐", "雫の紅茶嵐", "リズきゅんハート", "リズの小悪魔嵐",
  // バッチ83
  "木暮の正確シュート", "木暮の癒し", "晴子の声援シュート", "晴子の癒し", "彩子の号令", "安西の号令", "安西の癒し", "仙道の爽風嵐", "藤真のゲームメイク", "藤真の冷静シュート", "花形のフェイダウェイ", "牧の号令", "神の3ポイントシュート", "神の正確パス嵐", "ツイストサーブ", "リョーマのドライブ嵐", "零式ドロップショット", "手塚の号令", "不二の燕返し", "不二の白鯨嵐", "大石のムーンボレー", "大石の癒し", "乾のデータサーブ", "乾の解析嵐",
  // バッチ82
  "高尾の鷹の目パス", "高尾のスカイレイアップ", "今吉のブザービーター", "今吉の心理戦嵐", "桜井のクイックリリース", "桜井の謝罪嵐", "陽炎のシュート", "氷室のフェイク嵐", "福井のゲームメイク", "福井の正確パス嵐", "実渕の虚空", "実渕の天の嵐", "黛の視線誘導パス", "黛の幻影シュート", "虹村の号令", "花宮の蜘蛛の巣", "花宮のラフプレー嵐", "木吉の癒し", "赤木の号令", "三井の3ポイントシュート", "三井の炎の嵐",
  // バッチ79
  "ミケの三河弁嵐", "絵馬の静かなルッツ", "ナッチンの号令", "ナッチンの元気玉", "すずのかわいい嵐", "りんなの氷刃", "いるかのダイヤ閃光", "高峰の指導", "高峰の氷結指導", "実の影嵐", "さくらの花吹雪スピン", "夕凪の夕風嵐", "翔のハーネス指導", "りおの水しぶき", "みなみの南風嵐", "日向の囮ジャンプ", "影山の王様トス", "影山のジャンプサーブ", "月島の冷静な嵐", "山口のジャンプフローター", "山口のピンチサーブ嵐",
  // バッチ76 ranged skills.
  "エミールのお菓子分け", "ユーインの号令", "ジョージの絶望演技", "ジョージの悲劇嵐", "マーサの紅茶", "デミトリアスの眼光", "デミトリアスの号令", "マシューの薔薇嵐", "ビリーの演説", "ビリーのサーカス嵐", "キースの遠隔装置", "キースの号令", "ジェブスの手当て", "シャロンの噂話", "シャロンの手当て", "時行の号令", "頼重の未来視", "頼重の神託嵐", "雫の神楽鈴", "雫の微笑み", "弧次郎の剣風嵐", "玄蕃の煙幕嵐", "吹雪の策謀", "吹雪の号令", "時継の剣風嵐", "高時の執権の威", "高時の号令", "尊氏のカリスマ嵐",
  // バッチ75 ranged skills.
  "カルディナの幻惑", "カルディナの幻影嵐", "イーグルの指揮砲", "イーグルの号令", "ゼータのジン召喚", "ゼータの炎嵐", "タトラのジン召喚", "タトラのお茶会", "大喜のシャトル嵐", "千夏のジャンプシュート", "雛のリボン演技", "雛の微笑み", "匡の読み", "匡の手当て", "針生の煽り嵐", "菖蒲の小悪魔スマイル", "菖蒲の手当て", "遊佐の号令", "兵藤の号令", "千春のシュート", "千春の微笑み", "千景の帰国", "千景の号令", "咲季のオムライス", "咲季の手料理", "大貴の手当て", "祖母のお茶", "祖母の微笑み",
  // バッチ74 ranged skills.
  "ひろしの勇気", "ひろしの手当て", "かみじょうの影嵐", "やまもとのゴミ箱投げ", "やまもとの号令", "とうどうの財力", "とうどうの号令", "りゅういちの水龍嵐", "りゅうじの焔龍嵐", "鬼塚の号令", "光の炎の矢", "光の紅い稲妻", "海の水の龍", "海の氷の刃", "風の碧の疾風", "風の癒しの風", "モコナのぷぷぷ", "モコナの微笑み", "クレフの稲妻招来", "クレフの精獣召喚", "プレセアの手当て", "エメロードの光衝招撃", "エメロードの祈り", "ザガートの闇の神官", "ザガートの暗黒嵐", "アルシオーネの雷鞭", "アルシオーネの嵐", "アスコットの魔物召喚", "アスコットの魔物嵐",
  // バッチ73 ranged skills.
  "眠いミタのあくび", "眠いミタの子守唄", "2次元のミタのドット嵐", "ミラの読書", "ミラの手当て", "醜いミタの悪夢嵐", "コアミタの核光線", "コアミタのリング嵐", "くにおの号令", "しんじのバイク嵐", "さぶの拳銃", "さぶの威圧嵐", "やまだの悪のパワー", "やまだの催眠嵐", "はせべの声援", "はせべの手当て", "もりもとの演劇", "もりもとの微笑み", "ごだいの木刀嵐", "ごうだの号令", "たいらのハッタリ", "さおとめの気功嵐", "まみの笑顔", "まみの手当て",
  // バッチ72 ranged skills.
  "キタニジの指揮", "コニシの策略", "リンドウのサイキック", "フレットの念話", "ナギの心眼", "カノンの魅惑", "ツグミの念力", "ココの妖精粉", "ショートヘアの講義", "親切なミタの案内", "キャッピーのギター", "小さなミタの涙", "ゴーストミタの忘却", "ヤシロの羽嵐", "キタニジの号令", "コニシの鉄嵐", "ショウカの影嵐", "リンドウの風嵐", "フレットの号令", "ナギの手当て", "ショウの電撃嵐", "カノンの微笑み", "ススキチの盤面嵐", "ツグミの黒猫嵐", "ココの悪戯嵐", "狂ったミタの狂気嵐", "ちびミタの号令", "ショートヘアの手当て", "親切なミタの微笑み", "キャッピーの旋律嵐", "小さなミタの手当て", "ダミーの闇嵐", "ゴーストミタの鏡嵐",
  // バッチ71 ranged skills.
  "裁判長の木槌", "裁判長の判決号令", "バランのマジック", "バランの帽子嵐", "レイファの霊媒ビジョン", "レイファの手当て", "ナユタのカルマ", "ナユタの祈り嵐", "亜双義の剣風嵐", "寿沙都の手当て", "ホームズの推理劇場", "ホームズの実験嵐", "アイリスの紅茶", "アイリスの微笑み", "バンジークスの聖杯投げ", "バンジークスの剣嵐", "ジーナの手当て", "ドビンボーの瞬間移動装置", "ドビンボーの電撃嵐", "ギャラクティカのマジック", "ギャラクティカの星屑嵐", "ネクのサイキック", "ネクのバッジ嵐", "シキの手当て", "ビイトの号令", "ヨシュアの光弾", "ヨシュアの天使嵐", "ライムの夢想", "ライムの微笑み", "ハネコマのコーヒー", "ハネコマのグラフィティ嵐", "ミナミモトの数式嵐", "カリヤのキャンディ", "カリヤの影嵐",
  // バッチ70 ranged skills.
  "ギャラガのトラクタービーム", "ギャラガの編隊射撃", "キングゴーストの亡霊嵐", "タイムマンの時間嵐", "成歩堂の異議あり！", "成歩堂の逆転号令", "御剣の追及", "御剣の検事嵐", "真宵の霊媒", "真宵の手当て", "千尋の霊媒助言", "千尋の微笑み", "春美の霊力", "春美の勾玉嵐", "糸鋸の捜査嵐", "狩魔豪の完璧な追及", "狩魔豪のスタンガン嵐", "冥の鞭", "冥の鞭嵐", "矢張のスケッチ", "矢張の手当て", "ゴドーのコーヒー投げ", "ゴドーの苦い嵐", "王泥喜の異議あり！", "王泥喜の声量嵐", "心音の感情分析", "心音の手当て", "響也のエアギター", "響也のロック嵐", "夕神の鷹嵐", "番の正義号令", "みぬきのマジック", "みぬきの帽子嵐", "茜の科学捜査", "茜のルミノール嵐",
  // バッチ69 ranged skills.
  "クルーウェルの躾け鞭", "クルーウェルの薬品嵐", "トレインの魔法史講義", "トレインの号令", "バルガスの飛行術嵐", "サムの影魔法", "サムの掘り出し物嵐", "パックマンのドット嵐", "ミズ・パックマンのリボン弾", "ミズ・パックマンの手当て", "パックマンJr.のドット嵐", "ベイビー・パックマンの泣き声", "ベイビー・パックマンの微笑み", "ブリンキーの赤い嵐", "ピンキーの桃色嵐", "インキーの水色嵐", "クライドの手当て", "スーの紫魔法", "スーの紫嵐", "ファンキーの緑嵐", "スパーキーの灰色嵐", "バトルロイヤルパックマンの号令", "パックデビルの地獄炎嵐", "パックマムの手料理", "トックマンのミサイル嵐", "ギャラクシアンの急降下", "ギャラクシアンの編隊嵐",
  // バッチ68 ranged skills.
  "トレイのクローバー魔法", "トレイのケーキ分け", "ケイトの分身魔法", "ケイトの自撮り嵐", "レオナの砂化魔法", "レオナの咆哮", "ジャックの手当て", "ラギーの物真似魔法", "ラギーのドーナツ嵐", "アズールの契約魔法", "アズールの墨嵐", "ジェイドの毒キノコ魔法", "ジェイドの深海嵐", "フロイドの気分嵐", "カリムのオアシス魔法", "カリムの宴", "ジャミルの洗脳魔法", "ジャミルの蛇嵐", "ヴィルの毒林檎魔法", "ヴィルの美貌嵐", "エペルの林檎魔法", "エペルの手当て", "ルークの狩猟弓", "ルークの矢嵐", "イデアの冥府魔法", "イデアのゲーム嵐", "オルトのビーム砲", "オルトの手当て", "マレウスの茨魔法", "マレウスの雷嵐", "リリアの蝙蝠魔法", "リリアの悪戯嵐", "シルバーの号令", "セベクの雷魔法", "セベクの大声嵐", "クロウリーの鏡魔法", "クロウリーの学園長号令",
  // バッチ67 ranged skills.
  "宙の色彩ソング", "宙の虹色嵐", "凪砂の神託ソング", "凪砂のEden号令", "日和の太陽ソング", "日和の微笑み", "茨の営業ソング", "茨の包囲作戦", "ジュンの手当て", "一彩のALKALOID号令", "藍良のラブリーソング", "藍良のハート嵐", "マヨイの影ソング", "マヨイの天井裏嵐", "巽の風ソング", "巽の祈り", "HiMERUの完璧ソング", "HiMERUの鏡嵐", "こはくの手当て", "ニキの香辛料嵐", "九尾の妖炎", "九尾の幻惑嵐", "陣の保健室ソング", "陣の手当て", "章臣の指導ソング", "章臣の生徒指導号令", "リドルの首はね魔法", "リドルの薔薇嵐", "エースのトランプ魔法", "エースの悪戯嵐", "デュースの手当て",
  // バッチ66 ranged skills.
  "翠の野菜ソング", "翠のマスコット抱擁", "忍の手裏剣ソング", "零の魔王ソング", "零の夜宴", "薫の海風ソング", "薫のサーフィン波", "晃牙の狼の遠吠え", "アドニスの肉料理", "なずなのうさぎソング", "なずなのRa*bits号令", "創のラベンダーソング", "創のラベンダーの手当て", "友也の演劇ソング", "友也の脚本嵐", "敬人の弓道ソング", "敬人の紅月号令", "颯馬の太刀風", "レオの作曲ソング", "レオの楽譜嵐", "泉のモデルポーズ", "泉のランウェイ", "凛月の子守唄ソング", "凛月の夢の霧", "嵐の美貌ソング", "嵐のメイクアップ", "司のKnights号令", "夏目の魔法ソング", "夏目の占い嵐", "つむぎの編み物ソング", "つむぎの手当て",
  // バッチ65 ranged skills.
  "空却のそうぎゃらんBAM", "十四の月光陰", "十四のアマンダ抱擁", "獄の法廷ラップ", "獄の異議あり", "乙統女の言の葉", "乙統女の統治令", "無花果の監察ラップ", "無花果の包囲令", "合歓の言の葉ラップ", "合歓の手当て", "仄仄の悪戯ラップ", "蘭丸のハチオウジ号令", "和聖のダークネスラップ", "和聖の裏取引", "北斗の流し目ステージ", "北斗のTrickstar号令", "スバルの一番星ソング", "真のモデルポーズ", "真のテニスサーブ", "真緒のギターソング", "真緒の生徒会采配", "英智の皇帝ソング", "英智の紅茶の微笑み", "渉のAmazingマジック", "渉の鳩嵐", "桃李の小悪魔ソング", "桃李のテニススマッシュ", "弓弦の弓道ソング", "千秋の正義号令", "奏汰のぷかぷかソング", "奏汰の海の手当て", "鉄虎の流星ブラックソング",
  // バッチ64 ranged skills.
  "クロエの案内", "ダニエルの拳銃", "ダニエルの絶叫", "トレイシーの逃走", "スモウの吠え声", "RK900の解析射撃", "RK900の追跡", "一郎の赤いマイク", "バスター・ブラザーズ号令", "二郎の高速ラップ", "三郎の解析ラップ", "三郎のハッキング", "左馬刻の髑髏マイク", "左馬刻の威圧ラップ", "銃兎の45ラビット", "銃兎の尋問", "乱数のキャンディラップ", "乱数の幻惑ラップ", "幻太郎の嘘物語", "幻太郎の原稿嵐", "帝統のダイスラップ", "寂雷の治癒ラップ", "寂雷の回生ラップ", "一二三のシャンパンコール", "一二三の薔薇ラップ", "独歩の残業ラップ", "簓の漫才ラップ", "簓の扇子ラップ", "盧笙の授業ラップ", "盧笙の説教ラップ", "零のマスターマインド", "零の詐欺ラップ",
  // バッチ63 ranged skills.
  "コナーの解析射撃", "コインの軌跡", "ジェリコの号令", "ハンクのリボルバー", "ハンクの怒声", "ノースのライフル", "ジョッシュの平和の手", "ジョッシュの説得", "サイモンの援護射撃", "トッドの怒鳴り声", "カムスキーのチェス", "カムスキーテスト", "アマンダの命令", "アマンダの庭の薔薇", "ギャビンの拳銃", "ギャビンの挑発", "パーキンスの発砲命令", "パーキンスの包囲命令", "ローズのランタン", "アダムの警戒", "ラルフの奇声", "ジェリーの回転木馬", "ジェリーの歓迎", "カールの絵筆",
  // バッチ60 ranged skills.
  "聖華のセラフ砲", "聖華の実験弾", "梢の念動力", "梢の予知", "ボンの黒炎", "星羅の星屑", "星羅の占い", "巫呼の妙薬", "巫呼の霊薬霧", "弥生の団子弾", "ユイナのアイリス光", "美也の狐火", "美也の木の葉舞い", "千恵の機械翼", "千恵の手当て", "緋雨の雪華", "里見の実りの祈り", "三郷の将棋読み", "三郷の駒捌き", "色葉の彩り弾", "吹雪の毒霧", "理沙のセラフ杖", "理沙のお弁当", "朱里の花吹雪", "朱里の祭囃子", "あいなの大砲", "奏多のチェス読み", "奏多の号令", "美音のカメラ閃光", "美音の手当て",
  // バッチ59 ranged skills.
  "アタリメの号令", "DJタコワサのスクラッチ", "DJタコワサの重低音", "クマサンの咆哮", "ダウニーの棘弾", "ダウニーのギア渡し", "ブキチのブキ講釈", "ブキチの新ブキ紹介", "パル子の接客トーク", "パル子の手当て", "3号のヒーローシューター", "3号のボムラッシュ", "8号のオクトシューター", "4号のインク嵐", "コジャケの応援ジャンプ", "月歌の歌声", "ユキのハッキング", "ユキの解析", "めぐみの狙撃", "めぐみの援護射撃", "つかさの号令", "タマの守りの祈り", "えりかのセラフ杖", "えりかの手当て", "いちごの影縫い", "すもものセラフ砲", "すももの爆裂弾",
  // バッチ58 ranged skills.
  "重蔵の酒吹き", "孤影衆の毒霧蹴り", "甲冑武者の睨み", "道順の赤成り玉", "道順の実験薬", "インクリングのスプラシューター", "インクリングのボム投げ", "アオリのマイクパフォーマンス", "アオリのシオカラ節", "ホタルの冷静なツッコミ", "ホタルのシオカラ節", "ヒメの高速ラップ", "ヒメの王冠ビーム", "イイダのDJミックス", "イイダの手当て", "フウカのサメライド", "ウツホのウツボ召喚", "マンタローの波乗り", "ジャッジくんの判定旗", "ジャッジくんの昼寝", "コジャッジくんの小旗", "コジャッジくんの応援旗", "シオカラーズのデュエット", "シオカラーズの合唱", "テンタクルズのラップ＆DJ", "テンタクルズのビート", "すりみ連合の祭囃子", "すりみ連合のすりみ踊り",
  // バッチ57 ranged skills.
  "アラジンの魔法のランプ", "アラジンの金貨ばらまき", "シェヘラザードの千夜物語", "シェヘラザードの夜明けの語り", "ラオウの枯れ葉散らし", "ヨクボウの赤い糸", "ヨクボウの渇望", "ギシンの操り糸", "ギシンの煽り口上", "アンキの嘲笑", "狼の手裏剣", "九郎の竜胤の加護", "弦一郎の巴流雷返し", "一心の炎上斬り", "エマの傷薬", "仏師の守り刀", "梟の火薬玉", "お蝶のクナイ", "お蝶のまぼろし蝶", "獅子猿の雄叫び", "破戒僧の幻影", "三猿の屏風隠れ", "三猿の悪戯", "宮の破戒僧の分身", "桜竜の桜吹雪",
  // バッチ56 ranged skills.
  "ガロードのサテライトキャノン", "三日月のテイルブレード", "オルガの号令", "オルガの拳銃", "マクギリスの策謀", "セカイの鳳凰覇王拳", "アリスの青い兎耳炎", "スノウの血薔薇", "赤ずきんの遊び", "シンデレラの銃撃", "かぐやの月光", "いばら姫の子守唄", "人魚姫の悲哀の歌", "ピノキオの杖の暴言", "ピノキオの依存", "グレーテルのワイヤー", "子豚のケーキ投げ", "ドロシーの探究の注射器", "ドロシーの研究薬", "くるみ割り人形の説教", "ラプンツェルの金髪鞭", "ラプンツェルの癒しの杖", "ハーメルンの笛", "マッチ売りの業火", "マッチ売りの節約術",
  // ニュクス・コア's DEATH (fixed LR, player spec
  // 2026-12-10) brands the whole enemy side from afar
  // （遠・全体）.
  "DEATH",
  // サンリオ batch ranged skills (their descriptions all
  // say 遠距離).
  "キティのリボン弾", "アップルパイの香り", "マイメロのメロディ弾", "おねがいマイメロディ",
  "クロミの悪戯弾", "クロミノート", "シナモンロール弾", "カラメル弾",
  "ポチャッコのサッカーシュート", "けろっぴの水鉄砲", "ばつ丸のいたずら弾", "ハンギョドンの水弾",
  "ロマンスの瞳", "サムのアイスクリーム弾", "キキの星弾", "ララの星弾",
  "夢の子守唄", "ぐでたまのだるさ弾", "クリリンのひまわり種弾", "もんきちのバナナ弾",
  "お笑いギャグ", "マロンのおしゃれ弾", "パリの香水", "メルのお手紙弾",
  "気持ちの虹", "ダニエルのカメラフラッシュ", "幼なじみの絆", "気品のオーラ",
  "ルビーのジュエルフラッシュ", "魔法の失敗作",
  // シズク・ムラサキ's デメちゃん吸引 vacuums the foe
  // from afar （遠）.
  "デメちゃん吸引",
  // ヨル・フォージャー's 針のクナイ is thrown from afar
  // （遠・単）.
  "針のクナイ",
  // 環古達's 猫又の焔 is loosed from afar （遠・単）.
  "猫又の焔",
  // テリー・ボガード's パワーウェイブ travels along
  // the ground from afar （遠・単）.
  "パワーウェイブ",
  // ホワイトキュレム's コールドフレア / クロスフレイム
  // are loosed from afar （遠・単）.
  "コールドフレア",
  "クロスフレイム",
  // ベジータ's energy techniques are all fired from
  // afar （遠）: ギャリック砲・ビッグバンアタック・
  // ファイナルフラッシュ are 単， 連続エネルギー弾
  // is 全 (registered in ALL_TARGET_SKILL_NAMES too).
  "ギャリック砲",
  "連続エネルギー弾",
  "ビッグバンアタック",
  "ファイナルフラッシュ",
  // 佐々木巌流（鬼武者）'s 祇王の舞 sweeps the whole
  // enemy side from afar.
  "祇王の舞",
  // 出雲阿国（鬼武者）'s かぶき踊り dances across the
  // whole enemy side from afar （遠・全体）.
  "かぶき踊り",
  // 波動ねじれ's ねじれる波動（グリングウェイヴ）
  // twists across the whole enemy side from afar
  // （遠・全体）.
  "ねじれる波動（グリングウェイヴ）",
  // 耳郎響香's ハートビートファズ rolls over the
  // whole enemy side from afar （遠・全体）, and her
  // ハートビートサラウンド blasts one foe from afar
  // （遠・単）.
  "ハートビートファズ",
  "ハートビートサラウンド",
  // リコ（アビス）'s 星の羅針盤 strikes one foe from
  // afar （遠・単）.
  "星の羅針盤",
  // ボンドルド's 枢機へ還す光（スパラグモス） and
  // 明星へ登る（ガンウェイ） are loosed from afar
  // （遠・単 / 遠・全体）.
  "枢機へ還す光（スパラグモス）",
  "明星へ登る（ガンウェイ）",
  // レグ's 火葬砲（インシネレーター） is loosed from
  // afar （遠・単）.
  "火葬砲（インシネレーター）",
  // 源義経（究極体）'s 伝説の弓射 is loosed from afar
  // at random targets （遠・ランダム）.
  "伝説の弓射",
  // 呪術廻戦 batch ranged skills
  "玉犬・渾", "嵌合暗翳庭", "簪", "共鳴り", "術式反転「赫」", "無量空処",
  "解", "伏魔御廚子", "「爆ぜろ」", "「眠れ」", "不義遊戯", "瓦落瓦落",
  "無為転変", "魂抜き", "呪霊操術", "極ノ番「うずまき」", "穿血", "赤縛",
  // 呪術廻戦 batch 2 ranged skills （空間転移の拳・転移斬りは
  // 転移で背後に回るため遠距離扱い）。
  "黒鳥操術", "神風", "空間転移の拳", "憂憂の転移斬り", "帳の縛り", "明の帳",
  "窓の索敵", "田辺の追跡", "憲紀の穿血", "赤血操術・苅祓血", "付喪操術・箒の突撃", "箒の風",
  "構築術式・弾丸", "真依の銃撃", "究極メカ丸の砲撃", "メカ丸の大砲",
  // 呪術廻戦 batch 3 ranged skills （誅伏賜罰 is a domain —
  // the trial reaches every opponent from afar; 天元's
  // 簡易領域 also strikes the whole enemy side at range).
  "誅伏賜罰", "簡易領域",
  // 呪術廻戦 batch 3 respecs: 西宮桃's broom shots and
  // 加茂憲紀's blood shots all fly.
  "風の槍（ウィンドスピア）", "箒の乱舞", "苅祓", "穿血（せんけつ）",
  // レジィ・スター's drones hunt the whole enemy side.
  "再契象・ドローン",
  // 高羽史彦's interference reaches everyone at range.
  "余計なお世Wi-Fi",
  // 漏瑚's domain and meteor both fall from a distance.
  "領域展開・蓋棺鉄囲山", "極ノ番「隕」",
  // 陀艮's horizon and fish swarm, 花御's flower field.
  "領域展開・蕩蘊平線", "死累累湧軍", "領域展開・朶頤光海",
  // 楽巌寺's amplified melody and 夜蛾's plush legion
  // both strike from a distance.
  "旋律の増幅", "ぬいぐるみ軍団",
  // 秤金次's pachinko domain reaches everyone.
  "領域展開・坐殺博徒",
  // 呪術廻戦 design batch 3 ranged skills (roster #17-#32).
  "歌姫の一喝", "エレキギターの旋律", "楽巌寺の重低音", "新の結界",
  "真奈美の呪霊", "黒縄の縛り", "縄の乱舞", "祢木の呪霊操り",
  "美々子の縄", "双子の縄", "菜々子のスマホ", "双子の共鳴",
  "重面のラッキー", "時雨の武器商い", "時雨の特級呪具", "降霊術",
  "降霊の群れ", "過呪怨霊の咆哮", "漏瑚の火山", "蓋棺鉄囲山",
  "花御の呪霊の種", "花の領域",
  // 呪術廻戦 batch 4 ranged skills (roster #34-#40, #43-#51).
  "胎蔵遍野", "呪霊の渦", "氷凝呪法・霜凪", "凍てつく氷嵐",
  "腐蝕の血", "腐血の雨", "血の弾", "虹のブレス", "虹の鱗粉",
  "橋の呪い", "八十八の目", "凰輪の突撃", "仁の遺志",
  // 呪術廻戦 batch 5 ranged skills (roster #52-#56, #59, #60,
  // #62-#70).
  "蘭太の束縛", "鹿紫雲の雷", "幻獣琥珀", "邪去侮の梯子", "来栖の光",
  "天使の梯子", "天使の審判", "グラニテブラスト", "石流の爆発",
  "烏鷺の空操術", "空の刃", "甘井の水", "ドルゥヴの式神",
  "倭国大乱の軍勢", "シャルルの漫画", "漫画家の未来視",
  "黄櫨の爆発する歯", "黄櫨の目玉爆弾", "麗美の罠", "麗美の裏切り",
  // 呪術廻戦 batch 6 ranged skills (roster #71, #73,
  // #75-#88).
  "綺羅羅の星間飛行", "星の軌道", "万の構築術式", "羽生の飛行機",
  "羽生の空襲", "黒沐死の繁殖", "針の千本", "針千鈞の針山",
  "高田ちゃんのライブ", "優子の告白", "佐々木のオカルト",
  "佐々木の心霊写真", "ふみの声援", "順平の式神・澱月",
  "順平の毒", "凪の叱咤",
  // 呪術廻戦 batch 7 ranged skills (roster #89-#91,
  // #93-#100).
  "災禍天呪", "玉犬・渾の襲撃", "鵺の雷", "鵺の羽ばたき",
  "大蛇の毒牙", "満象の水", "脱兎の群れ", "虎葬の咆哮",
  // 幽遊白書 batch 1 ranged skills.
  "霊丸", "霊丸・散弾銃", "次元刀", "薔薇棘鞭刃",
  "華厳裂斬肢", "邪王炎殺黒龍波",
  // 幽遊白書 batch 2 ranged skills.
  "指弾", "霊光弾", "霊光鏡反衝", "聖光気", "霊界の裁き",
  "追跡爆弾", "牢獄爆弾", "錬妖球", "修羅旋風拳", "旋風烈破",
  "魔笛霰弾射", "死紋十字斑", "狙撃手の乱射", "爆吐髑触葬",
  "虹の輪", "闇アイテムの乱舞", "液体生物の群れ", "影の手",
  "裏男の監獄",
  // 幽遊白書 batch 3 ranged skills.
  "魔古忌流煉破", "次元断罪", "静流のライター", "氷泪石の涙",
  "禁句の罠", "影踏み", "模写", "盗んだ霊丸", "大王の裁き",
  // 幽遊白書 batch 4 ranged skills.
  "魔妖妖乱舞", "真空旋風刀", "妖火玉", "殺意の眼差し",
  "幻魔の咆哮", "釣竿の鞭", "鳴虎衝壊波", "ゲームの世界",
  // ドラゴンクエスト batch ranged skills.
  "メラ", "マヌーサの輝き", "かえんの息吹", "ボウガン連射",
  "ちいさなかえん", "大地の轟き", "巨人の足踏み", "痛恨の連撃",
  "岩なだれ", "こごえるふぶき", "ふしぎなおどり", "くらげの群れ",
  "闇の雄叫び", "獣王の咆哮", "かがやくいき", "天に向かって魔力を放出",
  "あやしいひとみ", "冥府の縛鎖", "いてつくはどう",
  "左腕から闇の魔力をまきちらす", "はげしいほのお", "こごえる吹雪",
  "しゃくねつ", "メラゾーマ", "念じボール", "おぞましいおたけび",
  "はげしい炎", "マダンテ", "イオナズン", "れんぞく火球", "おたけび",
  "マヒャド",
  // ドラゴンクエスト batch 2 ranged skills.
  "穴掘り奇襲", "メガンテ", "炎の息吹", "泥沼の手", "呪いの雄叫び",
  "旋風の嵐", "渦巻く潮流", "あくまのいたずら", "ルカナンの呪い",
  "小さな炎", "マグマの噴火", "吹雪の嵐",
  // ドラゴンクエスト batch 3 ranged skills (the 16
  // skill-2s, plus the 3 ranged skill-1s).
  "マタンゴの毒胞子弾", "おおめだまの邪眼光線", "あくまのツボの呪いの火",
  "リカントの遠吠え", "マタンゴの眠り胞子", "おおめだまのにらみ",
  "マーマンの誘う歌声", "シルバーデビルの銀の雷", "しにがみのきしの死の宣告",
  "スカルゴンの冷たい息", "アンクルホーンの魔力の嵐", "あくまのツボの壺の封印",
  "エビルタートルの大波", "シーゴーレムの海の怒り", "クイーンスライムの魅惑の微笑み",
  "デュランの暗黒斬り", "バラモスゾンビの死の吐息", "しんりゅうの天の裁き",
  "ラーミアの聖なる光",
  // ドラゴンクエスト batch 4 ranged skills (the 16
  // skill-2s, plus the 1 ranged skill-1).
  "マージマタンゴの魔法の胞子弾",
  "スライムエンペラーの皇帝の号令", "スライムマデュラの結晶のきらめき", "ダークスライムの闇のうず",
  "ダークキングの王の威圧", "バアルゼブブの邪悪な羽音", "ドラゴンガイアの地響き",
  "ゴールデンゴーレムの金の閃光", "ゴールデントーテムの金の呪い", "ワイトキングの死の霧",
  "ドラゴンライダーの竜の咆哮", "ひとくいサーベルの魔剣斬り", "あばれザルの大暴れ",
  "デーモンキングの暗黒の波動", "マージマタンゴの幻の胞子", "キングマーマンの王の歌声",
  "ドラゴンゾンビの死の息",
  // ドラゴンクエスト batch 5 ranged skills (the 16
  // skill-2s, plus the 1 ranged skill-1).
  "ミニデーモンのメラミの火球",
  "メタルカイザーのカイザーキャノン", "スライムタワーの3匹の突撃", "ダークスライムナイトの暗黒の突撃",
  "ベビルの邪悪な踊り", "キラーデーモンの魔兵の咆哮", "ミニデーモンの声真似の歌",
  "スカルドンの氷結の息", "ドラゴンコープスの亡者の吐息", "タイタニスの巻角の咆哮",
  "コングの極楽鳥の呼び声", "キラーエイプの集団の雄叫び", "マントゴーアの炎と嵐の咆哮",
  "スライムダークの漆黒のシャワー", "マーマンダインのやすらぎの歌", "キラーマシン2の暴走の連撃",
  "ヘルクラッシャーの破壊の波動",
  // ドラゴンクエスト batch 6 ranged skills (the 16
  // skill-2s, plus the 2 ranged skill-1s).
  "スノーエイプの雪玉の投げつけ", "ベビーデビルのイオラの火球",
  "デスプリーストの冥府の祈り", "バルザックのベギラゴンの炎", "メタルカイザースライムの皇帝の波動",
  "キラーマシン3のミサイル連射", "コングヘッドの咆哮", "マッスルウータンの威嚇のポーズ",
  "スノーエイプの吹雪の雄叫び", "マンドリルの群れの奇声", "バブーンの砂煙の舞",
  "ヒババンゴの暴走", "グレイトマーマンの潮流の波動", "ザバンの暗流の渦",
  "キングミニデーモンのメラゾーマの炎", "ベビーゴイルの石化の眼差し", "ベビーデビルの悪魔の子守唄",
  "スモールデッドの亡者の霧",
  // ドラゴンクエスト batch 7 ranged skills (the 16
  // skill-2s, plus the 2 ranged skill-1s).
  "メイジキメラの魔女の火炎", "ドラキーマの血吸いの牙",
  "ギガデーモンの結界の咆哮", "妖魔ゲモンの闇の神鳥の呼び声", "ジャミラスの火炎の息",
  "しにがみの死の踊り", "マミーの呪いの包帯", "メイジキメラの呪文の嵐",
  "ホークブリザードの凍える吹雪", "じごくのよろいの落雷の剣", "くさった死体の腐敗の息",
  "ドロルの謎の胞子", "ブラッドハンドの血の呼び声", "ドラキーマの夜の羽ばたき",
  "ガチャコッコの羽の嵐", "おおがらすの黒い羽根", "スターキメラの星屑の息",
  "じんめんじゅの根の絡みつき",
  // ドラゴンクエスト batch 8 ranged skills (the 16
  // skill-2s, plus the 4 ranged skill-1s).
  "おばけキノコの眠りの胞子", "あくまのめだまの邪眼の光", "さまようたましいの青い火",
  "キングリザードのしゃくねつ火球",
  // ドラゴンクエスト batch 9 ranged skills (the 16
  // skill-2s, plus the 5 ranged skill-1s).
  "ギガミュータントのこごえる息", "ヒートギズモの火の息", "ワイバーンドッグのもえさかる火球",
  "魔女グレイツェルの食べ物への変身", "フロストギズモの冷たい霧",
  "ギガミュータントの氷の嵐", "マジックアーマーの魔力の波動", "ヒートギズモの灼熱の雲",
  "ワイバーンドッグの獰猛な咆哮", "くものきょじんの雲の鎌", "デーモンバウムの眠りの踊り",
  "スライムベホマズンの圧し潰し", "デビルロードのメガンテの火花", "魔女グレイツェルの誘惑の微笑み",
  "マネマネのまねっこの踊り", "ガーゴイルの鋭い翼", "フロストギズモの吹雪の渦",
  "ランプのまじんのつむじ風", "アームライオンの四本腕の咆哮", "デビルパピヨンの毒蛾の鱗粉",
  "うごくせきぞうの石像の足音",
  // ドラゴンクエスト batch 10 ranged skills (the 10
  // skill-2s, plus the 7 ranged skill-1s).
  "なげきのきょじんの嘆きの雄叫び", "ダースギズモの熱風の呼び声", "くもの大王の雷鳴の爪",
  "ホースデビルのメラミの炎", "メッサーラのぶきみなひかり", "ミステリドールのまじないのおどり",
  "ドラゴスライムの竜の火の息",
  "なげきのきょじんの悲しみの雨", "ダースギズモの金の霧", "くもの大王の雲の嵐",
  "ホースデビルの悪魔の羽ばたき", "メッサーラのメラゾーマの炎", "バルバロッサのメラミの炎",
  "ミステリドールの呪いの文様", "どぐうせんしのザラキの呪い", "ドラゴスライムの竜の羽ばたき",
  "うごくひょうぞうの氷像の冷気",
  // ドラゴンクエスト batch 11 ranged skills (the 8
  // all-target skill-2s, plus the 1 ranged skill-1).
  "まほうつかいのギラの炎",
  "ゴーレムのいわなだれ", "キラーパンサーの疾風の連撃", "アークデーモンのイオラの爆風",
  "ギガンテスの大地の怒り", "スライムナイトのスライムダッシュ", "バブルスライムの毒の泡",
  "まほうつかいのメラミ連弾", "キメラのかえんの息吹", "メタルハンターのハンターボルト",
  // 幻想水滸伝 batch 1 ranged skills (the 6
  // skill-2s, plus the 2 ranged skill-1s).
  "ティル・マクドールのソウルイーター", "逃亡者の弓",
  "天魁の号令", "秘伝のシチュー", "隠し里の風",
  "傭兵隊の突撃", "雷の紋章", "輝く盾の加護",
  // 幻想水滸伝 batch 2 ranged skills (the 16
  // skill-2s, plus the 8 ranged skill-1s).
  "黒き刃の紋章", "真の風の裁き", "解放の弓", "黒騎士の召喚",
  "軍師の罠", "嵐の一撃", "投げナイフの雨", "竜の紋章の息吹",
  "宿命の対決", "げんきの声援", "風の紋章の嵐", "反乱の号令",
  "赤騎士の突撃", "自由の舞踏", "遊び人の口説き文句", "カレカの計略",
  "新同盟軍の号令", "銃声の残響", "歴戦の剣閃", "第三軍の突撃",
  "ツーリバーの守り", "サーカスの喝采", "満月の咆哮", "竜騎士団の突撃",
  // 幻想水滸伝 batch 3 ranged skills (the 16
  // skill-2s, plus the 6 ranged skill-1s).
  "門の紋章", "桜の手裏剣", "真の火の紋章", "真の水の紋章",
  "真の雷の紋章", "植物の手裏剣",
  "占星の予言", "忍びの煙玉", "鎧騎兵の号令", "毒薔薇アントワネット",
  "ハイランドの咆哮", "青騎士の突撃", "クスクスの喝采", "カラヤの雄叫び",
  "ゼクセン騎士の号令", "第12部隊の突撃", "赦しの紋章", "ガイエン騎士の号令",
  "忍びの毒煙", "暁の紋章の光", "夕闇の守り", "女王騎士の喝采",
  // 幻想水滸伝 batch 4 ranged skills (the 16
  // skill-2s, plus the 6 ranged skill-1s).
  "流れる紋章", "紋章師の杖", "瞬きの鏡", "黄昏のチャクラム",
  "軍師の杖", "光のナイフ",
  "ブライトの咆哮", "破壊の残響", "ゾンビの行進", "幻影の召喚",
  "族長の号令", "悠久の魔法", "瞬間移動の嵐", "噂の調査",
  "女王騎士の突撃", "ファレナの号令", "若き女王の号令", "隠棲の策謀",
  "海賊女王の号令", "オベルの号令", "放浪の剣閃", "戦士の村の雄叫び",
  // 幻想水滸伝 batch 5 ranged skills (the 16
  // skill-2s, plus the 10 ranged skill-1s).
  "月の紋章の慈悲", "オベルの弓", "破壊者の計略", "真の地の紋章",
  "星の紋章の針", "策士の指揮", "太陽の裁き", "スラッシュの氷息",
  "前の門の紋章", "氷の船団の策",
  "黒騎士の追撃", "青い月の呪い", "影殺しの槍", "男の試練の剣閃",
  "隼の剣閃", "王女の号令", "ハルモニアの策謀", "司祭の祈り",
  "星々の裁き", "ファレナの計略", "女王騎士団の突撃", "太陽の審判",
  "沈黙の突撃", "赤竜の咆哮", "異界の軍勢", "解放軍の采配",
  // 幻想水滸伝 batch 6 ranged skills (the 16
  // skill-2s, plus the 7 ranged skill-1s).
  "守り手の投げナイフ", "軍師見習いの策", "モーントとシュテルン",
  "居眠り軍師の策", "精霊の弓ダ・ター", "疾風の采配", "シンダルの鞭",
  "海軍の砲撃", "砂漠の剣閃", "共和国の号令", "守り手の火矢",
  "猪の紋章の突進", "セイカの采配", "ミューズ軍の号令", "逃亡者の銃声",
  "シルバーバーグの采配", "湖の城の号令", "密偵の奇襲", "カラヤの矢雨",
  "オベルの守り", "ロードレイクの守り", "ダハク号の砲撃", "遺跡の謎かけ",
  // 幻想水滸伝 batch 7 ranged skills (the 16
  // skill-2s, plus the 5 ranged skill-1s).
  "ブーメランの舞", "若き軍師の策", "副市長の采配", "グリーンヒルの弓",
  "占い師の雷",
  "モルモットの大行進", "六将軍の号令", "師匠の喝", "燃える鏡の閃光",
  "要塞の号令", "怒りの剣閃", "雷霆の剣閃", "第三軍の采配",
  "ミューズの号令", "市長代理の号令", "寝返りの号令", "ゼクセンの采配",
  "湖の城の守り", "クロウリー直伝の占い", "古代文字の謎かけ", "宝探しの罠",
  // 幻想水滸伝 batch 8 ranged skills (the 16
  // skill-2s, plus the 6 ranged skill-1s).
  "エルフの弓", "彗星の杖", "トリックの罠", "翼人の槍",
  "ガジェットの罠", "蒼の門の裁き",
  "フェイタス川の砲撃", "猛薬の暴走", "軍医の采配", "武術指南の号令",
  "老騎士団の突撃", "毒矢の雨", "神行の残像", "紋章連合の閃光",
  "いたずらの嵐", "大食漢の宴", "翼人の奇襲", "疾風の号令",
  "怒りの咆哮", "ラジオ体操の嵐", "からくり人形の行進", "火の海の実験",
  // 幻想水滸伝 batch 9 ranged skills (the 16
  // skill-2s, plus the 4 ranged skill-1s).
  "婚約者の小弓", "司書の叱責", "太陽の怒り", "旅芸人のバトン",
  "エルフの矢の雨", "釣り人の投網", "蔵書の重み", "料理の香り",
  "従者の号令", "復興の号令", "黄昏の閃光", "暗殺者の罠",
  "ゴドウィンの威光", "太陽の威光", "南岳の進軍", "恩義の守り",
  "倉庫番の采配", "紋章砲の轟き", "拳闘士の連打", "豹の舞",
  // 幻想水滸伝 batch 10 ranged skills (the 16
  // skill-2s, plus the 6 ranged skill-1s).
  "竜翼の槍", "偽印章の罠", "戦争の巻物", "レルカルの采配",
  "鳴鏑の矢", "学園の教科書",
  "竜騎士の突撃", "子獅子の咆哮", "防具の采配", "巻き髪の旋風",
  "印鑑職人の細工", "古文書の重み", "獣紋の咆哮", "山岳兵団の進軍",
  "幽世の暗殺術", "隼の疾風", "雇い主の号令", "忍者の微笑み",
  "守備隊の号令", "紫の小袖の舞", "サーカスの火炎", "知識の講義",
  "デスストーカーの殺気の咆哮", "シャドーの凍てつく息", "おばけキノコの胞子の舞",
  "デスフラッターの災いの鳴き声", "メガザルロックの大地の鳴動", "あくまのめだまの不思議な踊り",
  "スカルガルーのつめたい息", "まおうのつかいのメラゾーマの業火", "ハデスナイトの超こうねつガス",
  "デスホールの絶望の底", "あやしいかげの影の霧", "さまようたましいの迷いの霧",
  "メタルスコーピオンの鋼鉄のハサミ", "ミイラ男の憎しみの玉", "おおさそりの砂の嵐",
  "キングリザードの煉獄火炎",
  // 幽遊白書 batch 5 ranged skills.
  "妖炎波", "軟体の腕", "九浄の妖気",
  "マイクパフォーマンス", "僧侶の喝", "審判の笛",
  // 幽遊白書 batch 6 ranged skills.
  "束呪縄", "エンゼルチャクラム", "見えない霊気の棒",
  // 幽遊白書 batch 7 ranged skills.
  "伸縮する四肢", "二本の短槍", "霊界探偵の霊力球",
  // 聖闘士星矢 batch 2 ranged skills.
  "サンダーウェーブ", "デッドハウリング", "フォーティアルフィトゥラ", "カメレオンの鞭",
  // 聖闘士星矢 batch 3 ranged skills.
  "ブラックウィングシャフト", "ブラックウィング", "地獄の鋼球鎖", "鋼球の乱舞",
  "ソーサー攻撃", "ソーサーの幻影", "ラース・ゴルゴネイオン", "ゴルゴンの盾",
  "ファントムアロー", "黄金の矢", "デュアルチェーンストライク",
  "ストリンガー・ノクターン", "デス・トリップ・セレナーデ", "千手神音拳", "光明真言",
  "蓮華の爆風", "タランチュラネット", "毒蜘蛛の糸",
  "スターダストレボリューション", "スターライトエクスティンクション", "教皇の威光",
  // 聖闘士星矢 batch 4 ranged skills.
  "アナザーディメンション", "ゴールデントライアングル", "積尸気冥界波", "積尸気",
  "天魔降伏", "天舞宝輪", "廬山亢龍覇", "アトミックサンダーボルト", "フリージングコフィン",
  "ロイヤルデモンローズ", "ブラックスネークチェーン", "暗黒星雲鎖", "ブラックブリザード",
  "黒鳥の凍てつく羽",
  // 聖闘士星矢 batch 5 ranged skills.
  "暗黒鳳翼天翔", "暗黒フェニックスの幻影", "幻朧の洗脳", "海皇の三叉戟", "大海嘯",
  "珊瑚の檻", "デッドエンド・シンフォニー", "魔笛の旋律", "ライジング・ビロー", "ゴッドブレス",
  "ビッグトルネード", "最愛の幻影", "マハローシニー", "グレイテストエクリプス", "黒鳥の羽根",
  // 20世紀少年 batch ranged skills.
  "みんなへの呼びかけ", "スプーン曲げの念力", "氷の女王の号令", "修行僧の瞑想波",
  "税関の取り調べ", "ゲンジ一派の指揮", "政治犯救出の号令", "花形の咆哮", "カエルの合唱",
  "しんよげんの書", "万博への招待", "よげんの書の実現", "巨大ロボットの進撃", "ウイルス散布",
  // 聖闘士星矢 batch 6 ranged skills.
  "エターナルスリープ", "眠りの霧", "死の波動", "希望と災いの箱", "冥府の調べ",
  "ワイバーンの翼撃", "ガルーダフラップ", "ギャラクティカイリュージョン",
  "コズミックマリオネーション", "グリフォンの糸", "スウィートチョコレート",
  "アナイアレイション・フラップ", "バジリスクの毒霧", "ミノタウロスの咆哮",
  "デッドエンド・ブロッサム", "アルラウネの花粉", "アケローンの渡し賃",
  "バルロンの審判書", "バランス・オブ・カース", "スフィンクスの魔笛",
  "ゴーレムの地響き", "豪腕の振り下ろし", "ハウリング・インフェルノ", "リュカオンの爪",
  // 聖闘士星矢 batch 7 ranged skills.
  "デッドリービートルの咆哮", "粘液の沼", "大地の踏み鳴らし",
  "ディープフレグランス", "死の香りの霧", "フェアリースロッキング", "念動力の渦",
  "地底のうねり", "デス・メッセンジャー", "デュラハンの首投げ",
  "エルフの旋風", "妖精の囁き", "ゴーゴンの石化視線", "石化の咆哮",
  "雑兵の意地の一撃", "ポラリスの光", "ニーベルングの指輪",
  "ドラゴンブレーヴェストブリザード", "オーディーンソード",
  "ユニバースフリージング", "グレートアーデントプレッシャー", "ミョルニルハンマー",
  "アメジストシールド", "ネイチャーユーニティ",
  // 聖闘士星矢 batch 8 ranged skills.
  "タイガーの咆哮", "影の奇襲", "ストリンガーレクイエム", "レクイエムの調べ",
  // ゼルダの伝説 batch 1 ranged skills.
  "砂嵐の舞", "光の封印", "賢者の裁き", "竪琴の旋律", "羽ばたきの風",
  "コログの葉", "種のばらまき", "借り物のブーメラン", "レンタル品一斉投げ",
  "逆トライフォースの杖", "ロウラルの闇", "ムジュラの仮面の呪い", "いたずらの笛",
  "ダイヤの刃", "影の簒奪", "トワイライトの侵食", "女神の剣の導き",
  "スカイウォード", "英傑の歌", "詩人の波動", "お守りの札", "緊張の悲鳴",
  // ゼルダの伝説 batch 2 ranged skills.
  "王の裁き", "風のタクト", "風のさかなのバラッド",
  "コログの森の踊り", "モンスターエキス", "魔物マスクの奇襲", "財宝投げ",
  "グルース砲", "爆弾花の連射", "魂の秘石の光", "時の秘石の導き",
  "太陽の仮面の閃光", "三日目の鐘", "帽子の突風", "小さくなる魔法",
  "時の竪琴の音色", "ネールの愛", "大地のロッド", "季節の舞",
  "大樹の根の鞭", "コキリの森の胞子", "幼生の大群", "不死の雄叫び",
  // ゼルダの伝説 batch 3 ranged skills.
  "ルピー投げ", "お面の呪縛", "墓場の亡霊", "テニスの稲妻",
  "三つ首の炎弾", "火炎の渦", "砂嵐の咆哮", "暴風の魔法", "魔眼の嵐",
  "ランタンの怪火", "魂の収穫", "デクの実連射", "岩石弾", "岩の雨",
  "雷の宝珠", "感電の嵐", "氷の宝珠", "吹雪の帳",
  "炎の宝珠", "灼熱の風", "妖精の粉",
  // ゼルダの伝説 batch 4 ranged skills.
  "溶岩の炎弾", "マグマの噴出", "水柱の渦", "炎と氷の二重魔法",
  "極寒の嵐", "太鼓の響き", "ドドンゴの火炎ブレス", "雷の魔法",
  "ワープの奇襲", "凍りつく悲鳴", "砂漠の呪い", "石の雨",
  "消化液の噴射", "影の落下", "エポナの歌", "スーパークッコの号令",
  "弓の狙撃", "草原の疾走",
  // ゼルダの伝説 batch 5 ranged skills.
  "妖精の光弾", "ねえねえ！の注意", "妖精の鈴の音", "体内の激流",
  "放電の渦", "卵の雨", "蜘蛛の巣の罠", "夜の大行進",
  "群れの襲撃", "デクの実マシンガン", "商人の交渉術", "王の咆哮",
  "突風の弓", "トルネードの舞", "古代の矢", "ガーディアンの再起動",
  "仮面の呪縛", "月の落下", "遠吠えの衝撃波", "バナナの落とし穴",
  // ゼルダの伝説 batch 6 ranged skills.
  "壁画の呪い", "壁画の嵐", "幽霊船の呼び声", "王妃の水流",
  "魔獣の咆哮", "怨念の砲撃", "怨念の嵐",
  "女神の光", "リトの羽ばたき", "風の子の歌",
  "退魔の聖光", "コログの種爆弾", "ヤハハ！の奇襲", "砂漠の罠",
  "シーカーの秘術", "時の逆転", "若芽の鞭",
  // ゼルダの伝説 batch 7 ranged skills.
  "エポナの疾走", "オルドンの誓い", "レジスタンスの号令",
  "天空文字の呪い", "天空のついばみ", "調停の演説",
  "クロックタウンの鐘", "疾走する配達", "10秒の試練",
  "競馬場の疾走", "地底の調査", "プルアパッドの閃光",
  "引退の旅立ち", "骨馬の疾走", "試練のビーム",
  "影の結界", "頭蓋骨投げ", "骨のブーメラン", "青い炎の呪い",
  "呪いの体当たり",
  // ゼルダの伝説 batch 8 ranged skills.
  "あげは蝶の舞", "値引き交渉の一撃", "生えたての翼",
  "竜神の炎", "妖精女王の裁き", "雷光の牙", "光翼の急襲",
  "森のつる鞭", "炎龍の牙",
  // ゼルダの伝説 batch 9 ranged skills.
  "瘴気の宝珠", "賢者の羽撃", "影の形態変化",
  "魔力の弾", "闇の魔力弾", "シエラの光弾",
  "白の魔力弾", "黒の魔力弾", "魔術師の火球",
  "長老の知恵弾",
  // ゼルダの伝説 batch 10 ranged skills.
  "かりものの光", "骨ギターの激奏", "歌姫の音波",
  "願いの帽子の魔力", "風の賢者の旋律", "秘法の書",
  "電話の助言", "天井抜け", "側近の水弾",
  // ゼルダの伝説 batch 11 ranged skills.
  "カマロの踊り", "釣り竿の一本釣り", "シーカーの写真機",
  "校長の訓示", "大口の火炎", "水晶玉の予言",
  "コキリの森の罠", "月光のワルツ", "ロールゴールの玉転がし",
  "金の葉の舞", "ワンワン三匹の散歩", "太陽キノコの胞子",
  "ゾナウ文字の解読", "ロフトバードの急降下", "恋の矢",
  "水面の跳躍", "カエル合唱団の合唱",
  // ゼルダの伝説 batch 12 ranged skills.
  "炎の火球", "双子の炎の輪", "氷結の氷弾", "双子の氷の嵐",
  "ゾーラの里の水流", "紫炎のブレス", "オルゴールの音色",
  "海賊の奇襲", "滝のリングくぐり", "ガロの炎の輪",
  "マギーの恋文", "モーからの首飾り", "沈没船の砲撃",
  "樽射撃の乱射", "大鯨の潮吹き", "夢幻の砂時計",
  "弓の一斉射撃", "金の狼の遠吠え", "雷雲の放電",
  // ゼルダの伝説 batch 13 ranged skills.
  "妖精のオカリナ", "迷いの森の調べ", "アリルの望遠鏡",
  "カモメの大群", "シーカーの閃光", "古代の解析光",
  "オオワシの弓", "爆弾矢の雨", "イーガ団の岩落とし",
  "分身バナナの術", "デスマウンテンの噴火",
  "郵便配達の急襲", "手紙の嵐", "爆炎のブレス",
  "ボコブリンの投げ飛ばし", "電気ゼリーの放電",
  "照準レーザー", "ロックオンの連射", "爆弾投げの雨",
  "大渦巻き", "無数の目の睨み", "コッコの大群",
  "ドクロの首飾り", "食べちゃいたい恋文",
  // ゼルダの伝説 batch 14 ranged skills.
  "デスマウンテンの噴石", "凍結ボムの雨", "呪いのメロディ",
  "嵐の歌", "沼地の号令", "姫のデクの実",
  "疾風の剣舞", "炎と砂の旋風", "ジャングルの呪縛",
  "沼の泡ブレス", "イカーナの進軍", "四姉妹の灯火",
  "分身の舞踏", "火炎ブレスの薙ぎ", "旋風の翼",
  "コウモリの群れ", "毒胞子の拡散", "鎮魂のピアノ",
  "作曲家の残響",
  // ゼルダの伝説 batch 15 ranged skills.
  "旋回レーザー", "監視の連射", "氷結ブレス",
  "吹雪の壁", "お面の問いかけ", "月の遊び場",
  "木の実スリング", "森のざわめき", "花火の舞",
  "どんぐり爆弾", "落ち葉の嵐", "棘の散布",
  "塔の落雷", "マップの光", "スクラビルドの巨岩",
  "子守歌の風", "フックの連射", "引き寄せの鎖",
  // 葬送のフリーレン batch 1 ranged skills.
  "ゾルトラーク", "ゾルトラーク連射", "魔力弾の雨",
  "封印の術", "原初の魔弾", "極光の裁き",
  "呪いの奔流", "人を殺す魔法", "魔力の触手",
  "天秤の裁き", "魔族の軍勢", "模倣の魔弾",
  "花の鞭の嵐", "糸の結界網", "血の刃",
  "血の雨", "断空の魔風", "竜巻の壁",
  "切断の魔法", "拘束の魔法", "氷の槍",
  "凍てつく嵐",
  // ゼルダの伝説 batch 16 ranged skills.
  "大ランタンの怪火", "ポウ狩りの群れ", "エラーの宣告",
  "謎の言葉", "秘石の光", "黄金虫の放流",
  "仕送りの手紙", "炎の炉の熱波", "マラカスの種弾",
  "シャカシャカダンス", "特ダネの速報", "号外の嵐",
  "王妃の水槍", "王の絶叫", "砂嵐の行進",
  // ゼルダの伝説 batch 17 ranged skills.
  "羽根の矢", "瘴気の津波", "小型レーザー",
  "魅惑のバナナ", "古代文字の解読", "遺跡の知識", "亡霊王の号令",
  "竜巻ジャンプ", "水流ブレス", "魔法の粉", "落雷の嵐",
  "兜投げ", "力の炎", "勇気の灯火", "ロフトバードの突撃",
  "商人の計算", "マロマートの宣伝", "蒸気の爆発", "大爆弾の投擲", "爆弾花の散布",
  "バグの宣告", "世界の綻び", "鉱石の吸引",
  "骸骨の咆哮", "光の雫弾", "洞窟の残響",
  // ゼルダの伝説 batch 18 ranged skills.
  "精霊の潮流", "大海のうねり", "口八丁の奇襲", "海賊団の掛け声",
  // 葬送のフリーレン batch 2 ranged skills.
  "女神の三槍", "水の奔流", "雨の水弾", "氷の矢の雨",
  "氷結の檻", "バルグラント", "大地の波動", "高速の魔弾",
  "疾風の連撃", "石弾の雨", "岩石の弾幕", "黒金の翼",
  "翼の乱舞", "精神の拘束", "分身の魔弾", "幻影の波",
  "鋼の花弁", "花弁の嵐", "ゴーレムの突進", "万物を黄金に変える魔法", "黄金の魔弾",
  "収斂進化の魔弾", "人類の魔法",
  // 葬送のフリーレン batch 3 ranged skills.
  "ヴァイゼの号令", "黄金の贖い", "催眠の調べ", "深層の暗示",
  "旋風の連打", "毒矢の狙撃", "影の矢雨", "記憶の改変",
  "楽園の幻影", "複製体の魔弾", "鏡像の乱舞", "影縫いの魔弾",
  "影の帳", "千年の予言", "運命の束縛", "結界の波動",
  "血の旋風", "星屑の呪弾", "呪いの天幕", "孤高の魔弾",
  "拒絶の波動", "髪の鞭", "髪の嵐", "鉄壁の衝撃",
  "空間転移の斬撃", "残影の乱舞", "念動の重撃", "念動の波",
  // 葬送のフリーレン batch 4 ranged skills.
  "静寂の魔弾", "三人の連携", "諜報の魔弾", "蝶の舞踏",
  "歴戦の雄叫び", "酒場の乱舞", "神技の嵐", "無言の魔弾", "沈黙の波動",
  "総督の号令", "大逆の魔弾", "毒見の笑顔", "図書の魔弾",
  "占いの凶兆", "神父の説教", "指揮の号令", "閉じた瞳の祈り",
  "追跡の銀貨", "流浪の剣舞", "戦士ゴリラの雄叫び", "生き残りの魔弾",
  "黄金郷の報告", "三大騎士の弓", "飽和の矢雨", "特務隊の魔弾",
  "帝国の粛清",
  // 葬送のフリーレン batch 5 ranged skills.
  "鍛冶場の火花", "副隊長の砲撃", "制圧の斉射", "物質操作の圧殺",
  "瓦礫の質量攻撃", "特務の魔弾", "足止めの陣", "村の静寂",
  "戦士の村の咆哮", "穏やかな魔弾", "思い出の花束", "石環の裁き",
  "支配の波動", "玄武岩の壁", "稲妻の連弾", "反逆の魔弾",
  "叛乱の炎", "備蓄の魔弾", "倉庫の圧殺", "灰色の魔弾",
  "灰の帳", "領民への号令", "三大騎士の突撃", "未来への一閃",
  // 葬送のフリーレン batch 6 ranged skills.
  "執事の魔弾", "オルデンの突撃", "後継者の号令", "礼儀の波動",
  "商会の魔弾", "銀鉱の波動", "城塞の魔弾", "伯爵家の号令",
  "霧の魔弾", "視界を断つ霧", "旋風の乱舞", "変身の魔弾",
  "いたずらの波動", "石碑の魔弾", "銘酒の調べ", "創世の光",
  "創世の裁き", "もてなしの宴", "酔いどれの雄叫び", "峡谷の雄叫び",
  "宝剣奪還の号令", "大戦の号令", "村襲いの旋風",
  // 葬送のフリーレン batch 7 ranged skills.
  "幻影の誘い", "影の戦士の号令", "老師の号令", "懐かしい幻",
  "太陽の吐息", "火花の乱舞", "山道の奇襲", "荒くれの雄叫び",
  "荒くれの乱舞", "軽業の舞踏", "荒くれの投擲", "銅貨の号令",
  "先代の魔弾", "商会の威光", "先代伯爵の魔弾", "没落の波動",
  "魔法店の魔弾", "品揃えの波動", "関所の号令", "海峡の波動",
  "村長の魔弾",
  // 葬送のフリーレン batch 8 ranged skills.
  "偽物の壺", "収穫の恵み", "薬草の煎じ薬", "薬草の湯気",
  "昔話の語り", "パンの香り", "衛兵の号令", "酒場の喧騒",
  "荷車の突進", "村の結束", "聖水の雫", "祈りの鐘",
  "刈り込みの嵐",
  // ポケモン人間キャラ batch 1 ranged skills.
  "スターミーの水流", "ハナダの波", "ニビの岩雪崩",
  "神話の調べ", "リザードンのブラストバーン", "チャンピオンタイム",
  "コスモッグのテレポート", "アローラの光",
  // ポケモン人間キャラ batch 2 ranged skills (遠単6 + 遠全16).
  "アチャモの火の粉", "ミズゴロウのバブルこうせん", "エースバーンのブレイズシュート",
  "ヤバソチャのシャドーボール", "ウルガモスのほのおのまい", "サザンドラのりゅうのはどう",
  "ドラゴンアリーナの嵐", "エール団の声援", "ライバルの意地", "チャンピオンのバトル",
  "カシオペアの作戦", "ひでんスパイスの香り", "ホウエンの大冒険", "コンテストの華",
  "ガラルの大応援", "フリージング・スロープ", "キタカミの仮面", "抹茶の香り",
  "竜の軍団", "鋼の輝き", "太陽の鱗粉", "プラズマ団の支配",
  // ポケモン人間キャラ batch 3 ranged skills (遠単7 + 遠全16).
  "サーナイトのサイコキネシス", "ミュウのサイコキネシス", "ミロカロスのハイドロポンプ",
  "ゼクロムのクロスサンダー", "ルカリオのはどうだん", "キラフロルのパワージェム",
  "ゲンガーのシャドーボール",
  "カロスのスポットライト", "ロイヤルマスクの挑戦", "ポケモン図鑑の記録", "デボンの石の雨",
  "水の芸術", "ロケット団の襲撃", "理想の調べ", "スカル団の乱入",
  "メガシンカの波動", "バウタウンの波", "格闘の型", "トップチャンピオンの号令",
  "ドラゴンの調べ", "地面の罠", "焼けた塔の怪談", "優等生の講義",
  // ポケモン人間キャラ batch 4 ranged skills (遠単7 + 遠全16).
  "ガブリアスのげきりん", "マホイップのデコレーション", "ムクホークのブレイブバード",
  "キングドラのハイドロポンプ", "ピジョットのつばめがえし", "ネイティオのサイコキネシス",
  "ボーマンダのりゅうせいぐん",
  "なまけのあくび", "カロスの研究発表", "スパイクタウンのライブ", "お茶会のマジカルシャイン",
  "チャンプルの定食", "竜の穴の試練", "コガネのミルク", "キキョウの風",
  "虫取り少年の網", "忍びの毒霧", "タンバの格闘道場", "あくの美学",
  "未来予知の瞳", "ホウエンの竜巻", "シンオウの研究ノート", "ホウエンのフィールドワーク",
  // ポケモン人間キャラ batch 5 ranged skills (遠単8 + 遠全16).
  "アギルダーのむしのさざめき", "ムシャーナのサイコキネシス", "ウインディのだいもんじ",
  "ライチュウの10まんボルト", "フーディンのサイコキネシス", "ラプラスのふぶき",
  "スワンナのエアスラッシュ", "ワタシラガのタネマシンガン",
  "イッシュの研究発表", "幼なじみの応援", "ミツルの決意", "流星の民の祈り",
  "チョウジの吹雪", "グレンタウンのクイズ", "クチバの電撃作戦", "タマムシの花の香り",
  "ヤマブキのサイコウェーブ", "セキチクの忍びの術", "セキエイの吹雪", "格闘王の修行",
  "フキヨセの追い風", "ライモンのスポットライト", "しまキングの試練", "ターフタウンの草原",
  // ポケモン人間キャラ batch 6 ranged skills (遠単5 + 遠全16).
  "ワンパチのスパーク", "アローラライチュウのほうでん", "マルヤクデのオーバーヒート",
  "ゲンガーのナイトヘッド", "ガラルヤドキングのサイコショック",
  "ダイマックスの研究発表", "英雄の伝説", "四天王の呪い", "送り火山の祈り",
  "アローラの海", "ギンガ団の号令", "マスター道場の試練", "ハウの元気",
  "エーテル財団の追憶", "ホクラニの星空", "エンジンの炎", "仮面の向こう側",
  "フェアリーの調べ", "紳士のエスパー", "かわいいの追求", "ガラル粒子の野望",
  // ポケモン人間キャラ batch 7 ranged skills (遠単6 + 遠全16).
  "ラプラスのれいとうビーム", "グレイシアのフリーズドライ", "ハラバリーのパラボラチャージ",
  "フラージェスのムーンフォース", "ストリンダーのオーバードライブ", "ミライドンのイナズマドライブ",
  "マクロコスモスの毒霧", "アドベンチャーツアー", "メレメレの大試練", "コニコシティの宝石店",
  "ポニ島の大試練", "サーシェスターの岩雪崩", "サーシェスターの吹雪", "コンゴウ団の結束",
  "シンジュ団の祈り", "アルタゾンの芸術", "イオノゾーンの配信", "パティスリーソープベリー",
  "魔法のメイクアップ", "MCオブRIPのラップバトル", "エリアゼロの時間機械", "エリアゼロの古代の力",
  // ポケモン人間キャラ batch 8 ranged skills (遠単9 + 遠全16).
  "ニャオニクスのサイコキネシス", "ブリガロンのタネばくだん", "フラージェスのエナジーボール",
  "シロデスナのシャドーボール", "ドデカバシのブレイブバード", "トゲキッスのエアスラッシュ",
  "モクローのはっぱカッター", "アブリボンのマジカルシャイン", "ゴチルゼルのサイコショック",
  "フタバタウンの疾風", "カロスの栄光", "ダンスチームの競演", "ポケビジョンの輝き",
  "図鑑完成への道", "紅蓮の湿地の恵み", "ポルトマリネードの競り", "バトル学の講義",
  "エーテルハウスの怪談", "ハノ・グランドリゾートの風", "ポピーのおやつタイム", "タロのクイズ大会",
  "イチョウ商会の商談", "ヒスイのポケモン図鑑", "海の民の村の絵画", "バトルキャッスルの優雅",
  // ポケモン人間キャラ batch 9 ranged skills (遠単11 + 遠全16).
  "ニンフィアのムーンフォース", "チルタリスのブレイブバード", "コータスのオーバーヒート",
  "ノズパスのパワージェム", "ロズレイドのマジカルリーフ", "レントラーのワイルドボルト",
  "ムウマージのシャドーボール", "ユキノオーのふぶき", "ブーバーンのだいもんじ",
  "キリンリキのサイコキネシス", "トゲピーのゆびをふる",
  "クノエシティのファッションショー", "ヒワマキシティの舞", "フエンタウンの湯けむり", "カナズミシティの授業",
  "クロガネシティの採掘", "ハクタイシティの森", "トバリシティの修行", "ナギサシティの灯り",
  "ヨスガシティのコンテスト", "キッサキシティの吹雪", "むしポケモンの行進", "大地の観察",
  "炎の情熱", "ミオシティの読書", "ワカバタウンの研究", "ホドモエシティの鉱山",
  // ポケモン人間キャラ batch 10 ranged skills (遠単5 + 遠全16).
  "ライボルトの10まんボルト", "キングドラのたつまき", "ドサイドンのがんせきほう",
  "ヒスイドレディアのリーフストーム", "ラブトロスのはるのあらし",
  "ムロタウンの波乗り", "シダケタウンの発電所", "ルネシティの水柱", "災いの予兆",
  "氷の宮殿", "ハウオリシティの試練", "コニコニシティの料理", "純白の凍土",
  "黒曜の原野", "疾風のステップ", "コンゴウ団の悪戯", "峠クイーンの舞",
  "シノビの暗躍", "ギアステーションの発車", "古の神話", "歴史の授業",
  // ポケモン人間キャラ batch 11 + 女神転生・ペルソナ batch 1
  // ranged skills (遠単8 + 遠全16).
  "ブリムオンのサイコキネシス", "テラパゴスのテラクラスター", "ジャローダのリーフストーム",
  "ブルンゲルのなみのり", "シャンデラのシャドーボール", "アルセーヌのエイガオン",
  "イザナギのジオダイン", "オルフェウスのアギダイン",
  "タイムの数学授業", "保健室の手当て", "甘いもの好きの秘密", "テラスタルの輝き",
  "裏番長の実力", "ライブハウスの熱狂", "大海原のうねり", "氷の映画スター",
  "ギャンブラーの勝負", "修行の型", "小説家の物語", "ライバルの闘志",
  "市長の威厳", "怪盗団の総攻撃", "稲羽の絆", "タナトスの呪縛",
  // 女神転生・ペルソナ batch 2 ranged skills (遠単16 + 遠全16).
  "ゾロのガルーラ", "キャプテン・キッドのジオダイン", "カルメンのアギダイン",
  "ゴエモンのブフダイン", "ヨハンナのフレイ", "ネクロノミコンのサイコキネシス",
  "ミラディのサイコウェーブ", "ロビンフッドのエイガオン", "ジライヤのガルーラ",
  "トモエのブフダイン", "コノハナサクヤヒメのアギダイン", "スクナヒコナのメギドラオン",
  "イオのガルーラ", "ヘルメスのアギダイン", "ペンテシレアのブフダイン",
  "ポリデュークスのジオダイン",
  "ゾロのマハガルーラ", "キャプテン・キッドのマハジオダイン", "カルメンのマハラギダイン",
  "ゴエモンのマハブフダイン", "ヨハンナのマハフレイ", "ネクロノミコンの呪いの波動",
  "ミラディの園芸の香り", "ロビンフッドのマハエイガオン", "ジライヤのマハガルーラ",
  "トモエのマハブフダイン", "コノハナサクヤヒメのマハラギダイン", "スクナヒコナのマハンマオン",
  "イオのマハガルーラ", "ヘルメスのマハラギダイン", "ペンテシレアのマハブフダイン",
  "ポリデュークスのマハジオダイン",
  // 女神転生・ペルソナ batch 3 ranged skills (遠単16 + 遠全16).
  "パラディオンのハマオン", "カストールのデスバウンド", "ルキアのガルーラ",
  "ネメシスのジオダイン", "アヌビスのエイガオン", "マガツイザナギのエイガオン",
  "ヒミコのメギドラオン", "タケミカヅチのジオダイン", "キントキドウジのブフダイン",
  "スラオシャのハマオン", "サンドリヨンのハマオン", "アザトースのエイガオン",
  "ミトラのアギダイン", "モートのエイガオン", "ツクヨミのエイガオン",
  "リリスのエイガオン",
  "パラディオンのマハンマオン", "カストールの大地の咆哮", "ルキアのマハガルーラ",
  "ネメシスのマハジオダイン", "アヌビスのマハエイガオン", "マガツイザナギのマハエイガオン",
  "ヒミコのマハンマオン", "タケミカヅチのマハジオダイン", "キントキドウジのマハブフダイン",
  "スラオシャのマハンマオン", "サンドリヨンのマハンマオン", "アザトースのマハエイガオン",
  "ミトラのマハラギダイン", "モートのマハエイガオン", "ツクヨミのマハエイガオン",
  "リリスのマハエイガオン",
  // 女神転生・ペルソナ batch 4 ranged skills (遠単16 + 遠全16).
  "オシリスのエイガオン", "ゼウスのジオダイン", "スサノオのガルーラ",
  "アマテラスのハマオン", "ミミックのエイガオン", "ヘスティアのアギダイン",
  "マモンのエイガオン", "レヴィアタンのブフダイン", "ゴウトのデスバウンド",
  "ヤタガラスのガルーラ", "アメノウズメのメギドラオン", "マソのブフダイン",
  "ニケのハマオン", "マイアのメギドラオン", "プシュケのハマオン",
  "ビシュヌのメギドラオン",
  "オシリスのマハエイガオン", "ゼウスのマハジオダイン", "スサノオのマハガルーラ",
  "アマテラスのマハンマオン", "ミミックのマハエイガオン", "ヘスティアのマハラギダイン",
  "マモンのマハエイガオン", "レヴィアタンのマハブフダイン", "ゴウトのマハジオダイン",
  "ヤタガラスのマハガルーラ", "アメノウズメのマハンマオン", "マソのマハブフダイン",
  "ニケのマハンマオン", "マイアのマハンマオン", "プシュケのマハンマオン",
  "ビシュヌのマハンマオン",
  // 女神転生・ペルソナ batch 5 ranged skills (遠単16 + 遠全16).
  "アポロのハマオン", "エロスのメギドラオン", "ヴェスタのブフダイン",
  "ブレスのエイガオン", "アイゼンミョウオウのジオダイン", "ラダマンティスのエイガオン",
  "ネヴァンのガルーラ", "メタトロンのハマオン", "ヨシツネのデスバウンド",
  "タナトスのエイガオン", "ルシファーのアギダイン", "メルカバーのハマオン",
  "アルテミスのブフダイン", "ピクシーのメギドラオン", "マサカドのガルーラ",
  "リバース・ヴォルカヌスのアギダイン",
  "アポロのマハンマオン", "エロスのマハンマオン", "ヴェスタのマハブフダイン",
  "ブレスのマハエイガオン", "アイゼンミョウオウのマハジオダイン", "ラダマンティスのマハエイガオン",
  "ネヴァンのマハガルーラ", "メタトロンのマハンマオン", "ヨシツネのマハジオダイン",
  "タナトスのマハエイガオン", "ルシファーのマハラギダイン", "メルカバーのマハンマオン",
  "アルテミスのマハブフダイン", "ピクシーのマハンマオン", "マサカドのマハガルーラ",
  "リバース・ヴォルカヌスのマハラギダイン",
  // メタファー：リファンタジオ batch 1 ranged skills (遠単16 + 遠全16).
  "シーカーの疾風斬", "マジシャンの妖精の火花", "ウォリアーの大剣薙ぎ",
  "ナイトの槍突き", "シーフの闇斬り", "マスクドダンサーの仮面の舞",
  "ベルセルクの豪斧", "ブロウラーの爆裂拳", "ガンナーの狙撃",
  "デストロイヤーの破壊剣", "死人使いの呪いの爪", "アカデメイアの真理の剣",
  "サマナーの竜神の息吹", "参謀の冷徹な一撃", "代行者の虚勢の斬撃",
  "サントレスの祈りの光",
  "シーカーの閃光乱舞", "マジシャンの幻惑の粉", "ウォリアーの旋風大剣",
  "ナイトの毒槍乱舞", "シーフの幻影手裏剣", "マスクドダンサーの子守唄",
  "ベルセルクの恐怖の咆哮", "ブロウラーの灼熱連打", "ガンナーの電撃銃弾",
  "デストロイヤーの恐怖の号令", "死人使いの死者の行進", "アカデメイアの封印の書",
  "サマナーの氷結召喚", "参謀の麻痺の策", "代行者の呪いの号令",
  "サントレスの混乱の説教",
  // メタファー：リファンタジオ batch 2 ranged skills (遠単16 + 遠全16).
  "聖女の聖なる裁き", "番犬の猛烈な噛みつき", "詐欺師の騙しの短剣",
  "衛兵隊長の正義の剣", "宿の女主人の心尽くしの一撃", "教皇の神罰の杖",
  "剣術指南の嘲りの斬撃", "癒し手の清らかな光", "異教の長の祈りの杖",
  "僧兵隊長の鉄拳", "美の候補者の魅惑の微笑み", "享楽の候補者の酔いどれの一撃",
  "軍事独裁の候補者の鉄槌", "工房の娘の鎧戦車砲", "解体屋の爆破槌",
  "自由主義者の正義の拳",
  "聖女の死の呪い", "番犬の唸り声", "詐欺師の幻の言葉",
  "衛兵隊長の封印の号令", "宿の女主人の子守唄", "教皇の恐怖の説教",
  "剣術指南の幻惑の舞", "癒し手の鎮静の冷気", "異教の長の古の呪い",
  "僧兵隊長の威圧の号令", "美の候補者の幻の美貌", "享楽の候補者の燃える宴",
  "軍事独裁の候補者の毒の戦術", "工房の娘の冷却弾", "解体屋の衝撃爆破",
  "自由主義者の惑わせの演説",
  // 星のカービィ第1弾 ranged skills (遠単16 + 遠全16).
  "大王のハンマー乱打", "仮面の騎士のギャラクシア斬り", "槍のワドルディのスピア乱舞",
  "プププの住民ののんびり体当たり", "道化の魔法使いのマルク砲", "虚言の魔術師のマスタークラウンの光",
  "蜘蛛の魔法使いの操り糸", "フロラルドの女王のフローラルファイア", "社長秘書の電撃オーダー",
  "絵描きの少女の画筆乱舞", "リップルスターの妖精のリボンクリスタル", "舌の長い相棒の舌ペロ攻撃",
  "新世界の仲間のワープアタック", "ビースト軍団の王の獅子の爪", "空の暴れん坊の雷雲落とし",
  "鏡の騎士のダークギャラクシア斬り",
  "大王の混乱ハンマー", "仮面の騎士の封印の衝撃波", "槍のワドルディの麻痺の槍投げ",
  "プププの住民のうとうとパラソル", "道化の魔法使いの呪いのブラックホール", "虚言の魔術師の幻のローア",
  "蜘蛛の魔法使いの恐怖の蜘蛛の巣", "フロラルドの女王の燃える美貌", "社長秘書の麻痺のハルトマン光線",
  "絵描きの少女の幻の絵画", "リップルスターの妖精の凍結の羽ばたき", "舌の長い相棒の呪いのダークレーザー",
  "新世界の仲間の恐怖のワープホール", "ビースト軍団の王の凍てつく咆哮", "空の暴れん坊の混乱の稲妻",
  "鏡の騎士の毒の鏡像斬り",
  // 星のカービィ第2弾 ranged skills (遠単16 + 遠全16).
  "森の大樹のりんご落とし", "白き翼の巨鳥の鋼の翼", "盗賊団の団長のトリプルスター",
  "氷華の三魔官のフランキスカ斬り", "業火の三魔官のフランベルジュ斬り", "雷牙の三魔官のパルチザン突き",
  "魔神官の破壊の杖", "破神の巨神の一撃", "極楽の夢見鳥の審判の剣",
  "銀河最強の戦士のレボリューションソード", "冥蝶の騎士の黒き大剣", "ダークマターの親玉の血の弾丸",
  "堕ちた天使の涙の弾丸", "暗黒物質の闇の剣", "七つの力の化身の七変化",
  "悪夢の魔法使いの星の魔法弾",
  "森の大樹の眠りのりんご", "白き翼の巨鳥の凍える突風", "盗賊団の団長の混乱の爆弾",
  "氷華の三魔官の凍てつく氷結", "業火の三魔官の燃える業火", "雷牙の三魔官の麻痺の雷",
  "魔神官の呪いの儀式", "破神の呪いの波動", "極楽の夢見鳥の幻の鱗粉",
  "銀河最強の戦士の封印の衝撃波", "冥蝶の騎士の毒の鱗粉", "ダークマターの親玉の恐怖の眼差し",
  "堕ちた天使の恐怖の笑顔", "暗黒物質の麻痺の暗黒弾", "七つの力の化身の混乱の変身",
  "悪夢の魔法使いの幻の悪夢",
  // マリオ第1弾 ranged skills (遠単16 + 遠全16).
  "サラサランドの姫のフラワーストライク", "星の見守り人のスターワンド", "キノピオのアイドルのキノコダンス",
  "クッパの息子のマジックブラシ", "クッパの側近の魔法使いの魔法の杖", "最初の敵の頭突き",
  "クッパ軍団の兵士のコウラアタック", "土管の食虫植物の噛みつき", "照れ屋のお化けの背後からの接近",
  "テレサたちの王の王冠の一撃", "仮面のシャイガイの仮面アタック", "雲を操るカメのパイポ投げ",
  "ハンマーを投げる双子のハンマー投げ", "砦のボスの腕の振り回し", "クッパ軍のくノ一の手裏剣投げ",
  "タマゴを吐くピンクの恐竜のタマゴ発射",
  "サラサランドの姫の花の眠り", "星の見守り人の星の封印", "キノピオのアイドルの混乱のダンス",
  "クッパの息子のマジックブラシの炎", "クッパの側近の魔法使いの呪いの魔法", "最初の敵の毒の胞子",
  "クッパ軍団の兵士の麻痺のコウラ", "土管の食虫植物の混乱の花粉", "照れ屋のお化けの恐怖の笑い声",
  "テレサたちの王の王の呪い", "仮面のシャイガイの幻の仮面", "雲を操るカメの麻痺のパイポ",
  "ハンマーを投げる双子の凍えるハンマー", "砦のボスの恐怖の突進", "クッパ軍のくノ一の幻の分身",
  "タマゴを吐くピンクの恐竜の凍えるタマゴ",
  // マリオ第2弾 ranged skills (遠単16 + 遠全16).
  "ルイージのライバルのワルイージスマッシュ", "ドンキーコングの相棒のピーナッツ・ポップガン", "キノピオ探検隊の隊長のつるはしアタック",
  "ニュードンクシティの市長のジャンプアップソング", "爆発する爆弾兵の自爆突進", "トゲ付きの赤甲羅のトゲアタック",
  "弾丸の敵の弾丸突進", "巨大な食虫植物の大きな噛みつき", "しつこいイカのインク弾",
  "鎖につながれた犬の鉄球の噛みつき", "石のお化けの押し潰し", "硬い甲羅のカメの甲羅アタック",
  "水中の魚の体当たり", "花のイモムシの体当たり", "ブロックを投げるメットのブロック投げ",
  "穴掘りのモグラの石投げ",
  "ルイージのライバルのいたずらの罠", "ドンキーコングの相棒の恐怖のバレル", "キノピオ探検隊の隊長の幻のライト",
  "ニュードンクシティの市長の眠りの歌声", "爆発する爆弾兵の爆発の火花", "トゲ付きの赤甲羅の麻痺のトゲ",
  "弾丸の敵の凍える弾丸", "巨大な食虫植物の毒の花粉", "しつこいイカのインクの封印",
  "鎖につながれた犬の恐怖の噛みつき", "石のお化けの呪いの落下", "硬い甲羅のカメの混乱の甲羅",
  "水中の魚の麻痺の跳ね", "花のイモムシの幻の花粉", "ブロックを投げるメットの凍えるブロック",
  "穴掘りのモグラの呪いの石つぶて",
  // モンスターハンター第1弾 ranged skills (遠単16 + 遠全16).
  "火竜の王の火球", "雌火竜の女王のサマーソルト", "轟竜の怒りの突進",
  "雷狼竜の帯電爪撃", "迅竜の棘尾回転", "海竜の電撃ブレス",
  "恐暴竜の丸かじり", "砕竜の粘菌パンチ", "黒蝕竜の狂竜波",
  "千刃竜の刃鱗乱舞", "斬竜の爆発斬り", "泡狐竜の泡の舞",
  "嵐龍の大嵐", "鋼龍の暴風ブレス", "炎王龍の粉塵爆発",
  "幻獣の落雷",
  "火竜の王の爆炎ブレス", "雌火竜の女王の毒ブレス", "轟竜の咆哮",
  "雷狼竜の雷撃", "迅竜の隠密奇襲", "海竜の帯電",
  "恐暴竜の龍属性ブレス", "砕竜の粘菌爆発", "黒蝕竜の狂竜ウイルス",
  "千刃竜の刃鱗の嵐", "斬竜の爆発尾撃", "泡狐竜の眠りの泡",
  "嵐龍の幻の嵐", "鋼龍の凍てつく竜巻", "炎王龍の爆塵の封印",
  "幻獣の雷霆",
  // モンスターハンター第2弾 ranged skills (遠単16 + 遠全16).
  "滅尽龍の棘の乱撃", "黒龍の劫火", "煌黒龍の属性変化斬",
  "金獅子の金色の拳", "角竜の角の突進", "怪鳥の火炎ブレス",
  "毒怪鳥の毒液ブレス", "奇怪竜の放電", "岩竜の岩の体当たり",
  "鎧竜の熱線", "霞龍の霧の奇襲", "炎妃龍の熱風",
  "天廻龍の狂竜の光", "天彗龍の彗星突撃", "怨虎竜の鬼火斬り",
  "爵銀龍の血の爪",
  "滅尽龍の滅尽の棘雨", "黒龍の黒炎ブレス", "煌黒龍の氷の審判",
  "金獅子の雷光咆哮", "角竜の砂漠の咆哮", "怪鳥の耳をつんざく鳴き声",
  "毒怪鳥の毒の閃光", "奇怪竜の帯電の霧", "岩竜の岩の封圧",
  "鎧竜の灼熱の熱線", "霞龍の眠りの霧", "炎妃龍の陽炎の舞",
  "天廻龍の狂竜の鱗粉", "天彗龍の彗星の衝撃", "怨虎竜の鬼火の爆裂",
  "爵銀龍の精気吸収",
  // ウィッチャー第1弾 ranged skills (遠単16 + 遠全16).
  "白狼の銀の剣舞", "燕の時空斬り", "紫の魔女の混沌の魔法",
  "丘の魔女の火の矢", "狼の師匠の老練な一太刀", "毒舌の狼のアードの衝撃",
  "傷跡の狼の重い斬撃", "吟遊詩人の華麗な短剣", "高等吸血鬼の血の爪",
  "王殺しの毒の短剣", "赤い鳶の必中の矢", "フクロウの魔女の氷の爪",
  "白炎の皇帝の黒き号令", "マハカムのドワーフのシヒルの斬撃", "カロネッタの狼の嵐",
  "裏切りの魔術師の杖の一撃",
  "白狼の狼の遠吠え", "燕の古き血脈の閃き", "紫の魔女のライラックの呪い",
  "丘の魔女の燃える薬瓶", "狼の師匠の印の封印", "毒舌の狼の痺れる罵倒",
  "傷跡の狼の北風の爆弾", "吟遊詩人の惑わしの歌声", "高等吸血鬼の眠りの眼差し",
  "王殺しの蛇の毒霧", "赤い鳶の痺れる矢の雨", "フクロウの魔女の幻の羽ばたき",
  "白炎の皇帝の恐怖の白炎", "マハカムのドワーフの酔いどれの罵声", "カロネッタの子守唄",
  "裏切りの魔術師の毒の実験",
  // まめきちまめこ ranged skills.
  "ペット自慢", "おもちゃの雨", "水筒シャワー",
  // MOTHER batch ranged skills
  "PKビーム", "PKフリーズ", "エアガン", "子守歌", "マジカントの光", "発明の銃",
  "スターマンの光線", "理解できない攻撃", "PKフラッシュ", "PKフリーズΩ", "ボトルロケット",
  "ブルースの演奏", "権力の圧迫", "PKサンダーの裁き", "悪臭ブレス", "応援の声",
  "校長の説教", "PKラブ", "PKファイヤー", "壁ホッチキス", "電気ショック", "マジプシーの光",
  "大地の歌", "PSIの導き", "火山の炎", "雪山の冷気", "島の波動", "ブタマスクの銃",
  "闇の咆哮", "発明のビーム", "ゾンビペーパー", "自慢の発明",
  // ソウルシリーズ batch ranged skills
  "獣の跳びかかり", "毒の吐息", "目玉の呪い", "魔女の分身", "巨大蛇の召喚", "隕石の神秘",
  "体液の雨", "霊体剣の雨", "殉教者の急降下", "頭の神秘光線", "星界の光", "神秘の光弾",
  "星の爆発", "悪夢の逃走", "暗闇の帳", "初代狩人の銃撃", "月の触手", "獣の跳躍",
  "聖剣の光波", "隕石の雨", "失敗作の光線", "血炎の刃", "溶岩の噴出", "遺子の叫び",
  "輸血液の投げ", "上位者の囁き", "医療者の血酒", "火炎瓶の助言", "病人の叫び", "鎮静剤の投げ",
  "老婆の叫び", "赤いブローチの祈り", "少女の歌", "白いリボンの祈り", "姉の呼び声", "狩人狩りの銃撃",
  "元相棒の銃撃", "血族狩りの銃", "娼婦の血酒", "匂いたつ血の酒", "偏屈な罵声", "姿なきオドンの祈り",
  "避難民の号令", "狂人の智慧", "ガトリング砲の掃射", "獣を守る決意", "聖女の嫉妬", "獣への変貌",
  "淀みのカレル", "弟の奇襲", "上位者の叡智", "目を恐れよ", "ビルゲンワースの智慧", "血の赤子の願い",
  "流血鴉の銃撃", "灯りの運搬", "使者の群れ", "女王の幻影", "トゥメルの呪い", "弓刀の矢",
  "シモンの弓刀", "血文字の鐘", "刺客の奇襲", "流浪の銃撃", "脳液の願い", "落下の棍棒",
  "牛頭の突進", "亡者犬の連携", "ガーゴイルの火炎", "月光の魔法弾", "月光の光線", "大口の体当たり",
  "魔法の爆発", "はぐれの棍棒", "溶岩の吐息", "鉄人の掴み投げ", "大狼の突進", "瘴気の波動",
  "墓王の剣", "深淵の掴み", "結晶ブレス", "白竜の触手", "仮面の火球", "分身の火球",
  "混沌の業火", "賢者の爆発魔法", "百足の火球", "溶岩波", "魔法の矢の雨", "暗月の光",
  "半竜の冷気", "雷槍投げ", "処刑の体当たり", "薪の王の連撃", "電撃の突進", "闇の咆哮",
  "闇の火炎ブレス", "黒竜の急降下", "深淵の弾幕", "地中からの手", "騎士の遺言", "沈黙の守り",
  "裏切りの銃撃", "太陽万歳", "玉葱兜の号令", "王女の光", "王器の授与", "火継ぎの導き",
  "闇霊の導き", "武器の変質", "大帽子の魔術", "魔術の嵐", "巨人の踏み潰し", "呪縛の突進",
  "竜の薙ぎ払い", "老竜狩りの突進", "船上の水辺", "衛兵の連携", "鐘守の火炎", "罪人の炎",
  "馬車の疾走", "骸骨の召喚", "貪りの転がり", "毒沼の霧", "熔鉄の範囲", "古王の火炎ブレス",
  "蠍の魔法弾", "闇魔法の弾幕", "信者たちの祈り", "蜘蛛の子召喚", "ネズミの大群", "腐れの毒",
  "子ネズミの群れ", "護り竜の火炎", "古竜の火炎ブレス", "古竜の足踏み", "巨人王の火球", "双竜の弓",
  "鏡の闇霊", "唄う水弾", "王の盾の闇波動", "亡者王の号令", "深淵の闇弾幕", "闇潜みの分裂",
  "玉座の守りの号令", "呪いの霧", "原罪の火波動", "原罪の根", "汚れた女王の召喚", "汚れた女王の呪い",
  "毒竜のブレス", "毒竜の爪", "盗掘者の弓", "三人組の連携", "煙の直剣", "侍騎士の連撃",
  "青炎の魔法", "白虎の氷ブレス", "白虎の突進", "白王の炎", "双虎の氷ブレス", "双虎の連携",
  "巡礼の導き", "呪いの片鱗", "月光騎士の号令", "ペイトの罠", "放浪の奇襲", "墓守の杖",
  "死の秘密", "闇の穴の導き", "巡礼者の闇", "宮廷の魔術", "闇霊の襲撃", "白い巫女の歌",
  "白王の増援", "闇の腕", "冷たい谷のブレス", "呪いの卵", "結晶の魔法弾", "結晶の分身",
  "主教の赤い光", "主教たちの呪い", "狼血の炎剣", "覇王の霧", "老デーモンの爆発", "法王の幻影",
  "闇の矢の雨", "巨人の炎", "踊り子の回転斬り", "蝶の援護射撃", "竜王の氷ブレス", "英雄の蹴り",
  "双王子の魔法", "古竜の炎ブレス", "古竜の落下", "嵐の王の雷雲", "化身の魔術", "墓守の大狼の突進",
  "闇炎の大鎌", "王子の隕石", "法官の奇跡", "闇喰らいのブレス", "ミディールのレーザー", "闇の弾幕",
  "火の無い灰の導き", "竜の石の咆哮", "薪の王の錬成", "小さな王の号令", "踊り子への鍵", "闇朧の呪い",
  "亡者の王の導き", "玉葱騎士の号令", "エルドリッチへの追跡", "祖父への追跡", "オーベックの魔術", "弟子の魔術の嵐",
  "不屈の鞭", "霊馬の二段ジャンプ", "血の誓い", "松明の火", "亜人の縫い目", "輝石の魔術",
  "原輝石の光", "血の指狩り", "壺投げ", "ならず者の鞭", "半狼の咆哮", "砦奪還の号令",
  "死に生きる者狩り", "盲目の祈り", "父への手紙", "城主の号令", "遺灰の調霊", "戦灰の販売",
  "裏道の案内", "死の呪痕の魔術", "鷹のタカ", "全知の魔術", "全知の祈祷", "聖職者の説教",
  "貴公子の号令", "王を殺す武器", "王のしもべの奇襲", "忌み呪いの拡散", "追憶の交換", "狂い火の祈り",
  "三本指の導き", "トープスの障壁", "落ちこぼれの魔術", "壺村の見守り", "亀の説法", "火山館の招き",
  "エビ茹での湯気", "聖樹の符節", "しろがねの秘密", "しろがねの大弓", "狼ロボの突進", "軍師の助言",
  "人形作りの魔術", "魔術教授の傀儡", "地下の商売", "賢者の腐敗", "腐敗治療の導き", "腐敗の片鱗",
  "ラダーン祭りの号令", "獣の司祭の咆哮", "黄金律の完全化", "金仮面の説法", "褪せ人狩りの依頼", "狂い火の囁き",
  "狂い火の誘い", "月の王女の魔術", "エルデンリングの宿主", "聖樹の光", "永遠の幼子の祈り", "死王子の根",
  "死の根の拡散", "鈴玉の商売", "竜頭の火炎ブレス", "満月の魔術", "学徒の召喚", "星砕きの隕石",
  "火の渦", "呪血の槍", "血の儀式ニヒル", "緋の腐敗の蝶", "聖なる衝撃波", "星雲の弾幕",
  "火の粉の爆発", "黒き剣の回転斬り", "竜王の雷槍", "時を歪める雲", "霊の回復", "落とし子の隕石",
  "死の雷の槍", "死の霧", "ホーラ・ルーの地割れ", "呪いの短刀", "混種の咆哮", "赤狼の噛みつき",
  "聖樹の魔術矢", "聖樹の大鎌", "親衛騎士の魔術弓", "親衛騎士の鎌", "神肌の刺突", "忌み子の呪血",
  "銀の雫の波", "霊気の回復", "暗黒の隕石", "重力の突進", "凍雷の槍", "竜人兵の斧槍",
  "鉄茨の鞭", "嵐の旋風", "溶岩ブレス", "輝石ブレス", "輝石竜の爪", "金針の魔術",
  "赤獅子の号令", "角人の復讐", "血の長弓", "老兵の曲剣", "キノコの投げ", "毒の秘薬",
  "毒霧の魔術", "トリーナの秘薬", "竜狩りの大弓", "竜への憎悪", "竜の力の授与", "落葉の旋風",
  "大司祭の輝石魔術", "ユビムシの産卵", "夜の魔術", "夜の旋風", "火の玉", "メスメルの呪い",
  "倉庫の鍵", "三属性の息", "双月の魔術", "金塊吐き", "蛇の群れ", "蕾の腐敗の蝶",
  "聖なる光の柱", "腐敗の馬の突進", "影樹の光線", "影樹の棘の鞭", "宿将の重力突進", "狂い火の爆発",
  "指の光線", "重力の球", "暴竜のブレス", "暴竜の翼", "古竜の雷槍", "古竜の雷雲",
  "雷の斬撃", "孤牢の弩", "血の斬撃", "踊り子の炎旋風", "呪いの炎",
  // ピクミン batch ranged skills
  "ピクミンの大行進", "食虫植物の罠", "ホコタテ運送の号令", "エンジニアの放電", "植物学者の鞭", "キャプテンの号令",
  "オペレーターの通信波", "整備のスパナ投げ", "発明品の爆発", "シザイの電撃", "ダンドリの連撃", "2万時間の飛行",
  "オッチンの運搬", "モスの疾走", "葉っぱの試練", "仙人の葉嵐", "赤の突撃", "青の水流",
  "電気の体当たり", "黄の高投げ", "白の疾走", "岩の破砕", "羽の急降下", "羽の運搬飛行",
  "氷の体当たり", "氷の吹雪", "ヒカリの体当たり", "フラッシュバースト", "ベビーチャッピーの群れ", "皇帝の咆哮",
  "ヘビガラスの急襲", "赤の急襲", "ヨロヒグモの群れ", "暴走の脚", "お宝の投げつけ", "四属性の嵐",
  "毛の嵐", "はげ頭の回転", "パンモドキの群れ", "岩の発射", "レーザーの掃射", "岩の連射",
  "雪の連射", "胞子の散布", "キノコ化の胞子", "瘴気の霧", "水の波紋", "マムタの植え付け",
  "触手のなめ回し", "触手の嵐", "ゴロムシの転がり", "水の亡霊の波", "コウモリの羽ばたき", "砂の吐き出し",
  "砂嵐の吐息", "ハチの指揮", "ハチの大群", "沼の波", "金色の波動", "鎧の体当たり",
  "石灰の粉塵", "目玉の睨み", "金塊の輝き", "五形態の咆哮", "凶暴の水流",
  // テイルズ batch ranged skills
  "次元斬",
  "王家の狙撃",
  "風の狩り弓",
  "アクアエッジ",
  "絶対零度",
  "チャクラム投げ",
  "サンダーブレード",
  "インディグネイション",
  "ジャッジメント",
  "聖なる光弾",
  "潮騒の光弾",
  "輝石の弾",
  "グランドクロス",
  "エクスプロード",
  "弓の狙撃",
  "愛の狩人",
  "投げナイフ",
  "傭兵の銃撃",
  "紙の術",
  "アクアサーペント",
  "荊の銃撃",
  "呪いの狙撃",
  "古の魔術弾",
  "旋風の魔術",
  "飛炎の斬撃",
  "アクアレーザー",
  "臥竜空破",
  "連射の矢",
  "サイクロン",
  "タイダルウェイブ",
  "四大精霊の召喚",
  "突風の杖撃",
  "狙撃の矢",
  // 龍が如く＋ジャッジアイズ batch ranged skills
  "場外ホームラン",
  "会長の号令弾",
  "風間の狙撃",
  "ラーメンの湯気弾",
  "威圧の睨み弾",
  "買収の口撃",
  "恐怖の笑い弾",
  "影縫いの投げナイフ",
  "証拠の突き付け",
  "異議ありの反論",
  "ドローンの急襲",
  // サイレントヒル batch ranged skills
  "ハンドガンの狙撃",
  "警官の拳銃",
  "幻の誘い",
  "いたずらの石投げ",
  "リボルバーの乱射",
  "説教の幻惑",
  "鉄パイプの投擲",
  "地下鉄の幻惑",
  "スクープの閃光",
  "聖母への祈りの刃",
  "ショットガンの狙撃",
  "ライフルの狙撃",
  "保安官の拳銃",
  "副保安官のショットガン",
  "女看守の拳銃",
  "郵便物の投擲",
  "ラジオDJの声",
  "DJの扇動トーク",
  "裏取引の銃撃",
  "罪の亡霊",
  "彼岸花の投擲",
  "噂話の種まき",
  "狐面の幻術",
  "結婚の強要",
  "懐中電灯の光",
  "父の銃撃",
  "投石の狙撃",
  "スクラップの投擲",
  "刑務官の銃撃",
  "猟銃の狙撃",
  "老探偵の銃撃",
  "管理人の投石",
  "精神病院の幻惑",
  "弟の呼び声",
  "無邪気な呼び声",
  "薬物の投与",
  "教団の扇動",
  "世話焼きの説教",
  "母の叱責",
  "便所の呪いの手紙",
  "炎の儀式",
  "業火の世界",
  "燃える階段の炎",
  "教団の炎",
  "腐敗の吐息",
  "火災の残り火",
  "孤児院の水責め",
  "錆の世界の重圧",
  // ドラえもん（残り） batch ranged skills
  "自慢のラジコン弾",
  "バイオリンの音波",
  "漫画原稿の投擲",
  "未来の光線銃",
  "テスト0点の説教",
  "チョークの連射",
  "ラジコンの突撃",
  "落雷の電撃",
  "野球ボールの速球",
  "噂の拡散弾",
  "ミニ空気砲",
  "空気ガンの早撃ち",
  "魔法のランプ弾",
  "吹雪のブレス",
  "無回転シュート",
  "パスタの投擲",
  "鉄人兵団の光線",
  "ジャイアンリサイタル",
  // ちびまる子ちゃん batch ranged skills
  "母の説教",
  "俳句の言霊",
  "薔薇の投擲",
  "黒板消しの投擲",
  "陰口の呪い",
  "噂話の拡散",
  "笑いの渦",
  "ドライブシュート",
  "小鳥の突撃",
  "恋の幻視",
  "怪談の朗読",
  "高笑いの威圧",
  "チョークの投擲",
  "歌声の衝撃波",
  "悪戯の罠弾",
  "暗記の連射弾",
  "テレビの電波弾",
  "雪玉の投擲",
  "シュートの弾丸",
  // サザエさん batch ranged skills
  "えぇーっ！？の驚き",
  "宿題そっちのけ弾",
  "説教の威圧",
  "大漁の網投げ",
  "恋の猛アタック",
  "野球ボールの投擲",
  "壁の落書き弾",
  "独特な発言の衝撃",
  "締切前の悲鳴",
  "残業の愚痴ブレス",
  "値切り交渉の口撃",
  // 鋼の錬金術師 batch ranged skills
  "大地の錬成",
  "土の檻",
  "発火の指鳴らし",
  "炎の渦",
  "鷹の眼の狙撃",
  "援護の連射",
  "石柱の錬成",
  "投げナイフ",
  "家族写真の自慢",
  "煙幕の奇襲",
  "完全記憶の再現",
  "賢者の石の光",
  "大地の怒り",
  "筋肉の威圧",
  "義肢の投擲",
  "賢者の錬成",
  "魂の共鳴",
  "偽りの微笑み",
  "誘惑の囁き",
  "偽りの扉",
  "大総統の威圧",
  "影の触手",
  "影の蹂躙",
  "錬丹術の苦無",
  "気の探知",
  "神の錬成",
  "命の吸収",
  "掌の爆発",
  "爆炎の連鎖",
  "狂気の囁き",
  "狂笑の威圧",
  "偽りの奇跡",
  "扇動の説教",
  "土下座の懇願",
  "屋根の跳躍",
  "明るい声援",
  "獅子の咆哮",
  "長い舌の一撃",
  "粘液の拘束",
  "老将の采配",
  // ダンまち batch ranged skills
  "ファイアボルト",
  "神威の閃光",
  "小人族の弓",
  "灰色の魔法",
  "ウィル・オ・ウィスプ",
  "フツノミタマ",
  "九重の術",
  "炎神の砲撃",
  "トリックスターの悪戯",
  "悪戯の連鎖",
  "氷結の魔法",
  "ククリの投擲",
  "狼の咆哮",
  "予知の光",
  "飛行の奇襲",
  "神速の伝令",
  "太陽の矢",
  "太陽神の威圧",
  "魅了の魔眼",
  "愛の吸収",
  "黒猫の奇襲",
  "毒舌の挑発",
  "酒場の威圧",
  "仲間への咆哮",
  "月桂樹の弓",
  "俊足の奇襲",
  // とんでもスキルで異世界放浪飯 batch ranged skills
  "スイの水鉄砲",
  "ピクシードラゴンの息吹",
  "ちび竜の旋風",
  "風神の裁き",
  "プリンの甘い誘惑",
  "美酒の酔いしれ",
  "清流の水柱",
  "創造の光",
  "溶鉱炉の炎",
  "戦場の咆哮",
  "討伐依頼の号令",
  "空からの奇襲",
  "炎の咆哮",
  "群れの奇襲",
  "盗みの手際",
  "迷宮の咆哮",
  "墨の煙幕",
  "蛇尾の毒牙",
  "天空の急襲",
  "石化の視線",
  "死の視線",
  "大空の舞",
  "毒針の一刺し",
  "群狼の遠吠え",
  "金貨の誘惑",
  "炎竜のブレス",
  "蜂群の襲撃",
  "配下への号令",
  // このすば batch ranged skills
  "幸運の盗み",
  "王家の号令",
  "死の宣告",
  "毒霧の拡散",
  "対魔法砲撃",
  "邪神の炎",
  "分身体の奇襲",
  "カースドクリスタル",
  "竜騎士の槍投げ",
  "ウィンドブレード",
  "検察の尋問",
  "証拠の凍結",
  "王宮の水魔法",
  "爆裂への憧れ",
  "アクシズ教の布教",
  "弓の連射",
  "罠師の仕掛け",
  "金権の買収",
  "盾役の挑発",
  "精霊の悪戯",
  "王城の号令",
  // SSSS.GRIDMAN batch ranged skills
  "ジャンクパソコンの電撃",
  "怪獣の創造",
  "神のいたずら",
  "インスタンス・ドミネーション",
  "絶望の拡散",
  "模倣の吸収",
  "居合の閃光",
  "マックスキャノン",
  "ドリルミサイル",
  "ジェットダッシュ",
  "熱線ブレス",
  "地震の波動",
  "ダイナバスター",
  "合体竜王の咆哮",
  "黄金のブレス",
  "サーキュラー斬",
  "バイト代の意地",
  "水の指輪の力",
  "就活の威圧",
  "ゴルドバーン召喚",
  "五千年の約束",
  "思想の扇動",
  "暴走の火球",
  "虚無の囁き",
  "世界の終わりの視線",
  "虚ろな視線",
  // 都市伝説解体センター batch ranged skills
  "念視の眼差し",
  "解体の推理",
  "華麗な身のこなし",
  "ぽぽぽの笑い声",
  "呪いの言霊",
  "異界のホーム",
  "終電の闇",
  "呪箱の呪い",
  "夢の電車",
  "猿の悪夢",
  "私キレイ？",
  "メリーさんの電話",
  "後ろからの囁き",
  "くねくねの視線",
  "白い影の揺らぎ",
  "警察の包囲網",
  "婆の金切り声",
  "赤い呪縛",
  "血の霧",
  "個室のノック",
  "異界の扉",
  "影の吸収",
  // 8番出口 batch ranged skills
  "すれ違いの凝視",
  "猛ダッシュの追走",
  "出口の光",
  "ループの波動",
  "ポスターの微笑み",
  "笑いの拡散",
  "赤光の点滅",
  "赤い閃光",
  "開かずの扉",
  "天井からの凝視",
  "タイルの波動",
  "赤水の奔流",
  "赤い浸水",
  "文字の反転",
  "通気口の視線",
  "風穴の悲鳴",
  "カメラの閃光",
  "監視の電波",
  "顔の吸収",
  "つり革の雨",
  // 未来日記 batch ranged skills
  "ダーツ投げ",
  "日記の先読み",
  "雪輝への執着",
  "血の追跡",
  "拳銃の狙撃",
  "捜査の包囲網",
  "千里眼の呪縛",
  "男気の挑発",
  "逃亡の煙幕",
  "飼育の鞭打ち",
  "ウォッチャーの眼光",
  "正義の宣告",
  "探偵の推理",
  "真実の摘発",
  "時空の裁き",
  "因果の波動",
  "神の悪戯",
  // 転スラ batch ranged skills
  "渦槍・水流破",
  "影縫いの糸",
  "終末の黒炎",
  "悪魔の吸収",
  "仮面の炎弾",
  "崩壊の光弾",
  "迷宮の悪戯",
  "原初の劫火",
  "光子の斬撃",
  "白氷の吐息",
  "灼熱の吐息",
  "血の吸収",
  "混沌の策謀",
  "傀儡の糸",
  "獣王の咆哮弾",
  "疾風の羽根",
  "森の精霊撃",
  "不死の呪詛",
  "魔女の呪縛",
  "心臓の鼓動",
  // 転スラ singles' ranged skills
  "黒稲妻",
  "糸縛り",
  "黒雷嵐",
  "牙狼の遠吠え",
  // カイジ batch ranged skills
  "圧倒的閃き",
  "甘い言葉の罠",
  "帝愛の裁き",
  "金の波動",
  "ワンポーカーの読み",
  "取り立ての脅し",
  "チンチロの采配",
  "沼の遠隔操作",
  "17歩の罠",
  "麻雀の読み合い",
  "帝愛の監視",
  "希望の鉄骨渡り",
  "保身の言い訳",
  "泣き落としの懇願",
  "すり替えの手際",
  "鉄骨の勇気",
  "沼攻略の采配",
  "Eカードの読み",
  "星の吸収",
  "監視の眼差し",
  "集団の威圧",
  "鉄球の迷宮",
  "連携の奇襲",
  "冷静な監視",
  // 銀魂 batch ranged skills
  "ツッコミの連打",
  "傘の連射",
  "ヅラの爆弾投げ",
  "煙管の煙幕",
  "苦無の連投",
  "太夫の苦無",
  "発明の雷撃",
  "歴戦の吸収",
  "三味線の音撃",
  "手裏剣の連投",
  "忍びの煙幕",
  "不死の裁き",
  "真選組の号令",
  "商船の砲撃",
  "絶望の波動",
  "吉原の威圧",
  "携帯の威圧",
  "破天荒の号令",
  "音楽の威圧",
  "弾丸の嵐",
  // どうぶつの森 batch ranged skills
  "島づくりの号令",
  "夜更かしの眼差し",
  "流星の観測",
  "いんちき商法の煙幕",
  "釣り竿のキャスト",
  "ムシの群れの襲撃",
  "おねがいの煙幕",
  "リセット監視の威圧",
  "運命の煙幕",
  "品定めの威圧",
  "炎の鍛冶撃",
  "郵便の急配撃",
  "ポップスターの遠吠え",
  // セーラームーン batch ranged skills
  "ムーン・ティアラ・アクション",
  // ダイの大冒険 batch ranged skills
  "メラゾーマの極み",
  "バギクロスの極み",
  "占いの水晶撃",
  "投げ売りの石弾",
  "鍛冶場の炎弾",
  "クイーンの光弾",
  "シャハルの鏡の反射",
  "王の威圧",
  "愛の光弾",
  "魔導の炎弾",
  "賢者の光弾",
  "ヒャダイン",
  "イオラ",
  "ピロロの悪戯弾",
  "冥竜のブレス",
  "竜巻の翼",
  // ぬ〜べ〜 batch ranged skills
  "白衣観音経",
  "妖狐の炎",
  "吹雪の舞",
  "サッカーボールの強打",
  "学校一の噂話",
  "怯えの悲鳴",
  "小判の投擲",
  "線路の恐怖の声",
  "美しさの恐怖の問い",
  "電話の呼び声",
  "枕の投擲",
  "飢えの悲鳴",
  "頭皿の水弾",
  "総大将の威圧",
  "九尾の狐火",
  "地獄の炎弾",
  "吹雪の咆哮",
  "夢喰いの眠り",
  "封印の経文",
  "赤い目の威圧",
  "葉っぱの幻術",
  "シャボン・スプレー",
  "マーキュリー・アクア・ミスト",
  "ファイヤー・ソウル",
  "悪霊退散",
  "シュープリーム・サンダー",
  "ヴィーナス・ラブ・アンド・ビューティ・ショック",
  "ピンク・シュガー・ハート・アタック",
  "ディープ・サブマージ",
  "デッド・スクリーム",
  "薔薇の投擲",
  "星の欠片の光",
  "闇の女王の雷撃",
  "念力の拘束",
  "エナジーの吸収",
  "星の導きの雷",
  "桜の花吹雪",
  "邪眼の催眠光",
  "翠の扇の突風",
  "ルナPの闇変形",
  "ダイモーンの卵の投擲",
  "悪夢の鏡の光",
  "魔界樹の蔦撃ち",
  "カーディアンの召喚",
  "スター・シリアス・レーザー",
  "スター・ジェントル・ユータス",
  // ゆるキャン△ batch ranged skills
  "松ぼっくりの火種",
  "野クル部長の号令",
  "嘘つきの煙幕",
  "夜桜の吸収",
  "お姉ちゃん大好きコール",
  "焚き火の極意",
  "サラリーマンの威圧",
  "穏やかな微笑み",
  "温かいお茶の香り",
  "キャンプ道具の物色",
  "静かな読書の集中",
  // ソードアート・オンライン batch ranged skills
  "ヘカーテの狙撃",
  "凍てつく弾丸",
  "ナビゲーションの光",
  "鼓舞の号令",
  "煽動の演説",
  "笑う棺桶の誘い",
  "噂の拡散",
  "創造主の裁き",
  "重力の圧殺",
  "洗脳の囁き",
  "殺意の煽動",
  "黒星の狙撃",
  "死銃の宣告",
  "P90の連射",
  "高速の跳躍連射",
  "戦場の絶唱",
  "死線の快感",
  "グレネードの斉射",
  "狙撃の構え",
  "凍てつく薔薇",
  "裂空の剣圧",
  "天穿剣の光",
  "四旋の連携",
  "最高司祭の裁き",
  "記憶改変の術式",
  "賢者の雷",
  "水流の剣圧",
  "魂の吸収",
  "ベクタの咆哮",
  "電子の歌声",
  "復讐の奇襲",
  "交渉術の圧力",
  "裏取引の囁き",
  // ワールドトリガー batch ranged skills
  "アステロイド",
  "スパイダー",
  "印の連鎖",
  "アイビスの狙撃",
  "鉛弾の砲撃",
  "磁力の拘束",
  "索敵の光弾",
  "ガトリング掃射",
  "ガイストの疾走",
  "未来視の先読み",
  "旋空弧月",
  "鉛弾の射撃",
  "イーグレットの狙撃",
  "静寂の弾丸",
  "天才の計算",
  "ツッコミの一撃",
  "強化睡眠の夢",
  "アステロイド斉射",
  "メテオラの爆発",
  "フルアタックの弾幕",
  "ハウンドの追尾弾",
  "ハウンドの弾丸",
  "ベテランの狙撃",
  "弧月から狙撃へ",
  "旋空弧月の斬撃",
  "読み切った弾幕",
  "将棋の布石",
  "ドリアンのワイヤー",
  "バイパーの弾道",
  "バイパーの雨",
  "一撃必中の狙撃",
  "ライトニングの速射",
  "本部の総攻撃",
  "星の杖の閃光",
  "アレクトールの卵弾",
  "蝶の群れ",
  "空間の歪み",
  "泥の吸収",
  // モブサイコ100 batch ranged skills
  "爆発の衝動",
  "超能力の渦",
  "テレキネシスの嵐",
  "空気の鞭",
  "悪霊の囁き",
  "渾身のスクープ",
  "威圧の睨み",
  "偽装工作",
  "念力の投擲",
  "覚醒ラボの連携",
  "テレパシー探知",
  "脳感電波部の号令",
  "爪の総攻撃",
  "パイロキネシス",
  "心眼の威圧",
  "蔦の絡みつき",
  "機械の暴走",
  "精神世界の支配",
  "炎の渦",
  "雇われ除霊師の号令",
  "テレパスの暴露",
  "傷跡の威圧",
  "除霊の札",
  "呪いの人形",
  "空圧の刃",
  "第7支部の連携",
  "金属操作の刃",
  "鉄の拘束",
  "吹雪の幻影",
  "小説の世界",
  "テレパシー受信",
  "双子のテレパシー",
  "犬のような嗅覚",
  // シャドーハウス batch ranged skills
  "すすの嵐",
  "大量のすす",
  "理知の指摘",
  "すすのフェロモン",
  "無言の威圧",
  "すすの弾丸",
  "裏工作の罠",
  "薔薇園の支配",
  "毒舌の棘",
  "冷たい囁き",
  "猫かぶりの笑顔",
  "薔薇の香り",
  "すす病の霧",
  "洗脳のすす",
  "すすの壁",
  "影の囁き",
  "すすの実験",
  "風のすす",
  "静かな観察",
  "重鎮の圧力",
  "眠りのすす",
  "偉大なる圧力",
  "操りの糸",
  "導きの言葉",
  "研究班の雷撃",
  "班長の采配",
  "採取の網",
  "発明品の放電",
  "感電の工具",
  "すすの衝撃",
  "怪力の投擲",
  "優しい水流",
  "水のしぶき",
  "小さなすす",
  "か細い声",
  "冷静な診断",
  "息ぴったりの罠",
  // ばらかもん batch ranged skills
  "墨の飛沫",
  "凡人の努力",
  "執筆の妄想",
  "電話の催促",
  "書の威圧",
  "虫かごダッシュ",
  "展覧会の酷評",
  // ひぐらしのなく頃に batch ranged skills
  "嘘だッ！",
  "お持ち帰り",
  "部長のエアガン",
  "電流の拷問",
  "高笑いの罠",
  "欠片の導き",
  "刑事の取調べ",
  "渾身の一枚",
  "注射器の恐怖",
  "鎮静の注射",
  "黒板消し投げ",
  "麻雀の読み",
  "園崎家の睨み",
  "鬼の母の気迫",
  "美人局の罠",
  "懐刀の銃撃",
  "山狗の狙撃",
  "村の掟",
  "ヒステリーの叫び",
  "症候群の研究",
  "聞き込み捜査",
  "絶対の詩",
  "神の気まぐれ",
  "雛見沢の影",
  "東京の指令",
  // 地獄楽 batch ranged skills
  "火法師",
  "変化の術",
  "変装の剣",
  "粘糸の忍法",
  "最期の肖像",
  "山の民の弓",
  "標本の毒",
  "聞き分けの太刀",
  "隊長の采配",
  "無邪気な一閃",
  "鈴の音色",
  "読経の恐怖",
  "闘争の炎",
  "神への祈り",
  "髪の束縛",
  "蓮の丹田",
  "不老不死の誘い",
  "朱の丹",
  "陶の水流",
  "花粉の嵐",
  "静寂の冷気",
  "蘭の気功",
  "気流の乱れ",
  "里の掟",
  "不死の実験",
  // 新海誠作品 batch ranged skills
  "入れ替わりの日々",
  "口噛み酒の祈り",
  "先輩の微笑み",
  "宮司の神楽",
  "空への願い",
  "雨上がりの光",
  "弟の助言",
  "オカルト記事の取材",
  "取材の嗅覚",
  "常世の扉",
  "閉じ師の呪文",
  "軽妙な助言",
  "スナックの歌声",
  "要石の誘い",
  "常世の黒炎",
  "桜の花弁",
  "桜の約束",
  "雨の庭の短歌",
  "古典の朗読",
  "アガルタへの憧れ",
  "復活への執念",
  "ヴェラシーラの飛行",
  "塔への憧れ",
  "眠りの夢",
  "携帯メールの想い",
  // 魔女の旅々 batch ranged skills
  "星屑の魔法",
  "炭の魔女の熱情",
  "協会の拘束魔法",
  "勉強の成果",
  "昨日の日記",
  "月夜の幻惑",
  "虚ろな笑み",
  "薔薇園の香り",
  "旅日記の言葉",
  // キノの旅 batch ranged skills
  "鋭い嗅覚",
  "無垢な観察",
  "凄腕の狙撃",
  "桜の微笑み",
  "大人の助言",
  "伝説の鳥を追って",
  "静かな裏切り",
  "飛行機械の夢",
  "機械人形の微笑み",
  "線路の果て",
  // 日常 batch ranged skills
  "原稿投げ",
  "無言の読書",
  "サメのお絵描き",
  "阪本のお説教",
  "ハサミ投げ",
  "チョーク投げ",
  "どもりの号令",
  "ロボット解析",
  "占いのカード",
  "お菓子の誘惑",
  "いたずら爆弾",
  "田舎の風",
  "元気な挨拶",
  // 氷菓 batch ranged skills
  "灰色の推理",
  "気になります！",
  "データベース検索",
  "摩耶花の説教",
  "女帝の操縦",
  "タロットの予言",
  "十文字の模倣",
  "ボディ・トーク",
  "映画の演技",
  "文集『氷菓』",
  "インドの幻影",
  "姉の手紙",
  "真相の告発",
  "夕べの幻影",
  "静かな集中",
  // BEASTARS batch ranged skills
  "主役の威圧",
  "コモドの睨み",
  "正義の追跡",
  "手紙の想い",
  "色男の囁き",
  "差別の毒舌",
  "蜂蜜の誘惑",
  "参謀の読み",
  "ギターの音色",
  "小兵の悪知恵",
  "役への執念",
  "影縫いの爪",
  "アリクイの舌打ち",
  "縞模様の幻惑",
  "北海の歌声",
  "買収の囁き",
  "戦闘員の眼光",
  "炎の鬣",
  // オッドタクシー batch ranged skills
  "鋭い観察眼",
  "盛った年収アピール",
  "小悪魔の囁き",
  "復讐の銃撃",
  "職務質問",
  "賄賂の囁き",
  "ラップバトル",
  "脅しの電話",
  "自撮りフラッシュ",
  "スケジュール管理",
  "柴垣のボケ",
  // サマータイムレンダ batch ranged skills
  "プリントショット",
  "小説家の洞察",
  "影への命令",
  "器の祈り",
  "狩人の狙撃",
  "狩りの罠",
  "締切の圧力",
  "プリントショットガン",
  // ヒカルの碁 batch ranged skills
  "冷徹な読み",
  "白の圧力",
  "霊感のツケ",
  "ネット碁の速攻",
  "中国流布石",
  "プライドの読み",
  "真柴の挑発",
  "扇子の風",
  "定石書の一手",
  "死活の指導",
  "記者の速報手",
  "終盤の計算",
  "日高の粘着",
  "永夏の読み",
  "村瀬の笑い手",
  "王座の威圧",
  // VALORANT batch ranged skills
  "インセンディアリー",
  "オービタルストライク",
  "スネークバイト",
  "トキシックスクリーン",
  "パラノイア",
  "ナノスウォーム",
  "トラップワイヤー",
  "ニューラルセフト",
  "ハンターズフューリー",
  "ショックボルト",
  "カーブボール",
  "ホットハンズ",
  "リーア",
  "ショーストッパー",
  "ブレードストーム",
  "フォルトライン",
  "ローリングサンダー",
  "ガイディングライト",
  "ブラインドサイド",
  "ノヴァパルス",
  "グラビティウェル",
  "フラッシュ/ドライブ",
  "ゼロ/ポイント",
  "ヘッドハンター",
  "リレーボルト",
  "ホウント",
  "ナイトフォール",
  "カスケード",
  "レコニング",
  "ディジー・ブラスト",
  "モッシュピット",
  "グラヴネット",
  "ダブルタップ",
  "メドル",
  "スティールガーデン",
  "ガイデッド・サルヴォ",
  "アルマゲドン",
  "コンヴァージェント・パス",
  "プラズマ・ブラスト",
  "みずでっぽう",
  // 王様ランキング batch ranged skills (影縫いは既存登録)
  "光の矢",
  "王の咆哮",
  "蛇使いの笛",
  "鷹の急襲",
  "毒霧ブレス",
  "弱者の知恵",
  "雷の裁き",
  "稲妻の嵐",
  "鏡の幻術",
  "呪いの吸収",
  "冥府の雷",
  "神の威圧",
  "影の恐怖",
  "魔女の呪い",
  "鏡の予言",
  "闇の取引",
  "雷矢",
  "疾風の連射",
  "力の契約",
  "魔神の炎",
  "地響き",
  "大盾の薙ぎ払い",
  "盾の連携",
  "闇の号令",
  // 血界戦線 batch ranged skills
  // オーバーウォッチ batch ranged skills
  "パルス・ピストル連射",
  "パルスボム",
  "シャドウステップ",
  "ウィドウズ・キス",
  "ヴェノムマイン",
  "ロケットランチャー",
  "バラージ",
  "ファイア・ストライク",
  "カドゥケウス・ブラスター",
  "嵐ノ弓",
  "龍撃波",
  "リベットガン",
  "モルテン・コア",
  "ブリザード",
  "手裏剣連投",
  "ホール・ホッグ",
  "フラグ・ランチャー",
  "RIPタイヤ",
  "破壊のオーブ",
  "セントリー・タレット",
  "グラビトン・サージ",
  "ピースキーパー",
  "デッドアイ",
  "ヘビー・パルス・ライフル",
  "ソニック・アンプリファイア",
  "マシン・ピストル",
  "ハック",
  "ハンド・キャノン",
  "バイオティック・ライフル",
  "スリープ・ダーツ",
  "増幅フュージョン・ドライバー",
  "テラ・サージ",
  "コアレッセンス",
  "クアッド・キャノン",
  "ザ・ヴァイパー",
  "ダイナマイト",
  "バイオティック・ランチャー",
  "ハイパースフィア",
  "グラビティ・フラックス",
  "トライアングル・ショット",
  "レールガン",
  "クナイ投げ",
  "ヴォイド・アクセラレーター",
  "ソーン・ボレー",
  "ソーラー・ライフル",
  "チェーンガン連射",
  "スマート・エクスカベーター",
  "メディ・ブラスター",
  "ボーン・シャード連射",
  "ジャグド・ウォール",
  "神々の義眼",
  "血の十字波",
  "エスメラルダ式血凍道",
  "サンダーボルト・ガン",
  "電磁嵐",
  "斗流血法・風刃",
  "水流の渦",
  "スパナ投げ",
  "分身の残像",
  "黒い炎",
  "絶望の囁き",
  "結界の光",
  "青い炎",
  "絶望の波動",
  "堕落の実験",
  "創造の暴走",
  "独占欲の呪い",
  "ダイナーの皿投げ",
  "警察の拳銃",
  "捜査官の拳銃",
  "不幸の連鎖",
  "プロスフェアの罠",
  "名優の演技",
  "結界の研究",
  "古き血の呪文",
  "図書館の封印",
  "弟との連携",
  "兄との連携",
  "透明な追跡",
  "千年の棋譜",
  "濃霧の咆哮",
  "火葬砲",
  "伸びる腕",
  "ギャングウェイ",
  "怪力の投擲",
  "白笛の音色",
  "水のしずく",
  "狙撃",
  "毒液",
  "めまいの匂い",
  "予言の力",
  "巫女の祈り弾",
  "深淵の知識",
  "通訳の衝撃",
  "神秘の術",
  "影縫い",
  "罠の仕掛け",
  "小さな祈り弾",
  "水の術",
  "氷の矢",
  "幻覚胞子",
  "毒の実",
  "記録の光",
  "聖なる光",
  "聖剣の光",
  "恐怖の記憶",
  "火の矢",
  "雷の矢",
  "石弾の術",
  "火球",
  "闇の魔法",
  "AAの武装",
  "AIMの塊",
  "AIMストーカー",
  "お姉ちゃん大好き",
  "お茶会の招待",
  "お菓子の毒",
  "お説教",
  "アステカの術式",
  "イノケンティウス",
  "エジプトの神話",
  "グレネードランチャー",
  "グレムリンの知識",
  "グングニルの模造",
  "ジャッジメントの銃",
  "スクールの策",
  "セキュリティ突破",
  "タロットの術式",
  "ダミーチェック",
  "ダークマター波動",
  "ドヴェルグの工房",
  "ネットワークの意志",
  "十字教の霊装",
  "女王艦隊の砲撃",
  "使徒十字",
  "ブロックの指揮",
  "プラズマ生成",
  "ベツレヘムの計画",
  "ベルサイユの策謀",
  "ポルターガイスト",
  "マルチスキルの暴走",
  "メルトダウナー乱射",
  "メンタルアウト",
  "メンタルアウトの残滓",
  "ワルキューレの槍",
  "七天の加護",
  "上層部の情報戦",
  "世界の書き換え",
  "主神の槍",
  "乱反射の共鳴",
  "二万人の総体",
  "仏教の裏側",
  "体晶の暴走",
  "側近の術式",
  "偽りの顔",
  "優先順位の書き換え",
  "光の処刑",
  "全能神の雷",
  "再生の悲鳴",
  "制圧射撃",
  "加群の計算",
  "化学姉妹の絆",
  "即身仏の呪い",
  "原子崩し",
  "司令塔の号令",
  "吸血殺しの呪い",
  "唯一の逆算",
  "善意の科学",
  "国家を傾ける美貌",
  "地獄巡りの知識",
  "地雷の罠",
  "夢魔の誘惑",
  "大主教の術式",
  "大地の隆起",
  "大天使の力",
  "天使の力",
  "天使の車輪",
  "天草式の弓",
  "奇襲の一矢",
  "妖精化の光",
  "小さな爆弾",
  "小細工の罠",
  "幻想御手",
  "座標移動の懐中電灯",
  "強制詠唱",
  "心理の楔",
  "心理戦",
  "心理掌握",
  "忍術・手裏剣",
  "念動力",
  "思考盗み",
  "悪意の放電",
  "情報操作",
  "感情プログラム",
  "成教の武器",
  "投擲",
  "拳銃と術式",
  "拳銃連射",
  "放電",
  "旋風の壁",
  "未亡人の霊視",
  "正体不明",
  "死者の仮面",
  "死者の声",
  "死霊術の棺",
  "母の心配",
  "毒物生成",
  "水の剣",
  "水流操作",
  "氷のスキル",
  "油の滑り",
  "油膜バリア",
  "法の書の力",
  "法の書の解読",
  "涙の洪水",
  "液化人影",
  "深淵の咆哮",
  "炎の剣",
  "煙る鏡",
  "煙幕",
  "爆弾人形",
  "物理法則の書き換え",
  "犬の嗅覚",
  "狙撃",
  "狙撃ライフル",
  "現代医学の粋",
  "理事の采配",
  "理事長の娘の奇跡",
  "理想送り",
  "生きた魔法書",
  "生贄の儀式",
  "研究者の注射",
  "神の力",
  "神の天罰",
  "空力使いの疾風",
  "空力使いの突風",
  "空気の鎚",
  "空間の鞄",
  "空間移動の針",
  "空間転移落下",
  "窒素の槍",
  "窒素爆弾",
  "竜王の顎",
  "第三王女の知略",
  "精気吸収",
  "経験値稼ぎの連撃",
  "美の暴走",
  "老科学者の策謀",
  "能力体結晶の暴走",
  "腐敗の瘴気",
  "英国の騎士団",
  "蓮の杖",
  "薔薇十字の創始者",
  "薔薇十字の秘儀",
  "血の香り",
  "衝撃の杖",
  "裏切りの笑み",
  "言葉の現実化",
  "計画の綻び",
  "読心の眼",
  "謎の力",
  "豊穣の女神",
  "負の感情の奔流",
  "賢者の石",
  "赤子の奇跡",
  "超電磁砲",
  "追撃の矢",
  "追跡術",
  "透視の狙撃",
  "連携の投擲",
  "道士の札",
  "金属矢の雨",
  "錯覚の術",
  "長距離狙撃",
  "陰陽師の術式",
  "雷撃の槍",
  "電気の槍",
  "風紀委員の妹",
  "髪の結界",
  "黄金錬成",
  "黎明の杖",
  "黒猫の魔術",
  "投げ縄アタック",
  "ハムのコイン弾",
  "貯金の知識",
  "僕はおもちゃじゃない",
  "イラスティガールの伸びパンチ",
  "ヴァイオレットのフォースフィールド",
  "フロゾンの氷結弾",
  "ブーの笑い声",
  "キティコール",
  "幸運のヒレ",
  "ドリーのクジラ語",
  "フックアタック",
  "老練の指導",
  "カールの風船ハウス",
  "バッジコレクション",
  "首輪の翻訳",
  "ミゲルのギター",
  "リメンバー・ミー",
  "ヘクターの骸骨ギター",
  "トリックスター",
  "精霊ガイド",
  "ジョイの輝き",
  "コアメモリー",
  "カナシミの涙",
  "共感の涙",
  "イカリの頭頂炎",
  "ルカのベスパ夢",
  "シレンツィオ・ブルーノ",
  "イアンの魔法杖",
  "ボルトゥス",
  "バーリーのクエスト知識",
  "スポットの友情",
  "メリダの弓矢",
  "運命の炎",
  "セリカのラグナロク",
  "エンジェル",
  "フェイルノート",
  "策士の奇襲矢",
  "風神弓",
  "意地の一矢",
  "ブリュンヒルデ",
  "重力の魔法",
  "チキの竜ブレス",
  "神竜の加護",
  "ミカヤのサーニー",
  "予知の瞳",
  "マフー",
  "暗黒の呪い",
  "ヴェロニカの魔道",
  "契約の縛り",
  "秘密の値引き",
  "夢想封印",
  "マスタースパーク",
  "ミニ八卦炉",
  "咲夜のナイフ投げ",
  "時止めの世界",
  "グングニル",
  "運命の糸",
  "そして誰もいなくなるか？",
  "パチュリーの五魔法",
  "図書館の静寂",
  "幽々子の死蝶",
  "反魂蝶",
  "紫の境界弾",
  "藍の式神弾",
  "上海人形",
  "アイシクルフォール",
  "小悪魔の魔法弾",
  "密度の操作",
  "鈴仙の狂気の瞳",
  "指鉄砲",
  "永琳の銀の矢",
  "天文密葬法",
  "輝夜の五つの難題",
  "妹紅の不死鳥",
  "蓬莱の再生",
  "文の疾風弾",
  "スクープ写真",
  "早苗の奇跡弾",
  "モーゼの奇跡",
  "神奈子の御柱",
  "神の威風",
  "諏訪子の蛙弾",
  "ミシャグジ様",
  "衣玖の雷弾",
  "こいしの無意識弾",
  "本能の薔薇",
  "さとりの想起",
  "トラウマ再演",
  "怨霊運搬",
  "お空の核熱弾",
  "ぬえの正体不明弾",
  "未確認飛行物体",
  "マミゾウの化かし弾",
  "狸の葉っぱ",
  "正邪の反転弾",
  "上下反転",
  "純狐の純粋弾",
  "復讐の炎",
  "ヘカーティアの三世界弾",
  "地獄の炎",
  "ドレミーの夢弾",
  "悪夢の再現",
  "菫子のサイキック",
  "スマホ撮影",
  "隠岐奈の背後の扉",
  "秘神の威光",
  "袿姫の埴輪兵",
  "龍の真珠",
  "ラピのフルバースト",
  "アニスのグレネード",
  "ネオンのショットガン",
  "火力自慢の猛連射",
  "モダニアの粒子砲",
  "リターのスパナ投げ",
  "緊急修理ブースト",
  "ラプンツェルの聖杖",
  "祈りの加護",
  "セブンドワーフス",
  "対ラプチャー徹甲弾",
  "カラスの急襲",
  "束縛のベール",
  "プリバティの制圧射撃",
  "ツンデレボルト",
  "アドミの静寂射撃",
  "ジュリアの旋律",
  "弦の斬撃",
  "シグナルの電波妨害",
  "ドローンアタック",
  "デルタの突撃銃",
  "ミハラの感覚共有",
  "拘束チェーン",
  "ミランダの名推理",
  "証拠品スロー",
  "ブリッドの車載砲",
  "ソリンの元気玉",
  "エマの癒し弾",
  "お母さんの説教",
  "ウンファの冷徹射撃",
  "ディーゼルの機関銃",
  "いちごキャンディ",
  "封印されし右腕",
  "メイデンの言霊",
  "凍結の命言",
  "ペッパーの注射アタック",
  "緊急治療ショット",
  "爆弾おもちゃ",
  "甘い嘘",
  "ルピーのショッピング弾",
  "アリスの不思議弾",
  "シュガーの速射",
  "フリマの眠気弾",
  "毒舌の一撃",
  "女王の威厳",
  "ヤンの商談術",
  "値引き交渉",
  "ノベルの推理ショー",
  "虫眼鏡ビーム",
  "エクシアのハッキング",
  "ゲームキャラ召喚",
  "ご主人様パワー",
  "ココアのケチャップ弾",
  "完璧な接客",
  "メアリーの深夜診療",
  "安眠注射",
  "チャージビーム",
  "ミサイル",
  "パラライザー",
  "リドリーの火炎弾",
  "クレイドの腹爪",
  "トゲ発射",
  "マザーブレインの眼光",
  "ハイパービーム",
  "フェイゾンビーム",
  "ゼータの火球",
  "オメガの咆哮弾",
  "クイーンの酸弾",
  "SA-Xのアイスビーム",
  "レイヴンビークの波動弾",
  "アダムの指揮射撃",
  "許可なき行動は認めん",
  "アンソニーのプラズマ砲",
  "ナイトメアの重力弾",
  "ファントゥーンの青火",
  "怨念の眼光",
  "ドレイゴーンの粘液弾",
  "クロコマイアーの火球",
  "ボットゥーンの酸ブレス",
  "キハンターの針撃",
  "賢者の啓示",
  "静寂の祈り",
  "キティのリボン弾",
  "アップルパイの香り",
  "マイメロのメロディ弾",
  "おねがいマイメロディ",
  "クロミの悪戯弾",
  "クロミノート",
  "シナモンロール弾",
  "カラメル弾",
  "ポチャッコのサッカーシュート",
  "けろっぴの水鉄砲",
  "ばつ丸のいたずら弾",
  "ハンギョドンの水弾",
  "ロマンスの瞳",
  "サムのアイスクリーム弾",
  "キキの星弾",
  "ララの星弾",
  "夢の子守唄",
  "ぐでたまのだるさ弾",
  "クリリンのひまわり種弾",
  "もんきちのバナナ弾",
  "お笑いギャグ",
  "マロンのおしゃれ弾",
  "パリの香水",
  "メルのお手紙弾",
  "気持ちの虹",
  "ダニエルのカメラフラッシュ",
  "幼なじみの絆",
  "気品のオーラ",
  "ルビーのジュエルフラッシュ",
  "魔法の失敗作",
  // SPY×FAMILY 第1弾 ranged skills.
  "黄昏の精密射撃",
  "わくわく念動力",
  "心を読む",
  "未来の匂い",
  "発明品の銃",
  "情報屋の煙幕",
  "夜帷の狙撃",
  "剛速球ドッジボール",
  "恋愛ドラマの妄想",
  "管理官の指揮銃撃",
  "WISEの情報戦",
  "威圧の眼光",
  "婦人会の微笑み",
  "嫌味な一言",
  "事務員の愚痴弾",
  // 宝石の国 第1弾 ranged skills.
  "疾風の脚",
  "水銀のしぶき",
  "毒の水銀弾",
  "虹色の閃光",
  "黒の衝撃波",
  "桃色の閃光",
  "疾風の連携",
  "議長の号令",
  "冷静な分析弾",
  "紫の稲妻",
  "色変わりの瞳",
  "新聞部の速報",
  "緑の旋風",
  "氷の欠片弾",
  "長い眠りの夢",
  "光の説法",
  // GTA バッチ#2 第1弾 ranged skills.
  "コロンビアの銃撃",
  "ヘリの掃射",
  "経営者の采配",
  "情報漏洩",
  "謎の取引",
  "心配の小言",
  "三合会の追撃",
  "犬の餌の罠",
  "借金の重圧",
  "ディアブロスの銃撃",
  "フォレッリの銃撃",
  "使い走りの銃撃",
  "ヤーディーの伝令",
  "母の小言",
  // GTA バッチ#2 第2弾 ranged skills （技1の遠単13件＋技2の遠全7件）。
  "裏切りの密告", "潜入捜査官の銃撃", "密告者の銃撃", "ヤーディーの銃撃",
  "レッド・ジャックスの銃撃", "アム・ネーションの銃撃", "元兵士の銃撃",
  "パーティーガールの誘惑", "ロス・カブロネスの銃撃", "ヘアメタルの絶叫",
  "星条旗の誘惑", "ブードゥーの呪い", "映画監督の号令",
  "SPANKの取引", "脱獄の疾走", "裏切りの爆弾魔", "パープル・ナインズ掃討",
  "グリーシー・チョッパーの咆哮", "ラヴ・ジュースの陶酔", "サメ映画の恐怖",
  // GTA バッチ#2 第3弾 ranged skills （技1の遠単13件＋技2の遠全13件）。
  "配車無線の指令", "公衆電話の指令", "大佐の右腕の銃撃", "議員の演説",
  "偽札印刷機の轟音", "サイコキラーの銃撃", "アイスクリームの毒",
  "ジャマイカン・スモーク", "船外機の爆音", "救済の像の寄付集め",
  "フォレリ一家の銃撃", "フォレリ一家の報復", "フランス諜報員の銃撃",
  "ライバル社への嫌がらせ", "暗殺の依頼書", "横流しのコカイン",
  "銀行強盗の逃走劇", "スキャンダルの隠蔽", "リムジンの爆弾",
  "子供嫌いの金切り声", "300馬力の疾走", "20俵のジャマイカン・スモーク",
  "テレビ伝道の説教", "通信のプロの罠", "取引の銃撃戦", "PCJ600の逃走劇",
  // GTA バッチ#2 第4弾 ranged skills （技1の遠単12件＋技2の遠全14件）。
  "デュラン・デュランの絶叫", "タトゥーのベースライン", "親父の苦いコーヒー", "キューバンの銃撃",
  "スピードボートの疾走", "ヨーロッパギャングの銃撃", "宝石店の買い物", "PCJ600のドライブバイ",
  "密輸トラックの銃撃", "ピザ配達の特急便", "看板の上の狙撃", "観光客の銃撃",
  "ギターソロの嵐", "ベースラインの重低音", "トロイの木馬の爆破", "ハイチ工場の急襲",
  "銀行強盗の予行演習", "コメットの暴走", "ワシントン・ビーチの暴走", "武器の山の爆発",
  "50件の配達ラッシュ", "広告塔の転落", "銀行強盗のカモフラージュ", "ボート上の狙撃",
  "アロイ・ホイールの疾走", "ラヴ・フィストのライブ",
  // GTA バッチ#2 第5弾 ranged skills （技1の遠単12件＋技2の遠全14件）。
  "DBPセキュリティの銃撃", "金庫番の抵抗", "雇われガンマンの銃撃", "ルガーの乱射",
  "ライムブックの罵倒", "プレジャー・ドームの誘惑", "RCレイダーの空爆", "ガーニング・チンプスの絶叫",
  "古びたピストルの試射", "沈黙のうなり声", "新米警官の拳銃", "フェンダー・ケチャップの恐怖",
  "オーシャン・ドライブの逃走", "グリーシー・チョッパーの爆走", "センチネルの逃走", "ディアスの金を横領",
  "ストレート・フロム・ザ・ストリーツ", "ロコ・シンジケートの取引", "埠頭の銃撃戦", "ミニチュア戦争",
  "砂漠の遭難劇", "30年の銃器商", "四龍カジノの共同経営", "貨物船の密航者",
  "内務監察への密告", "スロットマシンの破壊",
  // GTA バッチ#2 第6弾 ranged skills （技1の遠単12件＋技2の遠全13件）。
  "ドライブバイの銃撃", "ギンプスーツの誘惑", "農場の銃撃", "レンジャーの追跡",
  "マネジメントの交渉", "グレー・インポートの銃撃", "バラスの麻薬取引", "ギンプの懇願",
  "娼婦の誘惑", "見えざるラジコン攻撃", "ヴァゴスの銃撃", "寝室のショットガン",
  "ハスラーで疾走", "カリギュラの夜", "バンディートの疾走", "モンスターの疾走",
  "パトカーのサイレン", "誘拐犯の罠", "密売の銃火", "客の最期",
  "ジジーの取り立て", "ラジコン店の宣戦布告", "反抗の雄叫び", "邸宅の占拠",
  "退役大佐の威厳",
  // GTA バッチ#2 第7弾 ranged skills （技1の遠単12件＋技2の遠全15件）。
  "ライムブックの逆襲", "うなりの通訳", "末弟の残影", "トライアドの銃撃",
  "フロントヤードの銃撃", "キロ・トレイの銃撃", "アステカスの銃撃", "刑務所の噂",
  "RSホールの配送指令", "レオーネの護衛", "オウムの物真似", "レコード会社の契約",
  "ゴールドレコードの凱旋", "四龍カジノの通訳", "1987年の残響", "賭博場の護衛",
  "葬儀場の銃撃戦", "ドーベルマンの最期", "貨物船の爆発", "エル・コロナの奪還",
  "ヴァゴスの裏切り", "ガソリンスタンドの反撃", "フリント郡の配送網", "カリギュラの護衛網",
  "カリギュラのさえずり", "ロシェルのプロデュース", "エル・コロナの反撃",
  // NARUTO 後続バッチ#1 ranged skills （技1の遠単6件＋技2の遠全16件）。
  "煙龍の襲撃", "超音波の精神波", "風遁・砂の刃", "磁遁・温存蜂双刃",
  "風遁・砂嵐", "傀儡の毒針",
  "暗煙弾幕", "忍犬忍法・土煙の舞", "犬壁の陣形", "鶴翼の陣形",
  "口寄せ・屋台崩しの術", "雪上滑走の急襲", "鎧食いの乱れ打ち", "蝙蝠の索敵網",
  "泥団子の散弾", "砂分身の奇襲", "布の乱れ打ち", "磁化手裏剣の乱舞",
  "芭蕉扇の五遁", "紅葫蘆の吸収", "建国の砂塵", "傀儡の群れ",
  // NARUTO 後続バッチ#2＋モンスト後続バッチ#1 ranged skills （技1の遠単9件＋技2の遠全16件）。
  "水遁・霧隠れの刃", "朽ちた栄誉の蔦", "遍ク開放の毒爆弾", "解ク破戒の苦痛",
  "水の加速弾", "開放のスパークバレット", "猛キ垂範の追跡球", "バブリーの光弾",
  "逮捕の雷撃",
  "岩隠れの砂塵", "雷雲の轟き", "霧の蜃気楼", "壁カウントの栄光",
  "ドクロ切替の爆発", "杏の香りの斬撃", "慈悲の道の炎", "加速の友情連弾",
  "インクリースフィアの乱れ", "友情チャージの波動", "毒の貫通波動", "号令の閃光",
  "平等の鉄槌", "多重接触の防御崩し", "拘束の火炎", "スーフーの嵐",
  // モンスト後続バッチ#2 ranged skills （技1の遠単11件＋技2の遠全16件）。
  "零の八岐の蔦", "零の黄泉の業火", "零の月蝕の矢", "聖母の筆致",
  "万能の設計図", "万有引力の林檎", "天動説を覆す望遠鏡", "桜花の精の舞",
  "悦なる不正の透過", "回転レーザーの狙撃", "神聖比率の貫通弾",
  "零の蘇生の嵐", "零の水駆ける嵐", "零の怨炎の渦", "零の永久の夢",
  "零の天地開闢", "色彩フリーダム", "孤高の天才の乱打", "宇宙の奇跡の雷",
  "落雷の乱気弾", "地動説の星々", "桜の花びらの舞", "花ノ国の花吹雪",
  "魔封じの咆哮", "透明切替の罠", "毒の回転砲火", "アヌンチアツィオーネの雷",
  // モンスト後続バッチ#3 ranged skills （技1の遠単9件＋技2の遠全16件）。
  "隔ちの霧の筆", "驚天の刻の弾", "掻き乱すエナジーボール", "教唆の結界弾",
  "大法官の判決", "絶望の開演", "チェイスビームの狙撃", "楽園の裁きの光",
  "終末の気弾",
  "切なる裁断の嵐", "苦しみのキャンバス", "相互蘇生の聖騎士団", "透明化の霧",
  "マーカーの殲滅弾", "疑心のショットガン", "エナジーソードの乱舞", "結界の教唆の渦",
  "ダメージリンクの書", "追従型貫通弾の嵐", "壊落のデウス・エクス・マキナ", "グランドナーダムの嵐",
  "幻竜の楽園の調べ", "エレメントポーションの霧", "感染ウイルスウィンド", "伝染霧の終末",
  // モンスト後続バッチ#4 ranged skills （技1の遠単8件＋技2の遠全16件）。
  "高貴なる旋律の調べ",
  "寛大なる旋律の歌",
  "盤遊の軍師の策",
  "直毘の魂の斬撃",
  "眩しき夢想の応援",
  "悲劇の幕開け",
  "情熱の筆致",
  "神曲の死霊術",
  "ファニー・スケルツァンド",
  "激烈なる旋律の炎",
  "ローザ・ノービレ",
  "デモリッシュ・テンペストーソ",
  "ロスト・グランディオーソ",
  "夜叉の魂の閃光",
  "ゲームワールドの乱打",
  "三国志の采配",
  "恐怖の感染霧",
  "天才ハッカーの解析",
  "直毘の呪いの霧",
  "チアリーダーの声援",
  "阿鼻の叫び",
  "究極の悲劇の劇",
  "黎明の画布",
  "死霊使いの鎮魂歌",
  // モンスト後続バッチ#5 ranged skills （技1の遠単6件＋技2の遠全16件）。
  "恋する乙女のハート", "モーズグズの審判", "盤遊の職人の槌", "渇愛の呪いの爪", "戦場のランプの光", "童話の紡ぎ手の物語",
  "カリタ・アプローズ", "ゲームワールド・D・R・F", "ゲームワールド・ビーティングハート", "魔女の妖怪キューブ", "ジュデッカ・アイスストーム", "死の国の霧", "ウエソヨマ・オミナスヴァイン", "アズリエル・インフェルノ", "黄金之龍脈", "インセクト・ホーンスラッシュ", "ゲームワールド・GCクラフト", "トリシュナの愛咬", "黄泉の波動", "喜びのランプの祝福", "ダーク・メルヒェン・ダンスホール", "エレガント・イービル・スクワッド",
  // ヒロアカ バッチ#1 ranged skills （技1の遠単2件＋技2の遠全16件）。
  "デラウェアスマッシュ", "創造の閃光弾",
  "黒鞭の拘束", "APショット", "半冷半燃の嵐", "メテオシャワー", "エンジンの排気", "デトロイトスマッシュ", "崩壊の連鎖", "蒼炎の奔流", "変身の罠", "抹消の視線", "エアキャノン", "レッドライオットの突進", "梅雨の雨", "創造の武器庫", "黒影の闇", "プロミネンスバーン",
  // ヒロアカ バッチ#2 ranged skills （技1の遠単3件＋技2の遠全16件）。
  "アシッドショット", "ネビルレーザー", "光の屈折", "無差別放電130万ボルト",
  "テープの乱舞", "尻尾の乱打", "アシッドベール", "スーパーグレープラッシュ",
  "ネビルセイバー", "透明の閃光", "複製腕の索敵", "シュガーラッシュ",
  "生き物たちの合唱", "羽根の乱舞", "ルナフォール", "繊維の拘束",
  "眠り香の鞭", "ラウドヴォイス", "ジェットV8ワイルドスピード",
  // ヒロアカ バッチ#3＋SCP後続 (22 skills): MHA 11枚＋SCP3 5枚の遠距離技。
  "ハイパーデンシティシール",
  "クラーケンの大触手",
  "圧縮弾丸",
  "角の閃光",
  "折り紙の龍の群れ",
  "物質の変成",
  "溶ける光",
  "自然哲学の転送",
  "予知の眼差し",
  "脂肪の吸着",
  "ブリンダータッチ",
  "ヴァストハイブリッド",
  "凝血の麻痺",
  "再構築の棘",
  "サッドマンズパレード",
  "剛躯の突進",
  "ビー玉の解放",
  "ジャバウォックの出来事",
  "カッシーニの儀式",
  "フェアリーの反乱",
  "夜明けの融合",
  "ワームホールの配送",
  // SCP後続バッチ#1 (26 skills): SCP4 16枚の遠距離技。
  "新たな報告書",
  "マイクロシンギュラリティ",
  "作者の筆",
  "アンドロイドの群れ",
  "液体の太陽光",
  "誰でもない手紙",
  "SCP-515-ARCの閃光",
  "螺旋の数式",
  "黒鳥の群れ",
  "偽情報の嵐",
  "血塗れの文書",
  "始まりの小道",
  "機密の紙束",
  "口の目",
  "宇宙背景の模様",
  "叙事の改変",
  "セイカーの出撃",
  "逃げるレストラン",
  "異常品の取引",
  "灰色のスーツ",
  "サーベルの一閃",
  "演劇の幕開け",
  "反ミームの帳",
  "クロネッカーの計略",
  "仮面の裏側",
  "契約の砂時計",
  // ピクミン後続バッチ#3: ツリタラシ（氷の舌の吸い上げ）、フレーヌ（植物の語らい）、ダルメッシュ（動物たちの声援）、ピット（未確認生物の追跡）、ジン（ピクミン）（秘境の蜃気楼）
  "氷の舌の吸い上げ", "植物の語らい", "動物たちの声援", "未確認生物の追跡", "宇宙のイメチェン", "星空の観測", "流れる雲の行方", "秘境の蜃気楼", "サテラ・トラベルの案内", "ズレた面白さ", "曲者たちの統率", "スペース・フロートの漂流",
  "回転急降下", "氷塊の落下", "焼き畑の炎", "緑の胞子の舞", "図鑑の記録", "自説の押しつけ", "スタイリストの閃き", "地学部の星図", "ひなたぼっこの昼寝", "毒舌のスクープ", "熱気のヘルメット", "新惑星ツアーの行程", "登録者募集の配信", "仕事をしていない団長", "宇宙警察の保護",
  // ピクミン後続バッチ#4: キニーズ（花の香りの誘い）、ベリアン（笛の調べ）、ミカワン（生徒の捜索）、フリーゼ（芸術の旋律）、ヴァンデーン（生生流転のアリア）、ワイラー（堆積岩の調査）、バニーズ（銀河のお告げ）、エド（ピクミン）（青空の観測）、ドクナメコ（毒ガスの噴出）
  "花の香りの誘い", "笛の調べ", "生徒の捜索", "芸術の旋律", "生生流転のアリア", "堆積岩の調査", "銀河のお告げ", "青空の観測", "毒ガスの噴出",
  "珍しい花の開花", "生態の記録", "倫理の授業", "シザイの山", "過去の文化の音楽", "星の歴史の輝き", "絶対音感の歌声", "地質の講義", "真理の予言", "えがおの配達", "晴れの日の願い", "数字の取れない番組", "粘着カビの再生", "電撃の放出", "氷の爆発",
  // 東京喰種バッチ#1: 金木研（赫子の薙ぎ払い）、霧嶋董香（羽赫の結晶弾）、芳村（梟の羽撃・あんていくの守護）、西尾錦（先輩の怒声）、月山習（美食の品定め）、神代利世（魅惑の微笑み）、永近英良（親友の叫び）、四方蓮示（ワタリガラスの雷羽）、亜門鋼太朗（ドウジマの連撃）、真戸呉緒（クインケの蒐集）
  "赫子の薙ぎ払い", "羽赫の結晶弾", "梟の羽撃", "あんていくの守護", "先輩の怒声", "美食の品定め", "魅惑の微笑み", "親友の叫び", "ワタリガラスの雷羽", "ドウジマの連撃", "クインケの蒐集",
  // 東京喰種バッチ#2: 笛口雛実（甲赫の花弁盾）、笛口リョーコ（母の花弁舞）、入見カヤ（羽赫の甲虫羽・黒狗の追跡）、古間円児（猿の群れの奇襲）、イトリ（情報屋の微笑・ヘルタースケルターの誘い）、ウタ（ノーフェイスの仮面）、大守八雲（半赫者の装甲薙ぎ）、滝澤政道（梟の羽赫乱舞・オウルの羽撃）、真戸暁（フエグチの連撃）
  "甲赫の花弁盾", "母の花弁舞", "羽赫の甲虫羽", "黒狗の追跡", "猿の群れの奇襲", "情報屋の微笑", "ヘルタースケルターの誘い", "ノーフェイスの仮面", "半赫者の装甲薙ぎ", "梟の羽赫乱舞", "オウルの羽撃", "フエグチの連撃",
  // じゅうそうびポーキー: とても臭いガス (遠・全体).
  "とても臭いガス",
  // ダイナマイト利休: 涅槃寂静・万物一如 (遠・単).
  "涅槃寂静・万物一如",
  // 東京喰種バッチ#3: 篠原幸紀（アラタの鎧壁）、鈴屋什造（サソリの乱れ投げ）、高槻泉（隻眼の梟の羽弾・梟の羽の嵐）、多多良（赫者の炎の牙・炎の尾赫薙ぎ）、ノロ（無数の口の乱舞）、有馬貴将（ナルカミの追尾雷撃）、霧嶋絢都（羽赫の結晶乱射）、安久黒奈（双子の黒い連撃）、安久奈白（双子の白い連撃）、和修政（対策II課の包囲網）
  "アラタの鎧壁", "サソリの乱れ投げ", "隻眼の梟の羽弾", "梟の羽の嵐", "赫者の炎の牙", "炎の尾赫薙ぎ", "無数の口の乱舞", "ナルカミの追尾雷撃", "羽赫の結晶乱射", "双子の黒い連撃", "双子の白い連撃", "対策II課の包囲網",
  "アイのスターアイズ",
  "嘘のラブコール",
  "アクアの演技",
  "黒い星の瞳",
  "ルビーのキラキラステージ",
  "純粋な瞳",
  "主役の演技",
  "あかねの役作り",
  "プロファイリング",
  "MEMちょのバズらせ弾",
  "年齢詐称の笑顔",
  "重圧の演技",
  "努力の結晶",
  "フリルの存在感",
  "大女優のオーラ",
  "美波の笑顔弾",
  "方言の癒し",
  "吾郎の診察",
  "オタクの情熱",
  "さりなの星への願い",
  "アイドルへの憧れ",
  "かぐやの頭脳戦",
  "お可愛いこと",
  "御行のリーダーシップ",
  "千花のラブ探偵",
  "石上の真実の言葉",
  "ミコの風紀指導",
  "正義の指摘",
  "早坂の変装術",
  "ギャルの笑顔",
  "圭の家計簿アタック",
  "反抗期の睨み",
  "つばめの応援弾",
  "体育祭の輝き",
  "渚の恋の相談",
  "嫉妬の炎",
  "こばちの観察眼",
  "静かな指摘",
  "解体屋の知識",
  "レノの冷凍弾",
  "相棒の援護射撃",
  "ミナの超長距離射撃",
  "伊春の突撃射撃",
  "ハルイチの精密射撃",
  "御曹司の余裕",
  "軍人の規律",
  "功の怪獣兵器撃",
  "長官の威圧",
  "未来視の先読み",
  "9号の肉弾",
  "学習する知性",
  "エイジの堅実射撃",
  "副隊長の支え",
  "ミレーユの夢占い",
  "ガボの遠吠え",
  "巫女の祈り",
  "マリベルの毒舌",
  "お嬢様の魔法",
  "石版の探求",
  "ワルぼうのいたずら",
  "妖精の悪戯弾",
  "ベホマズンの全回復光",
  "王の威圧",
  "黄金の輝き",
  "殺戮のオーラ",
  "進化の秘法",
  "ホイミスライムの回復光",
  "バブルスライムの毒泡",
  "アレックスの弓矢",
  "シューという音",
  "スケルトンの弓矢",
  "骨の連射",
  "ウィザーの頭蓋弾",
  "ウォーデンのソニックブーム",
  "物々交換",
  "ブレイズの火球連射",
  "ガストの火球",
  "悲鳴の音波",
  "村人のエメラルド交渉",
  "アイアンゴーレム召喚",
  "ウィッチのポーション投げ",
  "回復ポーション",
  "アレイのお届けアタック",
  "廃校の歌声",
  "支配の威圧",
  "買収工作",
  "やりくりシュート",
  "手裏剣乱舞",
  "神の裁きコイン",
  "早撃ちショット",
  "イリュージョン",
  "投石スリング",
  "子守唄の幻惑",
  "ドミニクの投石",
  "ユウゴの狙撃",
  "嗤う幻惑",
  "謀反の策謀",
  "掃討の銃撃",
  "ジンの狙撃",
  "アイシェの狙撃",
  "オリバーの銃撃",
  "ジリアンの狙撃",
  "数字の歌",
  "サンディの銃撃",
  "ポーラの狙撃",
  "泥沼",
  "旋風斬",
  "魅了の微笑み",
  "サラの弓撃",
  "政略の駆け引き",
  "裏切りの策",
  "幻影剣",
  "弓の勇者の一矢",
  "正義の裁き矢",
  "キズナの釣り上げ",
  "酒豪の宴撃",
  "キョウの本撃",
  "ウォータースライサー",
  "フェアリーグリッター",
  "グランドチャリオット",
  "ニンジンミサイル",
  "ファイガ",
  "サンダガ",
  "バブルブラスター",
  "手裏剣",
  "レーザー",
  "ブリッツボール",
  "氷の魔法",
  "冥界の炎",
  "ドラゴンの炎",
  "炎",
  "おうえんリズム",
  "応援太鼓",
  "たいこビーム",
  "ファイヤー",
  "アイスストーム",
  "微分積分",
  "アレイヤード",
  "メテオ",
  "電撃",
  "石化の視線",
  "ダークマター",
  "ウラヌス",
  "プリズムボール",
  "ブラックホール",
  "ダークファイヤー",
  "ゆうわくの視線",
  "ぐるぐるレーザー",
  "歌声",
  "フルート",
  "ドラゴンの息吹",
  "カメラフラッシュ",
  "霊符",
  "浄化の光",
  "非常電話",
  "天罰",
  "鈴の音",
  "実験フラスコ",
  "電磁パルス",
  "雷太鼓",
  "花吹雪",
  "みずしゅりけん",
  "あくのはどう",
  "絆のみずしゅりけん",
  "光の弓矢",
  "トランプアサルト",
  "てんこがすめつぼうのひかり",
  "ラスターカノン",
  "わか蘭の力",
  "花びらアタック",
  "心理誘導",
  "鬼火",
  "かめはめ波",
  // 超サイヤ人孫悟空's skills (player spec 2026-12-09):
  // 超かめはめ波 is a ranged single-target beam, 元気玉 a
  // ranged blast over the whole enemy side (it is also in
  // ALL_TARGET_SKILL_NAMES below).
  "超かめはめ波",
  "元気玉",
  // テイルズ follow-up batch ranged skills.
  "ダオスレーザー",
  "テトラスペル",
  "死霊の波動",
  "科学の光線",
  "クレイジィコメット",
  "雷の裁き",
  "サンダーブレード改",
  "ハイドロポンプ",
  "ムーンフォース",
  "ダイヤストーム",
  "パワージェム",
  // ジガルデ's LR-only third skill fires its core
  // beams across the whole field from long range.
  "コアパニッシャー",
  "デスウイング",
  "スチームバースト",
  "サウザンドアロー",
  "いじげんホール",
  "ばくおんぱ",
  "ストーンエッジ",
  "バクダン",
  "10まんボルト",
  "いわなだれ",
  // メガヘラクロス's ロックブラスト hurls its rocks
  // from long range.
  "ロックブラスト",
  "深夜の通知",
  "火炎の術",
  "口からでまかせブレス",
  "でまかせ火炎ブレス",
  "妖怪メダル連続召喚",
  "怒涛の講釈",
  "マンダは初手竜舞や！",
  "これはなぁ……勇気の切断だ！",
  "諭吉スプラッシュ",
  "神の裁き",
  "高田健志伝説",
  "ドラゴンブレス",
  "りゅうせいぐん",
  "ときのほうこう",
  "あくうせつだん",
  "シードフレア",
  "マグマストーム",
  "さばきのつぶて",
  "ソーラービーム",
  "エアスラッシュ",
  "むしのさざめき",
  "かぜおこし",
  "バブルこうせん",
  "うずしお",
  "ほうでん",
  // The soul-bet strike lands on a random enemy across the
  // field, so the bet counts as ranged like the other
  // across-the-field skills.
  "花京院の魂を賭けるぜ",
  "エメラルドスプラッシュ",
  "ハイエロファントの結界",
  "ねっぷう", "ねっとう",
  "清い水にへんしん！",
  "マハザンダイン",
  "ブラストバーン",
  "みずでっぽう",
  "ねんりき",
  "あくのはどう",
  "パワージュエル",
  "サイコキネシス",
  "サイコブレイク",
  "サイケこうせん",
  "みらいよち",
  "オーロラビーム",
  "れいとうビーム",
  "ふぶき",
  "ハイパービーム",
  "はかいこうせん",
  "りゅうせいぐん",
  "りゅうのいぶき",
  "ヘドロばくだん",
  "ギガドレイン",
  "ヘドロウェーブ",
  "ダストシュート",
  "シャドーボール",
  "エナジーボール",
  "リーフストーム",
  "タネばくだん",
  "フルールカノン",
  "でんじほう",
  "つららおとし",
  // メガダークライ's ダークホール rolls out from
  // long range over the whole enemy side.
  "ダークホール",
  "ようせいのかぜ",
  "マジカルシャイン",
  "フリーザイ",
  "もえあがるいかり",
  "バブルこうせん",
  "うずしお",
  "スピードスター",
  "げんしのちから",
  "ミストバースト",
  "かえんほうしゃ",
  "りゅうのはどう",
  "きあいだま",
  "ウェザーボール",
  "サイコブースト",
  "ミストボール",
  "ラスターパージ",
  "オーバーヒート",
  "だいもんじ",
  "かみなり",
  "あやしいひかり",
  "シグナルビーム",
  "ハードプラント",
  "ふんか",
  "ハイパーボイス",
  "ガリョウテンセイ",
  "だんがいのつるぎ",
  "みずのはどう",
  "ハイドロカノン",
  "はどうだん",
  "エアスラッシュ",
  "むしのさざめき",
  "チャームボイス",
  "バークアウト",
  "どろばくだん",
  "めざめるパワー",
  "エアロブラスト",
  "ブラッドムーン",
  "トライアタック",
  "こごえるかぜ",
  "Vジェネレート",
  "エアカッター",
  "ストーンエッジ",
  "ナイトバースト",
  "ぼうふう",
  "エレキボール",
  "フラッシュキャノン",
  "ブルーフレア",
  "こごえるせかい",
  "テクノバスター",
  // FF batch ranged skills
  "妖精の弓",
  "デス",
  "死の指",
  "ホーリーフレア",
  "フレアX",
  "エアロガ",
  "ミストドラゴン",
  "ホーリー弾",
  "メテオ",
  "ブラックホール",
  "アルマゲスト",
  "アポカリプス",
  "フレア",
  "古代魔法フレア",
  "サンダガ",
  "アクアブレス",
  "シューティングスター",
  "マシンガン",
  "銃撃",
  "二丁拳銃",
  "デスペナルティ",
  "実験体召喚",
  "氷の礫",
  "スターダストレイ",
  "ダイストス",
  "ダイス",
  "スケッチ",
  "ヴィエラの弓",
  "釣竿アタック",
  "ぬいぐるみ攻撃",
  "アニマ召喚",
  "ジェクトシュート",
  "カーバンクル召喚",
  "連続魔フレア",
  "フェニックスの炎",
  "王の幻影剣",
  "ギガフレア剣",
  "ニュートンリング",
  "古代魔法",
  "ペイン",
  "グングニル",
  "ハイパードライブ",
  "ブーメラン",
  "アルテマ",
  "重力波",
  "不可視の力",
  "破魔の光",
  "フェニックス召喚",
  "召喚のラケット",
  "祈りの弓",
  "投げる",
  "手裏剣投げ",
  "ビッグショット",
  "アトミックレイ",
  "原子の吐息",
  "メルトン",
  "オートボウガン",
  "カオスバハムート",
  "ダイヤモンドダスト",
  "裁きの雷",
  "メガフレア",
  "聖なる審判",
  "エアロスパーク",
  "衝撃波",
  "不死鳥の翼",
  "ファイア",

  // 犬夜叉 batch ranged skills
  "破魔の矢",
  "飛来骨",
  "冥道残月破",
  "風の傷",
  "狐火",
  "鎖鎌",
  "阿吽の炎",
  "人頭杖の炎",
  "菖蒲の葉",
  "死屍の舞",
  "魂を映す鏡",
  "冥道石",
  "雷のブレス",
  "金剛槍破",
  "蛇骨刀",
  "毒瓶投げ",
  "サッカーボール",
  // ダンジョン飯 batch ranged skills
  "爆発魔法",
  "古代魔術の光",
  "狂乱の魔術",
  "転移の魔術",
  "雷の魔術",
  "水の刃",
  "欲望の囁き",
  "悲鳴",
  "毒胞子",
  "石化の吐息",
  "不協和音の歌",
  // ジブリ batch ranged skills
  "川の流れ",
  "契約の対価",
  "金の誘惑",
  "魔法の編み物",
  "大泣き",
  "目のライト",
  "トウモロコシ投げ",
  "コンペイトウ",
  "空の宅急便",
  "皮肉な視線",
  "絵筆の魔法",
  "森の幻影",
  "王蟲の心",
  "長剣の投擲",
  "飛行石の光",
  "威圧の銃撃",
  "ラピュタの雷",
  "熱光線",
  "飛行艇の機銃",
  "ピッコロの機銃",
  "空の設計図",
  "変身の魔法",
  "呪いの魔法",
  "心臓の契約",
  "清らかな矢",
  "石火矢",
  "火の粉",
  "小さな魔法",
  "変装の魔法",
  "海の魔法",
  "海の母の力",
  "デイダラボッチの影",
  "カタカタ音",
  "紙飛行機",
  "歌の力",
  // まどマギ batch ranged skills
  "光の矢",
  "時間停止の銃撃",
  "迫撃砲の雨",
  "ティロ・フィナーレ",
  // まどか's 無数の光矢 / マミ's 無限の魔弾 / さやか's
  // 剣の雨 all rain down from afar (遠・全体）.
  "無数の光矢",
  "無限の魔弾",
  "剣の雨",
  // ほむら's 時間停止爆撃 / ミサイル一斉射撃 are
  // fired from afar.
  "時間停止爆撃",
  "ミサイル一斉射撃",
  "リボンの拘束",
  "ロッソ・ファンタズマ",
  "お菓子のトランペット",
  "お菓子の国",
  "チーズ投げ",
  "契約の誘い",
  "感情エネルギー回収",
  "ピアノの旋律",
  "バイオリンの音色",
  "円環の矢",
  "悪魔の羽撃",
  "愛の簒奪",
  "嵐の舞台",
  "救済の抱擁",
  "天国の扉",
  "ロウソクの炎",
  "自嘲の炎",
  "影の祈り",
  "影の群れ",
  "閉じた世界の雨",
  "バラの種まき",
  "制服の群れ",
  "夕焼けの鳥群",
  "落書きの悪意",
  "子供の落書き",
  // 夏目友人帳 batch ranged skills
  "名前を奪う",
  "紙人形の舞",
  "式神の群れ",
  "弓矢の狙撃",
  "呪いの矢",
  "陣の魔法",
  "サッカーボール",
  "バレーボール",
  "恋の応援歌",
  "霊感の探知",
  "式の札",
  "壺の封印",
  "蛍の光",
  "影縫い",
  "朝露の一滴",
  "燕の舞",
  "妖の煙幕",
  "酔いの誘い",
  "瓜の蔓",
  "壺の水しぶき",
  "ひよこの鳴き声",
  "影の誘い",
  "川の流れ",
  // デュラララ!! batch ranged skills
  "ダラーズの号令",
  "将軍の演説",
  "罪歌の囁き",
  "自動販売機投げ",
  "オタクの熱弁",
  "漫画の炎上",
  "女将軍の威圧",
  "双子の悪戯",
  "粟楠の威光",
  "愛の執着",
  "裏社会の情報網",
  "違反切符",
  "罪歌の研究",
  "美影の視線",
  "俳優の演技",
  "土煙",
  "プロの仕事",
  "怪力の投擲",
  "感情の読解",
  "アイドルの歌声",
  "首への執着",
  "首捜しの執念",
  "保身の言い訳",
  "看護師の注射",
  "ブルースクエアの号令",
  // Among Us batch ranged skills
  "緊急会議の招集",
  "温室の胞子",
  "ピンクのハート弾",
  "オレンジジュース弾",
  "停電の閃光",
  "闇のベント移動",
  "白の聖なる光",
  "紫の幻惑ガス",
  "紫の毒霧",
  "岩の投石",
  "水色の水鉄砲",
  "冷気のブレス",
  "バナナの皮投げ",
  "灰の煙幕",
  "珊瑚の礁弾",
  "死体の偽装",
  "緊急タスクの号令",
  "政府軍の号令",
  "チャールズの銃撃",
  "ヘリのミサイル",
  "兵士の銃撃",
  "首領の金塊投げ",
  "トパット団の号令",
  "サイボーグの銃撃",
  "水道管の水流",
  "槍の投擲",
  "番人のショットガン",
  "番人の威嚇射撃",
  "紳士の幻惑",
  "北欧の吹雪",
  "冬の吹雪",
  "賭博師のサイコロ",
  "水夫の波",
  "美男子の微笑み",
  "美男子の薔薇",
  "酒豪の瓶投げ",
  "酒豪の火炎瓶",
  "会計士の電卓投げ",
  "貴族の威圧",
  "老人の説教",
  "クレーンの荷物投げ",
  "クールな銃撃",
  "クールな氷弾",
  "コーヒーカップ投げ",
  "熱いコーヒー",
  "元首領の幻惑",
  "貴族の号令",
  "若者の疾走弾",
  "戦車の砲撃",
  "奇人の幻惑",
  "元囚人の脱獄",
  "白服の閃光",
  "狙撃手のライフル",
  "狙撃手の急所撃ち",
  "狩人の銃撃",
  "狩人の罠",
  "東洋の疾走斬り",
  "新兵の銃撃",
  "契約の吸収",
  "フランス人の魅惑",
  "帽子男の帽子投げ",
  "箱の投擲",
  "早撃ちの銃",
  "早撃ちの連射",
  "怪人の幻惑",
  "支部長の号令",
  "職員の書類投げ",
  "職員の説教",
  "妻の説教",
  "息子の呼び声",
  "鋼鉄の投擲",
  "鋼の銃撃",
  "本の虫の本投げ",
  "本の虫の呪文",
  "捕虜の脱出",
  "白い制服の閃光",
  "船員の投擲",
  "通信士の電波",
  "通信士の号令",
  "発明家のガジェット",
  "発明家の爆弾",
  "相棒の銃撃",
  "壁の号令",
  "看守の銃撃",
  "北欧の雪嵐",
  "髭男の投石",
  // フォートナイト batch ranged skills
  "IOの包囲網",
  "IOの暗号",
  "J.B.チンパンスキーのバナナ銃",
  "UFOの光線",
  "アイス・クイーンの氷の鞭",
  "アフロディーテの愛の矢",
  "アブストラクトのペンキ弾",
  "アルテミスの狩猟矢",
  "アンダーライターの保険証書",
  "アントニアの農場銃",
  "エラの時の杖",
  "オリジンのキューブ弾",
  "オレリアの霧の杖",
  "オーシャンのモリ突き",
  "オーダーの号令",
  "カイメラの宇宙銃",
  "カウガールの投げ縄",
  "カウボーイの決闘",
  "カウンテス・ダラクの闇の鞭",
  "カタリストの変革弾",
  "カドルのハグアタック",
  "カドルプールのプールダイブ",
  "カド・ソーンの時盗み",
  "カード王の切り札",
  "ガソリンの火炎瓶",
  "ガラクティコの銀河シュート",
  "キャシディ・クインの孤狼銃",
  "キューブの吸収",
  "キル・スイッチの追跡銃",
  "クラックショットのくるみ割り弾",
  "クリプティックの飛行船砲",
  "クロームの侵食",
  "グアコのワカモレ投げ",
  "ケイシャ・クロスの闇市場銃",
  "サイエンティストの実験光線",
  "サイレンの魅惑の歌",
  "サッカー選手のドリブル",
  "サニーのエイリアン銃",
  "サビナの雪の杖",
  "サンバードの太陽光線",
  "サーカスの大砲",
  "サー・バーガーのバーガー投げ",
  "ザイグとチョッピーのレイガン",
  "ザ・ブラットのフード投げ",
  "シャーロットのプレゼント爆弾",
  "シンギュラリティのレールガン",
  "シンスウェイヴの音波弾",
  "ジェイドの超自然杖",
  "ジェノのゼロポイント掌握",
  "ジギーの衛生銃",
  "ジャングルの罠",
  "ジュールズのグライダーガン",
  "ジョスの混沌薬",
  "ジョニ・ザ・レッドの赤い銃",
  "ジョーンジーのアサルトライフル",
  "ジンジャー・ガンナーのクッキー弾",
  "スカイのオリィ投げ",
  "スカル・トルーパーの骨銃",
  "スキレットのフライパン投げ",
  "スタッシュドの隠し金庫",
  "スノーハートの雪の杖",
  "スノーマンドの雪玉投げ",
  "スローンの指令銃撃",
  "スワンプ・ストーカーの沼銃",
  "ゼウスの雷霆",
  "ゼニスの星の杖",
  "ゼロポイントの封印",
  "ゼロポイントの欠片集め",
  "ゼロポイントの裂け目",
  "ダイヤの閃光",
  "ダーク・ハーベスター",
  "ダービー・ドミネーターのシュート",
  "ティナのダイナマイト",
  "デッドファイアの保安官銃",
  "トゥーナ・フィッシュのトゥーン釣り",
  "トゥーンの泡",
  "トゥーンブラスト",
  "トマトヘッドのトマト投げ",
  "トリアーク・ノックスの三位一体弾",
  "トリアージ・トルーパーの衛生銃",
  "トリンの収束呪い",
  "トリンの収束魔法",
  "トレースの追跡矢",
  "ドリームフラワーの花びら斬り",
  "ノーラン・チャンスの強盗銃",
  "ハイカードのトランプ斬り",
  "ハデスの冥界杖",
  "ハンターの罠",
  "ハンターの聖水",
  "ハーロウのハロウィン杖",
  "バイトの夜襲",
  "バオ・ブラザーズの肉まん投げ",
  "バッド・ブロスの金庫破り",
  "バンカーの罠銃",
  "バンドレットの密林銃",
  "バーバ・ヤーガの鶏の足の家",
  "パイパー・ペイスの配達銃",
  "ビジターのロケット弾",
  "ビッグ・ディルのピクルス投げ",
  "ビーチ・ボンバーの水風船",
  "ピーボディの豆投げ",
  "ピーリーのバナナ投げ",
  "ピーロソファーの哲学バナナ",
  "ファビオの輝くたてがみ",
  "フィッシュスティックの釣り針",
  "フェリシティ・フィッシュの王笏",
  "フレッチャー・ケインの犯罪銃",
  "ブリテ・レイダーの輝く銃",
  "ブルズアイの的当て",
  "ヘイヴンのオアシス水",
  "ヘルシーの銀の杭",
  "ポセイドンの三叉戟",
  "マクシミリアンの空飛ぶ剣",
  "マッドキャップのキノコ胞子",
  "マヤの変装幻惑",
  "マリポーサの蝶の舞",
  "マンクのパンケーキ投げ",
  "ミダスの黄金弾",
  "メイヴェンのIO銃撃",
  "メカのミサイル斉射",
  "メタル・チーム・リーダーの金属ハグ",
  "メデューサの石化視線",
  "メデューサの蛇髪",
  "モーガン・ミストの霧の杖",
  "ライトライダーの光の槍",
  "ラズの呪いの杖",
  "ラブ・レンジャーの愛の矢",
  "リル・ホイップのソフト投げ",
  "リングマスター・スカールの鞭",
  "レクサの狩猟矢",
  "レスラーの炎",
  "レスラーの蝶投げ",
  "レメディの注射針",
  "レリックの古代杖",
  "レーサーの排気炎",
  "ワイルドのサイコロ投げ",
  "ワイルド・カードの切り札",
  "ヴァレリアの炎の鞭",
  "ヴァレンティーナの無法銃",
  "ヴェンジェンスの復讐弾",
  "不老の剣圧",
  "二人のコンビ攻撃",
  "亡霊の銃撃",
  "人形のバラバラ攻撃",
  "人形の行進",
  "仮面の幻影",
  "伯爵夫人の夜会",
  "傭兵の変装",
  "兄弟のコンビ泥棒",
  "冥界の門",
  "剣士の砂嵐",
  "反逆の銃撃",
  "古代の結界",
  "吸血鬼の血の雨",
  "地下組織の号令",
  "変革の幻影",
  "夏の爆弾",
  "夕暮れの蝙蝠",
  "夜の薔薇の毒",
  "大物の釣り上げ",
  "天文台の流星雨",
  "太った魚の水しぶき",
  "女主人のビジネス砲台",
  "女帝の炎嵐",
  "女王のフルーレ",
  "女王の吹雪",
  "孤狼の狙撃",
  "守護者の壁",
  "守護者の結界",
  "密林の罠",
  "小僧のいたずら",
  "少女のリフト",
  "屍の群れ",
  "岩の落石",
  "巫女の結界",
  "強盗団の金庫破り",
  "影の隠れ身",
  "復讐の連射",
  "怪人のサルサ",
  "怪人の暗号",
  "怪人の薬品爆発",
  "想像の幻影斬り",
  "愛の矢の雨",
  "探検家の地図",
  "支配者のドリブル",
  "放浪者の錆嵐",
  "料理人の鉄板焼き",
  "最初の号令",
  "森の魔女の呪い",
  "氷河期の吹雪",
  "沼の罠",
  "海神の大波",
  "海賊船の大砲",
  "炎の旋風",
  "無法地帯の爆発",
  "牢獄の炎嵐",
  "特異点の重力波",
  "犯罪王の金庫破り",
  "狂ったキノコの群れ",
  "現実の書き換え",
  "略奪者の輝き",
  "発電所の放電",
  "的の連射",
  "砂漠の嵐",
  "神の雷嵐",
  "終末の閃光",
  "考古学の呪文",
  "肉汁のスプラッシュ",
  "腐ったバーガーの臭気",
  "船長の宝箱",
  "芸術家の色彩爆発",
  "茂みの隠れ身",
  "荒野の爆走",
  "豹の夜襲",
  "賞金稼ぎの罠",
  "轟音のライブ",
  "追跡バイザーの索敵",
  "配達員の荷物投げ",
  "重戦士の衝撃波",
  "闇の忍び寄り",
  "闇の羽ばたき",
  "隕石の落下",
  "隠し屋の隠れ身",
  "雪だるまの雪嵐",
  "雷の嵐",
  "霧の島の幻惑",
  "霧の逃走",
  "音波のライブ",
  "騎士の終末閃光",
  "騎手の光の突進",
  "髑髏の呪い",
  "魔女の実験",
  "黄金の雨",
  "黒騎士の闇斬り",
  // スマブラオリジナル batch ranged skills
  "フィンガーレーザー",
  "爆弾ばらまき",
  "ギガブレス",
  "ギガロアー",
  "ダークレーザー",
  "オフウェーブ",
  "羽根のオフウェーブ",
  "亜空間爆弾",
  "ミサイル斉射",
  "デュオンブラスト",
  "卿のレーザー",
  "光の裁き",
  "光の波動",
  "ダーズの波動",
  "黒の波動",
  "剣の雨",
  "咆哮の衝撃",
  "要塞の砲撃",
  "トゲの嵐",
  "影の幻惑",
  "波動の掌",
  "ブラスターショット",
  "レーザーの雨",
  "剣の波動",
  "ブーメラン投げ",
  "ブーメランの嵐",
  "スコープショット",
  "連射バズーカ",
  "ファイアブレス",
  "炎の波",
  "火の波動",
  "氷の波動",
  "雷の波動",
  "お菓子投げ",
  "爆走の炎",
  "頭爆弾",
  "爆弾の雨",
  "怨念の波",
  "羽根の嵐",
  "焼けた鉄くず",
  "バケツの雨",
  "目の光線",
  "ギャムギャビーム",
  "ビームの雨",
  "電撃の波",
  "連れ去りの風",
  "二門の連射",
  "回転の斉射",
  "雷弾",
  "雷雲の嵐",
  "人形のビーム",
  "粘液の波",
  "反射の風",
  "剣の投擲",
  "突風のブレス",
  "キャタガードの槍投げ",
  "アーマンの砲撃",
  "追尾ミサイル",
  "ミサイルの雨",
  "レーザーブラスト",
  "ブラスターの雨",
  // APEX batch ranged skills.
  "全能の目",
  "空爆支援",
  "グラップリングフック",
  "ジップライン突撃",
  "ディメンションリフト",
  "スモークランチャー",
  "ローリングサンダー",
  "ノックスガストラップ",
  "ノックスガスグレネード",
  "バンボズル",
  "鏡の舞踏会",
  "アークフェンス",
  "インターセプター・パイロン",
  "ドローンEMP",
  "ニューロリンク・ショット",
  "サイレンス",
  "ブラックマーケットの強奪",
  "シーラ",
  "増幅バリケード・ラッシュ",
  "ブラックホール",
  "グラビティリフト・バースト",
  "ナックルクラスター",
  "マザーロード",
  "ミサイルスワーム",
  "ジェットダイブ",
  "エキシビット",
  "心臓の狙撃",
  "アークスネア",
  "ライオットドリル",
  "レッキングボール",
  "スナイパーズマーク",
  "エコーの一撃",
  "ピアシング・スパイク",
  "ダークヴェール",
  "ウィスラー",
  "テンペスト・バースト",
  "エナジーバリケード",
  "ヴォイド・ネクサス",
  "ダブルタップ・アロー",
  "スティンガーボルト",
  "キックスタート・ドローン",
  "ニトロゲート・ラッシュ",
  "ヴォイド・オーブ",
  "サウンドウェーブ・バースト",
  "ギフティ・ローディー",
  "APEXゲームの号令",
  "スマートピストル",
  "サルボ・コア",
  "司令官の号令射撃",
  "ミリシアの斉射",
  "ノーススター・ミサイル",
  "ネメシス・バースト",
  "シンジケートの制裁",
  "シルバ製薬の注射",
  "偽りの放送",
  "ハッキング・ショット",
  "養護施設の号令",
  "リング設計者の放電",
  "父の遺した設計図",
  "ブランチウムの光",
  "研究者の観測",
  "重力の悪戯",
  "羽根の嵐",
  "スポンサーの宣伝",
  "電撃パルス",
  // クロノトリガー batch ranged skills.
  "ルミネール",
  "カミナリ",
  "アイス2",
  "ダークボム",
  "天の光",
  "影の魔法",
  "ハレーション",
  "時の導き",
  "未来の光線",
  "戦神の魔法",
  "ゴーレム召喚",
  "闇のブレス",
  "魅惑のキッス",
  "恐竜の咆哮",
  "夢の光",
  "優しい光",
  "発明の炎",
  "統括の光線",
  "レーザースピン",
  "ダイノテイル",
  "黒い風",
  "破滅の雨",
  "時空の波動",
  "謎の波動",
  "変幻の術",
  "正義の号令",
  "突風",
  // 魔法少女ノ魔女裁判 batch ranged skills.
  "魔女殺し",
  "正義の断罪",
  "洗脳の言葉",
  "液体の絵筆",
  "視線の支配",
  "魂の入れ替わり",
  "詐欺師の舌",
  "幻視の狙撃",
  "発火",
  "浮遊の舞踏",
  "千里眼の配信",
  "天使の光",
  "大魔女の裁き",
  "断罪の鎖",
  "魔女の抱擁",
  "眠りの小説",
  "絵の具の嵐",
  "舞台の喝采",
  "完璧な声真似",
  "過去の残像",
  "炎の壁",
  "探偵の推理",
  "令嬢の舞踏会",
  "コメントの嵐",
  "裁判の号令",
  "看守の鉄鎖",
  "闇の波動",
  "ビネガーの結界",
  "ハートの嵐",
  "真空の刃",
  "テレパシーの波動",
  "電撃の咆哮",
  "双子の旋風",
  "便利道具の爆発",
  "緑の波動",
  "ピクルの咆哮",
  "スピードの波動",
  "ピンクの電磁波",
  "支配の電波",
  "でたらめな突撃",
  // 魔法少女ノ魔女裁判 batch all-target skills.
  "断罪の鎖",
  "魔女の抱擁",
  "眠りの小説",
  "絵の具の嵐",
  "舞台の喝采",
  "完璧な声真似",
  "過去の残像",
  "炎の壁",
  "探偵の推理",
  "令嬢の舞踏会",
  "コメントの嵐",
  "裁判の号令",
  "看守の鉄鎖",
// グランブルーファンタジー batch 遠距離技
  "雷光の突進", "銀の策謀", "風の囁き", "闇の誘惑", "ユエルの狐火の舞", "氷晶の杖",
  "封鍵の力", "賢者の封印", "錬金の杖", "幻惑の杖", "魔女の微笑み", "エーテリアルボウ",
  "風の矢雨", "地獄の業火", "カジノの銃撃", "女主人の微笑み", "星の杖", "風の杖",
  "野生の咆哮", "ランスロットのブリザード", "祈りの杖", "ジークフリートの黒竜の咆哮", "紅の突進", "闇の鎌",
  "クリンチャー", "金の矢雨", "赤の突進", "水の舞", "フェニックス・フレア", "闇の蹴り",
  "セブン・スターズ", "アン・ドゥ・トロワ", "ラスト・オーダー", "火の弾雨", "砂の舞", "ヴィーラの闇の誘惑",
  "緋の舞", "メビウスの杖", "ペトラの風の杖", "銀の銃撃", "銀の狙撃", "天の力",
  "梵天の蹴り", "吸血の杖", "歌う竪琴", "炎の突進", "ヒロイックボウ", "フィーナの風の矢雨",
  "刀の舞", "メロディックスフィア", "ストラトゥムバンカー", "狙撃の雨", "ベアトリクスの剣の舞", "オーラフラジェルム",
  "怪盗の微笑み", "リング・オブ・サン", "コンジュンクション", "天秤の裁き", "斧の舞", "ホワイトウイング",
  "王女の蹴り", "大地の蹴り", "風の斧", "フォルテの竜の咆哮", "ロザミアの双剣の舞", "メテオラ",
  "イングヴェイの傭兵の銃撃", "シャノワールの怪盗の微笑み", "風の舞", "アンスリアの踊り子の舞", "グリダーヴォル", "メタルハンド",
  "爪の舞", "石化の瞳", "世界樹の加護", "グレアの竜の咆哮", "竜の蹴り", "ゴシックの銃",
  "影蛇の牙", "ガーンディーヴァ", "イルザの狙撃の雨", "風の竜巻", "ティアマトの竜の咆哮", "ロボミのレールガン",
  "ホワイトホーク", "職人の銃撃", "賢者の杖", "賢者の蹴り", "風の槍雨", "闇の剣舞",
  "ロベリアの調べ", "土の短剣舞", "アラナンの杖", "ハーゼリーラの風の槍雨", "ニーアの銃", "闇の弾雨",
  "巨漢の蹴り", "絵描きの筆", "セレフィラの杖", "ツバサの風の剣舞", "フーちゃんの風", "三姉妹の歌",
  "ヘルメスの杖", "ユリウスの賢者の封印", "ターニャの蹴り", "水の刀舞", "水の星晶獣の力", "巨漢の斧",
  "蛇の星晶獣の力", "エルドラドの杖", "溶岩の業火", "アルビオンの杖", "セラフィムボウの杖", "光の短剣舞",
  "ジンの風の槍雨", "吸血姫の杖", "オルキスの杖", "ソーラーセイルの杖", "阿吽の破弓", "阿吽の矢雨",
  "シュラの炎の突進", "森の星晶獣の杖", "土の舞", "フローレスの杖", "ウィンドブレスの杖", "イーグルアイの弓",
  "フェザーの矢雨", "フロストバイトの杖", "ゼヘクの突進", "セイクリッドの杖", "ハニービーの杖", "カシウスの剣舞",
  "イサックの杖", "ナタクの突進", "トゥルーブレイドの杖", "ティコの杖", "ショウの刀舞", "ミランダの杖",
  "アズサの刀舞", "ベンジャミンの杖", "イーウィヤの風", "クピドの弓", "クピタンの矢雨", "イッパツの蹴り",
  "シルフの風", "ヨウの刀舞", "自由の咆哮", "マナマルの杖", "エイレアの杖", "ジャミルの剣舞",
  "エリカの杖", "ジェシカの杖", "ボーマンの弓", "ボーマンの矢雨", "親愛の舞", "アリアの杖",
  "エリンの杖", "フライデーの銃", "フライデーの弾雨", "サンドリヨンの杖", "ヘカテーの杖", "闇の魔女の微笑み",
  "ヤイアの杖", "ジャスミンの杖", "カロの剣舞", "カンターテの杖", "イカロスの飛翔", "ラガッツォの剣舞",
  "姉妹の杖", "パリスの弓", "パリスの矢雨", "サビルバラの杖", "忍の分身", "師弟の杖",
  "ボレミアの杖", "ローアインの杖", "ユーリの杖", "ロベルティナの杖", "サブリナの杖", "ラジエルの光",
  "スピナーの杖", "チチリの火", "クロエの杖", "スイの杖", "さとの杖", "ミリンの杖",
  "アミの杖", "シュシュクの水", "セワスチアンの杖", "ノワールの剣舞", "ナーヴェの杖", "四象の咆哮",
  "ツクヨミの月", "ジョイの杖", "シュクラの杖", "シェリーネの杖", "ピィジウの四象の咆哮", "ラヴィリタの杖",
  "師弟の錬金", "スクルドの杖", "ハウヘトの杖", "ジョエルの杖", "ダリダラの杖", "アマテラスの太陽",
  "ルロウホロウの杖", "コンスタンツィアの杖", "マッコイの銃", "マッコイの弾雨", "アンジェの杖", "星晶の輝き",
  "エキドナの蛇", "パラシュラーマの斧の舞", "フィルキスの杖", "フェルルカの杖", "マヌ＝ポヌマウの杖", "シャオの杖",
  "ノトスの風", "モルドレッドの剣舞", "ココピオの杖", "アルバの杖", "ビィの炎", "ベネディーア",
  "操舵士の銃撃", "ガンバンテイン", "エーケイ・フォーエイ", "老銃士の銃撃", "エターナル・ラヴ", "シェロの杖",
  // シャドウバース batch 遠距離技
  "冥府への道", "ルーンの貫き", "竜化の爪", "血の宴", "聖なる裁き", "操り人形の共鳴",
  "暁の導き", "モーニングスターの輝き", "世界の静止", "粛清の光", "森番の矢", "遺された言葉",
  "娘の歌", "竜の子守歌", "錬金の爆発", "偽りの世界", "騎士団の咆哮", "発明家の奇策",
  "バニーの銃撃", "兎の跳躍", "盗賊の奇襲", "加速世界の崩壊", "贖罪の光", "哀しみの旋律",
  "妖狐の舞", "竜の一族の咆哮", "陽炎の斬撃", "吸血鬼の夜宴", "創造主の雷", "次元の杖",
  "黒の人形の呪い", "月下の咆哮", "水の龍気", "正しい流れの裁き", "龍の吐息", "竜巻の渦",
  "異端の力", "極楽の宴", "問題児の指導", "完璧なアイドルの輝き", "ステージの閃光", "童話の魔法",
  "呪いの図書館", "粛清の炎", "光の矢", "次元超越", "魔女の秘術", "愛の矢",
  "マリーの騎士の号令", "ルーンの閃光", "魔力の奔流", "奈落の叫び", "聖なる光", "次元の門",
  "メイドの連撃", "死霊の呼び声", "ケルベロスの顎",
  // SCP batch 遠距離技
  "視線の死角", "慟哭の疾走", "適応進化の咆哮", "くすぐりの波", "腐食の指", "旧AIのハッキング",
  "施設の掌握", "憑依仮面の囁き", "仮面の支配", "神の一言", "精密化の歯車", "目の玉の凝視",
  "アイポッドの群れ", "耳の造形", "感染の拡散", "悪い音楽の誘い", "血の楽譜", "反ミームの忘却",
  "吹き抜け階段の落下", "闇の顔", "紅海の鏡", "異次元の扉", "コーヒーの一杯", "無限のIKEAの迷路",
  "店員の襲撃", "傍観者の煙草", "認識されない一撃", "提案群の真実", "七つの封印", "殺戮の嵐",
  "大地を枯らす足跡", "九尾の狐の炎", "肝臓喰らいの誘惑", "沼地の女の誘い", "沼の抱擁", "誰も気づかない悪戯",
  "不死身博士の奇策", "クレフの銃口", "現実改変の訓練", "蝶の舞う奇襲", "ギアーズの冷徹な分析", "機械仕掛けの罠",
  "主人公の不運", "文書保管庫の知識", "1981年のテープ", "写真越しの手", "ポラロイドの窓", "評議会の指令",
  "レッド・ライト・ハンド", "最高額の落札", "異常のオークション", "デルタ司令部の策謀", "蛇の手の解放",
  // 北斗の拳＋キン肉マン batch ranged skills
  "北斗剛掌波", "無想陰殺", "ジャギの銃撃", "先代伝承者の威圧", "封印された拳の解放", "主家を支える誓い",
  "母の願い", "姉の決意", "南斗孤鷲拳・飛燕流舞", "南斗水鳥拳・飛翔白麗", "血粧嘴", "南斗白鷺拳・烈脚空舞",
  "天翔十字鳳", "風の旅団の突撃", "朱の軍団の炎", "若草色の軍団の突撃", "雲の如き乱撃", "海の兵団の策謀",
  "天才軍師の号令", "経絡秘孔の実験", "天狼の遠吠え", "金色の衝撃波", "紫の光の連撃", "魔闘気の奔流",
  "暗琉天破", "修羅を喰らう羅刹", "捨明王の乱撃", "ユダ軍の奇襲", "鉱支猫牙拳", "小男の奇策",
  "木人形狩りの罠", "少年奴隷の潜入", "自爆のダイナマイト", "天帝の光", "北斗の軍のリーダーの号令", "ヨーヨーの連撃",
  "レイの妹の祈り", "天帝の威光", "帝都の圧政", "賞金稼ぎの銃", "アインの追跡", "幼い祈り",
  "父の形見の歌", "愛を説く声", "親友への想い", "許婚の祈り", "カイオウへの嘆願", "死の海の荒波",
  "ラオウの息子の咆哮", "ジュウケイの影", "暴徒集団Zの突撃", "ダイナマイトの脅し", "南斗爆殺拳", "大地の背中",
  "風殺金剛拳", "ブーメランの刃", "ゲリラの奇襲", "監獄の拷問", "子供兵の突撃", "KINGの威圧",
  "KINGの略奪", "KINGの拷問", "泣き虫の号泣", "名も無き修羅の襲撃", "郡将の号令", "両眼を裂かれた者の怒り",
  "種もみの祈り", "老女の銃撃", "48の殺人技の乱舞", "カーフ・ブランディング", "ロビン・スペシャル", "ベアークローの乱撃",
  "ブロッケン・バスター", "キャメルクラッチ", "横綱の突進", "アパッチのおたけび", "ウ・ラ・ラの突撃", "師匠の教え",
  "五つの角の乱舞", "メープルリーフの突進", "カナダコンビの連携", "スカイ・ドライバー", "空からの急降下", "立方体の圧殺",
  "ベンキ・スプラッシュ", "便器の渦", "カレー・ルーの熱波", "スパイスの爆発", "水晶の輝き", "スフィンクスの謎かけ",
  "謎のピラミッド", "王者の威厳", "ハワイ王者の連撃", "ナチスの鉄拳", "大王の説教", "王の威厳",
  "王家の教え", "王妃の投げ", "執事の采配", "委員長の采配", "超人委員会の号令", "実況のマイク",
  "場外アナウンス", "教師のチョーク", "記者の閃光", "異次元吸引", "四次元空間の渦", "バネの跳躍",
  "悪魔霊術・血しばり", "カーメンの包帯", "雲の隠れ身", "カセットの録音", "竜巻地獄", "砂地獄",
  "屑鉄の雨", "忍者の手裏剣乱舞", "宇宙地獄", "ワニの顎の乱舞", "地獄の九所封じ", "大魔王の威圧",
  "知性の神の策略", "技巧の神の罠", "業火のクソ力", "強力の神の拳", "飛翔の神の舞", "マンモスの突進",
  "師匠の十字架", "監獄の檻", "オメガハンドの握撃", "石柱の崩落", "万力の締め付け", "エンジンの爆走",
  "二輪の突撃", "鷹の急降下", "VTRの再生", "ビデオの早送り", "攪拌の渦", "100トンの重圧",
  "鼻の挟み撃ち", "豹の跳躍", "石の体当たり", "キャノン・ボールの直撃", "砲弾の乱射", "マスク狩り",
  "完璧超人の教え", "ネジの乱舞", "剣玉の連撃", "超人閻魔の裁き", "完幻の世界", "完肉バトルシップシンク",
  "北極の吹雪", "毒蛇の群れ", "完昇の光", "成長の爆発", "鉄鋲の乱射", "完掌の衝撃波",
  "水中の渦", "斑点の幻惑", "タイヤの切り裂き", "銀のダンベル", "蜃気楼の幻", "深淵の炎",
  "風の痛み", "正義の裁き", "大地の角", "星の輝き", "闇烏の羽ばたき", "アリステラの鉄腕",
  "氷上の惨殺", "海賊の略奪", "歯車の噛み合い", "天道虫の羽根", "鉄狼の牙", "星座の輝き",
  "月面のクレーター", "溶融の熱波", "刺青の呪い", "電圧の放電", "フライング・ニードロップ", "トランプの凶器",
  "死のイリュージョン", "爆発の煙幕", "美しきエルボーの連打", "骨の投げつけ", "キン骨マンへの忠誠", "怪獣の雄叫び",
  "小さな怪獣の突進",
  // マクドナルド batch ranged skills
  "早起きのついばみ", "発明品の暴走", "マック・ザ・ナイフ", "スピーディー・デリバリー", "コズモクランドの交易", "マイクの歌声",
  "おばさんの愛情", "おばさんの小言", "フライのつまみ食い", "ドリンクのしぶき", "グーシューター", "魔法の杖の一振り",
  "テクノなダジャレ", "フロステットズの歌声", "スケッチブックの説明",
  "シェイクの波", "ハンバーガー強奪作戦", "市長の号令", "巡回パトロール", "ディップ・オ・マチック", "ポンポンの群れ",
  "S.S.フィレオフィッシュ号の砲撃", "月夜のジャズ", "ハンバーガーヘッドの突進", "コスチュームパレード", "6本腕の収集", "台本の丸呑み",
  "わんわんの遠吠え", "緑のモジャモジャの突撃", "シリー・シングアロング", "目玉ハンバーガーの群れ", "ハッピーセットの行進", "ポテトの山",
  "ストローの吸引", "M.C.キッズの冒険", "環境を守る突撃", "ツインテールの旋風", "ハムスターの丸呑み", "アートコレクションの展示",
  "ファッションの助言", "激励スピーチ", "クールな冒険", "夢追い人のステージ",
  // GTA batch ranged skills
  "サイレント・ドライブバイ", "愛と裏切りの銃弾", "闇の買収", "拷問の調べ", "忠臣の拳銃", "コロンビア・カルテルの罠",
  "爆弾仕掛け", "爆発物の雨", "ハワイアンの銃弾", "ドンの報復", "弁護士の詭弁", "白スーツの銃撃",
  "麻薬王の銃弾", "ヨットの砲撃", "武器商人の乱射", "土地買収の圧力", "情報の取引", "裏切りの銃弾",
  "狂犬の銃撃", "ローライダーの疾走", "バリオスのドライブバイ", "腐敗警官の銃弾", "手下の銃撃", "真実の啓示",
  "工作員の暗殺", "姉の叱咤", "復讐の銃弾", "ジャマイカの銃撃", "武器の密輸", "荒くれ者の銃撃",
  "冷酷な裏切り", "没落ドンの銃弾", "伝説の拳銃", "バイカーの銃撃", "ロストの暴走", "引退強盗の銃撃",
  "成り上がりの銃撃", "ストリートのドライブ", "狂気の銃乱射", "車椅子の策謀", "お調子者の銃撃", "FIBの銃撃",
  "汚職捜査官の銃撃", "金の弾丸", "カルテルの銃撃", "妻のヒステリー", "ゲーマーの反撃", "流れ者の銃撃",
  "女戦士の銃撃", "陰謀論の暴露", "密輸王の銃撃", "金のチェーン", "ラッパーのフロー", "デュオのハーモニー",
  "連絡役の銃撃", "エージェントの銃撃",
  // NARUTO batch ranged skills
  "楔の雷遁", "写輪眼の火遁", "風遁・突破", "シカダイの影縫い", "いのじんの超獣偽画", "雷遁・雷球",
  "土遁・土竜弾", "鵺の呼び声", "封印の水遁", "泣き声の波動", "月下の斬撃", "全能の魅了",
  "神樹の実", "釣り針の拘束", "少名毘古那の黒棒", "転生眼の金輪転生爆", "転生眼の衝撃", "楔の黒棒",
  "科学忍具の銃撃", "破壊光線", "真炎", "炭素の弾丸", "写輪眼の幻術", "操具の乱舞",
  "白チャクラの刀", "猿飛の豪火球の術", "写輪眼の火炎", "火遁・鳳仙火の術", "火遁・豪龍火の術", "火遁・龍火の術",
  "奈良の叱咤", "寄壊蟲の群れ", "根の心転身の術", "砂の風の刃", "砂の傀儡の糸", "塵遁・原界剥離",
  "土影の溶怪の術", "白眼の索敵", "悲観の雷遁", "赤い瞳の雷遁", "冷気の刀", "天送の術",
  "雷遁・雷光柱", "水遁・水牙弾", "霧の水龍弾の術", "縫針の糸", "魔笛・夢幻音鎖", "蜘蛛巣花",
  "晶遁・破晶降龍の術", "晶遁の力", "水鉄砲", "若蛤蟆の水鉄砲", "小蛤蟆の水鉄砲", "仙術・風遁",
  "仙術・水遁", "蛇の疾走", "零尾の闇咆哮", "巫女の封印", "封印の巫女", "少女の祈り",
  "ローランの光", "雪の舞", "氷遁・白狼雪崩の術", "氷遁・氷鯨の術", "火遁・龍炎の術", "火遁・豪炎球の術",
  "散千烏の術", "水遁・水飴拿原", "二尾の火炎", "四尾の溶遁", "泡沫の術", "七尾の鱗粉",
  "雨隠れの術",
  // モンスト batch ranged skills
  "背徳の拡散弾", "ラファエルの癒しの水流", "聖告のラッパ", "懺悔の光", "神の声", "守護の炎",
  "蒼天の槍", "翠玉の弓", "八雲の霊力", "新世界の扉", "賛美の歌", "純白の魔法",
  "聖なる竪琴", "慈悲の光", "光の使徒の杖", "輪廻の輪", "悪夢の霧", "久遠の時の砂",
  "無限の輪", "月の光", "白黒の双銃", "智恵の書", "海割りの杖", "方舟の波",
  "マナの希望の光", "予言の星図", "不和の金の林檎", "名探偵の推理", "リリスの夜の魔術", "地獄の大公の炎",
  "虚偽の仮面", "アザゼルの堕天", "雷の魔神の雷", "契約の炎", "原初の海", "女帝の鳳凰",
  "地獄のギター", "ハーレーXの暴走", "太陽の鏡", "月の杖", "黄泉の炎", "火の神の炎",
  "福の釣り竿", "八岐の櫛", "傾国の妖術", "玉藻前の九尾の炎", "陰陽の術", "第六天魔王の火縄銃",
  "伊達政宗の三日月", "麒麟の智", "沖田総司の桜", "大盗賊の煙管", "邪馬台国の鏡", "天草の救世",
  "猿飛佐助の猿飛", "妖術の扇", "水墨の筆", "六歌仙の和歌", "神槍グングニル", "悪戯の炎",
  "愛と美の光", "虹の橋の角笛", "エジプトの女王の蛇", "緑の義賊の弓", "林檎の射手の弓", "千夜一夜の物語",
  "魔法のランプ", "太陽の竪琴", "アテナの梟", "雷霆", "神々の女王の孔雀", "月と狩りの弓",
  "旅と商いの杖", "酒と豊穣の杯", "豊穣の麦", "春と冥界の石榴", "かまどの火", "愛と美の貝殻",
  "愛の神の弓", "牧羊の神の笛", "渇望の果ての理想郷", "悠久の聖海", "桃源の仙境", "堕罪の楽園",
  "夢幻の不死の幽境", "遥けき電影の樂天地", "怨炎", "約束の地", "破滅の渦", "歓喜の平原",
  "終末論の書", "森羅万象の特異点", "焔の摩天の炎", "裏切りの使徒の銀貨", "理念の化身の鏡", "反定立の鏡像",
  "複合の迷宮の糸", "矛盾の存在の輪", "叫喚地獄の叫び", "噂の口の泡", "混沌の鍋のスープ", "次元の亀裂の渦",
  "無慈悲の病院の注射器", "生存の狩人の弓", "恐怖の案山子の烏", "黄金の花粉の花", "感染の胚の霧", "変形の蝶の羽",
  "愛の蜘蛛の糸", "腐食の錆の霧", "指切りの契りの糸", "毒の小鳥の羽", "二重の嘘の仮面", "菜の花の精の花",
  "忍辱の菩薩の光", "様の化身の姿", "懈怠の魔の霧", "轟絶の歌姫の歌", "夜の小夜曲の調べ", "夜想曲の鍵盤",
  "鎮魂歌の調べ", "愛の装飾の花", "脳髄の花の思考", "霧の幻影の霧", "助言の魔の書", "レンのオラゴン",
  "水澤葵の蒼", "影月明の神威", "皆実の癒し", "オラゴンのオラゴン", "伝説の赤龍の炎", "神威の雷切",
  "フォックスメタルの狐", "狼のエージェントの銃", "春馬のルシファー", "塞外の美女の琵琶", "七福神の弁財天の琵琶", "殺意の歌姫の歌",
  "悟りの妖怪の目", "黄金の画家の絵筆", "光の聖者の杖", "もののけの少女の面", "猫の神の鈴", "箱の中の猫の箱",
  "蝶の姫の蝶", "月の巫女の杖", "記憶の少女の欠片", "三途の川の渡し船", "不思議の国の少女のトランプ", "美しき氷の女王の氷",
  "千早の巫女の矢", "蒙古の覇者の弓", "背徳の銃士の二丁拳銃", "魔女の夜の炎", "第六天魔王Xの火縄銃", "弥勒の菩薩の光",
  "灼熱の踊り子の踊り", "桜の魔法少女の杖", "蝶の女王の羽", "白雪の姫の林檎", "花ノ国の精の綿毛", "小さな方舟の光",
  "水無月の揚羽の羽", "運命の三女神の糸", "妖精王の羽", "ラブリードリィのドリル", "紫苑の花の花", "三千院の巫女の祈り",
  "寿限無の落語家の扇子", "冥界の旅人たちの地図", "電磁の魔王の電磁", "水戸黄門の印籠", "星霜の時の星", "いろはの巫女の歌",
  "月の麗人の月", "二重人格の紳士の薬瓶", "二人の絆の力", "終末の運命共同隊の銃", "魔法のメルルンの杖", "ストライクのストライク",
  "ヤバい女子高生たちのヤバさ", "理解の天使の光", "楽聖のピアノ", "神童のバイオリン",
  // パズドラ batch ranged skills
  "ヒートブレス", "コールドブレス", "ウィンドブレス", "ソーラーブレス", "ムーンブレス", "ダークサイド",
  "エキドナの火炎", "セイレーンの歌声", "アルラウネの花粉", "エンジェルの光矢", "バハムートの烈火", "リヴァイアサンの大渦",
  "神龍の天雷", "ティアマットの原初の潮", "ミネルヴァの知恵", "ネプチューンの海", "セレスの豊穣", "ヴィーナスの愛",
  "ハーデスの冥界", "ヘルメスの神速", "アルテミスの月弓", "アポロンの陽光", "ペルセポネの春の訪れ", "ヘスティアの竈の火",
  "テテュスの海", "クロノスの時", "ウラノスの天空", "イズンの林檎", "フレイヤの愛の矢", "ロキの悪戯の罠",
  "カグツチの火", "アマテラスの日輪", "ツクヨミの月読", "アメノウズメの舞", "ウミサチヤマサチの釣り", "クシナダヒメの稲穂",
  "イザナギの天沼矛", "オオクニヌシの国造り", "ホルスの眼光", "イシスの水", "ソーラーレーザー", "審判の刻",
  "セトの砂嵐", "ヌトの星空", "オシリスの裁き", "ハトホルの聖命", "ネフティスの冥霊", "シヴァの第三の目",
  "ラクシュミーの幸運", "パールヴァティの山", "インドラの雷霆", "ヴリトラの闇", "クリシュナの笛", "サラスヴァティの聖流",
  "ヴィシュヌの創造", "ガネーシャの学問", "ラファエルの癒しの水", "ガブリエルの聖告", "ルシファーの堕天", "ロズエルの緋",
  "ファミエルの蒼", "ルエルの翠", "アリエルの光", "ルミエルの闇", "ベリアルの虚言", "アモンの深淵",
  "アスタロトの地獄", "バアルの雷霆", "堕ルシの堕天", "レイランの朱雀", "カリンの青龍", "メイメイの玄武",
  "サクヤの麒麟", "アンドロメダの星海", "オデュッセウスの知略", "大喬＆小喬の双華", "甘寧の金鈴", "貂蝉の傾国",
  "司馬懿の鬼謀", "毛利元就の三本の矢", "石田三成の西軍", "明智光秀の麒麟", "稲姫の清廉", "ねねの北政所",
  "お市の浅井", "濃姫の蝮", "織田信長の第六天魔王", "クレオパトラの魅惑", "ジャンヌ・ダルクの聖女の剣", "アンタレスの蠍",
  "スピカの乙女", "レグルスの心臓", "大威徳明王の六面", "摩利支天の陽炎の舞", "帝釈天の叡智の雷", "金剛夜叉明王の五眼",
  "クー・フーリンのゲイ・ボルク", "スカアハの影", "ルーの光", "モリガンの戦争", "ブリギットの炎", "イシュタルの愛",
  "マルドゥクの創造", "フレイドの炎", "ニーズヘッグの世界樹", "服部半蔵の鬼", "風魔小太郎の風魔", "猿飛佐助の猿飛の術",
  "霧隠才蔵の霧隠れ", "ウィルオーウィスプの焔", "ケルピーの湖", "トレントの森", "ピクシーの光", "シャイターンの怒り",
  "ウンディーネの愛", "シルフの自由", "ジーニャの富", "タナトスの死", "カラットの宝石", "シルクの宝石",
  "カメオの宝石", "孫尚香の弓", "ゼウスの雷霆の槍", "ヘラの女王", "ベルゼブブの蠅", "イザナミの黄泉の国",
  "メジェドラの冥護", "ワダツミの大海", "ノアの方舟の波", "トトの知恵", "ソティスの暁", "スフィンクスの謎",
  "かぐや姫の月光", "アーミルの遊楽", "メフィストの契約", "ソニア＝グランの継界", "セラフィスの灼熱", "アグニの火",
  "インディゴの藍", "レジェロンテの蒼", "グリモワールの魔導", "大天狗の天狗", "ミルの光", "ガイノウトの機",
  "リンシアの水", "ヴォルスーンの火", "スカーレットの緋", "ノルディスの氷", "ゼローグ∞の幻", "ヘルの冥界",
  "ヘイムダルの虹", "ヤマツミの山", "タケミカヅチの雷", "ヨルムンガンドの世界", "エーギルの海", "デウス＝エクス＝マキナの機械",
  "ヨルズの万", "ケプリの暁", "ルシャナの唱導", "ゼウス・ディオスの天地", "ゼウス・ヴァルカンの業断", "ゼウス・マーキュリーの海澪",
  "ヘラ・イースの氷零", "ヘラ・ウルズの魔炎", "ヘラ・ベオークの創樹", "ヘラ・ソエルの輝冥", "サンダルフォンの瞑奏", "ゼウス＆ヘラの神王妃",
  "アザゼルの堕天の翼", "オーディンのグングニル", "メタトロンの天の声", "ソニアの赤龍", "カーリーの秘", "ウルドの過去",
  "ヴェルの現在", "スクルドの未来", "風神の風", "雷神の雷", "アメノミナカヌシの天", "カミムスビの神産巣日",
  "ヨグ＝ソトースの無尽", "ネイの零龍", "コットンの玩龍", "イルムの幻魔", "ズオーの幻魔", "グレモリーの魔神爵",
  "シェリアスの龍帝王", "エスカマリの裁秤", "カエデの碧龍", "カンナの日龍", "ティフォンの黒龍", "バルディンの灼龍",
  "ダンタリオンの魔公爵", "パイモンの聖魔王", "アテンの太陽", "シェアトの衛瓶", "ルーツの龍帝王", "ジュリの双華",
  "エルゲヌビの双児", "イデアルの龍契", "スオウの龍契", "キリの龍契", "ターディスの龍契", "リィの龍契",
  "クーリアの龍契", "リューネの青龍", "シルヴィの緑龍", "サレーネの秘境", "ヴェロアの幽城", "ゼラの孤峰",
  "マドゥの禁窟", "リーチェの絶島", "セイナの式神", "リュウメイの式神", "ミカゲの式神", "ナツルの星",
  "フィリスの星", "ロゼッタの星", "アトリの幻画", "カイシュウの幻画", "イライザの幻画", "マリエルの龍楽",
  "ヴィオーネの龍楽", "ミオンの龍楽", "ドラールの玩具", "シャードラの玩具", "トイトプスの玩具", "フェリオの玩具",
  "ピエドラの玩具", "ヘパイストスドラゴンの鍛冶", "ノアドラゴンの方舟", "ガイアドラゴンの大地", "ゼウスドラゴンの全能", "ヘラドラゴンの神妃",
  "ティラノスの爆炎", "プレシオスの氷塊", "ブラキオスの大花", "プテラドスの太陽", "デスピナスの月光", "バハムートの竜王の咆哮",
  "リヴァイアサンの深海", "神龍の天の恵み", "ティアマットの混沌", "ミネルヴァの戦いの炎", "ネプチューンの三叉", "ハーデスの冥府",
  "ヘルメスの旅路", "アポロンの竪琴", "テテュスの潮", "ウラノスの星空", "ウミサチヤマサチの海山", "イザナギの天地開闢の剣",
  "オオクニヌシの出雲", "ホルスの天空", "ラーの太陽", "アヌビスの冥界", "セトの砂漠", "ヌトの天蓋",
  "オシリスの豊穣", "シヴァの破壊", "インドラの守護", "ヴリトラの渦", "クリシュナの勇将", "ヴィシュヌの秩序",
  "ガブリエルの楽園", "ウリエルの懺悔", "ルシファーの背徳", "アモンの渦", "バアルの嵐", "堕ルシの深淵",
  "レイランの火", "カリンの水", "メイメイの大地", "サクヤの極光", "アンドロメダの蒼鎖", "甘寧の水兵",
  "毛利元就の結束", "石田三成の義", "織田信長の天下布武の旗", "アンタレスの烈機星", "レグルスの王星", "大威徳明王の水牛の角",
  "帝釈天の金剛杵", "金剛夜叉明王の金剛の鈴", "クー・フーリンの光", "ルーの太陽", "マルドゥクの神王", "フレイドの龍炎",
  "トレントの賢人", "シャイターンの爆炎", "シルフの大地", "ゼウスの全能", "ヘラの神妃", "ベルゼブブの王",
  "メジェドラの闇", "ワダツミの海神", "スフィンクスの獅子", "ソニア＝グランの龍", "セラフィスの龍", "アグニの炎",
  "インディゴの龍", "レジェロンテの龍", "大天狗の神通力", "ガイノウトの龍", "リンシアの龍", "ヴォルスーンの龍",
  "スカーレットの龍", "ゼローグ∞の龍王", "ヘイムダルの角笛", "ヤマツミの峰", "タケミカヅチの武", "エーギルの巨人",
  "デウス＝エクス＝マキナの神", "ヨルズの龍", "ゼウス・ディオスの神王", "ゼウス・ヴァルカンの神王", "ゼウス・マーキュリーの神王", "ヘラ・ウルズの神妃",
  "ヘラ・ソエルの神妃", "サンダルフォンの神", "ゼウス＆ヘラの神々", "オーディンの全能の槍", "メタトロンの審判の光", "ソニアの龍喚",
  "カーリーの女神", "風神の嵐", "雷神の太鼓", "アメノミナカヌシの御中主", "ヨグ＝ソトースの門", "ネイの龍喚",
  "コットンの龍喚", "イルムの陣", "ズオーの陣", "シェリアスの龍", "エスカマリの鋼星", "カエデの龍喚",
  "カンナの龍喚", "ティフォンの契士", "バルディンの契士", "ダンタリオンの魔", "パイモンの魔王", "アテンの神",
  "シェアトの鋼星", "ルーツの龍", "ジュリの龍喚", "エルゲヌビの星", "イデアルの龍", "スオウの龍",
  "キリの龍", "ターディスの龍", "リィの龍", "クーリアの龍", "リューネの龍契", "シルヴィの龍契",
  "サレーネの大魔女", "ヴェロアの大魔女", "ゼラの大魔女", "マドゥの大魔女", "リーチェの大魔女", "ヴィオーネの楽士",
  "ミオンの楽士", "ドラールの龍", "シャードラの龍", "トイトプスの龍", "フェリオの龍", "ピエドラの龍",
  // パズドラ後続バッチ#1 ranged skills
  "コシュまるファンタジー", "烈火の龍覚印", "ディアラの紅蓮", "暗黒の龍覚印", "エナの壊滅", "デモニアスの審判",
  "全属性の試練", "レイ・オブ・ゴッド", "ドットゼウスの神雷", "ギガグラビティ", "ドットヘラの冥府", "マシナリーキャノン",
  "ハイテニックフィールド", "エレメンタルアブソーバー", "ストームパニッシャー", "星導機の光", "暁光の星導", "敬虔な祈りの光",
  "アビスヴィジョン", "干潮の龍覚印", "カメレオンヴィジョン", "変転の龍覚印", "シャインヴィジョン", "満潮の龍覚印",
  "コシュまるナイトメア",
  "ヘパイストスドラゴンの龍", "ノアドラゴンの龍", "ガイアドラゴンの龍", "ゼウスドラゴンの龍", "ヘラドラゴンの龍",
  // グラブル後続バッチ#1 ranged skills
  "カタストロフィ・ノヴァ", "始原の咆哮", "レギンレイヴ", "大いなる破局", "ミアズマストーム", "カースドステークス",
  "星晶の抱擁", "フラタリヤ・ソール", "ステューデントノート", "熱線", "島投擲", "ヒドロゾア",
  "光刹槍", "ゴットハード", "シックル・シメオン", "伐雷", "嵐の舞", "ハドロンスフィア",
  "アトミック・サラウンド", "ヴェゼルフォール", "紫電散華", "パンテラ", "メガロス・ウェントス",
  // シャドウバース後続バッチ#1 ranged skills
  "ブリリアントフェアリー", "ファントムハウル", "ゴーストの戯れ", "人形遣いの糸", "妖精女王の杖", "紅蓮の杖",
  "イグニスドラゴンの咆哮", "月下の葬送", "策士の帳", "スケルトンレイダーの行進", "ジェネシスの裁き", "武装ドラゴンの突撃",
  "マスカレードゴースト", "人形の輪舞", "妖精の舞踏会", "寄生の刃", "マナリアの炎",
  // SCP後続バッチ#1 ranged skills
  "繰り返す開幕戦", "魔女のつぶやき", "奪われた言葉", "名無しの森の道", "管理者の指令", "ライトの手術刀",
  "108評議会の裁き", "星の信号",
  "夜闇の子らの咆哮", "観客の暴動", "文明再建の号令", "110-モントークの苦痛", "星の目の願い", "絵文字の罠",
  "Y-909の霧", "十一日の帝国", "繰り返すなかれ", "O5への介入", "犬教授の説得", "パラ脅威の殲滅",
  "五の福音", "炎の剣の審判",
  // ピクミン後続バッチ#1 ranged skills
  "針の乱射", "蜜の擬態", "電気綿の放電", "鑑定眼の見抜き", "元レンジャーの狙撃", "獣医のメス", "機械いじりの工具投げ",
  "噴火の火炎", "凍てつく羽ばたき", "ハリの嵐", "掃除機の吸引", "催眠ガスのダンス", "星核の鞭", "頭頂の口の吸引",
  "泥の吐き出し", "ウロコの散弾", "感電の綿嵐", "ドレイク号の試運転", "オタカラの値踏み", "トレジャーハントの罠", "長男の号令",
  // クザン's 氷河時代 (player spec 2026-12-09).
  "氷河時代",
  // ギア5ルフィ's ゴムゴムの雷 (player spec 2026-12-09).
  "ゴムゴムの雷",
  // マクドナルド後続バッチ#1 ranged skills
  "速達の配達", "ギターのシャウト", "ブーメランの投げ返し", "シュノーケルの潜水攻撃", "テディベアの応援",
  "麦わら帽子の旋風", "郵便物の山", "リズムの行進", "号令の一斉射撃", "赤いヘルメットの突撃", "ロックの嵐",
  "ラケットの旋風", "オーストラリアの風", "荒野の決闘", "海の泡の波", "4つの目の睨み",
  // シャドウバース後続バッチ#2 ranged skills
  "次元の魔女の杖", "ダイヤモンドマスターの翼", "タンザナイトの裁き", "占い師の水晶", "屍の王の杖", "レインクレストの魔法",
  "創造魔法の竜", "呪いの神の光", "シャドウズの暗躍",
  "守護神の裁き", "ドロシーの次元渦", "氷結の竜息", "コンビクターの審判", "秩序のタイタンの裁き", "ポータルの扉",
  "学園長の策謀", "新入生のきらめき", "竜を生む魔法", "土の秘術の結界", "国語教師の教鞭",
  // シャドウバース後続バッチ#3 ranged skills
  "ガルエルの聖光", "ミスティックキングの采配", "スペルブーストの閃光", "クイーンインセクトの針", "紫紺の抵抗",
  "星見の魔術師の杖", "崇高の憎悪の光",
  "混沌の天使の翼", "狂騒のデスボイス", "ジェントルマンの教え", "ジェネシスの号令", "ヴィランの美学",
  "灼熱の烈火", "過激派の咆哮", "機械仕掛けの反乱", "クリスタルウィッチの結界", "小鬼の群れ",
  // シャドウバース後続バッチ#4 ranged skills
  "ダークネスウィッチの杖", "双拳銃の連撃", "ベネディクションの風", "アポカリプスの契約", "静寂の音波",
  "青薔薇の棘", "麗金花の金貨", "煙管の煙",
  "セブンシャドウズの加護", "分析と計算の罠", "機械の心の共鳴", "母性の包み込み", "交換チケットの呪い",
  "アナテマの鎮魂歌", "永遠の花嫁の嘆き", "巨大な竜の咆哮", "金貨の舞", "咎人の紫煙",
  // シャドウバース後続バッチ#5 ranged skills
  "迷歌の探偵杖", "真理の継承の杖", "教皇の聖杖", "宣告の黒翼", "聖獣の祈りの杖",
  "六竜の疾風", "聖教会の加護", "金色の竜息", "迷歌の謎解き", "アズヴォルトの囚歌",
  "真理の継承の証明", "再生の門", "闇の王子の黙示", "聖獣の祝福", "ワンダーランドの夢",
  // シャドウバース後続バッチ#6 ranged skills
  "陰陽の式神杖", "聖夜の魔杖", "安息の絶傑の杖", "自然統べし女王の杖",
  "九尾の妖火", "五行の結界", "ノヴァの竜息", "聖夜の祝福", "万緑の旋風",
  "安息の試練", "狩人の追撃", "堕天の黒炎", "月光の咆哮", "森の女王の加護",
  // シャドウバース後続バッチ#7 ranged skills
  "唯我の杖", "不殺の矢", "真実の杖", "古の矢", "女王の杖",
  "飢餓の波動", "竜炎の咆哮", "唯我の波動", "不殺の旋風", "真実の幻影",
  "大天使の光", "暁の光", "古の旋風", "悪魔の炎", "神託の光",
  // シャドウバース後続バッチ#8＋グラブル後続補充バッチ ranged skills
  "深淵の杖", "タイダル・ワード", "金牙神然", "無二の烈火", "紅の銃弾",
  "安寧の渡鳥", "マーレ・ファンタジア", "大旋風", "エカルテ",
  "凍結の嵐", "ジャッジメント・スフィア", "森羅万象", "遅延の弾丸", "虹の彼方に",
  "ハミングゲイル", "聖光の矢",
  // グラブルSR枠バッチ ranged skills
  "ブリュレ・ド・ビスケット", "レイダース・パーフェクション", "ミスティックハリケーン",
  "ライザーバレット", "クレッセント・チューブ・ライド", "ストリーク・サン",
  "スリル・センセーション", "ストロングアームII", "リーリエ・ライツ", "ティアーズ・フリック",
  "スプラッシュアサルト", "ウィンドスウェル", "潮流の槍", "アーマーマイニング",
  // グラブルSR枠バッチ ranged skills
  "ブリュレ・ド・ビスケット", "レイダース・パーフェクション", "ミスティックハリケーン",
  "ライザーバレット", "クレッセント・チューブ・ライド", "ストリーク・サン",
  "スリル・センセーション", "ストロングアームII", "リーリエ・ライツ", "ティアーズ・フリック",
  "スプラッシュアサルト", "ウィンドスウェル", "潮流の槍", "アーマーマイニング",
  // SV11バッチ ranged skills
  "スプレッドショット", "ヴェロスブルー", "ストロングムーブ",
  "大鯨の波飛法", "冥界の狂風", "ヘルファイヤブレス",
  "紫帽子の呪文",
  "一挙両得", "シャープレイ", "双弓の乱れ撃ち",
  "ヴィージの風翼", "メガロヴォルテクス", "ヘルジェネレート",
  "しゃくねつのソウル", "ハロウィンのいたずら", "紫の魔法",
  "吸血コウモリ", "ジャックの炎",
  // SV12バッチ ranged skills
  "チェイン・グラッジ", "キーン・グレイセル", "グリム・フレイム",
  "ズィンゲン・ヴィント", "ドゥーム･ダイス", "ミスティックオブアリア",
  "森の狩人の矢", "ハープーン・ブレット", "アウフヘーベン",
  "サルヴァ・ヴィラーマ", "アクシデント・シュート",
  "フレイムスコーピオン", "状況整理", "ジュエルリゾートの罠",
  "ご奉仕！", "ヴィントシュトース", "エンハンスダイスII",
  "ワンダラーソング", "守り人の加護", "デュアルスタンス",
  "ペネトレイター", "パンタ･レイ", "ラウドプレッシャー",

  // 伊織順平 (fixed SP, player spec 2026-12-09) ranged skills
  "アギラオ",
  // 桐条美鶴 (fixed SP, player spec 2026-12-09) ranged skills
  "ブフダイン", "テンタラフー",
  // 真田明彦 (fixed SP, player spec 2026-12-09) ranged skills
  "ジオンガ",
  // 荒垣真次郎 (fixed SP, player spec 2026-12-09) ranged skills
  "ブラッディチャージ",
  // 岳羽ゆかり (fixed SP, player spec 2026-12-09) ranged skills
  "サイクロンアロー",
  // 天田乾 (fixed SP, player spec 2026-12-09) ranged skills
  "天誅",
  // コロマル (Persona 3) ranged skills: Cerberus
  // breathes its dark flames from afar.
  "ケルベロスのエイガオン", "ケルベロスのマハエイガオン",
  // コロマル (fixed SP, player spec 2026-12-09) ranged skills
  "ランダマイザ",
  // スンスン (fixed SP, player spec 2026-12-09) ranged skills
  "とてと",
  // ナミ (player spec 2026-12-09) ranged skills
  "サンダーボルト＝テンポ", "ミラージュ＝テンポ",
  // ハンコック's メロメロ甘風 (player spec
  // 2026-12-09): a sweet wind blown from afar.
  "メロメロ甘風",
  // ウソップ / エネル / サカズキ (player spec
  // 2026-12-10) ranged skills: plant shots, falling
  // thunder and magma fists loosed from afar.
  "緑星・ドクロ爆発草", "緑星・デビル",
  "神の裁き（エル・トール）", "万雷（ママラガン）",
  "大噴火", "流星火山",
  // ガイモン (player spec 2026-12-10) ranged skills:
  // a pistol shot and a rare-beast stampede loosed
  // from afar （メテオ is already registered above).
  "森の裁き", "珍獣たちの援護",
  // 志摩リン / フローラ / ビアンカ / 鴨志田卓
  // (player spec 2026-12-10) ranged skills: a
  // campfire's flames, an explosive spell, a great
  // fireball and a king's glare cast from afar.
  "焚き火", "イオナズン", "メラゾーマ", "ここにいる全員退学にしてやる", "俺に奪われて終わりってわけ",
  // ヤルダバオト (fixed LR, player spec
  // 2026-12-10): both of his card skills fly from
  // afar, and so do two of the 四つの戒具 regalia
  // （信念の剣 is a close-range cut).
  "光の矢（アロー・オブ・ライト）", "支配の光線（レイズ・オブ・コントロール）", "処刑の銃（ガン・オブ・エクセキューション）", "宣告の鐘（ベル・オブ・デクラレーション）",
  // 真田明彦's タルンダ and ハリー・ポッター's
  // spells (player spec 2026-12-10) all fly from
  // afar.
  "タルンダ", "エクスペリアームス", "エクスペクト・パトローナム",
  "ステューピファイ", "ウィンガーディアム・レヴィオーサ",
  "マンドレイクの叫び",
  "霜華の矢", "降衆天華",
  // エース (player spec 2026-12-10) ranged skills:
  // a fist of flame and a giant fireball loosed
  // from afar. （火拳 is shared with サボ, whose own
  // 火拳 is likewise a ranged flame punch.)
  "火拳", "大炎戒・炎帝",
  // ボルサリーノ's 八尺瓊勾玉 (player spec
  // 2026-12-10): countless light bullets from afar.
  "八尺瓊勾玉",
  // マルティナ's ピンクタイフーン (player spec
  // 2026-12-10): a pink whirlwind loosed from afar.
  "ピンクタイフーン",
  // ベロニカ's spells (player spec 2026-12-10):
  // メラガイアー and イオグランデ both fly from afar.
  "メラガイアー", "イオグランデ",
  // クラウド's 破晄撃 (player spec 2026-12-10):
  // a blade of light loosed from afar.
  "破晄撃",
  // エアリス's 魔法攻撃 (player spec 2026-12-10):
  // a holy spell cast from afar.
  "魔法攻撃",
  // チェンソーマン batch ranged skills (player request
  // 2026-12-10): Makima's finger-gun and contract power,
  // Aki's fox devil, Power's blood spear, Himeno's ghost
  // hand and cigarette smoke, Kobeni's car charge,
  // Kishibe's contracted devils, Reze's explosion rain
  // and Asa's thrown uniform sword all strike from afar.
  "バン！", "契約の力", "狐の悪魔「コン」", "血の槍",
  "ゴーストの右手", "先輩のタバコ", "車で轢く！",
  "契約悪魔の総攻撃", "爆発の雨", "制服の剣・投擲",
  // チェンソーマン batch 2 ranged skills (2026-12-11).
  "京都式援護射撃", "罰の圧殺", "眼鏡越しの狙撃",
  "知略の布石", "フミコ増殖", "泣きながら石投げ",
  "死への招待", "人形使役", "正義の炎",
  "燃え広がる契約", "心を落とす前菜", "空へ落とす重力",
  "闇の腕切り", "終わらない廊下", "条件射撃",
  "弾幕の雨", "地獄の巨手", "武器の雨",
  "暗闇の唇", "最悪の死に方", "見えない腕",
  "狐の頭・コン！", "人形の群れ",
  // 松風天馬's 嵐・竜巻・ハリケーン (fixed SP, 2026-12-11):
  // the tornado shot is loosed from afar （遠・単）.
  "嵐・竜巻・ハリケーン",
  // ペルソナ5 + 七つの大罪 batch ranged skills (2026-12-11).
  "カスタムガン射撃", "刑死者の援護", "運命のタロット",
  "星読みの警告", "王手飛車取り", "ヘッドショット",
  "乱射モード", "渾身の演説", "贋作の目", "金の雨",
  "社員ロボ総攻撃", "ビッグバン・オーダー", "ワインの雨",
  "上納金の脅し", "ルーレット・ショット", "メギドの光",
  "女神族の光", "女神族の癒し",
  // 七つの大罪残り + プラチナエンド batch ranged skills (2026-12-11).
  "ラッシュロック", "霊槍シャスティフォル", "サンフラワー", "インベイジョン（侵入）", "ナイトメア・テラー", "絶対強制解除（アブソリュートキャンセル）", "パーフェクトキューブ", "無慈悲な太陽（むじひなたよう）", "チャージ・アンド・ファイア", "妖精の風", "兇星雲（オミノスネビュラ）", "魔神王の号令", "獄炎鳥（ヘルバード）", "沈黙の炎", "怨反魂の術", "魂の捕食", "霊槍バスキアス", "死の棘", "重金属の大地", "隕石の雨（メテオワークス）", "全回復魔法", "明日の白の矢", "明日の赤の矢", "咲の赤の矢", "咲の癒しの祈り", "ルベルの赤の矢", "感情の翼",
  // プラチナエンド残り + 俺ガイル batch ranged skills (2026-12-11).
  "ナッセの白の矢", "ナッセの赤の矢", "六階堂の赤の矢", "自衛隊の銃撃", "知識の赤の矢", "天界の知識", "メトロポリマンの白の矢", "欲望の赤の矢", "メイザの白の矢", "底谷の赤の矢", "直感の赤の矢", "中海の赤の矢", "ミスリンの赤の矢", "結糸の赤の矢", "真実の告発", "手毬の赤の矢", "SNSの拡散", "水清の赤面", "頓馬の赤の矢", "米田の白の矢", "神不在の証明", "真実の赤の矢", "ヤゼリの翼撃", "ぼっちの論破", "雪ノ下の毒舌", "結衣のクッキー",
  // 俺ガイル残り + 俺物語!! batch ranged skills (2026-12-11).
  "生徒会長の根回し", "妹の癒しの手料理", "平塚先生の説教", "彩加の癒しの応援", "サッカー部のシュート", "爽やかスマイル", "炎の女王の睨み", "妄想の暴走", "BL談義", "冷たい視線", "ラノベの原稿投げ", "あれ、比企谷？", "友達の輪", "めぐりの采配", "めぐりの癒しの声", "陽乃の微笑みの圧", "雪ノ下家の威光", "留美の睨み", "実行委員長の号令", "姉ちゃんへの癒しの応援", "合コンの盛り上げ", "凜子の癒しのケーキ", "ときめきの微笑み", "冷静なツッコミ", "親友のフォロー", "愛さんの大人の余裕",
  // 俺物語!!残り + 僕は友達が少ない batch ranged skills (2026-12-11).
  "剛田家の食卓", "菜々子の応援", "親友のツッコミ", "女子トーク", "悠紀華の手紙", "愛へのアピール", "クラスメイトの声援", "加賀見の視線", "乙女の駆け引き", "父の説教", "家族の食卓", "優しい微笑み", "母の手料理", "昔話", "祖母の煮物", "昔ながらの知恵", "砂川家の紅茶", "上品な微笑み", "料理男子の食卓", "夜空の毒舌", "残念な部長命令", "肉の女王様", "幸村のメイド給仕", "理科の発明品", "腐女子の実験", "闇の眷属ごっこ",
  // 僕は友達が少ない残り + ぼくたちは勉強ができない batch ranged skills (2026-12-11).
  "マリアの罵倒", "聖歌の祈り", "ケイトの説教", "ロックな祈り", "葵の計算", "生徒会の帳簿", "ステラの紅茶", "執事の圧", "天馬の威厳", "理事長の号令", "海外からの手紙", "母の面影", "家族のアルバム", "夜の給仕", "夜空の母の小言", "夜空の母の味", "母の微笑み", "柏崎家の食卓", "研究者の実験", "理科の父の研究ノート", "幸村への応援", "幸村の母の説教", "成幸の指導", "影の帝王の授業", "文乃の朗読", "文学の森", "理珠の計算", "数式の雨", "真冬の指導", "フィギュアの舞", "あすみの看護",
  // ぼくたちは勉強ができない残り + ゆらぎ荘の幽奈さん batch ranged skills (2026-12-11).
  "あかりの応援", "あかりの姉自慢", "紗和子の嫉妬", "理珠への独占欲", "あゆ子の水鉄砲", "プールサイドの声援", "海原の潮風", "兄への手料理", "唯我家の元気玉", "花枝の母の味", "働く母の背中", "母の面影のうどん", "緒方家の温もり", "うるか母の応援", "武元家の家訓", "氷上の舞踏", "桐須家の躾", "母の冷たい視線", "真冬の父の威厳", "桐須家の家訓", "幽奈のポルターガイスト", "ゆらぎ荘の温泉", "千紗希の笑顔", "クラスメイトの輪", "狭霧の苦無", "呑子の鬼火", "猫神の加護",
  // ゆらぎ荘の幽奈さん残り + ケロロ軍曹 batch ranged skills (2026-12-11).
  "座敷童の幸運", "不運の反動", "お調子者の盛り上げ", "黒龍神の咆哮", "龍雅湖の波動", "大天狗の扇風", "緋扇の炎舞", "夢魔の誘い", "春夢の保健室", "宵ノ坂の号令", "母の猫じゃらし", "夜々の母の味", "流禅の占い", "占流館の霊視", "雲雀の苦無", "雨野家の家訓", "幽奈の父の威厳", "湯ノ花家の家訓", "幽奈の母の面影", "湯ノ花家の温もり", "タママインパクト", "タママの嫉妬", "クルルの発明兵器", "クククの笑い", "ドロロの手裏剣", "冬樹のオカルト知識", "冬樹の応援", "秋の編集者魂", "日向家の食卓",
  // ケロロ軍曹残り + クレヨンしんちゃん batch ranged skills (2026-12-11).
  "西澤家の財力", "現実改変の鉛筆", "サブローのスケッチ", "小雪の手裏剣", "ルシファースピア", "モアの笑顔", "ポールの紅茶", "ポールの威圧", "宇宙探偵の推理", "ラビーのにんじんブラスター", "蛇の軍団", "ガルル小隊の号令", "看護長の手当て", "ダークケロロの闇", "闇の侵略", "母ちゃんの説教", "ひろしの靴下", "ひろしの意地", "ひまわりの笑顔", "きらきら大好き", "シロの遠吠え", "風間くんの知識", "かすかべ防衛隊の作戦", "マサオくんの涙", "マサオくんの応援", "ボーちゃんの石", "鼻水の神秘",
  // クレヨンしんちゃん残り + ポケモン + 有名配信者 batch ranged skills (2026-12-11).
  "アクションビーム", "ぶりぶりの屁", "あいちゃんの薔薇", "お嬢様の差し入れ", "黒磯の威圧射撃", "よしなが先生の笑顔", "よしなが先生の説教", "まつざか先生の婚活", "園長先生の涙", "上尾先生の応援", "銀の介の昔話", "つるばあちゃんの煮物", "つるばあちゃんの小言", "竜子の啖呵", "ベベノムの毒針", "アシッドボム", "アーゴヨンのりゅうせいぐん", "へどろウェーブ", "ブンブンハロー", "ヒカキンのビートボックス", "はじめしゃちょーの実験", "ヒカルの祭り", "ネクストステージ", "岡崎の笑い", "フィッシャーズの笑い声", "りくの大実験", "ラファエルの企画",
  // 有名配信者残り + ドラクエ batch ranged skills (2026-12-11).
  "炎上の絶叫", "全国への拡散", "平成のときめき", "テオとじんの笑い声", "マグネットの魅力", "青鬼の影", "ポッキーのツッコミ", "兄者の冷静な狙撃", "弟者の援護射撃", "釈迦のヘッドショット", "Boyaの掛け声", "スタンミの美貌", "よしなまのノンデリ発言", "土星の輪", "シャドバの読み合い", "はなまきブレス", "ももんじゃの群れ", "泡の砲撃", "ナスの毒霧", "骨のカタカタ", "天翔轟嵐斬", "べドラーの魔導", "魔導鬼の炎",
  // ドラクエ残り + サルゲッチュ先頭 batch ranged skills
  // (2026-12-11).
  "ギルギッシュの水流砲", "大津波ブレス", "闇の婚礼行進", "狂鬼の咆哮", "新緑の突風", "若葉の恵み", "魅惑のまなざし", "マアモンの怨念", "怨霊の慟哭", "魔神兵の砲撃", "闇夜のいたずら", "悪魔の業火", "ゲッチュアミー", "ピポッチの応援", "給食パワー", "ナツミの叱咤", "ナツミの笑顔", "ハカセのガチャメカ", "ハカセのダジャレ", "チャルの解析", "チャルのサポート", "スペクターの念力", "ピポサル軍団号令", "ピポサルのバナナ投げ", "ピポサルの大騒ぎ", "ピポトロンの合体砲", "Jのエネルギー波",
  // サルゲッチュ残り + 真・女神転生先頭 batch ranged skills
  // (2026-12-11).
  "Kのビームガン", "Kのミサイル", "ピンクの投げキッス", "ピンクの応援歌", "ブルーのウォーターガン", "ブルーの冷静な号令", "ホワイトの光線銃", "ホワイトの作戦", "イエローのバナナ爆弾", "イエローのおやつ", "グリーンの葉っぱ嵐", "オレンジの夕焼け弾", "キングの号令", "悪魔召喚プログラム", "メシアの祈り", "カオスの咆哮", "ヒノカグツチの炎", "ヒロコの銃撃", "ヒロコの看護", "偽メシアの光", "センターの号令", "裕子の説得", "創世の祈り", "ヨスガの炎", "勇のジャーナリズム", "ムスビの誘い", "氷川の静寂", "シジマの世界", "荒神の雷",
  // 真・女神転生残り + ドラゴンズドグマ先頭 batch ranged
  // skills (2026-12-11).
  "プロト悪魔の雷撃", "タオの聖なる光", "女神の祈り", "ユヅルの銃撃", "ベテルの号令", "復讐の女神の叫び", "ポーンへの号令", "キナのイングル", "アノダイン", "セレナの魔女の呪い", "呪いの森の霧", "エリノアの懇願", "領妃の祈り", "マデリンの商談", "マデリンの色仕掛け", "救済の教え", "道化の鈴の音", "オルダスの勅命", "王命の伝達", "バーナビーの案内", "ポーンギルドの号令", "領王の威圧", "グレゴルの炎ブレス", "アッサラームの歓待", "ユニオン宿の休息", "行商人の品揃え", "竜狩りの許可証", "エステラの雑貨投げ", "カサディスの恵み",
  // ドラゴンズドグマ残り + ドラッグオンドラグーン先頭 batch ranged
  // skills (2026-12-11).
  "腐敗のブレス", "ディーサの謀略", "女王の勅令", "ナデニアの祈祷", "神皇の加護", "アンヘルの炎ブレス", "フリアエの封印", "封印の祈り", "イウヴァルトの竪琴", "ヴェルドレの呪詛", "神官の説教", "隠者の祈り", "時の静止", "マナの絶望", "希望なき叫び", "レグナへの号令", "死神の風", "黄金の威圧", "ハンチの幻術", "ハンチの結界", "黒竜のブレス", "滅びの歌", "ワンの円環", "秩序の歌", "ツーの水刃", "愛の歌",
  // ドラッグオンドラグーン残り + ニーアオートマタ先頭 batch ranged
  // skills (2026-12-11).
  "人形の歌", "山の歌", "ポッドの射撃", "9Sのハッキング", "ポッドの支援射撃", "人類会議の号令", "通信支援", "6Oの応援", "戦術通信", "21Oの冷静な支援", "アダムの重力操作", "進化の渦", "パスカルの説得", "村の平和", "酒場の歌", "ポポルの杖", "ポポルの子守歌", "エミールの魔法弾", "エミールの行商", "アネモネのライフル", "アネモネの号令", "リリィのライフル", "ジャッカスの爆弾", "爆発実験", "赤い少女の干渉", "ネットワークの声", "森の王の号令", "森の王の恵み", "歌姫の絶唱",
  // ニーアオートマタ残り + レプリカント + リィンカーネーション
  // batch ranged skills (2026-12-11).
  "白亜の街の崩落", "機械生命体の群れ", "ヨナへの想い", "闇の手", "ヨナの手紙", "ヨナの笑顔", "暴言の嵐", "白の書の黒槍", "封印の言葉", "黒の書の衝撃", "影の眷属", "影の波動", "砂の国の号令", "砂塵の舞", "影の嘲笑", "ハルアの影弾", "兄妹の歌", "武器屋の品揃え", "屑鉄シャワー", "ルイーゼの水流", "難破船の歌", "影の咆哮", "屑鉄の砲撃", "カリルの影弾", "P-33との絆", "檻の光", "ママの導き", "ママの子守唄",
  // リィンカーネーション残り + 刃牙 batch ranged skills
  // (2026-12-11).
  "闇の檻", "人形の糸", "ディミスの銃撃", "包帯の煙幕", "王子の号令", "隊長の号令", "黒い花", "フィオの光", "フィオの祈り", "黒い咆哮", "サリュの魔法", "風の魔法陣", "王位篡奪", "リオンの杖", "放浪の風", "ヒーラーの祈り", "マリーの歌声", "誓いの歌", "範馬の威圧",
  // バッチ20 ranged skills (2026-12-11).
  "辮髪の鞭", "ピクルの咆哮", "本部の武器術", "昂昇の飛び蹴り", "紅葉の毒霧", "ドリアンの催眠術", "ドリアンのワイヤー", "龍光の真空波", "電撃ブレス", "雪崩の咆哮", "氷結ブレス", "地脈エネルギー", "羊飼いの応援",
  // バッチ22 ranged skills (2026-12-11).
  "ウォールの圧殺", "アシッドダウン", "煉獄の炎", "スターの衝撃波", "妖精の悪戯", "裁きの落雷", "森の守護魔法", "竜巻の刃", "天使の旋風", "大海の怒り", "津波の裁き", "閃光の裁き", "神の閃光", "太陽の恩寵", "昼の太陽", "仔猫の咆哮", "兄貴の咆哮", "星天のカード", "クリスタルの光", "決めポーズの輝き", "ウルダハの勅令", "大地の雄叫び", "提督の双銃",
  // バッチ25 ranged skills (2026-12-11).
  "剣陣・六合", "龍女の吐息", "白花の棺", "豊穣の結界",
  "蒼龍の濯世", "龍尊の咆哮", "霜の剣気", "債務処理",
  "尾巴の炎", "厄除けの符", "薔薇の雨", "残夢の斬撃",
  "チップの雨", "オールイン", "金髪の威圧", "谷川の援護",
  "道場の応援", "智司の威圧", "中野の奇襲",
  // バッチ27 ranged skills (2026-12-11).
  "チャージ魔弾", "魔術師の花火", "盗品のばらまき",
  "粘液スプラッシュ", "ヘクサゴーストの業火", "六つの鬼火",
  "青銅の光線", "ブロンズオーブ", "ウェブシューター",
  "リパルサー", "ユニビーム", "シールドスロー",
  "応急手当", "爆裂矢", "ホークアイの矢雨",
  "魔法の鞭", "セラフィムの盾", "蟻の大群",
  "スティンガーブラスト", "羽音の攪乱",
  // ピッコロ ranged skills (2026-12-11).
  "魔貫光殺砲", "爆力魔波",
  // メルタン ranged skills (2026-12-11).
  "ラスターカノン", "でんきショック",
  // 結城理 (player spec 2026-12-12): both skills ranged.
  "アギダイン", "マハエイガオン",
  // バッチ53 ranged skills (2026-12-12).
  "境井家の号令", "まめっちの発明", "まめっちの応援", "めめっちのファッション", "くちぱっちのおやつ分け", "ふらわっちの花吹雪", "ふらわっちの手当て", "ござるっちの手裏剣", "みみっちの耳センサー", "いちごっちのいちご弾", "ラブリっちのライブ", "ラブリっちのハートビーム", "メロディっちのバイオリン", "メロディっちの子守唄", "ゆめみっちの夢弾", "ゆめみっちの星屑", "キラリっちの星弾", "もりりっちのカメラフラッシュ", "もりりっちのたまもり", "くろまめっちのサッカーシュート", "ちゃまめっちの手当て", "ちゃまめっちのわがまま", "まきこの高笑い", "スペイシーっちのUFOビーム", "スペイシーっちの侵略計画", "ひめスペっちの占い", "みらいっちの時計弾", "みらいっちの未来予知",
  // バッチ55 ranged skills (2026-12-12).
  "ジュドーのハイメガキャノン", "ジュドーのダブルビームライフル", "ハマーンのファンネル包囲", "シロッコのビームライフル", "シロッコの圧力", "クワトロのビームライフル", "クワトロのメガバズーカランチャー", "バナージのビームマグナム", "バナージの覚悟", "フロンタルのバズーカ", "刹那のトランザム", "ロックオンのGNスナイパーライフル", "ロックオンのGNミサイル", "アレルヤのGNビームサブマシンガン", "ティエリアのGNバズーカ", "ティエリアのトライアルシステム", "キラのフルバースト", "アスランのビームブーメラン", "ラクスの平和の歌声", "ラクスの手当て", "ルナマリアのビームライフル", "ルナマリアのエクスカリバー投擲", "スレッタのガンビット", "ミオリネの号令", "ミオリネの手当て", "ヒイロのツインバスターライフル", "ドモンの石破天驚拳",
  // バッチ54 ranged skills (2026-12-12).
  "ディクシーのギター", "クランキーの昔話", "ファンキーの号令", "ディンキーの泣き声", "タイニーの羽根舞い", "タイニーの応援", "ランキーの長い腕パンチ", "クルールの王冠ブーメラン", "クイーンBのハチ群れ", "キャプテンの大砲", "バロンの雷撃", "バロンのマッドサイエンス", "キャンディーの投げキッス", "キャンディーの手当て", "スワンキーのクイズ", "スクイッターの巣ショット", "スクイッターの巣作り", "エクスプレッソの旋風", "スコークスのナッツ連射", "スコークスの応援", "アムロのビームライフル", "シャアのバズーカ",
  // バッチ51 ranged skills (2026-12-12).
  "星飾りの号令", "ひねくレーザー", "目利きインパクト", "ジョエルのショットガン", "レンガ投げ", "エリーの弓矢", "テスの拳銃", "テスの交渉術", "トミーのライフル", "ジャクソンの号令", "マーリーンの拳銃", "ファイアフライの号令", "ビルのショットガン", "釘爆弾", "ヘンリーの拳銃", "ヘンリーの手当て", "おもちゃのロボット", "水鉄砲バトル", "デビッドの説教", "アビーのライフル", "ディーナのライフル", "ディーナの手当て", "ジェシーのライフル", "ジェシーの号令", "レブの弓矢", "レブの矢雨", "ヤーラの手当て", "オーウェンの拳銃", "オーウェンの牽制", "メルの手当て", "メルの拳銃", "ノラのサブマシンガン", "ノラの手榴弾",
  // バッチ50 ranged skills (2026-12-12).
  "サヤの鎖", "鎖の結界", "青き鎖の波", "猫耳ダンス", "金翼の光", "シエラの弓矢", "空の祝福", "ティナの炎杖", "紅白の祈り", "ルウシェの光弓", "機械翼の嵐", "猫耳フレイム", "黒衣の威圧", "アイシャの炎薙ぎ", "セツナの神杖", "桜の結界", "歯車の回転", "ルカのランタン", "羽根の光", "レインの魔杖", "羽根の弾丸", "ネモの深海波", "赤い宝石の輝き", "方舟の使者の波", "クラゲの癒し", "紫衣の威圧", "雪原の疾走", "青い薔薇の棘", "紅蓮の薔薇", "潜入捜査の号令",
  // バッチ49 ranged skills (2026-12-12).
  "ちぃのツッコミ", "萌のきゃるん", "萌のオタク知識",
  "芹那の啖呵", "足立の猥談", "神崎のパス", "神崎の見守り",
  "太田の地団駄", "穂乃香の微笑み", "南条の3ポイント",
  "安堂のスケジュール管理", "安堂の交渉術", "香菜のライブシャウト",
  "香菜の新曲", "さなえのお小言", "父のゲーム対戦",
  "店長の接客指導", "カリダ・ルークス", "光の王の翼",
  "キャトラの号令", "カイルの疾風斬", "ファイオスの闇波",
  "運命のルーン", "闇の奔流", "シローの旋風",
  // バッチ48 ranged skills (2026-12-12).
  "排熱器官の噴火", "地啼龍の振動波", "砂の津波",
  "冥灯龍の光線", "青白い龍炎", "溶金の奔流",
  "金獅子の気弾", "雷光ブレス", "紅蓮の爆鱗雨",
  "龍属性ブレス", "棘雨", "鬼火の大爆発",
  "精気吸収の霧", "サッカーのパス", "小雪の氷の視線",
  "氷の城壁", "美姫の笑顔", "陽太のバスケシュート",
  "陽太の見守り", "月子のスケッチ", "月子の直感",
  "翼の告白", "母のお小言", "京太郎の猟奇本",
  "図書室の妄想", "杏奈の笑顔",
  // バッチ47 ranged skills (2026-12-12).
  "メガネの虫眼鏡", "メガネの観察記録", "沙織の夕涼み",
  "ケン坊の釣り竿", "じいちゃんの投網", "与謝野先生の講義",
  "ヨシコの貝殻投げ", "ヨシコの笑顔", "アニキの睨み",
  "タケシの豪速球", "シゲルの蛍の光", "靖子の叱咤",
  "光のスケッチ", "仲川のカメラ", "仲川の船旅",
  "サイモンの懐中時計", "サイモンの微笑み", "溶岩ブレス",
  "雪崩ブレス", "マグマの雨", "隕石落とし",
  "巨戟龍の重油弾", "タールの奔流", "骸の吐息",
  // バッチ46 ranged skills (2026-12-12).
  "スティーブのボール投げ", "ベッツィーのワゴン", "ビルの新聞配達",
  "ロビーの見張り", "マーガレットのお小言", "ジュニアの駐車場計画",
  "ラリーの釣り糸", "アリーの凧揚げ", "チャーキーのバックフリップ",
  "フレイムスの放水", "フレイムスの消火泡", "クラウディアの微笑み",
  "クラウディアの気品", "ランキンの畑野菜", "ブルームズベリーの号令",
  "ボクの凧揚げ", "萌の夏の微笑み", "詩の朝顔の歌", "おじちゃんのろくろ",
  "ガッツの虫かご投げ",
  // バッチ45 ranged skills (2026-12-12).
  "トビーのベル", "港の汽笛", "高原の汽笛", "花畑の汽笛", "桜の汽笛",
  "銀の輝き", "ディーゼルの悪だくみ", "デイジーの気まぐれ", "粘土の山崩し",
  "粘土の運搬", "ひまわりの汽笛", "ジョージのバナナの皮", "探検家のロープ",
  "黄色い帽子の号令", "ドアマンのお出迎え", "ワイズマンの実験", "科学の講義",
  // バッチ44 ranged skills (2026-12-12).
  "三本脚の疾走", "ボンバルディーロ爆撃", "忍び寄る泡", "パタピムの根っこ",
  "アンバラブの威圧", "リリリの鼻シャワー", "トロッピの泡", "フリゴ冷気",
  "グジーニ爆撃", "シグマの眼光", "ガラマ塩嵐", "蜂蜜の罠",
  "シャチの波乗り", "リボンの波", "汽笛の号令", "森の汽笛",
  "威厳の汽笛", "赤い車体の輝き", "夜の郵便列車",
  // バッチ43 ranged skills (2026-12-12).
  "型抜きの針先", "ビー玉の裏切り", "換気口の潜入", "だるまさんがころんだ",
  "ゲームの設計者", "ミニョの色仕掛け", "240番の微笑み", "ジュノの射撃",
  "潜入捜査の記録", "フロントマンの宣告", "平等のルール", "MGコインの暴落",
  "ミョンギの凍結相場", "ヒョンジュの援護射撃", "ヨンシクの賭け", "母の叱咤",
  "弾薬の運搬", "ノウルの狙撃", "監視の威圧射撃", "ギョンソクの肖像画",
  "ジョンデの演説", "セミの挑発", "タノスのラップ", "サフールの太鼓",
  // バッチ42 ranged skills (2026-12-11).
  "舞子の手当て", "文吉のパイプ煙", "光子の手当て", "無達の説法", "クラブの葉巻煙",
  "田中社長の悪徳商法", "悪魔の契約書", "ネットゲームのチャット", "Y子のスタンプ連打",
  "柏木先生の色気", "ジュネスの買い物袋", "あいのメイク道具", "海老原の睨み",
  "長瀬のシュート", "サッカー部の号令", "バスケ部の手当て", "綾音の手当て",
  "マネージャーの声援", "夜勤ナースの囁き", "絵里の演技", "女優のスポットライト",
  "キツネの絵馬投げ", "辰姫神社の御神木", "山野アナのニュース速報", "生田目の救済演説",
  "テレビの中への誘い", "霧の眼差し", "世界を閉ざす霧", "黄泉比良坂の霧", "真理の宣告",
  "ギフンのビー玉勝負",
  // バッチ41 ranged skills (2026-12-11).
  "花束の歌声", "星川の星屑シャワー", "サロメの優雅な笑い", "お嬢様の手当て", "アンジュの錬金爆弾",
  "カトリーナの魔弾", "とこの手料理", "皇女の号令", "ヒュプノスの悪夢", "タカヤのリボルバー", "モロスの雷撃",
  "ジンの手榴弾", "メデイアの癒し", "チドリのスケッチ", "ファルロスの囁き", "デスの予言", "鳥海先生の講釈",
  "漢字テストの赤ペン", "健二のナンパ声援", "西脇のバトン投げ", "千尋の手当て", "伏見の書類整理", "平賀の絵筆撃ち",
  "慶介の美術鑑賞", "和の心の手当て", "望美のテニススマッシュ", "末光のロブ", "護の長距離走", "神木の太陽の光",
  "秋成の手当て",
  // バッチ40 ranged skills (2026-12-11).
  "山脈の咆哮", "かさじぞうの恩返し", "笠の雪払い", "きびだんごの号令",
  "玉手箱の煙", "亀の背の釣り竿撃ち", "月の羽衣の光", "恩返しの反物",
  "鶴の羽ばたき返し", "ケサランパサランの吹き飛ばし", "超射程の遅延波", "楓の歌声",
  "制服の毒舌", "ガクの陰陽ショー", "トップハットの奇術", "天使の囁き",
  "紅い月の魔弾", "笹の葉シャワー", "ひまわりの陽射し", "本間ひまわりの手当て",
  "唯華のハートビーム", "椎名のいたずら電話", "サキュバスの誘惑", "社築の書類投げ",
  "残業の号令", "加賀美社長の号令", "湊のシャンパンコール", "紫の薔薇投げ",
  // バッチ39 ranged skills (2026-12-11).
  "眠気の砂まき", "砂嵐のまどろみ", "エナジーショット", "スクラッピーの援護射撃", "ジェシーの修理キット",
  "ダイナマイト二連投", "大爆発バレル", "タロットカード三連", "ブラックホールの重力", "吸血コウモリの群れ",
  "ポコのセレナーデ", "アンコールの音波", "リングの咆哮", "熊の衝撃波", "三連アローの扇射", "ボウの地雷原",
  "飛び蹴りシューズ", "長脚の踏みつけ", "キモネコの見下ろし", "羽ばたき旋風", "潮のうねり", "トカゲの火炎ブレス",
  "竜翼の衝撃波", "戦乙女の祝福",
  // バッチ38 ranged skills (2026-12-11).
  "静寂の凝視", "夢の世界への引き込み", "逆トラバサミの罠",
  "催涙ガスの瓶", "怨念の囁き", "レッグサックの脅し",
  "黒死病の嘔吐", "カメラの盗撮", "花弁の顎の咆哮",
  "銛銃のリール引き", "西部の威嚇射撃",
  "スーパーシェルの吹き飛ばし", "コルトの二丁拳銃連射",
  "バレットストーム", "散弾の薙ぎ払い",
  "ブロックのロケットランチャー", "ロケットレイン",
  "跳ね返る弾丸", "トリックショットの跳弾",
  "トゲトゲグレネード", "サボテンの手当て",
  "毒ダガーの三連投", "空中ダイブの毒雨", "回転手裏剣",
  // バッチ37 ranged skills (2026-12-11).
  "信号銃の閃光", "航空支援の号令", "聖なる門の加護",
  "門の彼方の祈り", "ロボット人形の操作", "暗号機の解読",
  "スクラムの咆哮", "音の反響", "杖の探知",
  "香水の手当て", "魅惑の香り", "投げ縄の救出",
  "荒野の口笛", "オルゴールの旋律", "フクロウの守護",
  "予言の視線", "死化粧の手当て", "磁石の反発",
  "鉱脈の衝撃", "呪いの猿像", "呪術の囁き",
  "仕掛け罠の連鎖", "嘆きの鐘", "骨鋸の投擲",
  "幻影の罠", "電撃ショック療法", "狂気の放電",
  "投げ斧", "子守唄のハミング", "戦場の救助",
  // バッチ36 ranged skills (2026-12-11).
  "ドローン支援射撃", "砂嵐の掃射", "カヨコの威圧射撃",
  "便利屋の号令", "ムツキの爆弾袋", "いたずら掃射",
  "アル様への忠誠", "アコの情報撹乱", "行政官の号令",
  "イオリの狙撃", "突撃掃射", "チナツの救護", "救護の射撃",
  "アズサの精密射撃", "氷の掃射", "コハルの狙撃", "正義の声援",
  "ハナコの掃射", "優等生の手当て", "ウイの知識の圧",
  "古書の朗読", "ミカの星の掃射", "ティーパーティーの号令",
  "委員長の咆哮", "幸運の箱開け", "医師の治療",
  "荘園の応急処置", "地図の解析", "弁護士の弁論",
  "懐中電灯の眩光", "工具箱の修理", "庭師の声援",
  "マジシャンの幻術", "奇術の煙幕", "冒険家の探索", "物語の朗読",
  // バッチ35 ranged skills (2026-12-11).
  "ホロウの道案内", "イーアスの解析", "ビデオ屋の声援",
  "エーテル手榴弾", "借金取りの交渉術", "雷光の斬撃波",
  "双銃乱射", "スターライトの輝き", "白祇社長の号令",
  "掘削の衝撃波", "釘打ち銃の連射", "整備の手当て",
  "執事の威圧", "メイドの手当て", "狐火の斬撃波",
  "氷の旗槍", "蒼角のおにぎり分け", "エーテル弾の狙撃",
  "治安局の号令", "変装の撹乱", "雷の薙刀",
  "副課長の采配", "燃料タンクの火炎", "バーニスの特製ドリンク",
  // バッチ34 ranged skills (2026-12-11).
  "シャイレーンの歌声", "シャイレーンの子守歌", "本の知識の圧", "ビブリオフィルの朗読", "ハエの群れ", "溶けた顔の囁き",
  "アマルガムのうめき", "リーパーの蝶", "氷の刃", "キャティの手当て", "フロギットの舌", "ウィムサムの鱗粉",
  "ウィムサムの羽音", "ルークスの視線", "ルークスのにらみ", "野菜の手当て", "ナキグトの涙", "泣き声の波紋",
  "魔法のポットの噴出", "ポットの泡", "飛行機雲の舞", "グラフィックプラントの舌", "色鮮やかな花粉",
  "フォトショップフラウィーのビーム", "六つのソウル",
  // バッチ33 ranged skills (2026-12-11).
  "アンダインの槍雨", "涙の雨", "ゴーストミックス",
  "テミーフレーク乱射", "テミーの手当て", "蜘蛛の糸縛り",
  "クモの群れ", "ガスターの虚空砲", "虚空の囁き",
  "グリルビーの炎", "バーのもてなし", "キッドの応援",
  "ぷんすかナイフ", "マネキンの群れ", "ナイスクリーム投げ",
  "ナイスクリームの手当て", "バーガーパンツの愚痴", "グランバーガー乱投",
  "氷のジョーク", "吹雪のギャグ", "守護の号令",
  "王立騎士の咆哮", "グライドの自慢話", "グライドの自慢大会",
  "首伸ばしアタック", "ドッグアミーの手当て", "ジェリーのうざ絡み",
  // バッチ32 ranged skills (2026-12-11).
  "交渉決裂の圧", "テント幹部の号令", "アリの密談",
  "GFL社の資金網", "バルカ警察の狙撃", "チンギスの制圧射撃",
  "CIAの情報網", "サムの援護射撃", "ブルーウォーカーの侵入",
  "送金システム改変", "山本の裏工作", "モニターの連絡網",
  "部長の叱責", "エネルギー事業部の号令", "別班の采配",
  "ホワイトハッカーの解析", "東条の手当て", "鈴木の援護",
  "砂漠の誓い", "決意のハート", "みんなと仲良く",
  "ジェノサイドの囁き", "トリエルの炎魔法", "バタースコッチパイ",
  "王の炎弾", "黄金の花束", "アズリエルの手当て",
  "友達ペレット", "フラウィの嘲笑", "アルフィーの発明品",
  "アルフィーの応援", "メタトンのショータイム",
  // バッチ31 ranged skills (2026-12-11).
  "第2班の号令", "デンキウナギの放電", "電撃の棘",
  "マルコスの声援", "鷲の羽ばたき", "燕の羽音",
  "第3班の号令", "チョウセンアサガオの幻覚", "幻覚の花粉",
  "ジョセフの号令", "プラナリアの再生", "エヴァの叫び",
  "細菌の霧", "紅の細菌散布", "テッポウエビの衝撃波",
  "ソナーの波紋", "シマスカンクの噴射", "八重子の手当て",
  "夜の羽音", "薫の手当て", "医療の祈り",
  "バトラカの号令", "テントの追跡",
  // バッチ30 ranged skills (2026-12-11).
  "山脈震撼す明星の薪", "天舟マアンナ", "エレシュキガルの槍",
  "クルガルラの檻", "夜の帳に落ちよ金色の夢", "妖精王の羽ばたき",
  "そらの歌声", "空色のステージ", "ロボ子のレーザー",
  "ロボ子の応援", "AZKiの歌声", "開拓のメロディ", "夏色の声援",
  "鬼火の舞", "大空の声援", "ミオの占い", "森の手当て",
  "おにぎりの誘惑", "フレアの弓", "炎の矢雨", "白銀騎士の号令",
  "わための歌声", "角巻の子守唄", "トワの歌声", "常闇の炎",
  "ラミィの氷雪", "雪花の吹雪", "ぼたんの狙撃", "燈の手当て",
  // バッチ29 ranged skills (2026-12-11).
  "糸繰りの舞", "六妹の糸玉", "水辺の子守唄", "盤糸洞の網",
  "紅の糸雨", "萍萍の水糸", "萍萍の手当て", "芭蕉扇の突風",
  "鉄扇の旋風", "三昧真火", "金鐃の響き", "黄眉の説法",
  "決意の盾", "吼え立てよ、我が憤怒", "黄金劇場",
  "桜吹雪の斬撃", "三千世界", "火縄銃の斉射", "夢幻の花園",
  "英雄作成", "ゲイ・ボルク・オルタナティブ", "魔境の智慧",
  "溶解の舞", "BBチャンネル", "BBの囁き",
  // バッチ28 ranged skills (2026-12-11).
  "フォトンブラスト", "コズミックバースト", "カオスマジック",
  "ワンダの現実改変", "マインドストーン光線", "密度操作",
  "ロキの幻術", "俺ちゃんの銃撃", "オプティックブラスト",
  "Xメンの号令", "磁力の槍", "金属の嵐", "指パッチン",
  "定身術", "大聖の分身", "天眼の光", "八戒の応援",
  "老猿の昔話", "猿の導き", "占いの水鏡", "運命の卦",
  "亢金龍の氷息", "星君の雷針", "亢宿の星光", "紫の符",
  "四妹の手当て", "毒糸の網", "織物の糸", "三姐の織物",
  // バッチ26 ranged skills (2026-12-11).
  "朋美の威圧", "柳の笑顔の威圧", "小山の雄叫び",
  "椋木の熱血指導", "霧の毒", "雷のザップ",
  "オーブバラージ", "平静の瞑想", "ネオーの祝福",
  "ネオーの波動", "商人の品揃え", "高額な一品",
  "魂の霧", "セントリーの砲撃",
  // バッチ23 ranged skills (2026-12-11).
  "グリダニアの精霊魔法", "森の癒し", "雪原の号令", "闇の調停", "終末の波動", "母なるクリスタルの光", "ヴェーネスの癒し", "魔導義手の衝撃", "王都の光", "レンチ投げ", "竜騎士の急降下", "タルコットの応援", "遠吠えの導き", "執事の紅茶", "ニフルハイムの号令", "魔導兵の砲撃", "シフトの奇襲", "リベルトの咆哮", "風渦の竜巻", "星降る祈り", "炎の矢", "ウサギ伯爵", "氷結の波動", "黎明の不死鳥", "風の矢", "風神の詩",
  // 邪神アジュロザーク (score-attack boss): 近遠なし skills —
  // registered here so 拘束 (close-range block) never stops them;
  // the printed mark shows scope only (skillMarkTextFor).
  "アジュロラッシュ", "たぎる", "邪神のおたけび", "邪眼",
]);

export function isRangedSkillName(skillName: string): boolean {
  return (
    /[弾砲射]/.test(skillName) ||
    skillName.includes("ビーム") ||
    RANGED_SKILL_NAMES.has(skillName)
  );
}

// Skills with a cooldown, and how many turns it lasts. Shown
// as a CTn badge beside the 近/遠・単/全 marks, and enforced by
// the battle engine (the user cannot pick the skill in the
// round right after using it).
export const SKILL_COOLDOWN_TURNS: Record<string, number> = {
  // エスカノール 無慈悲な太陽 CT2 (player spec 2026-12-18)。
  "無慈悲な太陽（むじひなたよう）": 2,
  // バッチ165〜170 cooldown skills (登録漏れ修正含む)。
  "NK細胞の斬撃": 1, "抗体の一斉射撃": 1, "好塩基球の謎の言葉": 1, "アレルギーの嵐": 1, "単球の救援": 1, "がん細胞の触手": 1, "デスノートに名前を書く": 1, "Lの推理": 1, "死神の眼": 1, "リュークの翼撃": 1, "レムのデスノート": 1, "白い翼の守護": 1, "人形劇の推理": 1, "マフィアの銃撃": 1, "捜査本部の連携": 1, "監視の目": 1, "削除！削除！": 1, "報道の嵐": 1, "甘いものの差し入れ": 1, "シドウのデスノート": 1, "ヨツバのキラ": 1, "放射熱線": 1, "鱗粉の嵐": 1, "引力光線": 1, "アイ・ビーム": 1, "酸の樹液": 1, "コロナビーム": 1, "オキシジェン・デストロイヤー": 1, "雷撃の角": 1, "正義の応援": 1, "海の怪力": 1, "鉤爪の急降下": 1, "髑髏島の王の拳": 1, "放射線流": 1, "破局の熱線": 1, "荷電粒子砲": 1, "光輪の熱線": 1, "マゼンタの熱線": 1, "要石の封印": 1, "ママの励まし": 1, "人類存亡の祈り": 1, "天喰": 1, "ゲイルロード": 1, "神の右拳": 1, "海神の三叉槍": 1, "百閉": 1, "不幸の金棒": 1, "天下一統の拳": 1, "冥界の二叉槍": 1, "スパルタの槍": 1, "竪琴の調べ": 1, "天羽々斬": 1, "左右の守護": 1, "百鬼夜行の号令": 1, "ヤマノカミの圧殺": 1, "天と地の爆撃": 1, "ガブリエル一世の顎": 1, "捨て猫のうるうる回復": 1, "会長のカリスマ": 1, "母の手料理回復": 1,
  // バッチ164 cooldown skills。
  "黒い幽霊の襲撃": 1, "帽子の男の銃撃": 1, "亜人管理委員会の圧": 1, "ドローン爆弾": 1, "オグラのIBM理論": 1, "病室の窓辺回復": 1, "IBMの翼撃": 1, "キラーTの処刑": 1, "免疫司令の号令": 1,
  // バッチ163 cooldown skills。
  "星符「星空の大天狗」": 1, "所有権剥奪の嵐": 1, "炎の嵐": 1, "黄泉「黄泉醜女の誘い」": 1, "鬼符「無銘薄緑」": 1, "不幸の嵐": 1, "饕餮「全てを喰らう」": 1, "静寂の嵐": 1, "幻奏の嵐": 1, "記録「幻想郷縁起」": 1,
  // バッチ162 cooldown skills。
  "逆符「天下転覆」": 1, "言霊の嵐": 1, "山の霧嵐": 1, "魔法の地蔵嵐": 1, "舞の嵐": 1, "牛鬼「石の赤子投げ」": 1, "亀符「鬼傑組の組長」": 1, "埴輪軍団の嵐": 1, "天馬「勁牙組の組長」": 1, "煙管の煙嵐": 1, "勾玉「陰陽玉の輝き」": 1,
  // バッチ161 cooldown skills。
  "鬼符「怪力乱神」": 1, "雨符「置き傘の雨嵐」": 1, "水難の嵐": 1, "宝符「毘沙門天の宝塔」": 1, "超人「聖白蓮」": 1, "六十六の面嵐": 1, "死体の突進嵐": 1, "炎の風水嵐": 1, "聖徳「十人の声」": 1, "ろくろ首の嵐": 1, "付喪神の演奏嵐": 1, "太鼓「雷鼓のビート」": 1, "大魔法使いの祈り": 2, "輝針城の逆転": 2,
  // バッチ160+159 cooldown skills (159は登録漏れ修正)。
  "締切の催促嵐": 1, "クリスのゲンコツ": 1, "手作りお菓子嵐": 1, "仙石の号令": 1, "友達の輪嵐": 1, "後輩の元気嵐": 1, "京介の豪快さ": 1, "基子の頭脳": 1, "文化祭の熱気嵐": 1, "静かな湯気嵐": 1, "小道具のこだわり": 1, "夜符「ナイトバード」": 1, "冬符「フラワーウィザラウェイ」": 1, "合葬「プリズムコンチェルト」": 1, "霧符「ガシングガーデン」": 1, "花符「幻想郷の開花」": 1, "三途の川の渡し嵐": 1, "審判「浄玻璃の鏡」": 1, "稲穂の嵐": 1, "光学迷彩の道具嵐": 1, "山の紅葉嵐": 1, "瘴気の蜘蛛の巣嵐": 1, "橋姫の嫉妬嵐": 1,
  // バッチ158+157 cooldown skills.
  "クラス全員友達嵐": 1, "ヒカリのプライド": 1, "ホワイトルームの格闘": 1, "世界を救う物語嵐": 1, "個人の実力嵐": 1, "八神の策謀": 1, "切絵の木刀": 1, "宇崎ちゃんのからかい嵐": 1, "宝泉の拳": 1, "幻想妖刀伝": 1, "志郎の一本背負い": 1, "恐怖による支配": 1, "柳の妄想": 1, "桜井の筋肉": 1, "水面の連撃": 1, "生徒会長の威圧": 1, "神崎の策": 1, "翼の疾風": 1, "藤先生の指導": 1, "豪快な笑い嵐": 1, "退学の宣告": 1, "退学工作": 1,
  // バッチ156 cooldown skills.
  "探知の装": 1, "縛の装": 1, "奏の装・最終楽章": 1, "生命戦維を断つ針": 1, "生命戦維の糸嵐": 1, "裏の顔": 1, "ダンクシュート": 1, "裏切りの密告": 1, "チェスの駒回し": 1,
  // バッチ155 cooldown skills (登録漏れ修正).
  "死灰嵐舞": 1, "血の扇舞": 1, "死体操り細菌": 1, "八岐大蛇": 1, "細菌蜘蛛の巣": 1, "天結・冥冥一水": 1, "片太刀バサミ": 1, "純潔神髄": 1, "天種繭星": 1, "タロット占い": 2,
  // バッチ154 cooldown skills.
  "長女の包容力": 1, "戦国武将クイズ": 1, "理事長の息子の圧": 1, "零奈の天界の祈り": 2, "勇也のワイルドパンチ": 1, "銃葬神器": 1, "繚乱時雨": 1, "七つの断罪": 1, "怒鬼怒氣ヒステリー": 1, "従児の血のセンサー": 1,
  // バッチ152 cooldown skills.
  "影の君主の短剣": 1, "最上の炎槍": 1, "犬飼の監視網": 1, "将人の拳撃": 1, "トーマスの剛拳": 1, "リードの雷撃": 1, "ベルの毒爪": 1, "影騎士の突撃": 1,
  // Generic-mechanic skills (冥界/リバース/リフレク/ソニック).
  "冥界の霧": 2, "ぎゃくてんせかい": 2, "天界の祈り": 2, "リフレク": 2, "ソニックペナルティ": 1,
  // バッチ133 cooldown skills.
  "フェリスの微笑み回復": 2, "お茶会の回復": 2, "ステフの内政回復": 2, "ジブリールの天撃": 1, "いのの剛拳": 1, "テトの神の一手": 1, "テトの盤面反転": 2, "アズリールの天撃": 1, "アルトシュの神槍": 1, "コローネの灯火回復": 2, "シンクの八重魔法": 1,
  // バッチ132 cooldown skills.
  "伯爵夫人の祈り回復": 2, "ヴォルフラムの射撃": 1, "逆転のブランコ": 2, "鈍感ペナルティ": 1, "キャロルの微笑み回復": 2, "御曹司の反射": 2, "五郎の正拳突き": 1, "お母さんのお茶回復": 2,
  // バッチ131 cooldown skills.
  "女王の番犬の霧": 2, "葬儀屋の大鎌": 1, "劉の反射の霧": 2, "お茶の時間回復": 2, "死神の鋸刃": 1, "記録の逆転": 2, "残業ペナルティ": 1, "ウィリアムの伸縮鎌": 1, "アグニのカレー回復": 2, "グレイの双剣": 1,
  // バッチ130 cooldown skills.
  "烏間の格闘術": 1, "神崎の癒しエール": 2, "速水の精密狙撃": 1, "千葉の精密狙撃": 1, "片岡の号令回復": 2, "糸成の触手": 1, "浅野の支配術": 1, "柳沢の実験弾": 1,
  // バッチ129 cooldown skills.
  "ギガントの踏みつけ": 1, "エノルメの魔物弾": 1, "はるかの回復エール": 2, "マゼンタの回復ハート": 2,
  // バッチ115 cooldown skills.
  "ウルフェン爪撃": 1, "カメレオンの狙撃": 1, "アンドルフの念力圧殺": 1, "ジェームズの精密射撃": 1, "ペッパー将軍の手当て": 2, "ロブの修理支援": 2, "ルーシーの手当て": 2, "アパロイドの侵食光線": 1, "黒神ファントム": 1, "球磨川の巨大ネジ撃ち": 1,
  // バッチ113 cooldown skills.
  "サイコキネシス圧縮": 1, "フロッギー探し大暴れ": 1, "ストームプレス": 1, "エッグモービル砲撃": 1, "ファルコンパンチ": 1, "クリームの手当て": 2, "オーボットの手当て": 2, "スチュワートの手当て": 2,
  // バッチ110+109 cooldown skills.
  "エンリコの号令射撃": 1, "ラクーン署の威圧嵐": 1, "Gウイルスのサンプル": 1, "ハンクのサブマシンガン": 1, "アレクシアの炎": 1, "ロス・イルミナドスの説教嵐": 1, "ベイカー家の食卓嵐": 1, "ルーカスの爆弾トラップ": 1, "ゾイの血清": 2, "エヴリンの精神支配": 1, "カラス群の嵐": 1, "ビリーのマグナム": 1, "アルフレッドの狙撃": 1, "ウロボロスの触手嵐": 1, "エイダのフックショット": 1, "レベッカの救急スプレー": 2, "シェリーの再生嵐": 2, "ヘレナのショットガン": 1, "ピアーズの対物ライフル": 1, "ミアの手当て": 2, "ミアの豹変嵐": 1, "ネメシスのロケットランチャー": 1, "Gウイルスの投与": 1, "ニコライの暗殺": 1,
  // バッチ108 cooldown skills.
  "尊さの叫び": 1, "微生物の培養": 1, "ヤマイの封印されし右腕": 1, "マジョの呪術": 1, "ワセダの数学講義": 1, "コハクの手当て": 2, "シーキョンの保健室": 2, "ぴーなっつの比喩": 1, "ジルの精密射撃": 1, "クレアのグレネード": 1,
  // バッチ107 cooldown skills.
  "ダモクレスの策": 1, "不死の契約": 1, "心を読むギアス": 1, "天子の祈り": 2, "星刻の剣閃": 1, "モルドレッド砲撃": 1, "ギャラハッドの聖剣": 1, "ナイトオブワンの号令": 2, "嘘のない世界": 1,
  // バッチ106 cooldown skills.
  "協会の審査印": 1, "絶対遵守のギアス": 1, "不老不死の契約": 1, "ピザの宴": 2, "紅蓮の輻射波動": 1, "ナナリーの微笑み": 2, "時止めのギアス": 1, "フレイヤの理論": 1, "ギアスキャンセラー": 2, "ヴィレッタの狙撃": 1, "藤堂流居合": 1, "ゼロの演出": 1, "輻射波動の設計": 1, "ユーフェミアの慈愛": 2,
  // バッチ105 cooldown skills.
  "かれんの妄想原稿": 1, "白銀母の帰郷": 2, "名夜竹の子守唄": 1, "ナレーションの実況": 1, "カナの魔法弾": 1, "和央の魔法プログラミング": 1, "メイの精密斬撃": 1, "古賀の経営戦略": 1, "リリーのおもてなし": 2, "美弥子の化粧魔法": 1, "アストの企業魔法": 1,
  // バッチ104 cooldown skills.
  "凛の原稿チェック": 1, "ナツメのフォロー": 2, "フユのチェス": 1, "保登家の味": 2, "雲鷹の策謀": 1, "黄光の買収": 1, "雁庵の鶴の一声": 1, "荻野の噂工作": 1, "桃の天文観測": 1,
  // バッチ103 cooldown skills.
  "ジェフリーの王族の剣": 1, "スザンナの闇魔法": 1, "ルーファスの闇魔法": 1, "リゼのモデルガン": 1, "青山の万年筆": 1, "セリーナの祈り": 2, "母の抱擁": 2, "ティッピーのもふもふ": 2, "甘兎庵のおもてなし": 2, "メグの応援": 2, "お姉ちゃんの抱擁": 2, "甘兎庵の味": 2,
  // バッチ102 cooldown skills.
  "スンギルの四回転サルコウ": 1, "ヤコフの叱咤": 1, "ジオルドの炎魔法": 1, "シリウスの闇魔法": 1, "ぬいぐるみの癒し": 2, "ミナコの応援": 2, "マリアの祈り": 2, "ソフィアの読書会": 2, "マリアのお菓子": 2,
  // バッチ101 cooldown skills.
  "ドレイクの狙撃": 1, "グランツの手当て": 2, "エレニウム九五式・試作": 1, "神の試練": 1, "勇利の四回転フリップ": 1, "ヴィクトルの四回転ルッツ": 1, "ユリオの四回転サルコウ": 1, "ハムスターの応援演技": 2, "オタベックの四回転サルコウ": 1, "JJの四回転ルッツ": 1,
  // バッチ100 cooldown skills.
  "六光連斬": 1, "漆黒の大剣": 1, "フールーダの大魔法": 1, "竜王の爪": 1, "大鎌の一閃": 1, "エレニウム九五式": 1, "アンソンの狙撃": 1, "副官の手当て": 2,
  // バッチ97 cooldown skills.
  "ハンドソニック": 1, "入江の癒し": 2, "野田のハルバード": 1, "魔王の魔力弾": 1, "進化聖剣・片翼": 1,
  // バッチ95 cooldown skills.
  "ギガブラスター": 1, "ハンマースパーク": 1, "ホーリーエクスカリバー": 1, "ヘブンズゲート": 3, "ホーリーアロー": 1, "グレイソード": 1, "ポジトロンレーザー": 1, "ロイヤルセイバー": 1, "シャイニングVフォース": 1, "グロリアスバースト": 1, "ビクトライズバンキング": 1,
  // バッチ94 cooldown skills.
  "メガフレイム": 1, "ギガデストロイヤー": 1, "ガイアフォース": 1, "コキュートスブレス": 1,
  // バッチ93 cooldown skills.
  "ヘアパンチ": 1, "ボイスミサイル": 1, "ウォンテッドパンチ": 1, "ビッグバン": 1, "刺し箸": 1, "ハングリートング": 1, "バーナーナイフ": 1,
  // バッチ92 cooldown skills.
  "大我の狼王爪": 1, "ウルフの爪撃": 1, "ジキルの破壊拳": 1, "釘パンチ": 1,
  // バッチ91 cooldown skills.
  "茅咲の剣道一閃": 1, "熾焔弓": 1, "黒百合の剣": 1, "イスカーンの拳": 1, "ヴァリアブル・シックル": 1, "守仁の鬼気功拳": 1,
  // バッチ90 cooldown skills.
  "バリスタナックル": 1, "グラビオル": 1, "パルチザン": 1, "カルドの炎剣": 1, "タイムズ": 1, "ミラージュ": 1, "アスカロン": 1, "インヴァリアブルレールガン": 1,
  // バッチ89 cooldown skills.
  "凛のカーブシュート": 1, "凪の五連リフティング": 1, "馬狼のチョップドリブル": 1, "雪宮のジャイロシュート": 1,
  // バッチ88 cooldown skills.
  "ハートの転送弾": 1, "切断ヨーヨー": 1, "要友の重撃": 1, "管理人の宣告弾": 1, "國神の左足ミドル": 1,
  // バッチ86 cooldown skills.
  "難波江のAショット": 1, "荒谷のフルショット": 1, "清水の精密ショット": 1, "紗寿叶の黒百合": 1, "雫のゴスロリメイド": 1,
  // バッチ83 cooldown skills.
  "魚住のパワーダンク": 1, "牧の電光突破": 1, "沢北のレイアップ": 1, "河田のパワーダンク": 1, "零式ドロップショット": 1,
  "すずのトリプルフリップ": 1, "りんなの賭けのルッツ": 1, "実の紅蓮ジャンプ": 1, "夕凪のトリプルループ": 1, "日向の変人速攻": 1, "田中のスーパーインナー": 1,
  // バッチ76 cooldown skills.
  "マーサの執事拳": 1, "マシューの剪定鋏": 1, "頼重の未来視": 1, "弧次郎の剣閃": 1, "亜也子の薙刀": 1, "時継の居合": 1, "尊氏の神力剣": 1,
  // バッチ75 cooldown skills.
  "ランティスの魔剣": 1, "針生の跳躍スマッシュ": 1, "岸のダンク": 1,
  // バッチ74 cooldown skills.
  "とうどうの財力": 1, "りゅういちの水龍神": 1, "くまだの一本背負い": 1, "鬼塚の正義拳": 1, "海の水の龍": 1, "クレフの稲妻招来": 1, "エメロードの光衝招撃": 1, "ザガートの闇の神官": 1,
  // バッチ73 cooldown skills.
  "コアミタの核光線": 1, "くにおの熱血パンチ": 1, "みすずの巨体タックル": 1, "やまだの悪のパワー": 1, "ごうけつの豪腕": 1,
  // バッチ72 cooldown skills (registered with batch73).
  "キタニジの指揮": 1, "ショウの数式斬り": 1, "狂ったミタの包丁": 1,
  // バッチ71 cooldown skills.
  "ナユタのカルマ": 1, "バンジークスの聖杯投げ": 1, "ミナミモトのタブー": 1,
  // バッチ70 cooldown skills.
  "キングゴーストの王冠プレス": 1, "狩魔豪の完璧な追及": 1,
  // バッチ69 cooldown skills.
  "パックマンのパワーエサ": 1, "バトルロイヤルパックマンの王冠バイト": 1, "トックマンの鋼鉄顎": 1,
  // バッチ68 cooldown skills.
  "レオナの砂化魔法": 1, "イデアの冥府魔法": 1, "マレウスの茨魔法": 1,
  // バッチ67 cooldown skills.
  "凪砂の神託ソング": 1, "燐音のギャンブルソング": 1, "九尾の妖炎": 1, "リドルの首はね魔法": 1,
  // バッチ66 cooldown skills.
  "零の魔王ソング": 1, "レオの作曲ソング": 1, "夏目の魔法ソング": 1,
  // バッチ63 cooldown skills.
  "マーカスの解放の拳": 1, "ノースのライフル": 1, "ラルフの包丁": 1,
  // バッチ60 cooldown skills.
  "ボンの魔王剣": 1, "ユイナの白刃": 1, "吹雪の鋸剣": 1,
  // バッチ59 cooldown skills.
  "タコワサの触手叩き": 1, "DJタコワサのスクラッチ": 1, "クマサンの爪薙ぎ": 1, "月歌のセラフ双刃": 1, "めぐみの狙撃": 1, "可憐のセラフ斧": 1,
  // バッチ58 cooldown skills.
  "火牛の炎突進": 1, "七本槍の十字槍": 1, "ヒメの高速ラップ": 1, "シオカラーズのデュエット": 1, "テンタクルズのラップ＆DJ": 1, "すりみ連合の祭囃子": 1,
  // バッチ57 cooldown skills.
  "アラジンの魔法のランプ": 1, "ラオウの薙刀": 1, "狼の忍殺": 1, "弦一郎の巴流雷返し": 1, "一心の葦名十字": 1, "仏師の怒り彫り": 1, "梟の忍殺": 1, "獅子猿の不死斬り": 1, "宮の破戒僧の薙刀": 1, "桜竜の七支刀": 1, "鬼形部の大槍": 1,
  // バッチ56 cooldown skills.
  "ガロードのサテライトキャノン": 1,
  "三日月のバルバトスメイス": 1,
  "セカイの次元覇王流聖拳突き": 1,
  "スノウの正義の大剣": 1,
  "子豚の暴食バイト": 1,
  "くるみ割り人形の噛み潰し": 1,
  "マッチ売りの業火": 1,
  // バッチ53 heavy skills rest a turn.
  "正の太刀": 1,
  "ラブリっちのハートビーム": 1,
  "くろまめっちのギター": 1,
  "スペイシーっちのUFOビーム": 1,
  "ひめスペっちのハンマー": 1,
  // バッチ55 heavy skills rest a turn.
  "カミーユのウェイブライダー突撃": 1,
  "ジュドーのハイメガキャノン": 1,
  "バナージのビームマグナム": 1,
  "ロックオンのGNスナイパーライフル": 1,
  "シンのアロンダイト": 1,
  "ヒイロのツインバスターライフル": 1,
  "ドモンの爆熱ゴッドフィンガー": 1,
  // バッチ54 heavy skills rest a turn.
  "ディンキーのころころ": 1,
  "チャンキーの大パンチ": 1,
  "クラッシャの突進": 1,
  "ランビの突進": 1,
  "アムロのビームライフル": 1,
  // バッチ51 heavy skills rest a turn.
  "ひねくレーザー": 1,
  "ジョエルのショットガン": 1,
  "トミーのライフル": 1,
  "デビッドのマチェーテ": 1,
  "アビーの格闘術": 1,
  // バッチ50 heavy skills rest a turn.
  "ジンの聖剣": 1,
  "ティナの炎杖": 1,
  "シャルロットの炎剣": 1,
  "ジュダの大剣": 1,
  "レインの魔杖": 1,
  "ディランの双武器": 1,
  // バッチ49 heavy skills rest a turn.
  "カリダ・ルークス": 1,
  "ファイオスの大剣": 1,
  "闇の王の魔剣": 1,
  // バッチ48 heavy skills rest a turn.
  "熔山龍の体当たり": 1,
  "冥灯龍の光線": 1,
  "特殊個体の雷拳": 1,
  "激昂の拳": 1,
  "滅尽の棘突進": 1,
  // バッチ47 heavy MonHun skills rest a turn.
  "覇竜の牙突進": 1,
  "崩竜の顎": 1,
  "煌黒龍の爪": 1,
  "巨戟龍の重油弾": 1,
  // レゼ's 爆発の雨 rests a turn (Chainsaw Man batch).
  "爆発の雨": 1,
  // ペルソナ5 + 七つの大罪 batch heavy skills rest a turn.
  "ヘッドショット": 1,
  "守護神ピギィトロン": 1,
  "ビッグバン・オーダー": 1,
  "傲慢の拳": 1,
  "ロキの剣": 1,
  "全反撃（フルカウンター）": 1,
  // 七つの大罪残り + プラチナエンド batch heavy skills rest a turn.
  "ファントムストライク": 1,
  "太陽の斧リッタ": 1,
  "黒炎の斬撃": 1,
  "クリティカルオーバー": 1,
  "重金属の大地": 1,
  "原初の斬撃": 1,
  "明日の白の矢": 1,
  // プラチナエンド残り batch heavy white arrows rest a turn.
  "ナッセの白の矢": 1,
  "メトロポリマンの白の矢": 1,
  "メイザの白の矢": 1,
  "米田の白の矢": 1,
  "スタジアムの圧": 1,
  // 俺ガイル残り + 俺物語!! batch heavy skills rest a turn.
  "陽乃の微笑みの圧": 1,
  "雪ノ下家の威光": 1,
  "猛男の全力パンチ": 1,
  // 俺物語!!残り + 僕は友達が少ない batch heavy skills rest a turn.
  "豊の男気パンチ": 1,
  "祖父の拳骨": 1,
  "夜空の毒舌": 1,
  "理科の発明品": 1,
  // クレヨンしんちゃん残り + ポケモン batch heavy skill rests a turn (2026-12-11).
  "アーゴヨンのりゅうせいぐん": 1,
  // 有名配信者残り + ドラクエ batch heavy skills rest a turn (2026-12-11).
  "釈迦のヘッドショット": 1,
  "リベリオの剣撃": 1,
  "べドラーの魔導": 1,
  // ドラクエ残り + サルゲッチュ先頭 batch heavy skills
  // rest a turn (2026-12-11).
  "ジーガンフの狂爪": 1,
  "マアモンの怨念": 1,
  "スペクターの念力": 1,
  "Gの怪力パンチ": 1,
  // サルゲッチュ残り + 真・女神転生先頭 batch heavy skills
  // rest a turn (2026-12-11).
  "レッドの炎パンチ": 1, "キングの王冠プレス": 1,
  "カオスの魔剣": 1, "偽メシアの光": 1, "氷川の静寂": 1, "ナホビノの光刃": 1,
  // 真・女神転生残り + ドラゴンズドグマ先頭 batch heavy
  // skills rest a turn (2026-12-11).
  "アオガミの光刃": 1, "覚者の剣": 1, "ジュリアンのメイス": 1,
  "エドマンの王剣": 1, "グレゴルの爪": 1,
  // ドラゴンズドグマ残り + ドラッグオンドラグーン先頭 batch heavy
  // skills rest a turn (2026-12-11).
  "ウルドラゴンの爪": 1, "アンヘルの炎ブレス": 1, "アリオーシュの斧": 1,
  "ノウェの剣": 1, "ユーリックの大鎌": 1, "ジスモアの剣": 1,
  "レグナの爪": 1, "ゼロの剣": 1,
  // ドラッグオンドラグーン残り + ニーアオートマタ先頭 batch heavy
  // skills rest a turn (2026-12-11).
  "スリーの大鋏": 1, "白の契約": 1, "四〇式戦術刀": 1,
  "アダムの重力操作": 1, "イヴの拳": 1, "エミールの魔法弾": 1,
  "ジャッカスの爆弾": 1, "赤い少女の干渉": 1, "ボーヴォワールの腕": 1,
  // ニーアオートマタ残り + レプリカント batch heavy skills
  // rest a turn (2026-12-11).
  "白亜の街の崩落": 1, "百獣の剣王": 1, "カイネの鋸剣": 1,
  "黒の書の衝撃": 1, "魔王の大剣": 1, "ルイーゼの水流": 1,
  "フックの鉤爪": 1, "P-33の鉄拳": 1,
  // リィンカーネーション残り + 刃牙 batch heavy skills
  // rest a turn (2026-12-11).
  "黒い少女の剣": 1, "アケハの居合": 1, "アルゴーの大斧": 1,
  "レヴァニアの爪": 1, "063yの大剣": 1, "刃牙の正拳": 1,
  "勇次郎の拳": 1, "勇一郎の拳": 1,
  // バッチ20 heavy skills rest a turn (2026-12-11).
  "侠客立ち": 1, "烈海王の蹴撃": 1, "オリバの拳": 1,
  "ガムートの踏みつけ": 1, "ムフェトの爪撃": 1,
  "プロビデンスの裁き": 1, "アナゼルの赤刃": 1,
  // バッチ22 heavy skills rest a turn (2026-12-11).
  "ブレイク": 1, "大地の舞踏": 1, "太陽の恩寵": 1,
  "煉獄の突進": 1, "猛牛の拳": 1,
  // バッチ23 heavy skills rest a turn (2026-12-11).
  // バッチ24 heavy skills rest a turn (2026-12-11).
  "凝浪の光剣": 1, "蝶導来生": 1, "天星": 1, "無想の一太刀": 1,
  "軌道砲撃": 1, "擬似ブラックホール": 1, "神君・斬勘破邪": 1,
  // バッチ25 heavy skills rest a turn (2026-12-11).
  "蒼龍の濯世": 1, "澹月転魄": 1, "純美の槍": 1,
  "黄泉返りの太刀": 1, "オールイン": 1, "今井の鉄拳": 1,
  "開久の拳": 1,
  // バッチ27 heavy skills rest a turn (2026-12-11).
  "眠りからの覚醒": 1, "頭蓋骨砕き": 1, "スライムプレス": 1,
  "渦巻く一撃": 1, "ヘクサゴーストの業火": 1, "青銅の光線": 1,
  "処刑の一撃": 1, "ハルクスマッシュ": 1,
  // ピッコロ heavy skill rests a turn (2026-12-11).
  "魔貫光殺砲": 1,
  // メルメタル heavy skill rests a turn (2026-12-11).
  "ダブルパンツァー": 1,
  // バッチ44 heavy skill rests a turn (2026-12-12).
  "ゴードンの特急突進": 1,
  // バッチ42 heavy skills rest a turn (2026-12-11).
  "テレビの中への誘い": 1, "世界を閉ざす霧": 1, "真理の宣告": 1,
  // バッチ41 heavy skill rests a turn (2026-12-11).
  "タカヤのリボルバー": 1,
  // バッチ40 heavy skill rests a turn (2026-12-11).
  "ルガ族の怪力": 1,
  // バッチ39 heavy skills rest a turn (2026-12-11).
  "フライングエルボー": 1, "ムートの豪腕": 1,
  // バッチ38 heavy skills rest a turn (2026-12-11).
  "包丁の無言撃": 1, "隠密の急所刺し": 1,
  "金棒の大振り": 1, "ブルドーザーの突進": 1,
  // バッチ37 heavy skills rest a turn (2026-12-11).
  "全力ラグビータックル": 1, "ベアトラップ": 1,
  "チェーンソーの疾走": 1, "投げ斧": 1,
  // バッチ36 heavy skills rest a turn (2026-12-11).
  "ミカの星の掃射": 1, "ツルギの散弾乱射": 1,
  // バッチ35 heavy skills rest a turn (2026-12-11).
  "杭打ちの重撃": 1, "ロックドリル": 1, "霜月の太刀": 1,
  // バッチ33 heavy skill rests a turn (2026-12-11).
  "ガスターの虚空砲": 1,
  // バッチ32 heavy skills rest a turn (2026-12-11).
  "公安外事の任務": 1, "王の三叉槍": 1,
  // バッチ31 heavy skills rest a turn (2026-12-11).
  "デンキウナギの放電": 1, "モンハナシャコのパンチ": 1,
  "ニュートンの剣": 1, "クワガタの大顎": 1,
  // バッチ30 heavy skills rest a turn (2026-12-11).
  "山脈震撼す明星の薪": 1, "我が麗しき父への叛逆": 1,
  "ぼたんの狙撃": 1,
  // バッチ29 heavy skills rest a turn (2026-12-11).
  "紫蛛の顎": 1, "平天大聖の角": 1, "吼え立てよ、我が憤怒": 1,
  "六道五輪・倶利伽羅天象": 1, "三千世界": 1,
  "ゴールデンスパーク": 1, "ゲイ・ボルク・オルタナティブ": 1,
  // バッチ28 heavy skills rest a turn (2026-12-11).
  "アダマンチウムクロー": 1, "インフィニティガントレット": 1,
  "大聖の金箍棒": 1, "三尖両刃刀": 1, "亢金龍の爪": 1,
  // バッチ26 heavy skills rest a turn (2026-12-11).
  "涼子の竹刀": 1, "柳の卑劣な一撃": 1, "大嶽の鉄拳": 1,
  "憤怒の連打": 1, "魂刈りの鎌": 1,
  "蒼天の剣": 1, "母なるクリスタルの光": 1, "ハイウィンドの槍": 1,
  "重斧の一撃": 1, "ディルックの炎剣": 1,
  "オブリビオンの大剣": 1, "エクスカリバー": 1,
  "レイシス・ヴィ・フェリシティ・煌": 1,
  // 僕は友達が少ない残り + ぼくたちは勉強ができない batch heavy skills rest a turn.
  "ケイトの説教": 1,
  "日向の怪力": 1,
  "天馬の威厳": 1,
  "研究者の実験": 1,
  "理珠の計算": 1,
  "真冬の指導": 1,
  // チェンソーマン batch 2 heavy skills rest a turn.
  "フミコ増殖": 1,
  "死への招待": 1,
  "燃え広がる契約": 1,
  "空へ落とす重力": 1,
  "終わらない廊下": 1,
  "条件射撃": 1,
  "武器の雨": 1,
  "人形の群れ": 1,
  // 溝口勇児's finisher (fixed LR, player spec 2026-12-09).
  "お前腹くくれよ": 4,
  // コロマル's ランダマイザ (fixed SP, player spec 2026-12-09).
  "ランダマイザ": 1,
  // サカズキ's 大噴火 (player spec 2026-12-10).
  "大噴火": 2,
  // 聖闘士星矢 batch 2 power-0 support skills.
  "拘束の鞭": 2,
  "エアシールド": 2,
  "サトリの法": 2,
  // 聖闘士星矢 batch 3 power-0 support skills.
  "師の教え": 2,
  // ピクミン batch single revive.
  "ヒカリツユの蘇生": 3,
  // ソウルシリーズ batch single revive.
  "死衾の蘇生": 3,
  // クロノトリガー batch single revive and charged finishers.
  "時の賢者の蘇生": 3,
  "ルミネール": 2,
  "ダークマター": 2,
  // 魔法少女ノ魔女裁判 batch single revive.
  "死に戻りの加護": 3,
  // APEX batch single revive.
  "英雄の蘇生": 3,
  // スマブラオリジナル batch single revive.
  "R.O.B.の蘇生": 3,
  // フォートナイト batch single revives.
  "ループの再起": 3,
  "衛生兵の蘇生": 3,
  "祖母の蘇生": 3,
  "祖父の蘇生": 3,
  "家族の蘇生": 3,
  // サイレントヒル batch single revive.
  "母の蘇生": 3,
  "蘇生の奇跡": 3,
  "てんこがすめつぼうのひかり": 1,
  "ゴッドノウズ": 1,
  "知恵のトライフォース": 1,
  "きょじゅうざん": 2,
  "きょじゅうだん": 2,
  // Single-ally revive always cools down for at least 3 turns.
  "アレイズ": 3,
  "蘇生処置": 3,
  "蘇生魔法": 3,
  "川の神の蘇生": 3,
  "円環の蘇生": 3,
  // 巴マミ's ティロ・フィナーレ carries CT3.
  "ティロ・フィナーレ": 3,
  "友人帳の蘇生": 3,
  "闇医者の蘇生": 3,
  "結界の蘇生": 3,
  "リザレクト": 3,
  // VALORANT batch single revive.
  "レザレクション": 3,
  // 王様ランキング batch single revive.
  "魂の蘇生": 3,
  // ヒカルの碁 batch single revive.
  "千年の蘇生": 3,
  // サマータイムレンダ batch single revive.
  "ループの蘇生": 3,
  // オッドタクシー batch single revive.
  "命の蘇生": 3,
  // BEASTARS batch single revive.
  "世代の蘇生": 3,
  // 日常 batch single revive.
  "修理の蘇生": 3,
  // 氷菓 batch single revive.
  "運命の蘇生": 3,
  // キノの旅 batch single revive.
  "王子の蘇生": 3,
  // 魔女の旅々 batch single revive.
  "星屑の蘇生": 3,
  // 新海誠作品 batch single revive.
  "組紐の蘇生": 3,
  // 地獄楽 batch single revive.
  "仏の蘇生": 3,
  // ひぐらしのなく頃に batch single revive.
  "輪廻の蘇生": 3,
  // モブサイコ100 batch single revive.
  "蘇生の口車": 3,
  // ワールドトリガー batch single revive.
  "トリオンの再構成": 3,
  // ソードアート・オンライン batch single revive.
  "大図書室の蘇生": 3,
  // ダンまち batch single revive and charged finisher.
  "妖狐の蘇生": 3,
  "英雄撃": 2,
  // とんでもスキルで異世界放浪飯 batch single revive and charged finisher.
  "創造神の蘇生": 3,
  "フェンリルの神牙": 2,
  // ゆるキャン△ batch single revive and charged finisher.
  "顧問の救助": 3,
  "極みの焚き火炎": 2,
  // このすば batch charged finisher: めぐみん's 爆裂魔法
  // leaves her drained, so it cools down for 2 turns.
  "エクスプロージョン": 2,
  // SSSS.GRIDMAN batch single revive and charged finishers.
  "フィクサービーム": 3,
  "グリッドビーム": 2,
  "ダイナバスター": 2,
  // 都市伝説解体センター batch single revive and charged finisher.
  "伝説の蘇生": 3,
  "ぽぽぽの笑い声": 2,
  // 8番出口 batch single revive and charged finisher.
  "出口の蘇生": 3,
  "天井からの凝視": 2,
  // 未来日記 batch single revive and charged finisher.
  "未来改変の蘇生": 3,
  "時空の裁き": 2,
  // 転スラ batch single revive and charged finisher.
  "死者の蘇生": 3,
  "原初の劫火": 2,
  // カイジ batch single revive and charged finisher.
  "救出のゲーム": 3,
  "帝愛の裁き": 2,
  // 銀魂 batch single revive and charged finisher.
  "弟子の蘇生": 3,
  "不死の裁き": 2,
  // どうぶつの森 batch single revive and charged finisher.
  "夫婦の蘇生": 3,
  "ベルの大請求": 2,
  // セーラームーン batch single revive and charged finishers.
  "月の蘇生": 3,
  "鬼の手・解放": 2,
  "恩師の蘇生": 3,
  "ムーン・プリズム・パワー": 2,
  "デス・ファントムの裁き": 2,
  "ギャラクティカ・インフレーション": 2,
  // ダイの大冒険 batch single revive and charged finisher.
  "ザオリク": 3,
  "ギガストラッシュ": 2,
  // Among Us batch: charged finisher and single revive.
  "ベントキラー": 2,
  "エアシップの蘇生": 3,
  // グランブルーファンタジー batch
  "十天の祈り": 3,
  // シャドウバース batch
  "聖なる蘇生": 3,
  // SCP batch single revive.
  "死者蘇生の手術": 3,
  // 北斗の拳＋キン肉マン batch single revive.
  "犠牲の蘇生": 3,
  // マクドナルド batch single revive.
  "マジックバッグの蘇生": 3,
  // NARUTO batch single revive.
  "巫女の蘇生": 3,
  // モンスト batch single revive.
  "方舟の蘇生": 3,
  // パズドラ batch single revive.
  "ノアの方舟の蘇生": 3,
  // GTA バッチ#2 第2弾 single revive.
  "ブードゥーの蘇生": 3,
  // 呪術廻戦 batch 2 single revive.
  "反転術式の蘇生": 3,
  // 呪術廻戦 batch 3 cooldowns （退魔の剣 CT2, 誅伏賜罰 CT4,
  // 天逆鉾 CT3, 沖縄、行きたい！ CT2, 同化の儀 CT4,
  // 薨星宮の結界 CT3).
  "退魔の剣": 2,
  "誅伏賜罰": 4,
  "天逆鉾": 3,
  "沖縄、行きたい！": 2,
  "同化の儀": 4,
  "薨星宮の結界": 3,
  // 呪術廻戦 batch 3 respecs: 三輪霞 （シン・陰流 簡易領域
  // CT2 / 居合・抜刀 CT3) and 加茂憲紀 （穿血（せんけつ） CT3).
  "シン・陰流 簡易領域": 2,
  "居合・抜刀": 3,
  "穿血（せんけつ）": 3,
  "余計なお世Wi-Fi": 2,
  "想像の具現化（超人）": 3,
  "漫才（ツッコミ待ち）": 5,
  // ドラゴンクエスト batch cooldown: 邪神ニズゼルファ's
  // LR-only third skill carries CT3.
  "天に向かって魔力を放出": 3,
  "冥府の縛鎖": 3,
  "いてつくはどう": 3,
  "右腕を勢いよく振り下ろす": 3,
  "超回復": 4,
  "目にも留まらぬ早業": 2,
  "剣を勢いよく振りかざす": 2,
  "念じボール": 2,
  "マダンテ": 4,
  // 20世紀少年 batch cooldown: ともだち's LR-only
  // third skill ウイルス散布 rests 4 turns.
  "ウイルス散布": 4,
  "れんぞく火球": 2,
  // ドラゴンクエスト batch 2 cooldown: ばくだんいわ's
  // self-detonating spell rests 3 turns.
  "メガンテ": 3,
  "あべこべ": 2,
  "領域展開・蓋棺鉄囲山": 4,
  "領域展開・蕩蘊平線": 4,
  "領域展開・朶頤光海": 4,
  "旋律の増幅": 2,
  "ぬいぐるみ軍団": 2,
  "帳": 5,
  "領域展開・坐殺博徒": 4,
  // 呪術廻戦 batch 4 cooldowns: the eight power-0 support
  // skills all carry CT2 (see jjkBatch4OnCooldown).
  "化身の微笑み": 2,
  "血塗の泣き声": 2,
  "姉の呼びかけ": 2,
  "爺ちゃんの遺言": 2,
  "父の面影": 2,
  "村の思い出": 2,
  "直毘人の酒": 2,
  "焦眉の威圧": 2,
  // 呪術廻戦 batch 5 cooldowns: the two power-0 support
  // skills carry CT2 (see jjkBatch5OnCooldown).
  "蘭太の結界": 2,
  "軀俱留隊の号令": 2,
  // 呪術廻戦 batch 6 cooldowns: the two power-0 support
  // skills carry CT2 (see jjkBatch6OnCooldown).
  "高田ちゃんの握手会": 2,
  "高木の指導": 2,
  // 呪術廻戦 batch 7 cooldowns: the two power-0 support
  // skills carry CT2 (see jjkBatch7OnCooldown).
  "奈木野の豪快な号令": 2,
  "脱兎の囮": 2,
  // 幽遊白書 batch 1 cooldown: 邪王炎殺黒龍波 carries
  // CT2 (see yyhBatch1OnCooldown).
  "邪王炎殺黒龍波": 2,
  // 幽遊白書 batch 2 cooldown: 魔封環 carries CT2 (see
  // yyhBatch2OnCooldown).
  "魔封環": 2,
  // 幽遊白書 batch 3 cooldown: 反衝壁 carries CT2 (see
  // yyhBatch3OnCooldown).
  "反衝壁": 2,
  // 幽遊白書 batch 4 cooldown: 逆玉手箱 carries CT2 (see
  // yyhBatch4OnCooldown).
  "逆玉手箱": 2,
  // 幽遊白書 batch 5 cooldown: 実況の声援 carries CT2 (see
  // yyhBatch5OnCooldown).
  "実況の声援": 2,
  // 幽遊白書 batch 6 cooldown: 勝手に勝利宣言 carries CT2 (see
  // yyhBatch6OnCooldown).
  "勝手に勝利宣言": 2,
  // 幽遊白書 batch 7 cooldown: 暗箱操作 carries CT2 (see
  // yyhBatch7OnCooldown).
  "暗箱操作": 2,
  // ゆらぎ荘の幽奈さん残り + ケロロ軍曹 batch heavy
  // skills rest a turn (2026-12-11).
  "神刀一閃": 1,
  "黒龍神の咆哮": 1,
  "鵺の爪撃": 1,
  "タママインパクト": 1,
  // ケロロ軍曹残り batch heavy skills rest a turn (2026-12-11).
  "ルシファースピア": 1,
  "ガルルのハンマー": 1,
  "ダークケロロの闇": 1,
  // バッチ143 cooldown skills.
  "にこにこ狛犬の回復": 2,
  "丸太小屋の昔話": 1,
  "エンマ界の裁き": 1,
  "まったり原稿回復": 2,
  "お化け屋敷の仕掛け": 1,
  "星野ママの回復": 2,
  "蟲煙草の煙": 1,
  "銀蠱の回復": 2,
  "禁種の蟲の封印": 1,
  "緑の義眼の回復": 2,
  "草を踏む音": 1,
};

export function skillCooldownTurns(skillName: string): number {
  return SKILL_COOLDOWN_TURNS[skillName] ?? 0;
}

// 円堂守's keeper skills carry their cooldowns only on his own
// card: ゴッドハンド CT1 and マジンザハンド CT2. (円堂カノン's
// ゴッドハンド is a plain strike with no cooldown, so these are
// keyed by his species, not by the skill name alone.)
export function skillCooldownTurnsFor(skillName: string, species?: string): number {
  const krCt = species ? TABLE_EFFECTS[species] : null; if (krCt) return skillName === krCt.s1 ? krCt.s1Ct : skillName === krCt.s2 ? krCt.s2Ct : 0;
  // nda-cardsA-20261219 CT
  if (species === "hsamurott" && skillName === "アンコール") return 4;
  if (species === "whitebeard" && skillName.startsWith("むら雲切")) return 1;
  if (["kastrohxh","slshun","rimuru","machi","quaquaval","hsamurott","leorio","whitebeard"].includes(species ?? "")) {
    return ["起きよ（おきよ）","黒稲妻（くろいなずま）","糸の罠（いとのわな）","ウェーブタックル","超音波エコー（ちょうおんぱエコー）","海震（かいしん）"].includes(skillName) ? 2 : 0;
  }
  if (species === "ogerpon" && skillName === "パワーウィップ") return 2; // nda-all-20261219b
  if (["ogerponwellspring","ogerponhearthflame","ogerponcornerstone"].includes(species ?? "")) return 0;
  if (species === "franky" && skillName === "ラディカルビーム") return 1;
  if (species === "franky") return 0;
  if (species === "franky-shogun" && skillName.startsWith("フラン剣")) return 2;
  if (species === "franky-shogun") return 0;
  if (species === "eva01" && skillName.startsWith("捕食")) return 2;
  if (species === "eva01") return 0;
  if (species === "garbodor" && skillName === "ヘドロウェーブ") return 2;
  if (species === "garbodor") return 0;
  if (species === "padvalkyrie" && skillName === "セイクリッドレイ") return 2;
  if (species === "padvalkyrie") return 0;
  // nda-all-20261219c CT
  if (species === "usapyon2026" && skillName.startsWith("あられの術")) return 1;
  if (species === "usapyon2026") return 0;
  if (species === "usapyon-vader" && skillName.startsWith("極太USAビーム")) return 2;
  if (species === "usapyon-vader") return 0;
  if (species === "usapyon-emperor" && skillName === "ラビットショット") return 1;
  if (species === "usapyon-emperor" && skillName === "インペリアルビーム") return 2;
  if (species === "kurapika2026") return 0;
  if (species === "kurapika-emperor") return 1;
  if (species === "christa2026") return 0; // nda-christa-20261222
  if (species === "historia2026" && skillName.startsWith("吹っ切れる")) return 2;
  if (species === "historia2026") return 1;
  if (species === "mikasa2026" && skillName.startsWith("回転斬り")) return 2; // nda-mikasa-20261222 CT2
  if (species === "mikasa2026") return 0;
  if (species === "armin2026" && skillName.startsWith("撹乱作戦")) return 2; // nda-armin-20261222 CT2
  if (species === "armin2026") return 0;
  if (species === "smartfalcon2026" && skillName.startsWith("目を逸らしちゃダメだよ")) return 2; // nda-falcon-20261222 CT2
  if (species === "smartfalcon2026") return 0;
  if (species === "eishinflash2026" && skillName.startsWith("乗り換え上手")) return 2; // nda-eishin-20261222 CT2
  if (species === "eishinflash2026") return 0;
  if (species === "sakuralaurel2026" && skillName.startsWith("一気呵成")) return 2; // nda-sakura-20261222 CT2
  if (species === "sakuralaurel2026") return 0;
  if (species === "naritatoproad2026" && skillName.startsWith("先陣の心得")) return 2; // nda-narita-20261222 CT2
  if (species === "naritatoproad2026") return 0;
  if (species === "mejiroardan2026") return 0; // nda-ardan-20261222 CTなし
  if (species === "kitasanblack2026" && skillName.startsWith("烈風一閃")) return 2; // nda-kitasan-20261222 CT2
  if (species === "kitasanblack2026") return 0;
  if (species === "ghislaine2026" && skillName.startsWith("光の太刀")) return 2; // nda-grms-20261223
  if (species === "ghislaine2026") return 0;
  if (species === "roxy2026" && skillName.startsWith("豪雷積層雲")) return 2; // nda-grms-20261223
  if (species === "roxy2026") return 0;
  if (species === "madara2026") return 0; // nda-grms-20261223
  if (species === "madararikudo2026" && skillName.startsWith("地爆天星")) return 2; // nda-grms-20261223
  if (species === "madararikudo2026") return 1;
  if (species === "shino2026" && skillName.startsWith("蟲の壁")) return 2; // nda-grms-20261223
  if (species === "shino2026") return 0;
  if (species === "konan2026" && skillName.startsWith("神の紙者")) return 3; // nda-kjhgrk-20261223
  if (species === "konan2026") return 0;
  if (species === "juubi2026" && skillName.startsWith("天変地異")) return 2;
  if (species === "juubi2026") return 1;
  if (species === "hoshino2026" && skillName.startsWith("防御姿勢強化")) return 2;
  if (species === "hoshino2026") return 0;
  if (species === "hoshinorinsen2026" && skillName.startsWith("制圧射撃")) return 2;
  if (species === "hoshinorinsen2026") return 1;
  if (species === "gentiana2026" && skillName.startsWith("氷晶繚乱")) return 2;
  if (species === "gentiana2026") return 1;
  if (species === "kenny2026" && skillName.startsWith("喉切り裂き")) return 1;
  if (species === "kenny2026") return 0;
  if (species === "rin2026") return 0;
  if (species === "uvogin2026") return 1;
  if (species === "gonsan2026" && skillName === "ジャンケンパー") return 2; // nda-gonsan-v1
  if (species === "gonsan2026") return 1;
  if (species === "razor2026" && skillName === "ドッジボール") return 2; // nda-razor-v1
  if (species === "razor2026") return 1;
  if (species === "gawain2026" && skillName.startsWith("炸裂する太陽")) return 2; // CT2 指定仕様
  if (species === "gawain2026") return 1;
  // nda-all-20261219e CT
  // nda-ff-20261219 CT
  if (species === "auron") return skillName.startsWith("牙龍") ? 2 : 1;
  if (species === "sephiroth") return skillName === "スーパーノヴァ" ? 3 : 1;
  if (species === "safer-sephiroth") return skillName === "スーパーノヴァ" ? 2 : 1;
  if (species === "ffseymour") return skillName === "ペイン" ? 1 : 0;
  if (species === "seymour-final") return skillName === "アルテマ" ? 2 : 1;
  if (species === "ffyuna") return skillName === "シューティング・パワー" ? 2 : 0;
  if (species === "ffxlulu") return skillName === "テンプテーション" ? 1 : 0;
  if (species === "ffxwakka") return skillName === "アタックリール" ? 2 : 0;
  if (species === "ffxyunalesca") return skillName === "カウンター" ? 2 : 1;
  if (species === "ffxyunalesca2") return skillName === "ケアルガ" ? 2 : 1;
  if (species === "ffxyunalescafinal") return skillName === "メガデス" ? 2 : 1;
  if (species === "ffxmagus") return skillName === "デルタアタック" ? 2 : 1;
  if (species === "ffxyuyevon") return skillName === "グラビジャ・全体" ? 2 : 1;
  if (species === "sin-gui") return skillName === "グラビデ" ? 2 : 0;
  if (species === "ffvincent") return skillName === "デスペナルティ" ? 2 : 0;
  if (species === "chaos-vincent") return skillName === "サタンスラム" ? 2 : 1;
  if (species === "darkrai" && skillName === "ダークホール") return 2;
  if (species === "darkrai") return 0;
  if (species === "gon-san") return 1;
  if (species === "gon" || species === "mimikyu" || species === "mimikyu-busted") return 0;
  if (species === "razor2026") return 1; // オーラ球CT1
  if (species === "ran2026") return 0; // nda-ran-v1
  if (species === "conan2026" && skillName.startsWith("腕時計型麻酔銃")) return 1; // CT1 指定仕様
  if (species === "conan2026") return 0;
  if (species === "shinichi2026" && skillName.startsWith("推理披露")) return 1; // CT1
  if (species === "shinichi2026") return 0;
  if (species === "endo") {
    if (skillName === "ゴッドハンド") return 1;
    if (skillName === "マジンザハンド" || skillName === "マジン・ザ・ハンド") return 2;
  }
  // ラプソーン's メラゾーマ carries CT2 on his card
  // alone; other casters share the name without one.
  if (species === "rhapthorne" && skillName === "メラゾーマ") return 2;
  // 暗黒神ラプソーン's third skill 痛恨の一撃 carries
  // CT3 on his card alone, and 勇者姫アンルシア's
  // ギガデイン carries CT3 on hers.
  if (species === "rhapthorne" && skillName === "痛恨の一撃") return 3;
  if (species === "anlucia" && skillName === "ギガデイン") return 3;
  // メガリザードンX's ブラストバーン carries CT3 on the
  // mega form alone; a plain リザードン fires it freely.
  if (species === "megacharizardx" && skillName === "ブラストバーン") return 3;
  // メガピジョット's ぼうふう carries CT3 on the mega
  // form alone; other birds share the name freely.
  if (species === "megapidgeot" && skillName === "ぼうふう") return 3;
  if (species === "megablastoise" && skillName === "ハイドロカノン") return 3;
  // メガセグレイブ's きょけんとつげき carries CT1 on
  // the mega form alone; a plain セグレイブ charges
  // freely.
  if (species === "megabaxcalibur" && skillName === "きょけんとつげき") return 1;
  // メガリザードンY's オーバーヒート carries CT1 on the
  // mega form alone; シャンデラ's shares the name freely.
  if (species === "megacharizardy" && skillName === "オーバーヒート") return 1;
  // メガタブンネ's ねがいごと carries CT2 on the mega
  // form alone; the heal only lands at the next turn's
  // start, so it cannot be spammed every round.
  if (species === "megaaudino" && skillName === "ねがいごと") return 2;
  // 源義経（究極体）'s 伝説の弓射 carries CT2 on his
  // form alone.
  if (species === "yoshitsune-ultimate" && skillName === "伝説の弓射") return 2;
  if (species === "tobirama" && skillName === "互乗起爆札") return 3;
  if (species === "tsunade" && skillName === "蛞蝓大活劇") return 3;
  if (species === "itachi" && skillName === "須佐能乎・十拳剣") return 3;
  if (species === "kisame" && skillName === "水遁・大鮫弾の術") return 3;
  if (species === "deidara" && skillName === "C2・ドラゴン") return 3;
  if (species === "minato" && skillName === "飛雷神・二の段") return 3;
  if (species === "jiraiya" && skillName === "火遁・蝦蟇油炎弾") return 3;
  if (species === "jiraiya-sage" && skillName === "仙法・超大玉螺旋丸") return 3;
  if (species === "naruto-berserk" && (skillName === "九尾螺旋丸" || skillName === "九尾の咆哮")) return 1;
  if (species === "shikamaru" && skillName === "影首縛りの術") return 1;
  if (species === "pain" && skillName === "地爆天星") return 3;
  if (species === "zabuza" && skillName === "霧隠れの術") return 2;
  if (species === "sasori" && skillName === "赤秘技・百機の操演") return 2;
  if (species === "kakuzu" && skillName === "雷遁・偽暗") return 2;
  if (species === "tobi" && skillName === "神威") return 2;
  if (species === "zetsu" && skillName === "地下潜航") return 2;
  if (species === "chocho-butterfly" && skillName === "蝶モード・超爆発") return 2;
  if (species === "ino" && skillName === "忍法・心乱身の術") return 2;
  if (species === "neji" && skillName === "八卦掌回天") return 1;
  if (species === "hinata" && skillName === "守護八卦六十四掌") return 1;
  if (species === "kaguya" && skillName === "膨脹求道玉") return 3;
  if (species === "nrtkinshiki" && skillName === "猛進") return 1;
  if (species === "nrtisshiki" && skillName === "大黒天") return 2;
  if (species === "nrtmitsuki" && skillName === "風遁・突破") return 1;
  if (species === "nrtmitsuki-sage" && skillName === "仙法・白激の術") return 2;
  if (species === "choji" && skillName === "部分倍化の術") return 1;
  if (species === "choji-butterfly" && skillName === "超倍化の術") return 2;
  if (species === "sai" && skillName === "超獣偽画・鷹") return 1;
  if (species === "yamatonar" && skillName === "木遁・樹縛永葬") return 1;
  if (species === "orochimaru" && skillName === "潜影多蛇手") return 2;
  if (species === "hiruzen" && skillName === "屍鬼封尽") return 3;
  if (species === "danzo" && skillName === "裏四象封印") return 3;
  if (species === "kiba" && skillName === "牙狼牙") return 1;
  if (species === "lee" && skillName === "裏蓮華") return 1;
  if (species === "lee-kyomon" && skillName === "裏蓮華・極") return 1;
  if (species === "lee-kyomon" && skillName === "木ノ葉大旋風") return 2;
  if (species === "tenten" && skillName === "操具・爆龍撃") return 1;
  if (species === "gai" && skillName === "朝孔雀") return 2;
  if (species === "gai-shimon" && (skillName === "夜ガイ" || skillName === "昼虎")) return 3;
  if (species === "obito" && skillName === "神威") return 2;
  if (species === "obito-juubi" && skillName === "求道玉") return 2;
  if (species === "obito-juubi" && skillName === "尾獣玉") return 3;
 if (species === "yamato" && skillName === "無侍氷牙") return 1;
 if (species === "yamato-humanbeast" && skillName === "神足・白蛇駆") return 1;
     if (species === "yamato-humanbeast" && skillName === "鏡山") return 2;
  if (species === "kaido" && skillName === "雷鳴八卦") return 1;
  if (species === "kaido" && skillName === "熱息") return 3;
  if (species === "kaido-seiryu" && skillName === "火龍大炬") return 2;
  if (species === "kaido-seiryu" && skillName === "壊風") return 3;
  if (species === "pica" && skillName === "地形操作") return 3;
  if (species === "law" && skillName === "シャンブルズ") return 2;
  if (species === "law-awakened" && skillName === "K・ROOM") return 1;
  if (species === "law-awakened" && skillName === "R・ROOM") return 3;
  if (species === "lugia" && skillName === "エアロブラスト") return 1;
  if (species === "metagroudon" && skillName === "触手（しょくしゅ）") return 1; // player spec 2026-12-19
  if (species === "metagroudon" && skillName === "大地のエネルギー吸収（だいちのエネルギーきゅうしゅう）") return 2;
  if (species === "hagoromo" && skillName === "求道玉") return 1; // nda-hagoromo-photo-v1
  if (species === "hagoromo" && skillName === "地爆天星") return 3;
  if (species === "floette" && skillName === "ようせいのかぜ") return 2; // nda-floette-photo-v1
  if (species === "hatterene" && skillName === "マジカルシャイン") return 2; // nda-hatterene-photo-v1
  if (species === "jirachi" && skillName === "はめつのねがい") return 2; // nda-jirachi-fixed-v1
  if (species === "regieleki" && skillName === "ライジングボルト") return 1; // nda-regieleki-fixed-v1
  if ((species === "asuka-soryu" && skillName === "弐号機・獣化") || (species === "asuka-shikinami" && skillName === "パレットライフル")) return 2; // nda-asuka-two-v1
  if (species === "regidrago" && skillName === "ドラゴンエナジー") return 2; // nda-regidrago-fixed-v1
  if (species === "primalgroudon" && skillName === "ほのおのパンチ") return 1;
  if (species === "primalgroudon" && skillName === "だんがいのつるぎ") return 3;
  if (species === "groudon" && skillName === "かえんほうしゃ") return 2; // nda-groudon-omega-v1
  if (species === "primalkyogre" && skillName === "こんげんのはどう") return 1;
  if (species === "primalkyogre" && skillName === "しおふき") return 3;
  if (species === "kyogre" && skillName === "れいとうビーム") return 2; // nda-kyogre-alpha-v1
  if (species === "metagross" && skillName === "ラスターカノン") return 2; // nda-metagross-photo-v1
  if (species === "darkdialga" && skillName === "ときのほうこう") return 2; // 闇のディアルガ CT2
  if (species === "megarayquaza" && skillName === "ガリョウテンセイ") return 3;
  // 固定カード追加 (player specs 2026-12-18): CT。
  if (species === "hydreigon" && skillName === "あくのはどう") return 1;
  if (species === "izuna" && skillName === "須佐能乎") return 2;
  if (species === "kuboyasu" && skillName === "威圧") return 1;
  if (species === "escavalier" && skillName === "アイアンヘッド") return 1;
  if (species === "spidops" && skillName === "糸を吐く") return 1;
  if (species === "ceruledge" && skillName === "かげうち") return 1;
  if (species === "bellibolt" && skillName === "アシッドボム") return 1;
  if (species === "futon2026" && skillName === "わ、ざと") return 1;
  if (species === "phinks" && skillName === "旅団の拳") return 2;
  if (species === "prompto" && skillName === "スターシェル") return 1;
  if (species === "genthru" && skillName === "カウントダウン") return 3;
  if (species === "chrollo" && skillName === "栞のテーマ") return 2;
  if (species === "citron" && skillName === "じしん") return 1;
  if (species === "zoroark2026" && skillName === "シャドークロー") return 1;
  if (species === "muku2026" && skillName === "かえんほうしゃ") return 1;
  if (species === "megalopunny" && skillName === "でんこうせっか") return 1;
  if (species === "hisuizoroark" && skillName === "シャドークロー") return 1;
  if (species === "kingambit" && skillName === "アイアンヘッド") return 1;
  if (species === "ardyn" && skillName === "闇の力（やみのちから）") return 1;
  if (species === "ardyn" && skillName === "星の病（ほしのやまい）") return 3;
  if (species === "killua2026" && skillName === "落雷（ナルカミ）") return 1;
  if (species === "killua-kannmuru" && skillName === "神速・雷掌（カンムル・イズツシ）") return 2;
  if (species === "barbaracle" && skillName === "ストーンエッジ") return 1;
  if (species === "chandelure" && skillName === "シャドーボール") return 1;
  if (species === "pippi2026" && skillName === "つきのひかり") return 1;
  if (species === "roaringmoon" && skillName === "あくのはどう") return 1;
  if (species === "chili2026" && skillName === "じしん") return 1;
  if (species === "furadari" && skillName === "ブレイブバード") return 1;
  if (species === "nanjamo" && skillName === "エレキネット") return 1;
  if (species === "marshadow2026" && skillName === "インファイト") return 1;
  if (species === "pheromosa2026" && skillName === "トリプルアクセル") return 1;
  if (species === "meruem" && skillName === "尻尾の一撃（しっぽのいちげき）") return 1;
  if (species === "meruem" && skillName === "王のオーラ（おうのオーラ）") return 3;
  if (species === "morau" && skillName === "スモーキージャイル") return 2;
  if (species === "zenohxh" && skillName === "龍星群（ドラゴンダイブ）") return 2;
  if (species === "silva" && skillName === "オーラ爆発（オーラばくはつ）") return 2;
  if (species === "pitou" && skillName === "円（えん）") return 1;
  if (species === "feitan" && skillName === "拷問（ごうもん）") return 1;
  if (species === "feitan-rising" && skillName === "許されざる者（ライジングサン）") return 1;
  if (species === "feitan-rising" && skillName === "太陽に灼かれて（たいようにやかれて）") return 3;
  if (species === "knov" && skillName === "四次元マンションへの誘い（ハイドアンドシークへのいざない）") return 2;
  if (species === "jahagaros" && skillName === "はげしいいなずま") return 2;
  if (species === "jahagaros" && skillName === "闇の斬撃（やみのざんげき）") return 1;
  if (species === "retis" && skillName === "いてつく波動（いてつくはどう）") return 2;
  if (species === "lucci" && skillName === "六王銃（ロクオウガン）") return 1;
  if (species === "lucci-awakened" && skillName === "手銃（シュガン）") return 1;
  if (species === "lucci-awakened" && skillName === "手銃・斑（シュガン・マダラ）") return 2;
  if (species === "dhoulmagus" && skillName === "まばゆい光（まばゆいひかり）") return 2;
  if (species === "dhoulmagus-bird" && skillName === "闇のブレス（やみのブレス）") return 2;
  if (species === "leopardo" && skillName === "翼刃の豪雨（よくじんのごうう）") return 2;
  if (species === "chamoro") return 1;
  if (species === "terry2026" && skillName === "らいめいのけん") return 2;
  if (species === "yoshinama2026" && skillName === "運命の歯車（うんめいのはしゃ）") return 1;
  if (species === "barbara2026" && skillName === "ベギラマ") return 1;
  if (species === "barbara2026" && skillName === "マダンテ") return 3;
  if (species === "maomao2026" && skillName === "薬の調合（くすりのちょうごう）") return 1;
  if (species === "jinshi2026" && skillName === "月の君（つきのきみ）") return 2;
  if (species === "pisaro2026") return 2;
  if (species === "despisaro2026" && skillName === "魔族の爪（まぞくのつめ）") return 1;
  if (species === "despisaro2026" && skillName === "かがやくいき") return 3;
  if (species === "evilpriest2026" && skillName === "ドルマドン") return 1;
  if (species === "evilpriest2026" && skillName === "イオグランデ") return 2;
  if (species === "ultimateevilpriest2026" && skillName === "連続ドルマドン（れんぞくドルマドン）") return 1;
  if (species === "ultimateevilpriest2026" && skillName === "マダンテ") return 3;
  if (species === "famsul" && skillName === "ピューキーキス") return 2;
  if (species === "katojun2026" && skillName === "とてつもない大声（とてつもないおおごえ）") return 2;
  if (species === "garumazzo2026" && skillName === "イオナズン") return 2;
  if (species === "hachiware2026" && skillName === "なんとかなれーッ") return 1;
 if (species === "king2026" && skillName === "光華（サンフラワー）") return 2;
 if (species === "smoker2026" && skillName === "ホワイト・アウト") return 2;
 if (species === "usagi2026" && skillName === "ウラララ") return 1;
 if (species === "tashigi2026" && skillName === "乱香蝶（らんがちょう）") return 1;
  if (species === "siren2026" && skillName === "人魚のコーラス（にんぎょのコーラス）") return 2;
  if (species === "gloriosa2026" && skillName === "老いてなおの護身術（おいてなおのごしんじゅつ）") return 1;
  if (species === "valkhazak2026" && skillName === "瘴気ブレス（しょうきブレス）") return 1;
  if (species === "valkhazak2026" && skillName === "瘴気拡散（しょうきかくさん）") return 3;
  if (species === "bakugo2026") return 1;
  if (species === "rakko2026" && skillName === "師匠の教え（ししょうのおしえ）") return 2;
  if (species === "nyxavatar2026" && skillName === "夜の女王（よるのじょおう）") return 1;
  if (species === "nyxavatar2026" && skillName === "アポカリプス") return 3;
  if (species === "hendrickson2026" && skillName === "万物の腐壊") return 2;
  if (species === "hendrickson-grey" && skillName === "黒雪") return 1;
  if (species === "hendrickson-grey" && skillName === "暗黒の環") return 2;
  if (species === "reze2026" && skillName === "誘惑（ゆうわく）") return 1;
  if (species === "reze-bomb" && skillName === "部分爆破（ぶぶんばくは）") return 1;
  if (species === "reze-bomb" && skillName === "全身爆破（ぜんしんばくは）") return 2;
  if (species === "deku2026" && skillName === "デトロイトスマッシュ") return 1;
  if (species === "deku2026" && skillName === "デラウェアスマッシュ") return 2;
  if (species === "barboros2026" && skillName === "闇竜のアギト（あんりゅうのアギト）") return 1;
  if (species === "barboros2026" && skillName === "破滅の魔球（はめつのまきゅう）") return 3;
  if (species === "greynal2026" && skillName === "業炎球（ごうえんきゅう）") return 1;
  if (species === "greynal2026" && skillName === "ライトニングブレス") return 2;
  if (species === "jorogumo2026" && skillName === "くもの糸にからめる") return 1;
  if (species === "gyumei2026" && skillName === "マヒャド斬り（マヒャドぎり）") return 1;
  if (species === "gyumei2026" && skillName === "居合一閃（いあいいっせん）") return 2;
  if (species === "chiikabu2026" && skillName === "いたずら") return 1;
  if (species === "achilles2026" && skillName === "必殺・ライトニングランス") return 1;
  if (species === "achilles2026" && skillName === "騎士の剣") return 2;
  if (species === "golurk2026" && skillName === "じしん") return 2;
  if (species === "druddigon2026" && skillName === "げきりん") return 1;
  if (species === "stunfisk2026" && skillName === "ほうでん") return 2;
  if (species === "conkeldurr2026" && skillName === "ばくれつパンチ") return 1;
  if (species === "zeldris2026" && skillName === "無慈悲な刃") return 1;
  if (species === "meliodas2026" && skillName === "神千斬り") return 1;
  if (species === "meliodas2026" && skillName === "トリリオン・ダーク") return 2;
  if (species === "zeldris2026" && skillName === "怒りの日") return 2;
  if (species === "daigo2026" && skillName === "コメットパンチ") return 1;
  if (species === "daigo2026" && skillName === "じしん") return 2;
  if (species === "yumeko2026" && skillName === "ふぶき") return 2;
  if (species === "momonga2026" && skillName === "おねだり") return 1;
  if (species === "delmeze2026" && skillName === "ファイナルレイ") return 1;
  if (species === "delmeze2026" && skillName === "魔蝕") return 3;
if (species === "aizawa2026" && skillName === "抹消の視線") return 2;
if (species === "demonking2026") return 1;
if (species === "mael2026" && skillName === "救済の矢") return 1;
if (species === "mael2026" && skillName === "真実の鐘") return 2;
if (species === "mael-commandment" && skillName === "沈黙の大鎌") return 1;
if (species === "mael-commandment" && skillName === "純潔の香＆慈愛の光玉") return 3;
if (species === "supreme2026" && skillName === "閃光") return 2;
if (species === "supreme2026" && skillName === "竜巻") return 3;
if (species === "jelzark2026" && skillName === "翠光魔弾") return 1;
if (species === "jelzark2026" && skillName === "リミットボルケーノ") return 3;
if (species === "barashuna2026" && skillName === "羅刹弾") return 1;
if (species === "barashuna2026" && skillName === "八門崩絶") return 3;
if (species === "kazuma2026" && skillName === "窃盗") return 1;
if (species === "regilrazzo2026" && skillName === "狂い裂き") return 1;
if (species === "regilrazzo2026" && skillName === "シールドブーメラン") return 2;
if (species === "android172026" && skillName === "バリヤー") return 2;
if (species === "android182026" && skillName === "パワーブリッツ") return 2;
if (species === "android162026" && skillName === "ヘルズフラッシュ") return 2;
if (species === "satoshi" && skillName === "ゲットだぜ！") return 2;
if (species === "cellmax2026" && skillName === "マキシマムスマッシュ") return 1;
if (species === "cellmax2026" && skillName === "怪光線") return 3;
if (species === "torneko2026" && skillName === "けんじゃの石") return 2;
if (species === "ryanhoimin2026" && skillName === "絆のいやし") return 1;
if (species === "heatran" && skillName === "マグマストーム") return 1;
if (species === "megaheatran" && skillName === "マグマストーム") return 1;
if (species === "megaheatran" && skillName === "ねっぷう") return 2;
if (species === "ryza2026" && skillName === "フォトンクエーサー") return 2;
  if (species === "chiikabu-true" && skillName === "羽音（はおと）") return 1;
  if (species === "hassan2026" && skillName === "せいけんづき") return 1;
  if (species === "mireyu2026" && skillName === "ベホイミ") return 1;
  if (species === "mireyu2026" && skillName === "スクルト") return 2;
  if (species === "biscuit2026" && skillName === "パンチ") return 1;
  if (species === "biscuit-true" && skillName === "大地砕き（だいちくだき）") return 2;
  if (species === "morau" && skillName === "スモーキージャイル") return 2;
  if (species === "netero" && skillName === "百式観音・壱乃掌（ひゃくしきかんのん・いちのて）") return 1;
  if (species === "netero" && skillName === "百式観音・零の掌（ひゃくしきかんのん・ゼロのて）") return 3;
  if (species === "lugia" && skillName === "ぼうふう") return 3;
  if (species === "megadragonite" && skillName === "りゅうせいぐん") return 1;
  if (species === "megadragonite" && skillName === "ぼうふう") return 2;
  if (species === "kanari" && skillName === "ほうでん") return 1;
  if (species === "luida" && skillName === "酒場の応援") return 2;
  if (species === "poporo" && skillName === "お守りの力") return 1;
  if (species === "fuura" && skillName === "ピオリム") return 2;
  if (species === "smtjoker" && skillName === "総攻撃") return 2;
  if (species === "eternatus" && skillName === "ダイマックスほう") return 1;
  if (species === "eternatus" && skillName === "ムゲンビーム") return 3;
  if (species === "machamp-gigantamax" && skillName === "キョダイシンゲキ") return 1;
  if (species === "machamp-gigantamax" && skillName === "ダイナックル") return 2;
  if (species === "butterfree-gigantamax" && skillName === "ダイワーム") return 1;
  if (species === "charizard-gigantamax" && skillName === "ダイバーン") return 2;
  if (species === "blastoise-gigantamax" && skillName === "ダイストリーム") return 2;
  if (species === "venusaur-gigantamax" && skillName === "ダイソウゲン") return 2;
  if (species === "kingler-gigantamax" && skillName === "ダイストリーム") return 2;
  if (species === "pikachu-gigantamax" && skillName === "ダイサンダー") return 2;
  if (species === "meowth-gigantamax" && skillName === "ダイアタック") return 1;
  if (species === "gengar-gigantamax" && skillName === "ダイホロウ") return 2;
  if (species === "lapras-gigantamax" && skillName === "ダイアイス") return 2;
  if (species === "eevee-gigantamax" && skillName === "ダイアタック") return 1;
  if (species === "snorlax-gigantamax" && skillName === "ダイアタック") return 2;
  if (species === "garbodor-gigantamax" && skillName === "ダイアシッド") return 2;
  if (species === "melmetal-gigantamax" && skillName === "ダイスチール") return 2;
  if (species === "rillaboom-gigantamax" && skillName === "ダイソウゲン") return 2;
  if (species === "cinderace-gigantamax" && skillName === "ダイバーン") return 2;
  if (species === "inteleon-gigantamax" && skillName === "ダイストリーム") return 2;
  if (species === "corviknight-gigantamax" && skillName === "ダイジェット") return 2;
  if (species === "orbeetle-gigantamax" && skillName === "ダイサイコ") return 2;
  if (species === "drednaw-gigantamax" && skillName === "ダイロック") return 2;
  if (species === "coalossal-gigantamax" && skillName === "ダイバーン") return 2;
  if (species === "flapple-gigantamax" && skillName === "ダイドラグーン") return 2;
  if (species === "appletun-gigantamax" && skillName === "ダイドラグーン") return 2;
  if (species === "sandaconda-gigantamax" && skillName === "ダイアース") return 2;
  if (species === "toxtricity-gigantamax" && skillName === "ダイサンダー") return 2;
  if (species === "centiskorch-gigantamax" && skillName === "ダイバーン") return 2;
  if (species === "hatterene-gigantamax" && skillName === "ダイサイコ") return 2;
  if (species === "grimmsnarl-gigantamax" && skillName === "ダイアーク") return 2;
  if (species === "alcremie-gigantamax" && skillName === "ダイフェアリー") return 1;
  if (species === "copperajah-gigantamax" && skillName === "ダイスチール") return 2;
  if (species === "urshifu-rapid-gigantamax" && skillName === "ダイストリーム") return 2;
  if (species === "urshifu-single-gigantamax" && skillName === "キョダイイチゲキ") return 1;
  if (species === "urshifu-single-gigantamax" && skillName === "ダイアーク") return 2;
  if (species === "eternatus-gigantamax" && skillName === "ムゲンダイビーム") return 2;
  if (species === "eternatus-gigantamax" && skillName === "ダイマックスほう・拡散") return 3;
  if (species === "kaido" && skillName === "雷鳴八卦") return 1;
  if (species === "kaido" && skillName === "熱息") return 3;
  if (species === "kaido-seiryu" && skillName === "火龍大炬") return 2;
  if (species === "kaido-seiryu" && skillName === "壊風") return 3;
  return skillCooldownTurns(skillName);
}

export function skillRangeMark(skillName: string): "近" | "遠" {
  return isRangedSkillName(skillName) ? "遠" : "近";
}

// Species-keyed range overrides: a skill whose name is
// shared can sit at a different range on one form —
// メガプテラ's ストーンエッジ is a close-range slash,
// while the base users throw theirs from afar.
export function skillRangeMarkFor(skillName: string, species?: string): "近" | "遠" {
  const krR = species ? TABLE_EFFECTS[species] : null; if (krR) return skillName === krR.s2 ? krR.s2Range : krR.s1Range;
  // nda-cardsA-20261219 距離
  if (["kastrohxh","quaquaval"].includes(species ?? "")) return skillName === "ウェーブタックル" ? "遠" : "近";
  if (["slshun","rimuru","machi"].includes(species ?? "")) return ["起きよ（おきよ）","黒稲妻（くろいなずま）","糸の罠（いとのわな）"].includes(skillName) ? "遠" : "近";
  if (species === "hsamurott") return skillName === "アンコール" ? "遠" : "近";
  if (species === "leorio") return "遠";
  if (species === "whitebeard") return skillName.startsWith("海震") ? "遠" : "近";
  // 固定カード追加 (player specs 2026-12-18): 距離。
  if (species === "hydreigon") return "遠";
  if (species === "izuna" && skillName === "火遁・豪火球の術") return "遠";
  if (species === "izuna" && skillName === "須佐能乎") return "近";
  if (species === "kuboyasu") return "近";
  if (species === "escavalier") return "近";
  if (species === "spidops" && skillName === "とびかかる") return "近";
  if (species === "spidops" && skillName === "糸を吐く") return "遠";
  if (species === "ceruledge") return "近";
  if (species === "bellibolt") return "遠";
  if (species === "futon2026") return "遠";
  if (species === "phinks") return "近";
  if (species === "prompto") return "遠";
  if (species === "genthru" && skillName === "リト・ル・フラワー") return "近";
  if (species === "genthru" && skillName === "カウントダウン") return "遠";
  if (species === "chrollo" && skillName === "盗賊の極意（スキルハンター）") return "近";
  if (species === "chrollo" && skillName === "栞のテーマ") return "遠";
  if (species === "citron" && skillName === "かみなり") return "遠";
  if (species === "citron" && skillName === "じしん") return "近";
  if (species === "zoroark2026" && skillName === "ナイトバースト") return "遠";
  if (species === "zoroark2026" && skillName === "シャドークロー") return "近";
  if (species === "muku2026") return "遠";
  if (species === "megalopunny") return "近";
  if (species === "hisuizoroark" && skillName === "ひゃっきやこう") return "遠";
  if (species === "hisuizoroark" && skillName === "シャドークロー") return "近";
  if (species === "kingambit") return "近";
  if (species === "ardyn" && skillName === "闇の力（やみのちから）") return "近";
  if (species === "ardyn" && skillName === "星の病（ほしのやまい）") return "遠";
  if (species === "killua2026" && skillName === "雷掌（イズツシ）") return "近";
  if (species === "killua2026" && skillName === "落雷（ナルカミ）") return "遠";
  if (species === "killua-kannmuru") return "近";
  if (species === "hisoka" && skillName === "トランプアサルト") return "遠";
  if (species === "barbaracle") return "近";
  if (species === "chandelure") return "遠";
  if (species === "pippi2026") return "遠";
  if (species === "roaringmoon" && skillName === "ドラゴンクロー") return "近";
  if (species === "roaringmoon" && skillName === "あくのはどう") return "遠";
  if (species === "chili2026") return "近";
  if (species === "furadari" && skillName === "ハイドロポンプ") return "遠";
  if (species === "furadari" && skillName === "ブレイブバード") return "近";
  if (species === "nanjamo") return "遠";
  if (species === "marshadow2026") return "近";
  if (species === "pheromosa2026") return "近";
  if (species === "meruem" && skillName === "尻尾の一撃（しっぽのいちげき）") return "近";
  if (species === "meruem" && skillName === "王のオーラ（おうのオーラ）") return "遠";
  if (species === "morau" && skillName === "煙の兵隊（けむりのへいたい）") return "近";
  if (species === "morau" && skillName === "スモーキージャイル") return "遠";
  if (species === "zenohxh" || species === "silva") return "遠";
  if (species === "pitou" && skillName === "黒子無想（テレプシコーラ）") return "近";
  if (species === "pitou" && skillName === "円（えん）") return "遠";
  if (species === "feitan") return "近";
  if (species === "feitan-rising") return "遠";
  if (species === "knov" && skillName === "窓を開く者（スクリーム）") return "近";
  if (species === "knov" && skillName === "四次元マンションへの誘い（ハイドアンドシークへのいざない）") return "遠";
  if (species === "jahagaros" && skillName === "はげしいいなずま") return "遠";
  if (species === "jahagaros" && skillName === "闇の斬撃（やみのざんげき）") return "近";
  if (species === "retis" && skillName === "わしづかみ") return "近";
  if (species === "retis" && skillName === "いてつく波動（いてつくはどう）") return "遠";
  if (species === "lucci" || species === "lucci-awakened") return "近";
  if (species === "dhoulmagus") return "遠";
  if (species === "dhoulmagus-bird" && skillName === "闇の爪（やみのつめ）") return "近";
  if (species === "dhoulmagus-bird" && skillName === "闇のブレス（やみのブレス）") return "遠";
  if (species === "leopardo" && skillName === "つうこん") return "近";
  if (species === "leopardo" && skillName === "翼刃の豪雨（よくじんのごうう）") return "遠";
  if (species === "chamoro" && skillName === "バギマ") return "遠";
  if (species === "terry2026" && skillName === "はやぶさぎり") return "近";
  if (species === "terry2026" && skillName === "らいめいのけん") return "遠";
  if (species === "yoshinama2026" && skillName === "全部...全部出す。") return "近";
  if (species === "yoshinama2026") return "遠";
  if (species === "barbara2026" || species === "maomao2026" || species === "pisaro2026" || species === "katojun2026" || species === "garumazzo2026" || species === "megadragonite" || species === "king2026" || species === "smoker2026") return "遠";
 if (species === "usagi2026" && skillName === "黄色い棒（きいろいぼう）") return "近";
 if (species === "usagi2026") return "遠";
 if (species === "tashigi2026") return "近";
  if (species === "barbara2026" || species === "maomao2026" || species === "pisaro2026" || species === "katojun2026" || species === "garumazzo2026" || species === "megadragonite" || species === "siren2026") return "遠";
  if (species === "gloriosa2026") return "近";
  if (species === "valkhazak2026") return "遠";
  if (species === "bakugo2026" && skillName === "閃光弾（スタングレネード）") return "遠";
  if (species === "bakugo2026") return "近";
  if (species === "rakko2026" && skillName === "師匠の教え（ししょうのおしえ）") return "遠";
  if (species === "rakko2026") return "近";
  if (species === "nyxavatar2026") return "遠";
  if (species === "hendrickson2026" || species === "hendrickson-grey") return "遠";
  if (species === "reze2026" && skillName === "誘惑（ゆうわく）") return "遠";
  if (species === "reze2026") return "近";
  if (species === "reze-bomb" && skillName === "全身爆破（ぜんしんばくは）") return "近";
  if (species === "reze-bomb") return "遠";
  if (species === "deku2026" && skillName === "デラウェアスマッシュ") return "遠";
  if (species === "deku2026") return "近";
  if (species === "barboros2026" && skillName === "破滅の魔球（はめつのまきゅう）") return "遠";
  if (species === "barboros2026") return "近";
  if (species === "greynal2026" || species === "jorogumo2026") return "遠";
  if (species === "gyumei2026") return "近";
  if (species === "chiikabu2026" && skillName === "いたずら") return "遠";
  if (species === "chiikabu2026") return "近";
  if (species === "stunfisk2026") return "遠";
  if (species === "zeldris2026" && skillName === "怒りの日") return "遠";
  if (species === "meliodas2026" && skillName === "トリリオン・ダーク") return "遠";
  if (species === "meliodas2026") return "近";
  if (species === "zeldris2026") return "近";
  if (species === "daigo2026") return "近";
  if (species === "yumeko2026") return "遠";
  if (species === "momonga2026" && skillName === "おねだり") return "遠";
  if (species === "momonga2026") return "近";
  if (species === "delmeze2026" && skillName === "魔蝕") return "近";
  if (species === "delmeze2026") return "遠";
if (species === "aizawa2026" && skillName === "抹消の視線") return "遠";
if (species === "aizawa2026") return "近";
if (species === "demonking2026" && skillName === "嘆息の賢人") return "遠";
if (species === "demonking2026") return "近";
if (species === "mael2026") return "遠";
if (species === "mael-commandment" && skillName === "沈黙の大鎌") return "近";
if (species === "mael-commandment") return "遠";
if (species === "supreme2026") return "遠";
if (species === "jelzark2026") return "遠";
if (species === "barashuna2026") return "遠";
if (species === "kazuma2026" && skillName === "窃盗") return "遠";
if (species === "kazuma2026") return "近";
if (species === "regilrazzo2026" && skillName === "シールドブーメラン") return "遠";
if (species === "regilrazzo2026") return "近";
if (species === "android172026") return "遠";
if (species === "android182026") return "遠";
if (species === "abengane2026" && skillName === "森の精霊の儀式") return "遠";
if (species === "abengane2026") return "近";
if (species === "android162026") return "遠";
if (species === "satoshi") return "遠";
if (species === "cellmax2026" && skillName === "怪光線") return "遠";
if (species === "cellmax2026") return "近";
if (species === "torneko2026" && skillName === "けんじゃの石") return "遠";
if (species === "torneko2026") return "近";
if (species === "ryanhoimin2026" && skillName === "絆のいやし") return "遠";
if (species === "ryanhoimin2026") return "近";
if (species === "ryza2026") return "遠";
if (species === "heatran" || species === "megaheatran") return "遠";
if (species === "metagroudon" && skillName === "触手（しょくしゅ）") return "遠"; // player spec 2026-12-19
if (species === "metagroudon") return "近";
if (species === "hagoromo") return "遠"; // nda-hagoromo-photo-v1
if (species === "floette") return "遠"; // nda-floette-photo-v1
if (species === "hatterene") return "遠"; // nda-hatterene-photo-v1
if (species === "jirachi" && skillName === "はめつのねがい") return "遠"; // nda-jirachi-fixed-v1
if (species === "jirachi") return "近";
if (species === "regieleki") return "遠"; // nda-regieleki-fixed-v1
if ((species === "asuka-soryu" && skillName === "弐号機・獣化") || (species === "asuka-shikinami" && skillName === "パレットライフル")) return "遠"; // nda-asuka-two-v1
if (species === "asuka-soryu" || species === "asuka-shikinami") return "近";
if (species === "regidrago") return "遠"; // nda-regidrago-fixed-v1
if (["ogerpon","ogerponwellspring","ogerponhearthflame","ogerponcornerstone"].includes(species)) return "近"; // nda-all-20261219b
if (species === "franky" && skillName === "ラディカルビーム") return "遠";
if (species === "franky" || species === "franky-shogun") return "近";
if (species === "eva01") return "近";
if (species === "garbodor") return "遠";
if ((species === "watchog" || species === "aloe-pokemon") && skillName === "さいみんじゅつ") return "遠";
if (species === "watchog" || species === "aloe-pokemon") return "近";
if (species === "padvalkyrie" && skillName === "セイクリッドレイ") return "遠";
if (species === "padvalkyrie") return "近";
if (["usapyon2026","usapyon-vader","usapyon-emperor"].includes(species)) return "遠"; // nda-all-20261219c
if (species === "kurapika2026") return "遠";
if (species === "kurapika-emperor" && skillName.startsWith("律する小指の鎖")) return "近";
if (species === "kurapika-emperor") return "遠";
if (species === "christa2026" && skillName.startsWith("兵糧配給")) return "遠"; // nda-christa-20261222
if (species === "christa2026") return "近";
if (species === "historia2026" && skillName.startsWith("吹っ切れる")) return "遠";
if (species === "historia2026") return "近";
if (species === "mikasa2026") return "近"; // nda-mikasa-20261222 両わざ近距離
if (species === "armin2026" && skillName.startsWith("撹乱作戦")) return "遠"; // nda-armin-20261222
if (species === "armin2026") return "近";
if (species === "smartfalcon2026" && skillName.startsWith("目を逸らしちゃダメだよ")) return "遠"; // nda-falcon-20261222
if (species === "smartfalcon2026") return "近";
if (species === "eishinflash2026") return "近"; // nda-eishin-20261222 両わざ近距離
if (species === "sakuralaurel2026") return "近"; // nda-sakura-20261222 両わざ近距離
if (species === "naritatoproad2026") return "近"; // nda-narita-20261222 両わざ近距離
if (species === "mejiroardan2026" && skillName.startsWith("レースプランナー")) return "遠"; // nda-ardan-20261222 単体回復
if (species === "mejiroardan2026") return "近"; // nda-ardan-20261222
if (species === "kitasanblack2026") return "近"; // nda-kitasan-20261222 両わざ近距離
if (species === "ghislaine2026") return "近"; // nda-grms-20261223
if (species === "roxy2026") return "遠"; // nda-grms-20261223
if (species === "madara2026") return "遠"; // nda-grms-20261223
if (species === "madararikudo2026" && skillName.startsWith("地爆天星")) return "遠"; // nda-grms-20261223
if (species === "madararikudo2026") return "近";
if (species === "shino2026") return "遠"; // nda-grms-20261223
if (species === "konan2026") return "遠"; // nda-kjhgrk-20261223
if (species === "juubi2026") return "遠";
if (species === "hoshino2026" && skillName.startsWith("防御姿勢強化")) return "遠";
if (species === "hoshino2026") return "近";
if (species === "hoshinorinsen2026" && skillName.startsWith("制圧射撃")) return "遠";
if (species === "hoshinorinsen2026") return "近";
if (species === "gentiana2026" && skillName.startsWith("氷晶繚乱")) return "遠";
if (species === "gentiana2026") return "近";
if (species === "kenny2026" && skillName.startsWith("散弾銃射撃")) return "遠";
if (species === "kenny2026") return "近";
if (species === "rin2026") return "遠";
if (species === "uvogin2026" && skillName.startsWith("破岩弾")) return "遠";
if (species === "uvogin2026") return "近";
if (species === "gonsan2026" && skillName === "ジャンケンパー") return "遠"; // nda-gonsan-v1
if (species === "gonsan2026") return "近";
if (species === "razor2026") return "遠"; // nda-razor-v1
if (species === "gawain2026" && skillName.startsWith("炸裂する太陽")) return "遠"; // 指定仕様
if (species === "gawain2026") return "近";
// nda-all-20261219e range
// nda-ff-20261219 距離
if (species === "auron") return "近";
if (species === "sephiroth" && skillName.startsWith("八刀一閃")) return "近";
if (species === "chaos-vincent" && skillName === "カオスセイバー") return "近";
if (species === "ffxmagus" && skillName === "リトルナーレ") return "近";
if (["sephiroth","safer-sephiroth","ffseymour","seymour-final","ffyuna","ffxlulu","ffxwakka","ffxyunalesca","ffxyunalesca2","ffxyunalescafinal","ffxmagus","ffxyuyevon","sin-gui","ffvincent","chaos-vincent"].includes(species)) return "遠";
if (species === "darkrai" || species === "razor2026") return "遠";
if (species === "gon" && skillName.startsWith("ジャジャン拳パー")) return "遠";
if (["gon","gon-san","mimikyu","mimikyu-busted"].includes(species)) return "近";
if (species === "ran2026") return "近"; // nda-ran-v1
if (species === "conan2026" || species === "shinichi2026") return "遠"; // nda-conan-v1
if (species === "dragapult" && skillName === "ドラゴンアロー") return "遠"; // nda-dragapult-fixed-v1
if (species === "dragapult") return "近";
if (species === "primalgroudon") return "近";
if (species === "groudon" && skillName === "かえんほうしゃ") return "遠"; // nda-groudon-omega-v1
if (species === "groudon") return "近";
if (species === "primalkyogre") return "遠";
if (species === "kyogre") return "遠"; // nda-kyogre-alpha-v1
if (species === "malamar") return "近"; // nda-malamar-photo-v1
if (species === "metagross" && skillName === "ラスターカノン") return "遠";
if (species === "metagross") return "近";
if (species === "darkdialga" && skillName === "ときのほうこう") return "遠";
if (species === "darkdialga") return "近";
if (species === "megarayquaza") return "近";
  if (species === "achilles2026" || species === "golurk2026" || species === "druddigon2026" || species === "conkeldurr2026") return "近";
  if (species === "chiikabu-true" && skillName === "羽音（はおと）") return "遠";
  if (species === "chiikabu-true") return "近";
  if (species === "jinshi2026" && skillName === "剣術（けんじゅつ）") return "近";
  if (species === "jinshi2026") return "遠";
  if (species === "despisaro2026" && skillName === "魔族の爪（まぞくのつめ）") return "近";
  if (species === "despisaro2026") return "遠";
  if (species === "evilpriest2026" || species === "ultimateevilpriest2026") return "遠";
  if (species === "famsul" && skillName === "ピューキーキス") return "近";
  if (species === "famsul") return "遠";
  if (species === "hachiware2026") return "近";
  if (species === "hassan2026") return "近";
  if (species === "mireyu2026") return "遠";
  if (species === "biscuit2026" || species === "biscuit-true") return "近";
  if (species === "morau" && skillName === "煙の兵隊（けむりのへいたい）") return "近";
  if (species === "morau" && skillName === "スモーキージャイル") return "遠";
  if (species === "netero" && skillName === "百式観音・壱乃掌（ひゃくしきかんのん・いちのて）") return "近";
  if (species === "netero" && skillName === "百式観音・零の掌（ひゃくしきかんのん・ゼロのて）") return "遠";
  if (species === "megaaerodactyl" && skillName === "ストーンエッジ") return "近";
  // ユフィ's 忍術 (player spec 2026-12-10) is loosed
  // from afar; ハンゾー's same-named 忍術 stays 近.
  if (species === "yuffie" && skillName === "忍術") return "遠";
  // マスキッパ's しびれごな (player request 2026-12-13)
  // is scattered from afar; other users' stays 近.
  if (species === "carnivine" && skillName === "しびれごな") return "遠";
  if (species === "hashirama" && (skillName === "木遁・木龍の術" || skillName === "木遁・樹界降誕")) return "遠";
  if (species === "tobirama" && (skillName === "水遁・水龍弾の術" || skillName === "互乗起爆札")) return "遠";
  if (species === "tsunade" && skillName === "怪力") return "近";
  if (species === "tsunade" && skillName === "蛞蝓大活劇") return "遠";
  if (species === "itachi" && skillName === "月読") return "遠";
  if (species === "itachi" && skillName === "須佐能乎・十拳剣") return "近";
  if (species === "madara" && (skillName === "火遁・豪火滅却" || skillName === "須佐能乎・八坂ノ勾玉")) return "遠";
  if (species === "kisame" && (skillName === "水遁・水鮫弾の術" || skillName === "水遁・大鮫弾の術")) return "遠";
  if (species === "deidara" && (skillName === "C3" || skillName === "C2・ドラゴン")) return "遠";
  if (species === "naruto" && (skillName === "螺旋丸" || skillName === "影分身の術")) return "近";
  if (species === "naruto-berserk" && skillName === "九尾螺旋丸") return "近";
  if (species === "naruto-berserk" && skillName === "九尾の咆哮") return "遠";
  if ((species === "sasuke" || species === "sasuke-curse2") && skillName === "千鳥") return "近";
  if ((species === "sasuke" || species === "sasuke-curse2") && skillName === "火遁・豪火球の術") return "遠";
  if (species === "sasuke-curse2" && skillName === "忌まわしき千鳥") return "近";
  if (species === "sasuke-curse2" && skillName === "鳳仙火爪紅") return "遠";
  if (species === "shikamaru" && (skillName === "影真似の術" || skillName === "影首縛りの術")) return "遠";
  if (species === "kurenai" && (skillName === "魔幻・樹縛殺" || skillName === "霞幻術")) return "遠";
  if (species === "asuma" && (skillName === "風遁・風塵の術" || skillName === "灰積焼")) return "遠";
  if (species === "konohamaru" && skillName === "螺旋丸") return "近";
  if (species === "konohamaru" && skillName === "火遁・豪炎の術") return "遠";
  if (species === "pain" && (skillName === "神羅天征" || skillName === "地爆天星")) return "遠";
  if (species === "zabuza" && (skillName === "水遁・水龍弾の術" || skillName === "霧隠れの術")) return "遠";
  if (species === "luida" && skillName === "酒場の応援") return "遠";
  if (species === "poporo" && skillName === "木の剣") return "近";
  if (species === "fuura" && (skillName === "バギクロス" || skillName === "ピオリム")) return "遠";
  if (species === "smtjoker" && skillName === "エイガオン") return "遠";
  if (species === "smtjoker" && skillName === "総攻撃") return "近";
  if (species === "haku" && (skillName === "魔鏡氷晶" || skillName === "千殺水翔")) return "遠";
  if (species === "sasori" && (skillName === "傀儡の術・三代目風影" || skillName === "赤秘技・百機の操演")) return "遠";
  if (species === "kakuzu" && (skillName === "風遁・圧害" || skillName === "雷遁・偽暗")) return "遠";
  if (species === "tobi" && skillName === "火遁・爆風乱舞") return "遠";
  if (species === "zetsu" && skillName === "胞子の術") return "遠";
  if (species === "chocho" && skillName === "部分倍化の術") return "近";
  if (species === "chocho" && skillName === "蝶弾爆撃") return "遠";
  if (species === "chocho-butterfly" && skillName === "蝶モード・怪力拳") return "近";
  if (species === "chocho-butterfly" && skillName === "蝶モード・超爆発") return "遠";
  if (species === "ino" && (skillName === "心転身の術" || skillName === "忍法・心乱身の術")) return "遠";
  if (species === "neji" && (skillName === "柔拳法・八卦六十四掌" || skillName === "八卦掌回天")) return "近";
  if (species === "hinata" && (skillName === "柔歩双獅拳" || skillName === "守護八卦六十四掌")) return "近";
  if (species === "kaguya" && (skillName === "共殺の灰骨" || skillName === "膨脹求道玉")) return "遠";
  if (species === "nrtkinshiki" && (skillName === "神斧" || skillName === "猛進")) return "近";
  if (species === "nrtisshiki" && (skillName === "黒棒" || skillName === "大黒天")) return "遠";
  if (species === "nrtmitsuki" && skillName === "潜影蛇手") return "近";
  if (species === "nrtmitsuki" && skillName === "風遁・突破") return "遠";
  if (species === "nrtmitsuki-sage" && (skillName === "蛇雷" || skillName === "仙法・白激の術")) return "遠";
  if (species === "choji" && (skillName === "肉弾戦車" || skillName === "部分倍化の術")) return "近";
  if (species === "choji-butterfly" && (skillName === "蝶弾爆撃" || skillName === "超倍化の術")) return "近";
  if (species === "sai" && (skillName === "虎視眈弾" || skillName === "超獣偽画・鷹")) return "遠";
  if (species === "yamatonar" && (skillName === "木遁・大樹林の術" || skillName === "木遁・樹縛永葬")) return "近";
  if (species === "orochimaru" && (skillName === "草薙の剣・空の太刀" || skillName === "潜影多蛇手")) return "近";
  if (species === "hiruzen" && skillName === "火遁・火龍炎弾") return "遠";
  if (species === "hiruzen" && skillName === "屍鬼封尽") return "近";
  if (species === "danzo" && (skillName === "風遁・真空連波" || skillName === "裏四象封印")) return "遠";
  if (species === "kiba" && (skillName === "牙通牙" || skillName === "牙狼牙")) return "近";
  if (species === "lee" && (skillName === "木ノ葉旋風" || skillName === "裏蓮華")) return "近";
  if (species === "lee-kyomon" && (skillName === "裏蓮華・極" || skillName === "木ノ葉大旋風")) return "近";
  if (species === "tenten" && (skillName === "操具・天鎖災" || skillName === "操具・爆龍撃")) return "遠";
  if (species === "gai" && skillName === "木ノ葉大旋風") return "近";
  if (species === "gai" && skillName === "朝孔雀") return "遠";
  if (species === "gai-shimon" && skillName === "夜ガイ") return "近";
  if (species === "gai-shimon" && skillName === "昼虎") return "遠";
  if (species === "obito" && skillName === "火遁・爆風乱舞") return "遠";
  if (species === "obito" && skillName === "神威") return "近";
  if (species === "obito-juubi" && skillName === "求道玉") return "近";
  if (species === "obito-juubi" && skillName === "尾獣玉") return "遠";
 if (species === "yamato" && skillName === "雷鳴八卦") return "近";
 if (species === "yamato" && skillName === "無侍氷牙") return "遠";
     if (species === "yamato-humanbeast" && skillName === "神足・白蛇駆") return "近";
  if (species === "kaido" && skillName === "雷鳴八卦") return "近";
  if (species === "kaido" && skillName === "熱息") return "遠";
  if (species === "kaido-seiryu" && skillName === "火龍大炬") return "近";
  if (species === "kaido-seiryu" && skillName === "壊風") return "遠";
  if (species === "pica" && skillName === "巨人の拳") return "近";
  if (species === "pica" && skillName === "地形操作") return "近";
  if (species === "law" && skillName === "ガンマナイフ") return "近";
  if (species === "law" && skillName === "シャンブルズ") return "遠";
  if (species === "law-awakened" && skillName === "K・ROOM") return "近";
  if (species === "law-awakened" && skillName === "R・ROOM") return "遠";
  if (species === "eternatus" && (skillName === "ダイマックスほう" || skillName === "ムゲンビーム")) return "遠";
  if (species === "machamp-gigantamax" && (skillName === "キョダイシンゲキ" || skillName === "ダイナックル")) return "近";
  if (species === "butterfree-gigantamax" && (skillName === "キョダイコワク" || skillName === "ダイワーム")) return "遠";
  if (species === "charizard-gigantamax" && (skillName === "キョダイゴクエン" || skillName === "ダイバーン")) return "遠";
  if (species === "blastoise-gigantamax" && (skillName === "キョダイホウゲキ" || skillName === "ダイストリーム")) return "遠";
  if (species === "venusaur-gigantamax" && (skillName === "キョダイベンタツ" || skillName === "ダイソウゲン")) return "遠";
  if (species === "kingler-gigantamax" && skillName === "キョダイホウマツ") return "近";
  if (species === "kingler-gigantamax" && skillName === "ダイストリーム") return "遠";
  if (species === "pikachu-gigantamax" && (skillName === "キョダイバンライ" || skillName === "ダイサンダー")) return "遠";
  if (species === "meowth-gigantamax" && skillName === "キョダイコバン") return "遠";
  if (species === "meowth-gigantamax" && skillName === "ダイアタック") return "近";
  if (species === "gengar-gigantamax" && (skillName === "キョダイゲンエイ" || skillName === "ダイホロウ")) return "遠";
  if (species === "lapras-gigantamax" && (skillName === "キョダイセンリツ" || skillName === "ダイアイス")) return "遠";
  if (species === "eevee-gigantamax" && (skillName === "キョダイホーヨー" || skillName === "ダイアタック")) return "近";
  if (species === "snorlax-gigantamax" && (skillName === "キョダイサイセイ" || skillName === "ダイアタック")) return "近";
  if (species === "garbodor-gigantamax" && (skillName === "キョダイシュウキ" || skillName === "ダイアシッド")) return "遠";
  if (species === "melmetal-gigantamax" && (skillName === "キョダイユウゲキ" || skillName === "ダイスチール")) return "近";
  if (species === "rillaboom-gigantamax" && (skillName === "キョダイコランダ" || skillName === "ダイソウゲン")) return "遠";
  if (species === "cinderace-gigantamax" && (skillName === "キョダイカキュウ" || skillName === "ダイバーン")) return "遠";
  if (species === "inteleon-gigantamax" && (skillName === "キョダイソゲキ" || skillName === "ダイストリーム")) return "遠";
  if (species === "corviknight-gigantamax" && (skillName === "キョダイフウゲキ" || skillName === "ダイジェット")) return "遠";
  if (species === "orbeetle-gigantamax" && (skillName === "キョダイテンドウ" || skillName === "ダイサイコ")) return "遠";
  if (species === "drednaw-gigantamax" && skillName === "キョダイガンジン") return "近";
  if (species === "drednaw-gigantamax" && skillName === "ダイロック") return "遠";
  if (species === "coalossal-gigantamax" && (skillName === "キョダイフンセキ" || skillName === "ダイバーン")) return "遠";
  if (species === "flapple-gigantamax" && (skillName === "キョダイサンゲキ" || skillName === "ダイドラグーン")) return "遠";
  if (species === "appletun-gigantamax" && (skillName === "キョダイカンロ" || skillName === "ダイドラグーン")) return "遠";
  if (species === "sandaconda-gigantamax" && (skillName === "キョダイサジン" || skillName === "ダイアース")) return "遠";
  if (species === "toxtricity-gigantamax" && (skillName === "キョダイカンデン" || skillName === "ダイサンダー")) return "遠";
  if (species === "centiskorch-gigantamax" && skillName === "キョダイヒャッカ") return "近";
  if (species === "centiskorch-gigantamax" && skillName === "ダイバーン") return "遠";
  if (species === "hatterene-gigantamax" && (skillName === "キョダイテンバツ" || skillName === "ダイサイコ")) return "遠";
  if (species === "grimmsnarl-gigantamax" && skillName === "キョダイスイマ") return "近";
  if (species === "grimmsnarl-gigantamax" && skillName === "ダイアーク") return "遠";
  if (species === "alcremie-gigantamax" && (skillName === "キョダイダンエン" || skillName === "ダイフェアリー")) return "遠";
  if (species === "copperajah-gigantamax" && (skillName === "キョダイコウジン" || skillName === "ダイスチール")) return "近";
  if (species === "urshifu-rapid-gigantamax" && skillName === "キョダイレンゲキ") return "近";
  if (species === "urshifu-rapid-gigantamax" && skillName === "ダイストリーム") return "遠";
  if (species === "urshifu-single-gigantamax" && skillName === "キョダイイチゲキ") return "近";
  if (species === "urshifu-single-gigantamax" && skillName === "ダイアーク") return "遠";
  if (species === "eternatus-gigantamax" && (skillName === "ムゲンダイビーム" || skillName === "ダイマックスほう・拡散")) return "遠";
  if (species === "kaido" && skillName === "雷鳴八卦") return "近";
  if (species === "kaido" && skillName === "熱息") return "遠";
  if (species === "kaido-seiryu" && skillName === "火龍大炬") return "近";
  if (species === "kaido-seiryu" && skillName === "壊風") return "遠";
  if (species === "minato" && (skillName === "光輪冷菓発起旋毛自来也双式ノ丸" || skillName === "飛雷神・二の段")) return "近";
  if (species === "jiraiya" && skillName === "螺旋丸") return "近";
  if (species === "jiraiya" && skillName === "火遁・蝦蟇油炎弾") return "遠";
  if (species === "jiraiya-sage" && skillName === "仙法・五右衛門") return "遠";
  if (species === "jiraiya-sage" && skillName === "仙法・超大玉螺旋丸") return "近";
  return skillRangeMark(skillName);
}

const ALL_TARGET_SKILL_NAMES = new Set([
  "ダイスチール",
  "ダイアシッド",
  "ダイアイス",
  "ダイホロウ",
  "ダイアタック",
  "ダイサンダー",
  "ダイソウゲン",
  "ダイストリーム",
  "ダイジェット",
  "ダイサイコ",
  "ダイロック",
  "ダイドラグーン",
  "ダイアース",
  "ダイアーク",
  "ダイフェアリー",
  "ダイバーン",
  "ダイワーム",
  "ダイナックル",
  "ムゲンビーム",
  "ダイマックスほう・拡散",
  "R・ROOM",
  "地形操作",
  "熱息",
  "壊風",
  "無侍氷牙",
"鏡山",
"邪神のおたけび",
  "たぎる",
  "朝孔雀",
  "昼虎",
  "操具・爆龍撃",
  "木ノ葉大旋風",
  "牙狼牙",
  "裏四象封印",
  "潜影多蛇手",
  "木遁・樹縛永葬",
  "超獣偽画・鷹",
  "風遁・突破",
  "仙法・白激の術",
  "大黒天",
  "猛進",
  "膨脹求道玉",
  "雷遁・偽暗",
  "赤秘技・百機の操演",
  "千殺水翔",
  "霧隠れの術",
  "酒場の応援",
  "神羅天征",
  "火遁・豪炎の術",
  "灰積焼",
  "霞幻術",
  "九尾の咆哮",
  "影分身の術",
  "C2・ドラゴン",
  "仙法・超大玉螺旋丸",
  "火遁・蝦蟇油炎弾",
  "飛雷神・二の段",
  "水遁・大鮫弾の術",
  "火遁・豪火滅却",
  "木遁・樹界降誕",
  // バッチ165〜170 all-target skills (登録漏れ修正含む)。
  "免疫調節の号令", "貪食の嵐", "抗原提示の写真", "NKの索敵", "抗体の一斉射撃", "記憶の呼び覚まし", "好酸球の奮闘", "ヒスタミンの霧", "アレルギーの嵐", "単球の救援", "骨髄の特訓", "赤芽球の配達練習", "ナイーブTの覚醒", "無限増殖", "乳酸菌の大合唱", "キラの裁き", "監視カメラの網", "死神の眼", "死神の笑い声", "白い翼の守護", "SPKの包囲網", "マフィアの銃撃", "捜査本部の連携", "捜査員の奮闘", "監視の目", "捜査資料の山", "警察無線の連携", "キラの代行者", "報道の嵐", "甘いものの差し入れ", "執念の追跡", "捜査官の銃撃", "死神の翼撃", "私利私欲の謀略", "怪獣王の咆哮", "鱗粉の嵐", "モスラの守護", "引力光線", "衝撃波の旋風", "棘の甲羅回転", "フィンガーミサイル", "酸の樹液", "クリスタルの結界", "硫酸ミスト", "鉤爪の乱舞", "雷撃の角", "正義の応援", "プリズムの眼", "荒波の咆哮", "EMPパルス", "ドラミング", "背びれの光線", "紅塵の嵐", "プラズマカッター", "若き王の咆哮", "触手の再生", "漁協の連絡網", "閉じ師の祈り", "スナックのカラオケ", "ママの励まし", "友達の声援", "夕日の教室", "坂道スプリント", "人類存亡の祈り", "末っ子の応援", "方天画戟の薙ぎ払い", "ミョルニルの衝撃", "宇宙の雷", "千手無双", "ロンドンの霧", "正義の咆哮", "巨体の圧", "タンダヴァ", "蓮の悟り", "零の福音", "兵馬俑の進軍", "冥府の門", "交流電流の嵐", "蠅の群れ", "盾の壁", "竪琴の調べ", "桜花の太刀", "嵐の神威", "幻影の群れ", "鴉の群れ", "死者の行進", "雷鳴の咆哮", "世紀末の予言", "夜の双子", "眼帯の奥の光", "行商人の駆け引き", "前虎後狼", "多眼の球", "狛犬の咆哮", "愛と誠の出し入れ", "御館様の微笑み", "プリきゅん原稿回復", "山風と谷風", "東村の抜け道", "重さ付与の踏みつけ", "西ノ村の襲撃", "多眼の咆哮", "書記の議事録回復", "捨て猫のうるうる回復", "生徒会長の号令嵐", "予算の圧縮嵐", "生意気な挑発嵐", "担任の進路指導回復", "姉の帰国サプライズ", "母の手料理回復", "コンセント髪の放電嵐", "部室占拠の失敗嵐", "蜂の巣相談嵐", "軽音部の演奏嵐",
  // バッチ164 all-target skills。
  "合理的な判断", "幼なじみの救援", "佐藤のゲーム", "実験台の怒り", "亜人管理委員会の圧", "下村の護衛", "攻の特訓", "ドローン爆弾", "黒服チームの連携", "高橋のIBM嵐", "ゲンのIBM嵐", "実験データの嵐", "黒い幽霊の解析", "病室の窓辺回復", "黒い幽霊の咆哮", "赤血球の配達嵐", "白血球の遊走", "フィブリン網", "キラーT部隊の斉射", "免疫司令の号令",
  // バッチ163 all-target skills。
  "所有権剥奪の嵐", "試験管の嵐", "トラバサミの嵐", "炎の嵐", "葡萄の嵐", "地獄の嵐", "金貨の嵐", "不幸の嵐", "石油の嵐", "春の回復", "日光の嵐", "静寂の嵐", "星屑の嵐", "演奏の嵐", "幻奏の嵐", "古道具の嵐", "記録の回復",
  // バッチ162 all-target skills。
  "月の兎の杵嵐", "言霊の嵐", "星条旗の嵐", "蝶の嵐", "山の霧嵐", "神社の守り回復", "魔法の地蔵嵐", "扇子の嵐", "舞の嵐", "賽の河原の嵐", "三途の川の嵐", "竜宮の嵐", "埴輪軍団の嵐", "黒翼の嵐", "小判の嵐", "山の恵み回復", "煙管の煙嵐", "虹色の嵐",
  // バッチ161 all-target skills。
  "大魔法使いの祈り", "輝針城の逆転",
  "旧都の酒宴嵐", "財宝の嵐", "雨符「置き傘の雨嵐」", "大輪の回復", "水難の嵐", "寅の咆哮嵐", "鴉天狗の羽嵐", "六十六の面嵐", "邪仙の霧嵐", "死体の突進嵐", "炎の風水嵐", "聖人の光嵐", "人魚の回復", "ろくろ首の嵐", "満月の咆哮嵐", "付喪神の演奏嵐", "琴の演奏嵐", "パーカッション嵐",
  // バッチ160+159 all-target skills (159は登録漏れ修正)。
  "締切の催促嵐", "和泉家の食卓回復", "兄の説教嵐", "堀家の食卓回復", "失敗作も食べる嵐", "手作りお菓子嵐", "生徒会の書類嵐", "あだ名付け嵐", "友達の輪嵐", "爽やかな物腰嵐", "再会の笑い嵐", "後輩の元気嵐", "堀家の食卓回復", "親公認の号令嵐", "静かな読書嵐", "ケーキ屋の癒し回復", "文化祭の熱気嵐", "夕方の校舎嵐", "静かな湯気嵐", "小道具の嵐", "映画の熱気嵐", "夜符「ナイトバード」", "霧の湖の光嵐", "冬符「フラワーウィザラウェイ」", "合葬「プリズムコンチェルト」", "悪戯の罠嵐", "霧符「ガシングガーデン」", "太陽の畑の向日葵嵐", "三途の川の渡し嵐", "説教の悔悟棒嵐", "落葉の嵐", "豊穣の実り回復", "稲穂の嵐", "流し雛の回転嵐", "光学迷彩の道具嵐", "山の紅葉嵐", "地底の暗闇嵐", "瘴気の蜘蛛の巣嵐", "橋姫の嫉妬嵐",
  // バッチ158+157 all-target skills.
  "Bクラスの連携嵐", "Cクラスの暴力", "お菓子作り回復", "にらみの圧", "クラス全員友達嵐", "コーラとポテチ嵐", "フィギュア愛嵐", "世界を救う物語嵐", "世界制覇の野望嵐", "個人の実力嵐", "優等生の微笑み嵐", "兄の手料理回復", "姉の彼氏探し嵐", "宇崎ちゃんのからかい嵐", "宇崎家の日常嵐", "宇崎家の食卓回復", "手書き原稿嵐", "旅行土産嵐", "星の瞳嵐", "星之宮の保健室回復", "暴力の支配嵐", "母の見守り回復", "水面の連撃", "特進クラスの圧", "筋トレ嵐", "筋肉観察嵐", "紗霧のイラスト嵐", "翼の疾風", "茜の応援回復", "課長の号令回復", "豪快な笑い嵐", "退学工作",
  // バッチ156 all-target skills.
  "情報解析嵐", "風紀の怒号", "奏の装・最終楽章", "母の食卓回復", "スラムの悪ガキ嵐", "針の雨", "大阪マネー嵐", "生命戦維の糸嵐", "女帝グループの圧", "クラスの絆回復", "バスケ部の咆哮", "無人島サバイバル", "天才の策謀", "葛城派の号令嵐", "帆波の微笑み回復",
  // バッチ155 all-target skills (登録漏れ修正).
  "血の扇舞", "アイラブ拳", "超回復", "研究者の笑顔", "圧縮ルーム", "四丁拳銃斉射", "出世の謀略", "殺し合いの愉悦", "タロット占い", "機関の号令", "鮮血閃刃", "純潔神髄", "虹色の支配", "生命戦維縫製", "赤手甲", "心眼通", "喧嘩部部長",
  // バッチ154 all-target skills.
  "五つ子の指導", "長女の包容力", "二乃の毒舌", "戦国武将クイズ", "四葉の応援", "五月の真面目な説教", "院長の号令", "理事長の息子の圧", "江場のビデオ分析", "零奈のパンケーキ回復", "零奈の天界の祈り", "前田の眠そうな目", "勇也の牛乳配達", "炎鬼の咆哮", "繚乱時雨", "断罪のチェンソー嵐", "碇の怒号", "従児の血のセンサー",
  // バッチ152 all-target skills.
  "影の軍団・起きよ", "雫の閃光剣", "我進ギルドの号令", "ハンタースの炎嵐", "大虎の咆哮", "協会の号令", "犬飼の監視網", "泰星の狂笑", "勲の激励", "右京兄弟の圧", "右京の怒号", "ハンター局の支援", "スカベンジャーの威圧", "ジガンの龍嵐", "クリストファーの雷嵐", "アップグレード", "蟻の王の咆哮", "影騎士の突撃", "影熊の咆哮",
  // バッチ143 all-target skills.
  "にこにこ狛犬の回復", "満願神社の笑顔", "丸太小屋の昔話", "シャクを取り戻せ", "貧乏神の分身", "まったり原稿回復", "フラフラじゃないフリーター", "乙女先生のレッスン", "お化け屋敷の仕掛け", "オジャルマール", "オジャマール", "星野ママの回復", "金持ちの優しさ", "光酒の蟲たち", "銀蠱の回復", "珍品コレクション", "蟲の話を書き記す", "雨が来る虹が立つ", "緑の義眼の回復", "暗闇の共有", "草を踏む音",
  // バッチ134 all-target skills.
  "機凱種の斉射", "エルヴン・ガルドの回復", "アヴァント・ヘイムの嵐", "夜闇の蝙蝠嵐", "投射ランチャー", "ディープダイブ", "メインの重火器嵐", "ドリオのゴリラアーム嵐", "ピラルの悪ふざけ嵐", "キーウィのハック嵐", "ファラデーの取引嵐", "グロリアの救急回復", "母の叱咤嵐", "闇医者の応急回復", "サーシャの侵入嵐", "アラサカの圧力嵐", "マテオのシャード嵐", "ジミーの編集嵐", "スマッシャーの蹂躙嵐", "先生の課題嵐",
  // バッチ133 all-target skills.
  "フェリスの微笑み回復", "オールストン家の花嵐", "お茶会の回復", "御崎家の小言嵐", "父の説教嵐", "母の策謀嵐", "人類種の逆転劇", "ステフの内政回復", "ステフの書類嵐", "ジブリールの知識嵐", "いづなの疾風嵐", "いのの咆哮嵐", "クラミーの記憶嵐", "フィールの魔法嵐", "アズリールの翼嵐", "戦神の咆哮嵐", "コローネの灯火回復", "コローネの号令嵐", "ラフィールの翼嵐", "先王の遺志嵐", "巫女の結界嵐", "シンクの魔法嵐",
  // バッチ132 all-target skills.
  "番犬の号令嵐", "伯爵夫人の祈り回復", "薔薇園の嵐", "銀の盆嵐", "猛獣の咆哮嵐", "白薔薇の嵐", "ブランコ嵐", "晩餐会の嵐", "狼の嵐", "トモの回し蹴り嵐", "みすずの策謀嵐", "キャロルの微笑み回復", "キャロルの花嵐", "師範の咆哮嵐", "あけみのからかい嵐", "お母さんのお茶回復", "お母さんの小言嵐",
  // バッチ131 all-target skills.
  "執事の銀食器嵐", "赤の死神嵐", "棺桶の嵐", "令嬢の剣嵐", "藍猫の舞嵐", "爆発クッキング嵐", "庭師の石嵐", "お茶の時間回復", "蛇たちの嵐", "魂回収の嵐", "残業命令の嵐", "アグニのカレー回復", "王子の号令嵐", "女王の騎士嵐", "白の騎士嵐",
  // バッチ130 all-target skills.
  "殺せんせーの授業嵐", "渚の狙撃弾", "カルマの挑発嵐", "プリン爆弾嵐", "烏間の指揮射撃", "ビッチ先生の銃撃嵐", "磯貝の号令嵐", "前原の連携嵐", "岡野の跳躍嵐", "神崎の癒しエール", "奥田の化学嵐", "速水の援護射撃嵐", "千葉の援護射撃嵐", "寺坂の怒号嵐", "杉野の野球嵐", "中村の銃撃嵐", "片岡の号令回復", "糸成の触手嵐", "浅野の威圧嵐", "柳沢の触手嵐",
  // バッチ129 all-target skills.
  "うてなの応援嵐", "キウィの炎上嵐", "こりすのぬいぐるみ嵐", "はるかの回復エール", "小夜の氷嵐", "薫子の猫嵐", "ネモの影嵐", "真珠の音波嵐", "ロコムジカのライブ嵐", "ルベルの影縛り嵐", "ヴェナリータの転移嵐", "ギガントの聖嵐", "エノルメの粘液嵐", "ベーゼの魔物嵐", "レオパルトの銃撃嵐", "ネロアリスのドールハウス嵐", "アズールの水嵐", "サルファの結界嵐", "マゼンタの回復ハート", "マジックの星嵐",
  // バッチ115 all-target skills.
  "ウルフのブラスター嵐", "レオンの毒霧嵐", "パンサーのブラスター嵐", "ピグマの嘲笑嵐", "ベノムの瘴気嵐", "アンドリューの大暴れ嵐", "伝説の援護嵐", "ペッパー将軍の手当て", "カティナ防衛嵐", "キャットの爪撃嵐", "ミユのブラスター嵐", "ルーシーの手当て", "ダッシュのブラスター嵐", "女王の羽ばたき嵐", "めだかの号令嵐", "善吉の雄叫び嵐", "オールフィクション嵐", "阿久根の柔道嵐", "雲仙の爆弾嵐",
  // バッチ113 all-target skills.
  "ハートボム嵐", "サイコウェーブ嵐", "ファイヤートルネード嵐", "クリームの手当て", "釣り竿ぶん回し嵐", "探偵の号令嵐", "忍術・竜巻嵐", "ハニー嵐", "バビロンの旋風嵐", "ギアチューン嵐", "雷雲の突風嵐", "プラズマパルス嵐", "バドニック大進撃嵐", "故障回路スパーク嵐", "ブルーファルコン突進嵐", "山賊の大暴れ嵐", "スチュワートの手当て", "レーザーブラスター嵐", "サマーの援護射撃嵐",
  // バッチ110+109 (バイオハザード)
  "アルファチーム連携嵐", "書庫の死闘嵐", "ラクーン署の威圧嵐", "研究員の執念嵐", "死神の脱出嵐", "女王アリの号令嵐", "刑務所脱出嵐", "ロス・イルミナドスの説教嵐", "古城の仕掛け嵐", "ベイカー家の食卓嵐", "虫の群れ嵐", "誕生日パーティー嵐", "ゾイの血清", "トレーラーの援護嵐", "菌糸の悪夢嵐", "カラス群の嵐", "元海兵隊の格闘嵐", "アシュフォード家の狂気嵐", "銃砲店の防衛嵐", "留置場の情報嵐", "ビデオカメラの記録嵐", "ウロボロスの触手嵐", "赤いドレスの魅了嵐", "レベッカの救急スプレー", "レベッカの援護射撃", "バリーの家族愛嵐", "Cウイルスの拳嵐", "シェリーの再生嵐", "ヘレナの贖罪嵐", "ピアーズの援護嵐", "ルイスの機転嵐", "アシュリーの応援嵐", "菌根の再生嵐", "ミアの手当て", "ミアの豹変嵐", "ネメシスの触手嵐", "ウィリアムの研究嵐", "マーカスの復讐嵐", "シェバの連携嵐", "カルロスの突撃嵐", "ミハイルの殿嵐", "ニコライの取引嵐", "ブラッドの脱出嵐",
  // ゴジータ（超サイヤ人ブルー）'s スターダストフォール
  // (player spec 2026-12-13) rains on every foe （遠・全）.
  "スターダストフォール",
  // 風巻祭里（♀）'s 風遁・旋風陣 (player spec
  // 2026-12-13) hits every foe （遠・全）.
  "風遁・旋風陣",
  // バッチ107
  "コーネリアの号令", "チェスの盤面", "ギルフォード連携", "グラストンベリー連携", "ギアス教団の闇", "マオの絶叫", "天子の祈り", "朱禁城の光", "神虎の咆哮", "ジノの旋風", "記録の嵐", "虐殺の炎嵐", "ナイトオブワンの号令", "ガニメデ連携", "皇帝の威圧嵐", "神楽耶の采配", "桜花の舞嵐",
  // バッチ106
  "協会の通達嵐", "黒の騎士団号令", "生きろのギアス", "ピザの宴", "紅月旋風脚", "ナナリーの微笑み", "ヴィンセント突撃", "シャーリーの応援嵐", "生徒会長の号令", "学園祭カーニバル", "リヴァルの実況嵐", "ニーナの計算嵐", "ギアスキャンセラー", "紫の軍靴嵐", "扇の指揮", "黒の騎士団連携", "玉城の大声嵐", "四聖剣連携", "報道嵐", "ラクシャータの工房嵐", "メイドの舞嵐", "ユーフェミアの慈愛", "行政特区の光",
  // バッチ105
  "かれんの妄想原稿", "エリカの推し活", "白銀母の手紙", "名夜竹の子守唄", "ナレーションの実況", "カナの魔法弾", "仁美のホーキ突撃", "重本の号令", "和央の魔法プログラミング", "楓の営業トーク", "メイの精密斬撃", "古賀の経営戦略", "あかねの炎魔法", "リリーの優雅な魔法", "美弥子の化粧魔法", "ハナのホーキ調整", "アストの企業魔法", "ナナの雷魔法", "神田の書類審査", "五条の現場対応", "重本の号令",
  // バッチ104
  "締切の催促", "ブライトバニーのチップ", "ナツメのフォロー", "フユの腹話術", "レイの睨み", "カノの大工仕事", "あんずの噂話", "なっちゃんの警戒", "ミキの噂拡散", "保登家の味", "ボランティアの号令", "白銀パパの人生相談", "雲鷹の威圧演説", "黄光の号令", "青龍の冷徹な指示", "雁庵の財閥圧力", "眞妃の片思い嵐", "応援団の大合唱", "荻野の冷笑", "桃の星空嵐",
  // バッチ103
  "ジェフリーの弟溺愛号令", "イアンの静かな読書", "メイドの変装", "セリーナの祈り", "執事の給仕", "扇子の叱責", "畑の水まき", "ぴょんぴょん接客", "ティッピーのもふもふ", "リゼの護身術", "カフェイン暴走", "マヤのいたずら", "メグの応援", "うさぎになったバリスタ", "バーの号令", "もふもふ毛玉", "甘兎庵の味",
  // バッチ102
  "レオの応援ステップ", "ぬいぐるみの癒し", "虹羽のステップ", "健次郎の全力ステップ", "波紋のステップ", "リリアの号令", "ヤコフの喝", "ミナコの応援", "マッカチンの雪遊び", "マリアの祈り", "畑仕事の土ぼこり", "ジオルドの牽制", "キースの土魔法", "アランの演奏", "ニコルの微笑み", "メアリの水牢", "ソフィアの読書会", "シリウスの暗躍", "アンのお世話",
  // バッチ101
  "義勇軍の斉射", "グランツの手当て", "共和国の斉射", "黒衣の斉射", "宝珠の暴走", "連邦の斉射", "南方軍団の号令", "共和国の号令", "信仰の嵐", "ユーリ・オン・アイス", "伝説のステップ", "アガペーの演技", "色気のステップ", "ハムスターの応援演技", "英雄のステップ", "JJポーズの演技", "情熱のステップ", "女神のステップ", "爽やかなステップ", "悲劇のステップ",
  // バッチ100
  "ブレインの連斬", "戦士長の号令", "吸血姫の嵐", "漆黒の旋風", "帝国の号令", "魔術師の嵐", "世界隔絶の結界", "白金の吐息", "絶死絶命の歌", "聖典の斉射", "爆裂術式", "副官の手当て", "参謀の号令", "中隊の斉射", "魔導の斉射", "笑撃の斉射", "参謀次長の号令", "総長の威圧射撃", "不屈の斉射", "復讐の嵐",
  // バッチ97
  "音無の号令", "かなでの天使嵐", "ゆりの作戦嵐", "日向のムード嵐", "ユイの悪魔嵐", "岩沢の歌声嵐", "ひさ子の雷嵐", "入江の癒し", "関根の悪戯嵐", "野田の切り込み嵐", "椎名の忍術嵐", "藤巻の噛ませ嵐", "大山の号令", "松下の柔道嵐", "TKの英語嵐", "高松の筋肉嵐", "真奥の接客嵐", "恵美の聖剣嵐", "芦屋の号令", "漆原のネット嵐",
  // バッチ95
  "メガブラスター", "パルモンの花嵐", "チクチクバンバン", "リリモンの花びら嵐", "ゴマモンの潮嵐", "イッカクモンの体当たり嵐", "ズドモンの雷嵐", "パタモンの羽嵐", "エンジェモンの聖光嵐", "テイルモンの猫嵐", "エンジェウーモンの聖光嵐", "ガルルキャノン", "メガデス", "デュークモンの聖槍嵐", "アルフォースの疾風嵐", "シャイングレイモンの太陽嵐", "オメガシャウトモンの音波嵐", "ガンマモンの青炎嵐",
  // バッチ94
  "アルねこの酔いどれ嵐", "イモねこの芋掘り嵐", "オサねこの号令", "キモねこのねっとり嵐", "クソねこの悪態嵐", "ケツねこの尻尾嵐", "サメねこの潮騒嵐", "タバねこの煙草嵐", "アグモンの爪嵐", "グレイモンの角嵐", "メタルグレイモンの翼嵐", "ブレイブトルネード", "ガブモンの角嵐", "ガルルモンの疾風嵐", "ワーガルルモンの月嵐", "メタルガルルモンのミサイル嵐", "ピヨモンの羽嵐", "バードラモンの炎嵐", "ガルダモンの翼嵐", "テントモンの電撃嵐",
  // バッチ93
  "ポイズンドレッシング", "ヘアトルネード", "サウンドバズーカ", "フレグランスバズーカ", "フライパンサンドイッチ", "茂松の号令", "鉄平の癒し", "グランドノッキング", "大圧力鍋", "乱れ箸", "次郎坊の土煙嵐", "メテオスパイス", "皿手裏剣", "火炎旋風", "ブレスミサイル", "ボムエッグストーム", "ミンチラリアット", "ヤニねこの灰皿嵐", "ハメねこの配信嵐",
  // バッチ92
  "カンシの旋風嵐", "ケイゴの号令", "ミハルの霧嵐", "天流の王道号令", "天流の生徒会嵐", "ネムの回復魔法", "荊の薔薇嵐", "小麦の焼きたて嵐", "みつばの回復歌", "累の生徒会采配", "累の眼鏡嵐", "大我の咆哮嵐", "シキの式神嵐", "フランのステルス嵐", "ウルフの遠吠え嵐", "デスメタルの爆音嵐", "ジキルの破壊嵐", "ウォーロックの闇嵐", "フォーク＆ナイフ", "小松のフルコース",
  // バッチ91
  "アーリャの号令", "有希の小悪魔嵐", "綾乃の無音嵐", "茅咲の征母嵐", "乃々亜の魅惑嵐", "瑠夏の仮カノジョ嵐", "千里の号令", "朝風の回復歌", "デュソルバートの炎嵐", "レンリの双翼嵐", "シェータの無音嵐", "イスカーンの豪拳嵐", "ゼクシードの号令", "ミトの鎌嵐", "ニコの回復魔法", "守仁の家事嵐",
  // バッチ90
  "ハリケーンラッシュ", "フィンの位置交換", "バタフライサニタテムズ", "グラビオル・セクショナル", "ドットの爆発嵐", "レインの剣嵐", "カルドの号令", "アベルの人形嵐", "アビスの深淵嵐", "マーガレットの音嵐", "ウォールバーグの号令", "校長の結界嵐", "イノセントの時間嵐", "セルの炭素嵐", "ドゥウムの鏡嵐", "ボックスマシンガン", "デリザスタの鉾嵐", "ファーミンの透明嵐", "トルネスの旋律嵐", "マグネッツライトニングボール",
  // バッチ89
  "久遠の裏切り嵐", "成早の朝日嵐", "伊右衛門の守護嵐", "絵心のエゴ宣言", "絵心の選別嵐", "凛の破壊嵐", "冴の至宝嵐", "凪の天才嵐", "玲王の号令", "斬鉄の疾風嵐", "馬狼の王様嵐", "蟻生の煌めき嵐", "時光の回復歌", "雪宮の閃光嵐", "乙夜の影嵐", "烏の号令", "七星の虹嵐", "黒名のサメ嵐", "清羅の刃嵐",
  // バッチ88
  "彩の号令", "露乃の月嵐", "さりなの炎嵐", "あさひの疾風嵐", "虹海のアイドル嵐", "美晴の花嵐", "美晴の回復歌", "静香の深海嵐", "ななの号令", "夏海の潮風嵐", "要友の威圧嵐", "小雨の回復カッター", "小雨の雨嵐", "管理人の不幸嵐", "潔の号令", "蜂楽の蜂嵐", "國神の英雄嵐", "千切の豹嵐", "我牙丸の守護嵐", "雷市の雷嵐",
  // バッチ86
  "諭吉の情報嵐", "勇樹のやんちゃ嵐", "難波江の解析嵐", "荒谷の咆哮嵐", "岩佐の軌道アート嵐", "清水の精密嵐", "岡田の速攻嵐", "門馬の号令", "青井の号令", "海夢の好きパワー嵐", "新菜の手作り衣装", "紗寿叶のゴスロリ嵐", "乃羽のノリノリ嵐", "薫の号令", "宗一郎の父の背中", "涼香の撮影嵐", "雫の紅茶嵐", "リズの小悪魔嵐",
  // バッチ83
  "宮城の速攻嵐", "木暮の癒し", "彩子の号令", "安西の号令", "安西の癒し", "魚住の威圧嵐", "仙道の爽風嵐", "藤真のゲームメイク", "花形のゴール下嵐", "牧の号令", "清田の熱血嵐", "神の正確パス嵐", "沢北の疾風嵐", "河田の鉄壁嵐", "リョーマのドライブ嵐", "手塚の号令", "不二の白鯨嵐", "菊丸の分身嵐", "大石の癒し", "乾の解析嵐",
  // バッチ82
  "高尾の鷹の目パス", "今吉の心理戦嵐", "桜井の謝罪嵐", "若松の熱血嵐", "氷室のフェイク嵐", "岡村の威圧嵐", "劉偉のアル嵐", "福井のゲームメイク", "福井の正確パス嵐", "実渕の天の嵐", "葉山の雷獣嵐", "根武谷の筋肉嵐", "黛の視線誘導パス", "虹村の号令", "花宮のラフプレー嵐", "木吉の癒し", "桜木の天才嵐", "流川のドライブ嵐", "赤木の号令", "三井の炎の嵐",
  // バッチ79
  "ミケの三河弁嵐", "絵馬の癒し", "ナッチンの号令", "ナッチンの元気玉", "すずのかわいい嵐", "いるかのヘドバンスピン", "実叶の思い出ステップ", "高峰の指導", "実の影嵐", "さくらの花吹雪スピン", "夕凪の夕風嵐", "翔のハーネス指導", "翔の跳躍嵐", "りおの癒し", "みなみの南風嵐", "日向の囮ジャンプ", "影山の王様トス", "月島の冷静な嵐", "山口のピンチサーブ嵐", "田中の気合嵐",
  // バッチ76 all-target skills.
  "エミールのお菓子分け", "ユーインの号令", "ジョージの悲劇嵐", "マーサの紅茶", "デミトリアスの号令", "マシューの薔薇嵐", "ビリーのサーカス嵐", "キースの号令", "時行の号令", "頼重の神託嵐", "雫の微笑み", "弧次郎の剣風嵐", "亜也子の猪突嵐", "玄蕃の煙幕嵐", "吹雪の号令", "時継の剣風嵐", "高時の号令", "尊氏のカリスマ嵐",
  // バッチ75 all-target skills.
  "カルディナの幻影嵐", "ランティスの黒嵐", "イーグルの号令", "ジェオの突進嵐", "ゼータの炎嵐", "大喜のシャトル嵐", "千夏のドライブ嵐", "針生の煽り嵐", "遊佐の号令", "兵藤の号令", "岸の速攻嵐", "千景の号令",
  // バッチ74 all-target skills.
  "かみじょうの影嵐", "やまもとの号令", "とうどうの号令", "りゅういちの水龍嵐", "りゅうじの焔龍嵐", "きのしたの暴虐嵐", "くまだの柔道嵐", "鬼塚の号令", "光の紅い稲妻", "海の氷の刃", "クレフの精獣召喚", "フェリオの森の嵐", "ザガートの暗黒嵐", "アルシオーネの嵐", "アスコットの魔物嵐",
  // バッチ73 all-target skills.
  "眠いミタの子守唄", "2次元のミタのドット嵐", "醜いミタの悪夢嵐", "コアミタのリング嵐", "くにおの号令", "りきの突進嵐", "しんじのバイク嵐", "みすずの張り手嵐", "さぶの威圧嵐", "やまだの催眠嵐", "もりもとの微笑み", "ごだいの木刀嵐", "ごうだの号令", "ごうけつの大暴れ", "にしむらの張り手スペシャル", "さおとめの気功嵐",
  // バッチ72 all-target skills.
  "ヤシロの羽嵐", "キタニジの号令", "コニシの鉄嵐", "ショウカの影嵐", "リンドウの風嵐", "フレットの号令", "ショウの電撃嵐", "カノンの微笑み", "ススキチの盤面嵐", "ツグミの黒猫嵐", "ココの悪戯嵐", "狂ったミタの狂気嵐", "ちびミタの号令", "親切なミタの微笑み", "キャッピーの旋律嵐", "ダミーの闇嵐", "ゴーストミタの鏡嵐",
  // バッチ71 all-target skills.
  "裁判長の判決号令", "バランの帽子嵐", "ナユタの祈り嵐", "亜双義の剣風嵐", "ホームズの実験嵐", "アイリスの微笑み", "バンジークスの剣嵐", "ドビンボーの電撃嵐", "ギャラクティカの星屑嵐", "ネクのバッジ嵐", "ビイトの号令", "ヨシュアの天使嵐", "ライムの微笑み", "ハネコマのグラフィティ嵐", "ミナミモトの数式嵐", "カリヤの影嵐",
  // バッチ70 all-target skills.
  "ギャラガの編隊射撃", "キングゴーストの亡霊嵐", "タイムマンの時間嵐", "成歩堂の逆転号令", "御剣の検事嵐", "千尋の微笑み", "春美の勾玉嵐", "糸鋸の捜査嵐", "狩魔豪のスタンガン嵐", "冥の鞭嵐", "ゴドーの苦い嵐", "王泥喜の声量嵐", "響也のロック嵐", "夕神の鷹嵐", "番の正義号令", "みぬきの帽子嵐", "茜のルミノール嵐",
  // バッチ69 all-target skills.
  "クルーウェルの薬品嵐", "トレインの号令", "バルガスの飛行術嵐", "サムの掘り出し物嵐", "パックマンのドット嵐", "パックマンJr.のドット嵐", "ベイビー・パックマンの微笑み", "ブリンキーの赤い嵐", "ピンキーの桃色嵐", "インキーの水色嵐", "スーの紫嵐", "ファンキーの緑嵐", "スパーキーの灰色嵐", "バトルロイヤルパックマンの号令", "パックデビルの地獄炎嵐", "パックマムの手料理", "トックマンのミサイル嵐", "ギャラクシアンの編隊嵐",
  // バッチ68 all-target skills.
  "トレイのケーキ分け", "ケイトの自撮り嵐", "レオナの咆哮", "ラギーのドーナツ嵐", "アズールの墨嵐", "ジェイドの深海嵐", "フロイドの気分嵐", "カリムの宴", "ジャミルの蛇嵐", "ヴィルの美貌嵐", "ルークの矢嵐", "イデアのゲーム嵐", "マレウスの雷嵐", "リリアの悪戯嵐", "シルバーの号令", "セベクの大声嵐", "クロウリーの学園長号令",
  // バッチ67 all-target skills.
  "宙の虹色嵐", "斑の狐面嵐", "凪砂のEden号令", "日和の微笑み", "茨の包囲作戦", "一彩のALKALOID号令", "藍良のハート嵐", "マヨイの天井裏嵐", "巽の祈り", "燐音の蜂嵐", "HiMERUの鏡嵐", "ニキの香辛料嵐", "九尾の幻惑嵐", "章臣の生徒指導号令", "リドルの薔薇嵐", "エースの悪戯嵐",
  // バッチ66 all-target skills.
  "忍の忍術ダッシュ", "零の夜宴", "薫のサーフィン波", "晃牙の狼の遠吠え", "なずなのRa*bits号令", "友也の脚本嵐", "光の全力疾走", "敬人の紅月号令", "紅郎の裁縫ソング", "颯馬の太刀風", "レオの楽譜嵐", "泉のランウェイ", "凛月の夢の霧", "嵐のメイクアップ", "司のKnights号令", "夏目の占い嵐",
  // バッチ65 all-target skills.
  "空却の開眼ラップ", "十四のアマンダ抱擁", "獄の異議あり", "乙統女の統治令", "無花果の包囲令", "仄仄の悪戯ラップ", "蘭丸のハチオウジ号令", "和聖の裏取引", "北斗のTrickstar号令", "スバルの大吉ダッシュ", "真のテニスサーブ", "真緒の生徒会采配", "英智の紅茶の微笑み", "渉の鳩嵐", "桃李のテニススマッシュ", "弓弦の体術", "千秋の正義号令", "鉄虎の流星ブラックソング",
  // バッチ64 all-target skills.
  "クロエの微笑み", "ダニエルの絶叫", "トレイシーの逃走", "スモウの吠え声", "RK900の追跡", "バスター・ブラザーズ号令", "二郎の高速ラップ", "三郎のハッキング", "左馬刻の威圧ラップ", "銃兎の尋問", "乱数の幻惑ラップ", "幻太郎の原稿嵐", "帝統の賭けラップ", "寂雷の回生ラップ", "一二三の薔薇ラップ", "独歩の社畜ラップ", "簓の扇子ラップ", "盧笙の説教ラップ", "零の詐欺ラップ",
  // バッチ63 all-target skills.
  "コインの軌跡", "ジェリコの号令", "ハンクの怒声", "ノースの突撃", "ジョッシュの説得", "ルーサーの咆哮", "アリスの祈り", "トッドの怒鳴り声", "カムスキーテスト", "アマンダの庭の薔薇", "ギャビンの挑発", "パーキンスの発砲命令", "パーキンスの包囲命令", "アダムの警戒", "ラルフの奇声", "ジェリーの回転木馬", "ジェリーの歓迎", "カールの祝福", "レオの八つ当たり",
  // バッチ60 all-target skills.
  "聖華の実験弾", "梢の予知", "ボンの黒炎", "星羅の占い", "巫呼の霊薬霧", "弥生の団子弾", "ユイナのアイリス光", "最中の回転斬り", "美也の木の葉舞い", "緋雨の雪華", "里見の実りの祈り", "三郷の駒捌き", "色葉の彩り弾", "吹雪の毒霧", "朱里の祭囃子", "あいなの大砲", "奏多の号令",
  // バッチ59 all-target skills.
  "アタリメの号令", "タコワサのタコ足払い", "DJタコワサの重低音", "クマサンの咆哮", "ダウニーのギア渡し", "ブキチの新ブキ紹介", "3号のボムラッシュ", "8号のタコダッシュ", "4号のインク嵐", "コジャケの応援ジャンプ", "月歌の歌声", "ユキの解析", "めぐみの援護射撃", "つかさの号令", "可憐の回転斬り", "いちごの影縫い", "すももの爆裂弾",
  // バッチ58 all-target skills.
  "火牛の藁炎", "重蔵の酒吹き", "孤影衆の毒霧蹴り", "七本槍の槍旋風", "甲冑武者の睨み", "インクリングのボム投げ", "オクトリングのタコ足払い", "アオリのシオカラ節", "ホタルのシオカラ節", "ヒメの王冠ビーム", "イイダのDJミックス", "フウカのサメライド", "ウツホのウツボ召喚", "マンタローの波乗り", "ジャッジくんの昼寝", "コジャッジくんの応援旗", "シオカラーズの合唱", "テンタクルズのビート", "すりみ連合のすりみ踊り",
  // バッチ57 all-target skills.
  "アラジンの金貨ばらまき", "シェヘラザードの千夜物語", "シェヘラザードの夜明けの語り", "ラオウの枯れ葉散らし", "ヨクボウの渇望", "ギシンの煽り口上", "アンキの嘲笑", "狼の手裏剣", "弦一郎の浮舟", "一心の炎上斬り", "仏師の守り刀", "梟の火薬玉", "お蝶のまぼろし蝶", "獅子猿の雄叫び", "破戒僧の幻影", "三猿の屏風隠れ", "三猿の悪戯", "宮の破戒僧の分身", "桜竜の桜吹雪", "鬼形部の鬼馬突撃",
  // バッチ56 all-target skills.
  "三日月のテイルブレード", "オルガの号令", "マクギリスの策謀", "セカイの鳳凰覇王拳", "アリスの青い兎耳炎", "スノウの血薔薇", "赤ずきんの遊び", "かぐやの月光", "いばら姫の子守唄", "人魚姫の悲哀の歌", "ピノキオの依存", "グレーテルのワイヤー", "子豚のケーキ投げ", "くるみ割り人形の説教", "ハーメルンの笛", "マッチ売りの節約術",
  // チェンソーマン batch all-target skills.
  "スターターロープ全開", "ワンワンチェーンソー",
  "契約の力", "ブラッドハンマー", "先輩のタバコ",
  "車で轢く！", "契約悪魔の総攻撃", "爆発の雨",
  // チェンソーマン batch 2 all-target skills.
  "京都式援護射撃", "歴戦の蹴撃", "フミコ増殖",
  "泣きながら石投げ", "人形使役", "燃え広がる契約",
  "空へ落とす重力", "終わらない廊下", "弾幕の雨",
  "炎の人馬突進", "武器の雨", "暗闇の唇",
  "花の腕乱舞", "人形の群れ", "ギッ！アガガガ！",
  // ペルソナ5 + 七つの大罪 batch all-target skills.
  "刑死者の援護", "星読みの警告", "駒の乱舞",
  "乱射モード", "渾身の演説", "黄金の額縁乱舞",
  "金の雨", "社員ロボ総攻撃", "傲慢の咆哮",
  "ワインの雨", "上納金の脅し", "リヴァイアサンの剣",
  "メギドの光", "神千斬り", "女神族の癒し", "豚の咆哮",
  // 七つの大罪残り + プラチナエンド batch all-target skills.
  "ラッシュロック", "サンフラワー", "ナイトメア・テラー", "パーフェクトキューブ", "チャージ・アンド・ファイア", "妖精の風", "魔神王の号令", "暗黒の連打", "沈黙の炎", "魂の捕食", "死の棘", "ドロールの舞踏", "隕石の雨（メテオワークス）", "全回復魔法", "斬撃の嵐", "咲の癒しの祈り", "感情の翼",
  // プラチナエンド残り + 俺ガイル batch all-target skills (2026-12-11).
  "ナッセの赤の矢", "自衛隊の銃撃", "天界の知識", "奪った翼の乱舞", "鏡の迷路", "バルタの翼撃", "モデルの殺意", "真実の告発", "SNSの拡散", "水清の赤面", "滑るギャグ", "球場の歓声", "神不在の証明", "ヤゼリの翼撃", "ぼっちの論破", "正しさの剣", "結衣のクッキー",
  // 俺ガイル残り + 俺物語!! batch all-target skills (2026-12-11).
  "生徒会長の根回し", "妹の癒しの手料理", "平塚先生の説教", "爽やかスマイル", "炎の女王の睨み", "BL談義", "冷たい視線", "ラノベの原稿投げ", "友達の輪", "めぐりの癒しの声", "雪ノ下家の威光", "実行委員長の号令", "合コンの盛り上げ", "巨漢の咆哮", "凜子の癒しのケーキ", "親友のフォロー", "愛さんの大人の余裕",
  // 俺物語!!残り + 僕は友達が少ない batch all-target skills (2026-12-11).
  "剛田家の食卓", "女子トーク", "愛へのアピール", "クラスメイトの声援", "乙女の駆け引き", "家族の食卓", "母の手料理", "昔話", "祖母の煮物", "料理男子の食卓", "残念な部長命令", "肉の女王様", "腐女子の実験", "闇の眷属ごっこ",
  // 僕は友達が少ない残り + ぼくたちは勉強ができない batch all-target skills (2026-12-11).
  "聖歌の祈り", "ロックな祈り", "生徒会の帳簿", "日向会長の号令", "理事長の号令", "海外からの手紙", "家族のアルバム", "夜の給仕", "夜空の母の味", "柏崎家の食卓", "兄の威圧", "理科の父の研究ノート", "幸村の母の説教", "影の帝王の授業", "文学の森", "数式の雨", "うるかの水しぶき", "フィギュアの舞",
  // ぼくたちは勉強ができない残り + ゆらぎ荘の幽奈さん batch all-target skills (2026-12-11).
  "あかりの姉自慢", "理珠への独占欲", "プールサイドの声援", "海原の潮風", "兄への手料理", "唯我家の元気玉", "花枝の母の味", "働く母の背中", "頑固親父の説教", "緒方家の温もり", "うるか母の応援", "武元家の家訓", "氷上の舞踏", "母の冷たい視線", "桐須家の家訓", "幽霊退治の型", "ゆらぎ荘の温泉", "クラスメイトの輪", "雨野流忍術", "呑子の酒盛り", "猫神の加護",
  // ゆらぎ荘の幽奈さん残り + ケロロ軍曹 batch all-target skills (2026-12-11).
  "座敷童の幸運", "腕刀乱舞", "お調子者の盛り上げ", "龍雅湖の波動", "緋扇の炎舞", "マトラのタイマン", "宵ノ坂の号令", "夜々の母の味", "占流館の霊視", "誅魔忍軍の連携", "雨野家の家訓", "湯ノ花家の家訓", "湯ノ花家の温もり", "タママの嫉妬", "クククの笑い", "忍びの残像", "夏美の怒り", "日向家の食卓",
  // ケロロ軍曹残り + クレヨンしんちゃん batch all-target skills (2026-12-11).
  "西澤家の財力", "サブローのスケッチ", "忍びの里の風", "モアの笑顔", "ポールの威圧", "556の追跡", "ぴょんぴょんジャンプ", "蛇の軍団", "ガルル小隊の号令", "機械化の残像", "看護長の手当て", "闇の侵略", "母ちゃんの説教", "ひろしの意地", "きらきら大好き", "シロの遠吠え", "かすかべ防衛隊の作戦", "リアルおままごと", "鼻水の神秘",
  // クレヨンしんちゃん残り + ポケモン + 有名配信者 batch all-target skills (2026-12-11).
  "アクションビーム", "ぶりぶりの屁", "お嬢様の差し入れ", "黒磯の威圧射撃", "よしなが先生の笑顔", "まつざか先生の婚活", "園長先生の涙", "銀の介の昔話", "つるばあちゃんの煮物", "竜子の啖呵", "アシッドボム", "へどろウェーブ", "ヒカキンのビートボックス", "畑の風", "ネクストステージ", "岡崎の笑い", "フィッシャーズの笑い声", "すしらーめんの工作", "ラファエルの企画",
  // 有名配信者残り + ドラクエ batch all-target skills (2026-12-11).
  "炎上の絶叫", "全国への拡散", "平成のときめき", "テオとじんの笑い声", "くれいちのドタバタ", "ポッキーのツッコミ", "弟者の援護射撃", "Boyaの掛け声", "スタンミのクッキー缶", "土星の輪", "らっしゃーの突撃", "花畑の恵み", "ももんじゃの群れ", "泡の砲撃", "ナスの毒霧", "骨のカタカタ", "天翔轟嵐斬", "魔導鬼の炎", "絶・なぎはらい",
  // ドラクエ残り + サルゲッチュ先頭 batch all-target
  // skills (2026-12-11).
  "大津波ブレス", "闇の婚礼行進", "狂鬼の咆哮", "若葉の恵み", "魅惑のまなざし", "怨霊の慟哭", "魔神兵の砲撃", "闇夜のいたずら", "悪魔の業火", "ゲッチュアミー", "ピポッチの応援", "給食パワー", "ナツミの笑顔", "ハカセのダジャレ", "チャルのサポート", "ピポサル軍団号令", "ピポサルの大騒ぎ", "ピポトロンの合体砲", "Jのエネルギー波", "Gの大地砕き",
  // サルゲッチュ残り + 真・女神転生先頭 batch all-target
  // skills (2026-12-11).
  "Kのミサイル", "ピンクの応援歌", "ブルーの冷静な号令", "レッドの雄叫び", "ホワイトの作戦", "イエローのおやつ", "グリーンの葉っぱ嵐", "オレンジの夕焼け弾", "キングの号令", "悪魔召喚プログラム", "メシアの祈り", "カオスの咆哮", "ヒノカグツチの炎", "ヒロコの看護", "センターの号令", "創世の祈り", "ヨスガの炎", "ムスビの誘い", "シジマの世界", "荒神の雷",
  // 真・女神転生残り + ドラゴンズドグマ先頭 batch
  // all-target skills (2026-12-11).
  "プロト悪魔の雷撃", "女神の祈り", "ベテルの号令", "復讐の女神の叫び", "ポーンへの号令", "白いマントの突撃", "アノダイン", "呪いの森の霧", "領妃の祈り", "マデリンの色仕掛け", "救済の教え", "道化の鈴の音", "王命の伝達", "ポーンギルドの号令", "領王の威圧", "グレゴルの炎ブレス", "ユニオン宿の休息", "行商人の品揃え", "竜狩りの許可証", "カサディスの恵み",
  // ドラゴンズドグマ残り + ドラッグオンドラグーン先頭 batch
  // all-target skills (2026-12-11).
  "腐敗のブレス", "女王の勅令", "神皇の加護", "竜の翼撃", "封印の祈り", "貴公子の剣", "神官の説教", "狂気の咆哮", "隠者の祈り", "時の静止", "希望なき叫び", "レグナへの号令", "封印騎士の突撃", "死神の風", "黄金の威圧", "ハンチの結界", "黒竜のブレス", "滅びの歌", "秩序の歌", "愛の歌",
  // ドラッグオンドラグーン残り + ニーアオートマタ先頭 batch
  // all-target skills (2026-12-11).
  "人形の歌", "山の歌", "ポッドの射撃", "ポッドの支援射撃", "怒りの斬撃", "人類会議の号令", "6Oの応援", "21Oの冷静な支援", "進化の渦", "暴走の衝撃波", "村の平和", "酒場の歌", "ポポルの子守歌", "エミールの行商", "アネモネの号令", "リリィの突撃", "爆発実験", "ネットワークの声", "森の王の恵み", "歌姫の絶唱",
  // ニーアオートマタ残り + レプリカント + リィンカーネーション
  // batch all-target skills (2026-12-11).
  "機械生命体の群れ", "ヨナへの想い", "闇の手", "ヨナの笑顔", "暴言の嵐", "封印の言葉", "影の眷属", "影の波動", "砂の国の号令", "砂塵の舞", "影の嘲笑", "兄妹の歌", "武器屋の品揃え", "屑鉄シャワー", "難破船の歌", "影の咆哮", "屑鉄の砲撃", "P-33との絆", "檻の光", "ママの子守唄",
  // リィンカーネーション残り + 刃牙 batch all-target
  // skills (2026-12-11).
  "闇の檻", "人形の糸", "包帯の煙幕", "咲き誇る花", "大地割り", "王子の号令", "隊長の号令", "黒い花", "フィオの祈り", "黒い咆哮", "風の魔法陣", "王位篡奪", "放浪の風", "囚人の咆哮", "ヒーラーの祈り", "誓いの歌", "鬼の血", "鬼の背中", "マキシマム", "範馬の威圧",
  // バッチ20 all-target skills (2026-12-11).
  "花山の握力", "音速の連打", "達人の投げ", "辮髪の鞭", "郭海皇の掌底", "アンチェインの圧", "ピクルの咆哮", "本部の柔術", "根性の連打", "紅葉の毒霧", "ドリアンのワイヤー", "スペックの蹴り", "龍光の真空波", "電撃ブレス", "雪崩の咆哮", "氷結ブレス", "地脈エネルギー", "羊飼いの応援",
  "ミャクミャクふえる！",
  "マハザンダイン",
  // ニュクス・コア's DEATH (fixed LR, player spec
  // 2026-12-10) brands the whole enemy side （遠・全体）,
  // and its 死への導き shows every foe death's illusion
  // up close （近・全体）.
  "DEATH",
  "死への導き",
  // キュレム's こごえるせかい freezes the whole enemy
  // side from afar （遠・全体）.
  "こごえるせかい",
  // ベホマズン (マリベル, player spec 2026-12-10)
  // mends the whole ally side (全体回復）, and
  // マルティナ's ピンクタイフーン sweeps the whole
  // enemy side from afar （遠・全体）.
  "ベホマズン",
  "ピンクタイフーン",
  // ベロニカ's イオグランデ (player spec 2026-12-10)
  // bursts over the whole enemy side （遠・全体）.
  "イオグランデ",
  // エアリス's heals (player spec 2026-12-10):
  // はんいかケアルガ and her limit skill 癒しの風
  // both mend the whole ally side (全体回復）.
  "はんいかケアルガ",
  "癒しの風",
  // ベジータ's 連続エネルギー弾 barrages the whole
  // enemy side （遠・全体）.
  "連続エネルギー弾",
  // 野獣先輩's やりますねぇ shakes the whole enemy side.
  "やりますねぇ",
  // サンリオ batch all-target skills: たあ坊 cheers the
  // whole field and 烈子's death voice fills the room.
  "みんなで応援",
  "烈子のデスボイス",
  // 佐々木巌流（鬼武者）'s 祇王の舞 sweeps the whole
  // enemy side.
  "祇王の舞",
  // 出雲阿国（鬼武者）'s かぶき踊り sweeps the whole
  // enemy side.
  "かぶき踊り",
  // 波動ねじれ's ねじれる波動（グリングウェイヴ）
  // sweeps the whole enemy side.
  "ねじれる波動（グリングウェイヴ）",
  // 耳郎響香's ハートビートファズ sweeps the whole
  // enemy side.
  "ハートビートファズ",
  // サムライたまご食べ美's おいしく食べてね！ feeds
  // the whole ally side (全体回復）.
  "おいしく食べてね！",
  // ミファー's 癒やしの祈り mends the whole ally
  // side (全体回復）.
  "癒やしの祈り",
  // ボンドルド's 明星へ登る（ガンウェイ） sweeps the
  // whole enemy side from afar (遠・全体）.
  "明星へ登る（ガンウェイ）",
  // リコ（アビス）'s 探窟隊の料理 mends the whole
  // ally side (全体回復）.
  "探窟隊の料理",
  // まどか's 無数の光矢 / マミ's 無限の魔弾 / さやか's
  // 剣の雨 sweep the whole enemy side.
  "無数の光矢",
  "無限の魔弾",
  "剣の雨",
  // 杏子's 槍の乱舞 sweeps the whole enemy side at
  // close range.
  "槍の乱舞",
  // ほむら's 時間停止爆撃 sweeps the whole enemy side.
  "時間停止爆撃",
  // 源義経（究極体）'s 八艘飛び sweeps the whole
  // enemy side at close range.
  "八艘飛び",
  // 御奈新ヶ万出機内's もう我慢できない！ shakes the
  // whole enemy side with the impact of her name.
  "もう我慢できない！",
  // メガハガネール's じしん rolls over the whole enemy
  // side at close range.
  "じしん",
  // ジガルデ's サウザンドウェーブ shakes the whole
  // enemy side at close range, and コアパニッシャー
  // (his LR-only third skill) sweeps it from afar.
  "サウザンドウェーブ",
  "コアパニッシャー",
  // メガダークライ's ダークホール swallows the whole
  // enemy side (威力100, 40% ねむけ — the rider lives
  // in battle.tsx).
  "ダークホール",
  "ねっぷう",
  // メガタブンネ's ハイパーボイス rolls over the whole
  // enemy side from long range.
  "ハイパーボイス",
  // MOTHER batch all-target skills
  "4thDスリップ", "サイコマグネット", "ペンシルロケット", "怒号", "フランクリンバッヂ",
  "8つの旋律", "研究の爆発", "レーザーの嵐", "PKビームの雨", "絶望の波動",
  "PKロッキン", "PKサンダー", "マルチボトルロケット", "PKスターストーム", "嫌な臭い",
  "ポーキーの応援", "未来の警告", "ブラブラ団の号令", "遠吠え", "エスカルゴの配達",
  "ひげの波動", "スカイランナーの突撃", "発明の失敗爆発", "オレンジの宣伝", "5人のハーモニー",
  "札束の嵐", "ビルの影", "青いペンキ", "ゲップーの体当たり", "寄付のお願い",
  "罠の嵐", "アリの行進", "地震", "ダイヤの輝き", "PKグラウンド",
  "父の怒号", "嗅覚の追跡", "PKフリーズβ", "盗賊の道具箱", "バナナの皮",
  "盗賊の極意", "山の知識", "バナナの罠", "PKラブΩ", "覚醒の光",
  "眠りの炎", "兎の群れ", "タコの墨", "闇の旋律", "行進の号令",
  "墨の噴射", "恋のダンス", "村の警報", "大地の目覚め",
  // ソウルシリーズ batch all-target skills
  "獣の跳びかかり", "獣化の咆哮", "毒の吐息", "魔女の分身", "巨大蛇の召喚", "隕石の神秘",
  "放電の範囲", "体液の雨", "殉教者の急降下", "頭の神秘光線", "星界の光", "神秘の光弾",
  "悪夢の逃走", "暗闇の帳", "初代狩人の銃撃", "月の触手", "獣の跳躍", "聖剣の光波",
  "失敗作の光線", "血炎の刃", "溶岩の噴出", "遺子の叫び", "夢の加護", "上位者の囁き",
  "医療者の血酒", "病人の叫び", "老婆の叫び", "少女の歌", "姉の呼び声", "狩人狩りの銃撃",
  "元相棒の銃撃", "血族狩りの銃", "娼婦の血酒", "偏屈な罵声", "避難民の号令", "狂人の智慧",
  "獣を守る決意", "聖女の嫉妬", "獣への変貌", "淀みのカレル", "弟の奇襲", "上位者の叡智",
  "ビルゲンワースの智慧", "血の赤子の願い", "流血鴉の銃撃", "使者の群れ", "トゥメルの呪い", "シモンの弓刀",
  "刺客の奇襲", "流浪の銃撃", "落下の棍棒", "牛頭の突進", "亡者犬の連携", "ガーゴイルの火炎",
  "月光の光線", "大口の体当たり", "はぐれの棍棒", "溶岩の吐息", "鉄人の掴み投げ", "大狼の突進",
  "墓王の剣", "深淵の掴み", "白竜の触手", "分身の火球", "混沌の業火", "賢者の爆発魔法",
  "百足の火球", "溶岩波", "暗月の光", "半竜の冷気", "雷槍投げ", "処刑の体当たり",
  "薪の王の連撃", "電撃の突進", "闇の咆哮", "黒竜の急降下", "地中からの手", "騎士の遺言",
  "沈黙の守り", "裏切りの銃撃", "太陽万歳", "玉葱兜の号令", "王器の授与", "火継ぎの導き",
  "闇霊の導き", "武器の変質", "魔術の嵐", "巨人の踏み潰し", "呪縛の突進", "竜の薙ぎ払い",
  "老竜狩りの突進", "船上の水辺", "衛兵の連携", "鐘守の火炎", "罪人の炎", "馬車の疾走",
  "骸骨の召喚", "貪りの転がり", "毒沼の霧", "熔鉄の範囲", "古王の火炎ブレス", "蠍の魔法弾",
  "信者たちの祈り", "蜘蛛の子召喚", "ネズミの大群", "腐れの毒", "子ネズミの群れ", "護り竜の火炎",
  "古竜の足踏み", "巨人王の火球", "双竜の弓", "鏡の闇霊", "唄う水弾", "王の盾の闇波動",
  "亡者王の号令", "闇潜みの分裂", "玉座の守りの号令", "呪いの霧", "原罪の根", "汚れた女王の呪い",
  "毒竜の爪", "三人組の連携", "煙の直剣", "侍騎士の連撃", "青炎の魔法", "白虎の突進",
  "白王の炎", "双虎の連携", "巡礼の導き", "呪いの片鱗", "月光騎士の号令", "ペイトの罠",
  "放浪の奇襲", "死の秘密", "巡礼者の闇", "闇霊の襲撃", "白い巫女の歌", "白王の増援",
  "闇の腕", "冷たい谷のブレス", "呪いの卵", "結晶の分身", "主教たちの呪い", "狼血の炎剣",
  "覇王の霧", "老デーモンの爆発", "法王の幻影", "闇の矢の雨", "巨人の炎", "踊り子の回転斬り",
  "蝶の援護射撃", "竜王の氷ブレス", "英雄の蹴り", "双王子の魔法", "古竜の落下", "嵐の王の雷雲",
  "化身の魔術", "墓守の大狼の突進", "闇炎の大鎌", "王子の隕石", "法官の奇跡", "ミディールのレーザー",
  "闇の弾幕", "火の無い灰の導き", "竜の石の咆哮", "小さな王の号令", "踊り子への鍵", "亡者の王の導き",
  "玉葱騎士の号令", "エルドリッチへの追跡", "祖父への追跡", "弟子の魔術の嵐", "不屈の鞭", "霊馬の二段ジャンプ",
  "血の誓い", "松明の火", "亜人の縫い目", "原輝石の光", "血の指狩り", "壺投げ",
  "ならず者の鞭", "半狼の咆哮", "砦奪還の号令", "死に生きる者狩り", "父への手紙", "城主の号令",
  "遺灰の調霊", "戦灰の販売", "裏道の案内", "死の呪痕の魔術", "鷹のタカ", "全知の祈祷",
  "聖職者の説教", "貴公子の号令", "王を殺す武器", "王のしもべの奇襲", "忌み呪いの拡散", "追憶の交換",
  "三本指の導き", "落ちこぼれの魔術", "壺村の見守り", "結びの祈り", "亀の説法", "火山館の招き",
  "エビ茹での湯気", "しろがねの秘密", "狼ロボの突進", "軍師の助言", "魔術教授の傀儡", "地下の商売",
  "腐敗治療の導き", "腐敗の片鱗", "ラダーン祭りの号令", "獣の司祭の咆哮", "金仮面の説法", "褪せ人狩りの依頼",
  "狂い火の誘い", "月の王女の魔術", "エルデンリングの宿主", "永遠の幼子の祈り", "死の根の拡散", "鈴玉の商売",
  "竜頭の火炎ブレス", "学徒の召喚", "星砕きの隕石", "火の渦", "呪血の槍", "血の儀式ニヒル",
  "緋の腐敗の蝶", "聖なる衝撃波", "星雲の弾幕", "火の粉の爆発", "黒き剣の回転斬り", "時を歪める雲",
  "霊の回復", "落とし子の隕石", "死の霧", "ホーラ・ルーの地割れ", "呪いの短刀", "混種の咆哮",
  "赤狼の噛みつき", "聖樹の大鎌", "親衛騎士の鎌", "神肌の刺突", "忌み子の呪血", "銀の雫の波",
  "霊気の回復", "暗黒の隕石", "重力の突進", "竜人兵の斧槍", "鉄茨の鞭", "嵐の旋風",
  "溶岩ブレス", "輝石竜の爪", "金針の魔術", "赤獅子の号令", "角人の復讐", "老兵の曲剣",
  "キノコの投げ", "毒霧の魔術", "トリーナの秘薬", "竜への憎悪", "竜の力の授与", "落葉の旋風",
  "ユビムシの産卵", "夜の魔術", "夜の旋風", "火の玉", "倉庫の鍵", "三属性の息",
  "双月の魔術", "金塊吐き", "蛇の群れ", "蕾の腐敗の蝶", "聖なる光の柱", "腐敗の馬の突進",
  "影樹の棘の鞭", "宿将の重力突進", "狂い火の爆発", "重力の球", "暴竜の翼", "古竜の雷雲",
  "雷の斬撃", "孤牢の弩", "血の斬撃", "踊り子の炎旋風", "呪いの炎",
  // ピクミン batch all-target skills
  "ピクミンの大行進", "ホコタテ運送の号令", "エンジニアの放電", "キャプテンの号令", "シザイの電撃", "ダンドリの連撃",
  "2万時間の飛行", "オッチンの運搬", "モスの疾走", "仙人の葉嵐", "赤の突撃", "青の水流",
  "黄の高投げ", "紫の地響き", "白の疾走", "岩の破砕", "羽の運搬飛行", "氷の吹雪",
  "フラッシュバースト", "王の地鳴り", "ベビーチャッピーの群れ", "皇帝の咆哮", "ヘビガラスの急襲", "赤の急襲",
  "ヨロヒグモの群れ", "暴走の脚", "四属性の嵐", "毛の嵐", "はげ頭の回転", "パンモドキの群れ",
  "レーザーの掃射", "岩の連射", "雪の連射", "キノコ化の胞子", "瘴気の霧", "水の波紋",
  "マムタの植え付け", "触手の嵐", "ゴロムシの転がり", "水の亡霊の波", "コウモリの羽ばたき", "砂嵐の吐息",
  "ハチの大群", "沼の波", "金色の波動", "鎧の体当たり", "石灰の粉塵", "目玉の睨み",
  "金塊の輝き", "五形態の咆哮", "凶暴の水流",
  // テイルズ batch all-target skills
  "連射の矢",
  "サイクロン",
  "インディグネイション",
  "エクスプロード",
  "タイダルウェイブ",
  "四大精霊の召喚",
  "突風の杖撃",
  "旋風の魔術",
  // 龍が如く＋ジャッジアイズ batch all-target skills
  "龍の咆哮",
  "仲間呼びの号令",
  // サイレントヒル batch all-target skills
  "炎の儀式",
  "業火の世界",
  "燃える階段の炎",
  "教団の炎",
  "腐敗の吐息",
  "火災の残り火",
  "孤児院の水責め",
  "錆の世界の重圧",
  // ダイの大冒険 batch all-target skills
  "大渦の渦巻き",
  "水流の渦撃",
  "竜魔人の咆哮",
  // サザエさん batch all-target skills
  "大漁の網投げ",
  // ドラえもん（残り） batch all-target skills
  "ジャイアンリサイタル",
  // ちびまる子ちゃん batch all-target skills
  "笑いの渦",
  "みんなの回復おやつ",
  "みんなの回復仕切り",
  // 鋼の錬金術師 batch all-target skills
  "大地の錬成",
  "炎の渦",
  "雪原の砲撃",
  "大地の怒り",
  "魂の共鳴",
  "影の蹂躙",
  "爆炎の連鎖",
  "みんなの回復",
  "老将の采配",
  // ダンまち batch all-target skills
  "風の剣舞",
  "ルミナス・ウィンド",
  "悪戯の連鎖",
  "指揮官の号令",
  "妖精の回復歌",
  "旋風の連撃",
  "爆炎の薙ぎ",
  "軍神の采配",
  "元気の回復歌",
  "癒しの歌声",
  "地響きの咆哮",
  // とんでもスキルで異世界放浪飯 batch all-target skills
  "疾風の爪",
  "ぷるぷる回復",
  "ちび竜の旋風",
  "豪炎の宴",
  "溶鉱炉の炎",
  "討伐依頼の号令",
  "落石の羽ばたき",
  "仲間呼びの雄叫び",
  "迷宮の咆哮",
  "大地の震動",
  "大地踏み鳴らし",
  "大空の舞",
  "地響きの暴走",
  "灼熱の翼",
  "蜂群の襲撃",
  "配下への号令",
  // このすば batch all-target skills
  "王家の号令",
  "毒霧の拡散",
  "王城の号令",
  "治癒の雨",
  "使魔の炎",
  // SSSS.GRIDMAN batch all-target skills
  "絶望の拡散",
  "怪獣の咆哮",
  "地震の波動",
  "合体竜王の咆哮",
  "炎の翼",
  "特撮愛の回復歌",
  // 都市伝説解体センター batch all-target skills
  "警察の包囲網",
  "呪いの言霊",
  "終電の闇",
  "猿の悪夢",
  "婆の金切り声",
  "血の霧",
  // 8番出口 batch all-target skills
  "ループの波動",
  "笑いの拡散",
  "つり革の雨",
  "赤い閃光",
  "タイルの波動",
  "赤い浸水",
  "風穴の悲鳴",
  // 未来日記 batch all-target skills
  "捜査の包囲網",
  "みんなの回復歌",
  "逃亡の煙幕",
  "因果の波動",
  // 転スラ batch all-target skills
  "猪突の突進",
  "熱風の鍛錬",
  "冥府の炎弾",
  "大地の震撃",
  "絶対零度の嵐",
  "人形劇の幕開け",
  "黒の衝撃波",
  "煙幕の逃走",
  "妖精の回復歌",
  // カイジ batch all-target skills
  "金の波動",
  "チンチロの采配",
  "集団の威圧",
  "鉄球の迷宮",
  "仲間の回復歌",
  // 銀魂 batch all-target skills
  "真選組の号令",
  "商船の砲撃",
  "絶望の波動",
  "吉原の威圧",
  "携帯の威圧",
  "破天荒の号令",
  "音楽の威圧",
  "弾丸の嵐",
  "謎の回復歌",
  "メイドの回復給仕",
  "スナックの回復膳",
  "皇子の回復歌",
  "将軍の回復宴",
  // どうぶつの森 batch all-target skills
  "島づくりの号令",
  "リクエストの回復ソング",
  "ファッションの回復ショー",
  "日曜朝市の回復",
  "ムシの群れの襲撃",
  "島唄の回復",
  "リセット監視の威圧",
  "品定めの威圧",
  "ライブの回復アンコール",
  // セーラームーン batch all-target skills
  "ジュピター・オーク・エボリューション",
  "ワールド・シェイキング",
  "タキシード・ラ・スモーキング・ボンバー",
  "スター・センシティブ・インフェルノ",
  // ぬ〜べ〜 batch all-target skills
  "地獄の炎弾",
  "吹雪の咆哮",
  "闇の波動",
  "邪悪な水晶の波動",
  "ハートの回復お菓子",
  // ゆるキャン△ batch all-target skills
  "みんなのキャンプ飯",
  "野クル部長の号令",
  "わんわん大合唱",
  "焚き火の極意",
  "庭キャンの設営",
  // ソードアート・オンライン batch all-target skills
  "絶剣の剣舞",
  "炎の粉砕",
  "風林火山の連携",
  "鼓舞の号令",
  "創造主の裁き",
  "高速の跳躍連射",
  "グレネードの斉射",
  "花の剣舞",
  "四旋の連携",
  "焔の剣舞",
  "ベクタの咆哮",
  "心の回復歌",
  // ワールドトリガー batch all-target skills
  "印の連鎖",
  "鉛弾の砲撃",
  "ガトリング掃射",
  "風間隊の連携",
  "槍の旋風",
  "絆の癒し",
  "メテオラの爆発",
  "荒船隊の連携",
  "王子隊の采配",
  "バイパーの雨",
  "本部の総攻撃",
  "星の杖の閃光",
  "蝶の群れ",
  // モブサイコ100 batch all-target skills
  "爆発の衝動",
  "超能力の渦",
  "テレキネシスの嵐",
  "規律の号令",
  "覚醒ラボの連携",
  "脳感電波部の号令",
  "爪の総攻撃",
  "マッスルの衝撃",
  "機械の暴走",
  "精神世界の支配",
  "雇われ除霊師の号令",
  "炎の渦",
  "第7支部の連携",
  "白Tの衝撃",
  "癒しのオーラ",
  // シャドーハウス batch all-target skills
  "すすの嵐",
  "薔薇園の支配",
  "すす病の霧",
  "重鎮の圧力",
  "偉大なる圧力",
  "すすの衝撃",
  "みんなの回復",
  // ばらかもん batch all-target skills
  "大泣きの洪水",
  "潮風の衝撃",
  "郷長の采配",
  "郷の見守り",
  // ひぐらしのなく頃に batch all-target skills
  "罰ゲームの号令",
  "沙都子のトラップ",
  "オヤシロさまの加護",
  "終末作戦",
  "鬼婆の威圧",
  "威圧の怒声",
  "綿流しの采配",
  "輪廻の観測",
  "欠片の奔流",
  // 地獄楽 batch all-target skills
  "木化の腕",
  "剣龍の咆哮",
  "岩の守り",
  "地響き",
  "陽の奔流",
  "陰の奔流",
  "花粉の嵐",
  "大樹の回復",
  // 新海誠作品 batch all-target skills
  "爆破の決意",
  "ラジオ体操の号令",
  "祈りの晴れ間",
  "オープンカーの疾走",
  "巨猫の咆哮",
  "ロケットの打上げ",
  // 魔女の旅々 batch all-target skills
  "灰の魔女の旋風",
  "時計郷の歯車",
  "屋敷の庭の風",
  "咲き誇る花々",
  "嵐の魔法",
  "温かい癒しの給仕",
  // キノの旅 batch all-target skills
  "カノンの咆哮",
  "エンジンの唸り",
  "犬の遠吠え",
  "フラッシュ撮影",
  "王の号令",
  "塔の石積み",
  "癒しの焚き火",
  // 日常 batch all-target skills
  "セロリの歌",
  "発明品の大爆発",
  "疾風ラリー",
  "銃器乱射",
  "科学の実験爆発",
  "剣道の気合",
  "威厳の咆哮",
  "瓦礫の山",
  "癒しの棲家",
  // 氷菓 batch all-target skills
  "ジョークの連射",
  "文化祭の号令",
  "世界旅行の土産",
  "豊作の恵み",
  // BEASTARS batch all-target skills
  "本能の咆哮",
  "野心の歌声",
  "味覚の狂気",
  "部長の号令",
  "裏社会の連撃",
  "疾走の遠吠え",
  "空からの威嚇",
  "演劇部の小道具",
  "情熱のダンス",
  "獅子組の結束",
  "癒しの毛糸",
  // オッドタクシー batch all-target skills
  "アイドルの笑顔",
  "影のステージ",
  "威圧の咆哮",
  "スカンクガス",
  "漫才の掛け合い",
  "癒しの高座",
  // サマータイムレンダ batch all-target skills
  "プリントショット",
  "怪力の薙ぎ払い",
  "影の群れ",
  "母の呼び声",
  "大鎌の薙ぎ",
  "影を生む胎動",
  "癒しのパトロール",
  // ヒカルの碁 batch all-target skills
  "盤上の王",
  "盤上の嵐",
  "秒読みの連打",
  "連帯の総打ち",
  "院生の号令",
  "道場の総稽古",
  "盤上の大波",
  "棋譜の嵐",
  "秀策流布石",
  // 王様ランキング batch all-target skills
  "王の咆哮",
  "大盾の薙ぎ払い",
  "毒霧ブレス",
  "稲妻の嵐",
  "地響き",
  "盾の連携",
  "闇の号令",
  "癒しの手話",
  // VALORANT batch all-target skills
  "オービタルストライク",
  "ショーストッパー",
  "ローリングサンダー",
  "ナイトフォール",
  "レコニング",
  "モッシュピット",
  "スティールガーデン",
  "アルマゲドン",
  "じばくスプラッシュ",
  // 血界戦線 batch all-target skills
  // オーバーウォッチ batch all-target skills
  "パルスボム",
  "バラージ",
  "モルテン・コア",
  "龍撃波",
  "自爆",
  "ブリザード",
  "ホール・ホッグ",
  "RIPタイヤ",
  "グラビトン・サージ",
  "コアレッセンス",
  "テラ・サージ",
  "グラビティ・フラックス",
  "パイルドライバー",
  "ランペイジ",
  "アナイアレーション",
  "ケージ・ファイト",
  "砲撃モード",
  "バイオティック・フィールド",
  "癒しのクロスフェード",
  "再生バースト",
  "癒しの軌道光線",
  "血の十字波",
  "電磁嵐",
  "水流の渦",
  "絶望の波動",
  "創造の暴走",
  "逮捕の号令",
  "千年の棋譜",
  "濃霧の咆哮",
  "癒しの分身たち",
  // デュラララ!! batch all-target skills
  "ダラーズの号令",
  "漫画の炎上",
  "ブルースクエアの号令",
  "暴走族の咆哮",
  "愛の連鎖",
  // 夏目友人帳 batch all-target skills
  "妖の咆哮",
  "式神の群れ",
  "紅の結界",
  "大地の怒り",
  "犬の会の号令",
  "中級の連携",
  "川の渦",
  // まどマギ batch all-target skills
  "迫撃砲の雨",
  "お菓子の国",
  "嵐の舞台",
  "天国の扉",
  "演奏会の嵐",
  "自嘲の炎",
  "影の群れ",
  "閉じた世界の雨",
  "制服の群れ",
  "夕焼けの鳥群",
  "綿毛の群れ",
  // ジブリ batch all-target skills
  "ボイラーの蒸気",
  "暴食の咆哮",
  "フラップの突風",
  "装甲兵の号令",
  "ラピュタの雷",
  "炎の料理",
  "犬神の咆哮",
  "タタラの号令",
  "山の咆哮",
  "森のざわめき",
  "深海の渦",
  // ダンジョン飯 batch all-target skills
  "迷宮の書",
  "疾風の太刀",
  "王の号令",
  "火炎ブレス",
  "渦巻く水流",
  "群れの突撃",
  "地鳴り",
  "尾の斬撃",
  "火薬の爆発",
  "岩盤崩し",
  "成れ果ての呪い",
  "価値の咆哮",
  "電撃放出",
  "命のうなり",
  "獣の咆哮",
  "ジュウソウ召喚",
  "群れの襲撃",
  "炎の吐息",
  "突風",
  "胞子の雲",
  "咆哮の衝撃波",
  "癒しの花粉",
  "火と水の罠",
  "矢の雨",
  "火の精霊",
  "旋風斬",
  "旋風の槍",
  "群れの号令",
  "雷の魔法",
  "お茶会の招待",
  "イノケンティウス",
  "エジプトの神話",
  "グレネードランチャー",
  "ダークマター波動",
  "ネットワークの意志",
  "女王艦隊の砲撃",
  "プラズマ生成",
  "ベツレヘムの計画",
  "ポルターガイスト",
  "メルトダウナー乱射",
  "メンタルアウト",
  "ワルキューレの槍",
  "七天の加護",
  "七閃",
  "世界の書き換え",
  "再生の悲鳴",
  "即身仏の呪い",
  "地雷の罠",
  "大地の隆起",
  "天使の力",
  "幻想御手",
  "旋風の壁",
  "水の剣",
  "深淵の咆哮",
  "物理法則の書き換え",
  "生贄の儀式",
  "癒しの解読",
  "神の力",
  "空気の鎚",
  "経験値稼ぎの連撃",
  "美の暴走",
  "腐敗の瘴気",
  "英国の騎士団",
  "計画の綻び",
  "負の感情の奔流",
  "赤子の奇跡",
  "道士の札",
  "金属矢の雨",
  "雷撃の槍",
  "ジェシーのヨーデル",
  "羊の群れ",
  "怒りの叫び",
  "感情の爆発",
  "アクアの歌",
  "博麗の札弾",
  "アリスの人形爆撃",
  "チルノのパーフェクトフリーズ",
  "永夜の弾幕",
  "人工太陽",
  "ミサイルランチャー斉射",
  "ハランの毒霧",
  "セールのお知らせ",
  "メタリドリーの爆撃",
  "フェイゾン拡散",
  "ガンマの放電",
  "みんなで応援",
  "烈子のデスボイス",
  // SPY×FAMILY 第1弾 all-target skills.
  "殺し屋の連撃",
  "WISEの情報戦",
  // 宝石の国 第1弾 all-target skills.
  "虹色の閃光",
  "黒の衝撃波",
  "議長の号令",
  // GTA バッチ#2 第1弾 all-target skills.
  "ヘリの掃射",
  // GTA バッチ#2 第2弾 all-target skills （ヴァンス・ファミリーの総攻撃と
  // カフェ・ロビーナの号令は遠距離ではないため ALL_TARGET のみ）。
  "SPANKの取引", "脱獄の疾走", "裏切りの爆弾魔", "パープル・ナインズ掃討",
  "ヴァンス・ファミリーの総攻撃", "カフェ・ロビーナの号令",
  "グリーシー・チョッパーの咆哮", "ラヴ・ジュースの陶酔", "サメ映画の恐怖",
  // GTA バッチ#2 第3弾 all-target skills （技2の遠全13件）。
  "ライバル社への嫌がらせ", "暗殺の依頼書", "横流しのコカイン",
  "銀行強盗の逃走劇", "スキャンダルの隠蔽", "リムジンの爆弾",
  "子供嫌いの金切り声", "300馬力の疾走", "20俵のジャマイカン・スモーク",
  "テレビ伝道の説教", "通信のプロの罠", "取引の銃撃戦", "PCJ600の逃走劇",
  // GTA バッチ#2 第4弾 all-target skills （技2の遠全14件）。
  "ギターソロの嵐", "ベースラインの重低音", "トロイの木馬の爆破", "ハイチ工場の急襲",
  "銀行強盗の予行演習", "コメットの暴走", "ワシントン・ビーチの暴走", "武器の山の爆発",
  "50件の配達ラッシュ", "広告塔の転落", "銀行強盗のカモフラージュ", "ボート上の狙撃",
  "アロイ・ホイールの疾走", "ラヴ・フィストのライブ",
  // GTA バッチ#2 第5弾 all-target skills （技2の遠全14件＋威力0のタイムロックの金庫）。
  "オーシャン・ドライブの逃走", "グリーシー・チョッパーの爆走", "センチネルの逃走", "ディアスの金を横領",
  "ストレート・フロム・ザ・ストリーツ", "ロコ・シンジケートの取引", "埠頭の銃撃戦", "ミニチュア戦争",
  "砂漠の遭難劇", "30年の銃器商", "四龍カジノの共同経営", "貨物船の密航者",
  "内務監察への密告", "スロットマシンの破壊", "タイムロックの金庫",
  // GTA バッチ#2 第6弾 all-target skills （技2の遠全13件＋威力0のビッグ・ベアの隷属）。
  "ハスラーで疾走", "カリギュラの夜", "バンディートの疾走", "モンスターの疾走",
  "パトカーのサイレン", "誘拐犯の罠", "密売の銃火", "客の最期",
  "ジジーの取り立て", "ラジコン店の宣戦布告", "反抗の雄叫び", "邸宅の占拠",
  "退役大佐の威厳", "ビッグ・ベアの隷属",
  // GTA バッチ#2 第7弾 all-target skills （技2の遠全15件）。
  "ゴールドレコードの凱旋", "四龍カジノの通訳", "1987年の残響", "賭博場の護衛",
  "葬儀場の銃撃戦", "ドーベルマンの最期", "貨物船の爆発", "エル・コロナの奪還",
  "ヴァゴスの裏切り", "ガソリンスタンドの反撃", "フリント郡の配送網", "カリギュラの護衛網",
  "カリギュラのさえずり", "ロシェルのプロデュース", "エル・コロナの反撃",
  // NARUTO 後続バッチ#1 all-target skills （技2の遠全16件）。
  "暗煙弾幕", "忍犬忍法・土煙の舞", "犬壁の陣形", "鶴翼の陣形",
  "口寄せ・屋台崩しの術", "雪上滑走の急襲", "鎧食いの乱れ打ち", "蝙蝠の索敵網",
  "泥団子の散弾", "砂分身の奇襲", "布の乱れ打ち", "磁化手裏剣の乱舞",
  "芭蕉扇の五遁", "紅葫蘆の吸収", "建国の砂塵", "傀儡の群れ",
  // NARUTO 後続バッチ#2＋モンスト後続バッチ#1 all-target skills （技2の遠全16件）。
  "岩隠れの砂塵", "雷雲の轟き", "霧の蜃気楼", "壁カウントの栄光",
  "ドクロ切替の爆発", "杏の香りの斬撃", "慈悲の道の炎", "加速の友情連弾",
  "インクリースフィアの乱れ", "友情チャージの波動", "毒の貫通波動", "号令の閃光",
  "平等の鉄槌", "多重接触の防御崩し", "拘束の火炎", "スーフーの嵐",
  // モンスト後続バッチ#2 all-target skills （技2の遠全16件）。
  "零の蘇生の嵐", "零の水駆ける嵐", "零の怨炎の渦", "零の永久の夢",
  "零の天地開闢", "色彩フリーダム", "孤高の天才の乱打", "宇宙の奇跡の雷",
  "落雷の乱気弾", "地動説の星々", "桜の花びらの舞", "花ノ国の花吹雪",
  "魔封じの咆哮", "透明切替の罠", "毒の回転砲火", "アヌンチアツィオーネの雷",
  // モンスト後続バッチ#3 all-target skills （技2の遠全16件）。
  "切なる裁断の嵐", "苦しみのキャンバス", "相互蘇生の聖騎士団", "透明化の霧",
  "マーカーの殲滅弾", "疑心のショットガン", "エナジーソードの乱舞", "結界の教唆の渦",
  "ダメージリンクの書", "追従型貫通弾の嵐", "壊落のデウス・エクス・マキナ", "グランドナーダムの嵐",
  "幻竜の楽園の調べ", "エレメントポーションの霧", "感染ウイルスウィンド", "伝染霧の終末",
  // モンスト後続バッチ#4 all-target skills （技2の遠全16件）。
  "ファニー・スケルツァンド",
  "激烈なる旋律の炎",
  "ローザ・ノービレ",
  "デモリッシュ・テンペストーソ",
  "ロスト・グランディオーソ",
  "夜叉の魂の閃光",
  "ゲームワールドの乱打",
  "三国志の采配",
  "恐怖の感染霧",
  "天才ハッカーの解析",
  "直毘の呪いの霧",
  "チアリーダーの声援",
  "阿鼻の叫び",
  "究極の悲劇の劇",
  "黎明の画布",
  "死霊使いの鎮魂歌",
  // モンスト後続バッチ#5 all-target skills （技2の遠全16件）。
  "カリタ・アプローズ", "ゲームワールド・D・R・F", "ゲームワールド・ビーティングハート", "魔女の妖怪キューブ", "ジュデッカ・アイスストーム", "死の国の霧", "ウエソヨマ・オミナスヴァイン", "アズリエル・インフェルノ", "黄金之龍脈", "インセクト・ホーンスラッシュ", "ゲームワールド・GCクラフト", "トリシュナの愛咬", "黄泉の波動", "喜びのランプの祝福", "ダーク・メルヒェン・ダンスホール", "エレガント・イービル・スクワッド",
  // ヒロアカ バッチ#1 all-target skills （技2の遠全16件）。
  "黒鞭の拘束", "APショット", "半冷半燃の嵐", "メテオシャワー", "エンジンの排気", "デトロイトスマッシュ", "崩壊の連鎖", "蒼炎の奔流", "変身の罠", "抹消の視線", "エアキャノン", "レッドライオットの突進", "梅雨の雨", "創造の武器庫", "黒影の闇", "プロミネンスバーン",
  // ヒロアカ バッチ#2 all-target skills （技2の遠全16件）。
  "無差別放電130万ボルト", "テープの乱舞", "尻尾の乱打", "アシッドベール",
  "スーパーグレープラッシュ", "ネビルセイバー", "透明の閃光", "複製腕の索敵",
  "シュガーラッシュ", "生き物たちの合唱", "羽根の乱舞", "ルナフォール",
  "繊維の拘束", "眠り香の鞭", "ラウドヴォイス", "ジェットV8ワイルドスピード",
  "怪獣の咆哮",
  "合体の号令",
  "クリーパーの大爆発",
  "群れの襲撃",
  "ドラゴンの息吹",
  "破壊の爆発",
  "炎の渦",
  "ガエリオンのブレス",
  "同時接続アタック",
  "視聴者の大声援",
  "全力ステージ",
  "トランプアサルト",
  "大砲斉射",
  "ハイエナの群れ",
  "虫の群れ",
  "スーパーノヴァ",
  "王の咆哮",
  "野獣の咆哮",
  "咆哮",
  "ハロウィンの恐怖",
  "雪崩の策",
  "連打ラッシュ",
  "おにぎりラッシュ",
  "フルコンボだドン",
  "ぷよ地獄",
  "お掃除ラッシュ",
  "地震",
  "桜吹雪",
  "天狗の羽団扇",
  "シャマク",
  "てんこがすめつぼうのひかり",
  "ギガスラッシュ",
  "竜撃砲",
  "バクダン",
  "おいかぜ",
  "ベホマラー",
  "いわなだれ",
  "口からでまかせブレス",
  "妖怪メダル連続召喚",
  "怒涛の講釈",
  "これはなぁ……勇気の切断だ！",
  "諭吉スプラッシュ",
  "神の裁き",
  "ドラゴンブレス",
  "おしおき",
  "エンドボール",
  "グランドインパクト",
  "トランクの仲間たち",
  "ファイナルウェーブ",
  "ブロッサムシャワー",
  "プロミネンスリボルト",
  "マシン・ガン",
  "マーブルスクリュー",
  "レイ・オブ・パニッシュメント",
  "ワールドイズマイン",
  "大地揺らし",
  "大戦争突撃",
  "岩落とし",
  "巨大岩落とし",
  "無限の剣製",
  "爆弾プレゼント",
  "爆弾投げ",
  "王の財宝",
  "砂塵の渦",
  "竜の咆哮",
  "雷霆の嵐",
  "骨攻撃",
  "諭吉スプラッシュ",
  "地響きスタンプ",
  "花びらシャワー",
  "みんなへの声援",
  "王都の威圧",
  "氷結領域",
  "生徒会長の号令",
  "空中要塞の砲撃",
  "夢の幻惑",
  "女王の威嚇",
  "豪放な叱咤",
  "村の応援",
  "レイジシールド",
  "冤罪の罠",
  "理不尽な断罪",
  "竜帝の咆哮",
  "背中の砲台斉射",
  "簒奪の号令",
  "火竜の咆哮",
  "アイスキャノン",
  "天竜の咆哮",
  "鉄竜の咆哮",
  "ウォータードーム",
  "雷竜の咆哮",
  "男の咆哮",
  "フェアリーロウ",
  "全方位崩壊",
  "アクエリアスの大波",
  "水瓶の怒り",
  "真天形・セーマ",
  "五重魔法陣の幻惑",
  "白竜の咆哮",
  "影竜の咆哮",
  "絶対領土の爆発",
  "フロもそう思う",
  "黒竜の咆哮",
  "火竜王の咆哮",
  "鉄竜の咆哮",
  "毒竜の咆哮",
  "悪夢の幻惑",
  "八竜の咆哮",
  "真冬の氷嵐",
  "砂の世界",
  "冥王の薔薇園",
  "爆弾の呪法",
  "天神の北叡",
  "ACT・勇気の号令",
  "スノーグレイブ",
  "天才の竜巻",
  "ジェビルの大鎌",
  "カオスボム弾",
  "ワイングラス爆弾",
  "視聴率アップの号令",
  "父の冗談",
  "町長の威厳",
  "ニェヘヘの号令",
  "秩序の号令",
  "色彩の弾幕",
  "フラート",
  "天気予報の嵐",
  "晴天のシャワー",
  "剣の弾幕",

  // FF batch all-target skills (blasts, all-heals, all-revive)
  "シャイニングウェーブ",
  "地震斬",
  "ツナミ",
  "だいちのいかり",
  "火炎放射",
  "インクブレス",
  "毒ガス",
  "ロードオブアームズ",
  "サンダーX",
  "ケアルラ",
  "波動砲",
  "ビッグバーン",
  "グランドクロス",
  "タイダルウェイブ",
  "チョコボ召喚",
  "かえんの術",
  "蹴り",
  "シュルク召喚",
  "鳳凰の舞",
  "必殺剣・空",
  "スロット",
  "おどる",
  "心無い天使",
  "サテライトビーム",
  "スターダストレイ",
  "ショックウェーブパルサー",
  "デーモンスライス",
  "フレアスター",
  "隕石群",
  "ブリザガ",
  "時間圧縮",
  "グランドリサール",
  "バハムート召喚",
  "カオスバハムート",
  "創造魔法",
  "スターダイバー",
  "大剣の薙ぎ払い",
  "ダイヤモンドダスト",
  "裁きの雷",
  "メガフレア",
  "聖剣技・凍結",
  "地獄の火炎",
  "エリアルブラスト",
  "大海嘯",
  "聖なる審判",
  "カオティック・D",
  "エアロスパーク",
  "ソニックウィング",
  "チョコボラッシュ",
  "みんなのうらみ",
  "臭い息",
  "墨吐き",
  "死の汽笛",
  "たつまき",
  "鼻息",
  "アルテマウェーブ",
  "転生の炎",
  "調合爆弾",
  "ミストの暴走",
  "罪の宣告",
  "エリアブラスト",
  "ギガグラビトン",
  "竜の紋章",

  // 犬夜叉 batch all-target skills
  "爆流破",
  "爆砕牙",
  "風穴",
  "最猛勝",
  "風刃の舞",
  "闇の瘴気",
  "蒼龍破",
  "雷鳴",
  "妖力弾",
  "蛮龍の雷撃",
  "大砲",
  "毒の霧",
  "骨の咆哮",
  "天の羽衣",
  "桃の実爆弾",
  "疾風の蹴り",

  // Among Us batch all-target skills
  "緊急会議の招集",
  "カフェテリアの乱闘",
  "紫の毒霧",
  "冷気のブレス",
  "古参の号令",
  "みんなの薔薇の回復",
  "死体の偽装",
  "緊急タスクの号令",
  "政府軍の号令",
  "ヘリのミサイル",
  "トパット団の号令",
  "水道管の水流",
  "怪力の地響き",
  "北欧の吹雪",
  "冬の吹雪",
  "水夫の波",
  "老将の号令",
  "酒豪の火炎瓶",
  "熱いコーヒー",
  "貴族の号令",
  "戦車の全体突進",
  "巨漢の地響き",
  "巨女の地響き",
  "巨漢兵の地響き",
  "支部長の号令",
  "通信士の号令",
  "発明家の爆弾",
  "壁の号令",
  "北欧の雪嵐",
  // フォートナイト batch all-target skills
  "IOの包囲網",
  "オーダーの号令",
  "カード王の切り札",
  "ガソリンの火炎瓶",
  "クロームの侵食",
  "コロシアムの歓声",
  "サーカスの大砲",
  "ゼロポイントの封印",
  "ゼロポイントの欠片集め",
  "ゼロポイントの裂け目",
  "トゥーンの泡",
  "トゥーンブラスト",
  "メカのミサイル斉射",
  "レスラーの炎",
  "レーサーの排気炎",
  "不老の剣圧",
  "人形の行進",
  "伯爵夫人の夜会",
  "冥界の門",
  "剣士の砂嵐",
  "副官の号令",
  "吸血鬼の血の雨",
  "地下組織の号令",
  "夏の爆弾",
  "天文台の流星雨",
  "太った魚の水しぶき",
  "女主人のビジネス砲台",
  "女帝の炎嵐",
  "女王の吹雪",
  "宇宙飛行士の訓練",
  "屍の群れ",
  "岩の落石",
  "強盗団の金庫破り",
  "怪人の薬品爆発",
  "悪魔将軍の咆哮",
  "愛の矢の雨",
  "戦神の雄叫び",
  "放浪者の錆嵐",
  "料理人の鉄板焼き",
  "暴徒の暴動",
  "最初の号令",
  "氷河期の吹雪",
  "海神の大波",
  "海賊船の大砲",
  "炎の旋風",
  "無法地帯の爆発",
  "牢獄の炎嵐",
  "特異点の重力波",
  "犯罪王の金庫破り",
  "狂ったキノコの群れ",
  "猫のポンプポーズ",
  "王者の咆哮",
  "現実の書き換え",
  "用心棒の地響き",
  "番犬の咆哮",
  "発電所の放電",
  "百人隊の突撃",
  "砂漠の嵐",
  "神の雷嵐",
  "肉汁のスプラッシュ",
  "腐ったバーガーの臭気",
  "船長の宝箱",
  "芸術家の色彩爆発",
  "荒野の爆走",
  "貴公子のフレンジー",
  "轟音のライブ",
  "重戦士の衝撃波",
  "隕石の落下",
  "雪だるまの雪嵐",
  "雷の嵐",
  "音波のライブ",
  "騎士の号令",
  "髑髏猫の咆哮",
  "黄金の雨",
  // スマブラオリジナル batch all-target skills
  "フィンガーレーザー",
  "爆弾ばらまき",
  "ギガロアー",
  "オフウェーブ",
  "羽根のオフウェーブ",
  "亜空間爆弾",
  "ミサイル斉射",
  "影の増殖",
  "光の波動",
  "ダーズの波動",
  "黒の波動",
  "剣の雨",
  "頭突きの衝撃波",
  "咆哮の衝撃",
  "トゲの嵐",
  "旋風の剣舞",
  "レーザーの雨",
  "集団の突撃",
  "剣の波動",
  "ブーメランの嵐",
  "連射バズーカ",
  "巨体の地響き",
  "メタルプレス",
  "炎の波",
  "炎の輪",
  "氷の輪",
  "雷の輪",
  "分身の群れ",
  "爆走の炎",
  "爆弾の雨",
  "鎌の旋風",
  "地響きの雄叫び",
  "怨念の波",
  "羽根の嵐",
  "バケツの雨",
  "ビームの雨",
  "電撃の波",
  "連れ去りの風",
  "回転の斉射",
  "雷雲の嵐",
  "影の連斬",
  "大群の波",
  "殻のプレス",
  "粘液の波",
  "怒りの膨張",
  "反射の風",
  "落下の爆撃",
  "風の壁",
  "アーマンの砲撃",
  "アームの連打",
  "ミサイルの雨",
  "ブラスターの雨",
  "合金の連撃",
  "ブルーの旋風",
  "イエローの地響き",
  "グリーンの連携",
  // APEX batch all-target skills (all power <= 110).
  "全能の目",
  "空爆支援",
  "ジップライン突撃",
  "ディメンションリフト",
  "ローリングサンダー",
  "ノックスガスグレネード",
  "鏡の舞踏会",
  "インターセプター・パイロン",
  "ドローンEMP",
  "ブラックマーケットの強奪",
  "増幅バリケード・ラッシュ",
  "ブラックホール",
  "マザーロード",
  "ジェットダイブ",
  "エキシビット",
  "ダークヴェール",
  "テンペスト・バースト",
  "エナジーバリケード",
  "スティンガーボルト",
  "ニトロゲート・ラッシュ",
  "ヴォイド・オーブ",
  "ギフティ・ローディー",
  "APEXゲームの号令",
  "サルボ・コア",
  "ミリシアの斉射",
  "ネメシス・バースト",
  "シンジケートの制裁",
  "偽りの放送",
  "養護施設の号令",
  "父の遺した設計図",
  "研究者の観測",
  "重力の悪戯",
  "羽根の嵐",
  "スポンサーの宣伝",
  // クロノトリガー batch all-target skills.
  "レーザースピン",
  "ダイノテイル",
  "黒い風",
  "破滅の雨",
  "時空の波動",
  "謎の波動",
  "変幻の術",
  "正義の号令",
  "ビネガーの結界",
  "ハートの嵐",
  "真空の刃",
  "テレパシーの波動",
  "電撃の咆哮",
  "双子の旋風",
  "夢の回復歌",
  "便利道具の爆発",
  "緑の波動",
  "ピクルの咆哮",
  "スピードの波動",
  "ピンクの電磁波",
  "支配の電波",
  "でたらめな突撃",
  // 魔法少女ノ魔女裁判 batch all-target skills.
  "断罪の鎖",
  "魔女の抱擁",
  "眠りの小説",
  "絵の具の嵐",
  "舞台の喝采",
  "完璧な声真似",
  "過去の残像",
  "炎の壁",
  "探偵の推理",
  "令嬢の舞踏会",
  "コメントの嵐",
  "裁判の号令",
  "看守の鉄鎖",
// グランブルーファンタジー batch 全体技
  "ユエルの狐火の舞", "風の矢雨", "地獄の業火", "闇の鎌", "金の矢雨", "セブン・スターズ",
  "火の弾雨", "銀の狙撃", "フィーナの風の矢雨", "狙撃の雨", "風の斧", "イングヴェイの傭兵の銃撃",
  "イルザの狙撃の雨", "職人の銃撃", "風の槍雨", "ハーゼリーラの風の槍雨", "闇の弾雨", "巨漢の斧",
  "溶岩の業火", "ジンの風の槍雨", "阿吽の矢雨", "フェザーの矢雨", "クピタンの矢雨", "ボーマンの矢雨",
  "フライデーの弾雨", "パリスの矢雨", "マッコイの弾雨", "操舵士の銃撃", "老銃士の銃撃",
  // グランブルーファンタジー batch 全体回復 (単/全マーク用に全体攻撃と併せて登録)
  "レ・フィーエの聖なる光", "ウロボロスの輪", "アルルメイヤの星の加護", "聖なる祈り", "風の調べ", "ジャンヌダルクの聖なる祈り",
  "ペトラの風の加護", "竜の加護", "アンリエットの歌姫の調べ", "リルルの歌姫の調べ", "ザルハメリナの太陽の加護", "魔女の加護",
  "賢者の加護", "機械の加護", "世界樹の恵み", "従者の加護", "王の加護", "天司の加護",
  "マリア・テレサの賢者の加護", "水の調べ", "賢者の叡智", "セレフィラの光の加護", "フーちゃんの風の加護", "双騎士の守り",
  "三姉妹の調べ", "女神の加護", "主従の守り", "マキュラ・マリウスの水の加護", "コルルの光の加護", "勇者の守り",
  "シトリの光の加護", "ヘリヤの光の加護", "森の加護", "フロレンスの水の加護", "姉妹の守り", "スーテラの風",
  "マイシェラの祈り", "ネクターの恵み", "同期組の守り", "アイザックの叡智", "ティコの祈り", "ミランダの祈り",
  "エニュオの女神の加護", "風の星晶獣の加護", "精霊の加護", "エイレアの祈り", "エリカの祈り", "ジェシカの祈り",
  "アグロヴァル＆トーの主従の守り", "アリアの歌", "エリンの祈り", "サンドリヨンの祈り", "ヤイアの祈り", "ジャスミンの祈り",
  "カンターテの歌", "姉妹の祈り", "サビルバラの祈り", "師弟の祈り", "ボレミアの祈り", "ユーリの祈り",
  "ロベルティナの祈り", "サブリナの祈り", "光の星晶獣の加護", "スピナーの祈り", "四聖の加護", "クロエの祈り",
  "スイの祈り", "さとの祈り", "ミリンの祈り", "アミの祈り", "四象の加護", "ナーヴェの祈り",
  "ツクヨミの月の加護", "ジョイの祈り", "シュクラの祈り", "シェリーネの祈り", "ラヴィリタの祈り", "戦の加護",
  "師弟の加護", "スクルドの祈り", "ハウヘトの祈り", "ダリダラの祈り", "アマテラスの太陽の加護", "ルロウホロウの祈り",
  "コンスタンツィアの祈り", "アンジェの祈り", "星晶獣の加護", "フィルキスの祈り", "フェルルカの祈り", "マヌ＝ポヌマウの祈り",
  "シャオの祈り", "ノトスの風の星晶獣の加護", "ココピオの祈り", "アルバの祈り", "仲間の絆", "ジータの星の加護",
  "イオの祈り", "薔薇の加護", "商人の加護", "堕天司の加護",
  // シャドウバース batch 全体技
  "冥府への道", "竜化の爪", "血の宴", "操り人形の共鳴", "モーニングスターの輝き", "世界の静止",
  "粛清の光", "遺された言葉", "竜の子守歌", "錬金の爆発", "偽りの世界", "騎士団の咆哮",
  "発明家の奇策", "兎の跳躍", "盗賊の奇襲", "加速世界の崩壊", "贖罪の光", "哀しみの旋律",
  "妖狐の舞", "竜の一族の咆哮", "陽炎の斬撃", "吸血鬼の夜宴", "創造主の雷", "黒の人形の呪い",
  "月下の咆哮", "正しい流れの裁き", "竜巻の渦", "異端の力", "極楽の宴", "問題児の指導",
  "ステージの閃光", "呪いの図書館", "粛清の炎", "魔女の秘術", "マリーの騎士の号令", "魔力の奔流",
  "奈落の叫び", "次元の門", "メイドの連撃", "ケルベロスの顎",
  // シャドウバース batch 全体回復 (単/全マーク用に全体攻撃と併せて登録)
  "家族の歌", "姉への想い", "天使の加護",
  // SCP batch 全体技
  "視線の死角", "慟哭の疾走", "適応進化の咆哮", "至福の抱擁", "腐食の指", "施設の掌握",
  "仮面の支配", "精密化の歯車", "アイポッドの群れ", "耳の造形", "感染の拡散", "血の楽譜",
  "反ミームの忘却", "闇の顔", "異次元の扉", "店員の襲撃", "認識されない一撃", "提案群の真実",
  "七つの封印", "殺戮の嵐", "大地を枯らす足跡", "肝臓喰らいの誘惑", "沼の抱擁", "誰も気づかない悪戯",
  "不死身博士の奇策", "現実改変の訓練", "蝶の舞う奇襲", "機械仕掛けの罠", "主人公の不運", "1981年のテープ",
  "ポラロイドの窓", "レッド・ライト・ハンド", "異常のオークション", "デルタ司令部の策謀",
  // 北斗の拳＋キン肉マン batch all-target skills
  "北斗剛掌波", "無想陰殺", "ジャギの銃撃", "先代伝承者の威圧", "封印された拳の解放", "主家を支える誓い",
  "南斗孤鷲拳・飛燕流舞", "南斗水鳥拳・飛翔白麗", "血粧嘴", "南斗白鷺拳・烈脚空舞", "天翔十字鳳", "南斗最後の将の加護",
  "風の旅団の突撃", "朱の軍団の炎", "若草色の軍団の突撃", "雲の如き乱撃", "天才軍師の号令", "経絡秘孔の実験",
  "天狼の遠吠え", "金色の衝撃波", "紫の光の連撃", "魔闘気の奔流", "暗琉天破", "修羅を喰らう羅刹",
  "捨明王の乱撃", "ユダ軍の奇襲", "小男の奇策", "木人形狩りの罠", "自爆のダイナマイト", "北斗の軍のリーダーの号令",
  "花嫁の祈り", "帝都の圧政", "アインの追跡", "父の形見の歌", "愛の祈り", "親友への想い",
  "カイオウへの嘆願", "死の海の荒波", "ラオウの息子の咆哮", "ジュウケイの影", "暴徒集団Zの突撃", "南斗爆殺拳",
  "大地の背中", "風殺金剛拳", "ブーメランの刃", "ゲリラの奇襲", "監獄の拷問", "子供兵の突撃",
  "KINGの威圧", "KINGの略奪", "KINGの拷問", "泣き虫の号泣", "名も無き修羅の襲撃", "郡将の号令",
  "両眼を裂かれた者の怒り", "48の殺人技の乱舞", "カーフ・ブランディング", "ロビン・スペシャル", "ベアークローの乱撃", "ブロッケン・バスター",
  "キャメルクラッチ", "横綱の突進", "ウ・ラ・ラの突撃", "師匠の教え", "五つの角の乱舞", "メープルリーフの突進",
  "カナダコンビの連携", "空からの急降下", "立方体の圧殺", "便器の渦", "スパイスの爆発", "水晶の輝き",
  "謎のピラミッド", "王者の威厳", "ハワイ王者の連撃", "ナチスの鉄拳", "王の威厳", "王家の教え",
  "超人委員会の号令", "場外アナウンス", "先生の手当て", "四次元空間の渦", "バネの跳躍", "悪魔霊術・血しばり",
  "カーメンの包帯", "雲の隠れ身", "カセットの録音", "竜巻地獄", "砂地獄", "屑鉄の雨",
  "忍者の手裏剣乱舞", "宇宙地獄", "ワニの顎の乱舞", "地獄の九所封じ", "大魔王の威圧", "知性の神の策略",
  "技巧の神の罠", "業火のクソ力", "強力の神の拳", "飛翔の神の舞", "マンモスの突進", "師匠の十字架",
  "監獄の檻", "オメガハンドの握撃", "石柱の崩落", "万力の締め付け", "エンジンの爆走", "二輪の突撃",
  "鷹の急降下", "ビデオの早送り", "攪拌の渦", "100トンの重圧", "鼻の挟み撃ち", "豹の跳躍",
  "石の体当たり", "砲弾の乱射", "マスク狩り", "完璧超人の教え", "ネジの乱舞", "剣玉の連撃",
  "超人閻魔の裁き", "完幻の世界", "完肉バトルシップシンク", "北極の吹雪", "毒蛇の群れ", "完昇の光",
  "成長の爆発", "鉄鋲の乱射", "完掌の衝撃波", "水中の渦", "斑点の幻惑", "タイヤの切り裂き",
  "銀のダンベル", "蜃気楼の幻", "深淵の炎", "風の痛み", "正義の裁き", "大地の角",
  "星の輝き", "闇烏の羽ばたき", "アリステラの鉄腕", "氷上の惨殺", "海賊の略奪", "歯車の噛み合い",
  "天道虫の羽根", "鉄狼の牙", "星座の輝き", "月面のクレーター", "溶融の熱波", "刺青の呪い",
  "電圧の放電", "フライング・ニードロップ", "死のイリュージョン", "爆発の煙幕", "美しきエルボーの連打", "骨の投げつけ",
  "キン骨マンへの忠誠", "怪獣の雄叫び", "小さな怪獣の突進",
  // マクドナルド batch all-target skills
  "シェイクの波", "ハンバーガー強奪作戦", "市長の号令", "巡回パトロール", "ディップ・オ・マチック", "ポンポンの群れ",
  "S.S.フィレオフィッシュ号の砲撃", "月夜のジャズ", "ハンバーガーヘッドの突進", "コスチュームパレード", "6本腕の収集", "台本の丸呑み",
  "わんわんの遠吠え", "緑のモジャモジャの突撃", "シリー・シングアロング", "目玉ハンバーガーの群れ", "ハッピーセットの行進", "ポテトの山",
  "ストローの吸引", "M.C.キッズの冒険", "環境を守る突撃", "ツインテールの旋風", "ハムスターの丸呑み", "アートコレクションの展示",
  "ファッションの助言", "激励スピーチ", "クールな冒険", "夢追い人のステージ",
  "朝食の応援", "おばさんの看病",
  // GTA batch all-target skills
  "コロンビア・カルテルの罠", "ファミリーの号令", "爆発物の雨", "バイスシティの支配", "コカインの罠", "ヨットの砲撃",
  "爆薬の罠", "再開発の爆破", "サンアンドレアスの旅路", "クラックの煙幕", "グローブの号令", "裏切りの弾幕",
  "バリオスのドライブバイ", "三合会の采配", "リバティの嵐", "武器の密輸", "ロストの暴走", "ナイトクラブの乱闘",
  "狂気の爆発", "買収の圧力", "報復の爆破", "野心のステージ", "レオナイダの夕陽", "自由への脱走",
  "密輸ルートの罠", "ラスト・プレイ",
  // NARUTO batch all-target skills
  "蝶の舞", "土遁・土竜弾", "楔の大爆発", "血霧の斬撃", "チャクラの武器庫", "少名毘古那の黒棒",
  "月の守護", "殻の支配", "白楔の爪痕", "殻の巨体", "炭素の弾丸", "地割れの衝撃",
  "操具の乱舞", "秋道の守り", "毒の煙幕", "犬塚の遠吠え", "土遁・土流大河", "岩隠れの号令",
  "三尾の咆哮", "雷影の号令", "灼熱の斬撃", "初代水影の号令", "雷葬・雷鳴剣", "爆発の連撃",
  "長刀・縫針の乱舞", "兜割の粉砕", "雷の舞", "早蕨の舞", "大地の投げ", "双魔の攻",
  "猿の変化", "零尾の触手", "雪の国の支配", "悟の解放", "闇の九尾", "夕象",
  "溶岩の鎧", "蒸気の爆発", "紫陽花の雨",
  // モンスト batch all-target skills
  "背徳の拡散弾", "熾天使の号令", "楽園の守護", "ザドキエルの守護", "ヤクモの巫女の結界", "麒麟の咆哮",
  "マギアの純白", "アルスラーンの号令", "アビスの深淵", "バサラの傾奇", "マサムネの使命", "リンネの輪廻",
  "ニケの勝利", "メビウスの無限", "エボニー＆アイボリーの双銃", "ソロモンの号令", "モーセの十戒", "マナの希望",
  "箱の災い", "ノストラダムスの予言", "テンペストの嵐", "サタンの地獄", "ベルゼブブの蠅群", "アスモデウスの色欲",
  "レヴィアタンの渦潮", "モロクの業火", "アバドンの破壊", "ティアマトの潮", "閻魔の地獄", "武則天の女帝の威厳",
  "デビルズ・パンクの爆音", "スサノオの嵐", "イザナミの黄泉", "イザナギの天地開闢", "ビシャモンテンの宝塔", "ヤマトタケルの水駆ける力",
  "酒呑童子の鬼", "源義経の八艘飛び", "武蔵坊弁慶の怪力", "宮本武蔵の五輪書", "織田信長の天下布武", "豊臣秀吉の天下",
  "徳川家康の天下泰平", "真田幸村の六文銭", "上杉謙信の毘沙門天", "武田信玄の風林火山", "坂本龍馬の維新回天ドラゴンスピリット", "土方歳三の誠",
  "近藤勇の誠", "オーディンの全能", "トールの雷", "ヴァルキリーの戦乙女", "ジークフリートの竜殺し", "ベオウルフの怪物討ち",
  "アーサーの円卓", "ランスロットの湖", "ナポレオンの皇帝の号令", "カエサルのローマ", "アレキサンダーの世界征服", "ハンニバルのカルタゴ",
  "ロビンフッドの森", "ドン・キホーテの風車", "シンドバッドの船", "アポロンの太陽", "ゼウスの雷霆の嵐", "ポセイドンの海",
  "ハデスの冥界", "アレスの戦", "アヴァロンの理想郷", "ニライカナイの聖海", "シャンバラの桃源", "カルマの因果",
  "アカシャの記憶", "アルカディアの電影", "アポカリプスの終末", "エルドラドの黄金", "カタストロフィーの破滅", "エスカトロジーの終末",
  "ラグナロクの黄昏", "アルマゲドンの決戦", "阿修羅の紅蓮", "大黒天の豊穣", "帝釈天の叡智", "韋駄天の疾風",
  "ニルヴァーナの頽廃", "ドゥームの滅", "呂布の鬼神", "メメントモリの魂", "ハクアの白亜", "コンプレックスの迷宮",
  "パラドクスの矛盾", "叫喚の地獄", "ヴェインの貴公子", "スタバーンの星", "ディジェンの次元", "アンコルウの錨",
  "ペディオの踏み潰し", "カカゴセデクの檻", "ハナレコグニの離れ小島", "ハービセルの収穫", "ムラクシャの村", "ノクターンの夜",
  "モラルの道徳", "カルナの施し", "オルタナティブドラゴンの赤龍", "ビゼラーの獄狼", "クリムトの黄金", "ゲキリンの逆鱗",
  "鍾馗の鬼退治", "大典太光世の天下五剣", "バビロンの塔", "三途の川", "アグナムートの灼熱", "アグナムートXの灼熱",
  "ランスロットXの白竜", "シャルルマーニュのフランク", "チンギス・ハンの蒙古", "デッドラビッツの死", "織田信長Xの天下布武", "九龍貴人の九龍",
  "高杉晋作の奇兵隊", "永倉新八の誠", "アンダーワールド・トラベラーズの冥界", "水戸光圀の黄門", "盤古の天地開闢", "アルカの方舟",
  "Two for allの二人", "フビライ・ハンの元", "終末運命共同隊の終末", "エクスカリバーの聖剣",
  // パズドラ batch all-target skills
  "ティラノスの爆炎", "プレシオスの氷塊", "ブラキオスの大花", "プテラドスの太陽", "デスピナスの月光", "ヴァルキリーの戦乙女の翼",
  "フェンリルのお邪魔", "バハムートの竜王の咆哮", "イフリートの業火", "リヴァイアサンの深海", "ファフニールの黄金", "神龍の天の恵み",
  "ティアマットの混沌", "ギガンテスの大地", "ミネルヴァの戦いの炎", "ネプチューンの三叉", "ハーデスの冥府", "アレスの戦火",
  "ヘルメスの旅路", "アポロンの竪琴", "テテュスの潮", "アストレアの天秤", "ウラノスの星空", "フレイの夏",
  "トールの雷の槌", "ヤマタノオロチの大蛇", "スサノオの嵐の剣", "ウミサチヤマサチの海山", "イザナギの天地開闢の剣", "オオクニヌシの出雲",
  "ホルスの天空", "ラーの太陽", "アヌビスの冥界", "セトの砂漠", "ヌトの天蓋", "オシリスの豊穣",
  "シヴァの破壊", "インドラの守護", "ヴリトラの渦", "クリシュナの勇将", "ヴィシュヌの秩序", "ドゥルガーの十腕",
  "ミカエルの熾天", "ガブリエルの楽園", "ルシファーの背徳", "アモンの渦", "バアルの嵐", "堕ルシの深淵",
  "レイランの火", "カリンの水", "メイメイの大地", "サクヤの極光", "ハクの闇", "ヤマトタケルの武皇",
  "アンドロメダの蒼鎖", "ペルセウスの翠星", "パンドラの災い", "曹操の武王", "孫権の将軍", "劉備の英傑",
  "呂布の飛将", "夏侯惇の猛将", "甘寧の水兵", "馬超の錦龍", "真田幸村の六文銭の槍", "毛利元就の結束",
  "石田三成の義", "前田慶次の花", "直江兼続の義愛", "長宗我部元親の四国", "武田信玄の甲斐", "上杉謙信の越後",
  "伊達政宗の三日月の兜", "織田信長の天下布武の旗", "豊臣秀吉の千成瓢箪", "徳川家康の天下泰平の世", "ナポレオンの戦略", "カエサルの月桂冠",
  "アレキサンダーの世界征服の道", "ハンニバルの名将", "アンタレスの烈機星", "アルレシャの星", "ポルックスの奏翼", "カストルの影翼",
  "デネボラの煉杖", "レグルスの王星", "アルデバランの赤い目", "大威徳明王の水牛の角", "帝釈天の金剛杵", "金剛夜叉明王の金剛の鈴",
  "クー・フーリンの光", "ルーの太陽", "ギルガメッシュの財宝", "エンキドゥの友情", "マルドゥクの神王", "フレイドの龍炎",
  "トレントの賢人", "シャイターンの爆炎", "シルフの大地", "関銀屏の姫", "ゼウスの全能", "ヘラの神妃",
  "アテナの知恵", "サタンの魔王", "ベルゼブブの王", "メジェドラの闇", "ヘラクレスの十二の試練", "ワダツミの海神",
  "タケミナカタの力", "スルトの終末の炎", "スフィンクスの獅子", "ディアゴルドスの龍", "ソニア＝グランの龍", "ハヌマーンの白猿",
  "セラフィスの龍", "アグニの炎", "インディゴの龍", "レジェロンテの龍", "趙雲の子龍", "周瑜の赤壁",
  "張飛の長坂", "大天狗の神通力", "ガイノウトの龍", "リンシアの龍", "ヴォルスーンの龍", "スカーレットの龍",
  "ゼローグ∞の龍王", "ヘイムダルの角笛", "ヤマツミの峰", "タケミカヅチの武", "ヘパイストスの炎", "グラン＝リバースの龍",
  "エーギルの巨人", "デウス＝エクス＝マキナの神", "ヨルズの龍", "ゼウス・ディオスの神王", "ゼウス・ヴァルカンの神王", "ゼウス・マーキュリーの神王",
  "ヘラ・ウルズの神妃", "ヘラ・ソエルの神妃", "サンダルフォンの神", "ゼウス＆ヘラの神々", "オーディンの全能の槍", "メタトロンの審判の光",
  "ソニアの龍喚", "カーリーの女神", "風神の嵐", "雷神の太鼓", "アメノミナカヌシの御中主", "ヨグ＝ソトースの門",
  "ネイの龍喚", "コットンの龍喚", "イルムの陣", "ズオーの陣", "シェリアスの龍", "エスカマリの鋼星",
  "カエデの龍喚", "カンナの龍喚", "ティフォンの契士", "バルディンの契士", "ダンタリオンの魔", "パイモンの魔王",
  "アテンの神", "シェアトの鋼星", "ルーツの龍", "ジュリの龍喚", "エルゲヌビの星", "イデアルの龍",
  "スオウの龍", "キリの龍", "ターディスの龍", "リィの龍", "クーリアの龍", "リューネの龍契",
  "シルヴィの龍契", "サレーネの大魔女", "ヴェロアの大魔女", "ゼラの大魔女", "マドゥの大魔女", "リーチェの大魔女",
  "ヴィオーネの楽士", "ミオンの楽士", "ドラールの龍", "シャードラの龍", "トイトプスの龍", "フェリオの龍",
  // パズドラ後続バッチ#1 all-target skills
  "コシュまるナイトメア", "ブラッディエクスキューション", "ディアラの紅蓮", "魔獄の毒霧", "エナの壊滅", "全属性の試練",
  "ドットゼウスの神雷", "ドットヘラの冥府", "ハイテニックフィールド", "マシンヘラの鉄槌", "ストームパニッシャー", "暁光の星導",
  "干潮の龍覚印", "変転の龍覚印", "満潮の龍覚印",
  "ピエドラの龍", "ヘパイストスドラゴンの龍", "ノアドラゴンの龍", "ガイアドラゴンの龍", "ゼウスドラゴンの龍", "ヘラドラゴンの龍",
  // パズドラ batch all-target debuffs (power 0 support skills):
  // listed here so skillScopeMark returns 全 and the existing
  // モンスト useStatDown all-target branch handles them (the doc
  // leaves power-0 support skills off the rosters, but without
  // this their 敵全体 descriptions would resolve to single-target).
  "エキドナの威嚇", "ツクヨミのチェンジ",
  // 呪術廻戦 batch 2 all-target skills. 補助監督の指示 /
  // シン・陰流・簡易領域 are power-0 debuffs: listed here so
  // skillScopeMark returns 全 and the useStatDown all-target
  // branch handles them, like the パズドラ debuffs above.
  "傀儡操術の乱舞", "神風", "来訪瑞獣の群れ", "赤血操術・苅祓血", "箒の風",
  "真依の銃撃", "宇佐美の連撃", "メカ丸の大砲", "補助監督の指示", "シン・陰流・簡易領域",
  // 呪術廻戦 batch 3 all-target skills （八握剣・游雲 strike
  // the whole enemy side; 簡易領域 is 天元's ranged purge;
  // 同化の儀 / 薨星宮の結界 are all-ally heals — display only,
  // battle routing uses ALL_HEAL_SKILLS first).
  "八握剣", "游雲", "簡易領域", "同化の儀", "薨星宮の結界", "箒の乱舞", "再契象・ドローン", "余計なお世Wi-Fi", "領域展開・蓋棺鉄囲山", "領域展開・蕩蘊平線", "領域展開・朶頤光海", "旋律の増幅", "ぬいぐるみ軍団", "領域展開・坐殺博徒",
  // 呪術廻戦 design batch 3 all-target skills (roster #17-#32).
  "楽巌寺の重低音", "真奈美の呪霊", "ラルゥの突進", "縄の乱舞",
  "祢木の呪霊操り", "双子の縄", "双子の共鳴", "呪具の乱れ斬り",
  "時雨の特級呪具", "降霊の群れ", "過呪怨霊の咆哮", "花の領域",
  // 呪術廻戦 batch 4 all-target skills (roster #34-#40,
  // #43-#51; all damaging whole-party skills are power 110 or less).
  "呪霊の渦", "凍てつく氷嵐", "腐血の雨", "虹の鱗粉", "八十八の目",
  "凰輪の突撃", "炳の連携",
  // 呪術廻戦 batch 5 all-target skills (roster #52-#56, #59,
  // #60, #62-#70; all damaging whole-party skills are power
  // 110 or less).
  "直哉の高速連撃", "炳の老剣", "幻獣琥珀", "来栖の光", "天使の審判",
  "石流の爆発", "空の刃", "倭国大乱の軍勢", "黄櫨の目玉爆弾",
  "麗美の裏切り", "羽場の連撃", "大道の剣術",
  // 呪術廻戦 batch 6 all-target skills (roster #71, #73,
  // #75-#88; all damaging whole-party skills are power
  // 110 or less).
  "三代の河童相撲", "星の軌道", "羽生の空襲", "黒沐死の繁殖",
  "針千鈞の針山", "井口のダッシュ", "順平の毒", "灰原の特攻",
  "フルダテの連携",
  // 呪術廻戦 batch 7 all-target skills (roster #89-#91,
  // #93-#100; all damaging whole-party skills are power
  // 110 or less).
  "サキのヤンキー拳", "海斗の規律", "玉犬・渾の襲撃",
  "鵺の羽ばたき", "大蛇の毒牙", "満象の巨体", "貫牛の角",
  "虎葬の咆哮",
  // 幽遊白書 batch 1 all-target skills (all power 110).
  "霊丸・散弾銃", "次元刀", "華厳裂斬肢", "邪王炎殺拳",
  // 幽遊白書 batch 2 all-target skills (all power 110).
  "100%の筋肉", "霊光鏡反衝", "武態の乱刃", "聖光気",
  "牢獄爆弾", "武装闘気", "酔拳乱舞", "旋風烈破", "氷の剣",
  "狙撃手の乱射", "爆吐髑触葬", "闇アイテムの乱舞",
  "液体生物の群れ", "裏男の監獄",
  // 幽遊白書 batch 3 all-target skills (all power 110).
  "飢餓の妖気", "躯の断罪", "姉の鉄拳", "66兆の札束",
  "会場爆破", "言霊の封印", "影の束縛", "完全コピー",
  "心の声", "武獣装甲", "縮身の術", "整体の秘術", "霊界の鉄槌",
  // 幽遊白書 batch 4 all-target skills (all power 110 or less).
  "十六連ヨーヨー", "カマイタチ乱れ斬り", "火の海", "逃亡者の爪",
  "殺戮の雄叫び", "金太郎の突進", "百獣の牙", "分身妖獣",
  "氷龍の吐息", "六獄暗黒雷光波", "岩の雨", "ウイルスの霧",
  "クイズの罠", "胃袋の領域", "鬼の剛腕",
  // ドラゴンクエスト batch all-target skills.
  "マヌーサの輝き", "かえんの息吹", "ボウガン連射", "ちいさなかえん",
  "殻の反撃", "くらげの群れ", "ふしぎなおどり", "大地の轟き",
  "巨人の足踏み", "痛恨の連撃", "岩なだれ", "こごえるふぶき",
  "闇の雄叫び", "獣王の咆哮", "巨大な腕でなぎはらう", "かがやくいき",
  "冥府の縛鎖", "いてつくはどう", "左腕から闇の魔力をまきちらす",
  "はげしいほのお", "こごえる吹雪",
  "しゃくねつ", "おぞましいおたけび", "はげしい炎", "マダンテ",
  "おたけび", "マヒャド",
  // ドラゴンクエスト batch 2 all-target skills.
  "穴掘り奇襲", "メガンテ", "炎の息吹", "泥沼の手", "呪いの雄叫び",
  "旋風の嵐", "渦巻く潮流", "あくまのいたずら", "ルカナンの呪い",
  "小さな炎", "マグマの噴火", "吹雪の嵐",
  // ドラゴンクエスト batch 3 all-target skills.
  "リカントの遠吠え", "マタンゴの眠り胞子", "おおめだまのにらみ",
  "マーマンの誘う歌声", "シルバーデビルの銀の雷", "しにがみのきしの死の宣告",
  "スカルゴンの冷たい息", "アンクルホーンの魔力の嵐", "あくまのツボの壺の封印",
  "エビルタートルの大波", "シーゴーレムの海の怒り", "クイーンスライムの魅惑の微笑み",
  "デュランの暗黒斬り", "バラモスゾンビの死の吐息", "しんりゅうの天の裁き",
  "ラーミアの聖なる光",
  // ドラゴンクエスト batch 4 all-target skills.
  "スライムエンペラーの皇帝の号令", "スライムマデュラの結晶のきらめき", "ダークスライムの闇のうず",
  "ダークキングの王の威圧", "バアルゼブブの邪悪な羽音", "ドラゴンガイアの地響き",
  "ゴールデンゴーレムの金の閃光", "ゴールデントーテムの金の呪い", "ワイトキングの死の霧",
  "ドラゴンライダーの竜の咆哮", "ひとくいサーベルの魔剣斬り", "あばれザルの大暴れ",
  "デーモンキングの暗黒の波動", "マージマタンゴの幻の胞子", "キングマーマンの王の歌声",
  "ドラゴンゾンビの死の息",
  // ドラゴンクエスト batch 5 all-target skills.
  "メタルカイザーのカイザーキャノン", "スライムタワーの3匹の突撃", "ダークスライムナイトの暗黒の突撃",
  "ベビルの邪悪な踊り", "キラーデーモンの魔兵の咆哮", "ミニデーモンの声真似の歌",
  "スカルドンの氷結の息", "ドラゴンコープスの亡者の吐息", "タイタニスの巻角の咆哮",
  "コングの極楽鳥の呼び声", "キラーエイプの集団の雄叫び", "マントゴーアの炎と嵐の咆哮",
  "スライムダークの漆黒のシャワー", "マーマンダインのやすらぎの歌", "キラーマシン2の暴走の連撃",
  "ヘルクラッシャーの破壊の波動",
  // ドラゴンクエスト batch 6 all-target skills.
  "デスプリーストの冥府の祈り", "バルザックのベギラゴンの炎", "メタルカイザースライムの皇帝の波動",
  "キラーマシン3のミサイル連射", "コングヘッドの咆哮", "マッスルウータンの威嚇のポーズ",
  "スノーエイプの吹雪の雄叫び", "マンドリルの群れの奇声", "バブーンの砂煙の舞",
  "ヒババンゴの暴走", "グレイトマーマンの潮流の波動", "ザバンの暗流の渦",
  "キングミニデーモンのメラゾーマの炎", "ベビーゴイルの石化の眼差し", "ベビーデビルの悪魔の子守唄",
  "スモールデッドの亡者の霧",
  // ドラゴンクエスト batch 7 all-target skills.
  "ギガデーモンの結界の咆哮", "妖魔ゲモンの闇の神鳥の呼び声", "ジャミラスの火炎の息",
  "しにがみの死の踊り", "マミーの呪いの包帯", "メイジキメラの呪文の嵐",
  "ホークブリザードの凍える吹雪", "じごくのよろいの落雷の剣", "くさった死体の腐敗の息",
  "ドロルの謎の胞子", "ブラッドハンドの血の呼び声", "ドラキーマの夜の羽ばたき",
  "ガチャコッコの羽の嵐", "おおがらすの黒い羽根", "スターキメラの星屑の息",
  "じんめんじゅの根の絡みつき",
  // ドラゴンクエスト batch 8 all-target skills.
  "デスストーカーの殺気の咆哮", "シャドーの凍てつく息", "おばけキノコの胞子の舞",
  "デスフラッターの災いの鳴き声", "メガザルロックの大地の鳴動", "あくまのめだまの不思議な踊り",
  "スカルガルーのつめたい息", "まおうのつかいのメラゾーマの業火", "ハデスナイトの超こうねつガス",
  "デスホールの絶望の底", "あやしいかげの影の霧", "さまようたましいの迷いの霧",
  "メタルスコーピオンの鋼鉄のハサミ", "ミイラ男の憎しみの玉", "おおさそりの砂の嵐",
  "キングリザードの煉獄火炎",
  // ドラゴンクエスト batch 9 all-target skills.
  "ギガミュータントの氷の嵐", "マジックアーマーの魔力の波動", "ヒートギズモの灼熱の雲",
  "ワイバーンドッグの獰猛な咆哮", "くものきょじんの雲の鎌", "デーモンバウムの眠りの踊り",
  "スライムベホマズンの圧し潰し", "デビルロードのメガンテの火花", "魔女グレイツェルの誘惑の微笑み",
  "マネマネのまねっこの踊り", "ガーゴイルの鋭い翼", "フロストギズモの吹雪の渦",
  "ランプのまじんのつむじ風", "アームライオンの四本腕の咆哮", "デビルパピヨンの毒蛾の鱗粉",
  "うごくせきぞうの石像の足音",
  // ドラゴンクエスト batch 10 all-target skills.
  "なげきのきょじんの悲しみの雨", "ダースギズモの金の霧", "くもの大王の雲の嵐",
  "ホースデビルの悪魔の羽ばたき", "メッサーラのメラゾーマの炎", "バルバロッサのメラミの炎",
  "ミステリドールの呪いの文様", "どぐうせんしのザラキの呪い", "ドラゴスライムの竜の羽ばたき",
  "うごくひょうぞうの氷像の冷気",
  // ドラゴンクエスト batch 11 all-target skills.
  "ゴーレムのいわなだれ", "キラーパンサーの疾風の連撃", "アークデーモンのイオラの爆風",
  "ギガンテスの大地の怒り", "スライムナイトのスライムダッシュ", "バブルスライムの毒の泡",
  "まほうつかいのメラミ連弾", "キメラのかえんの息吹", "メタルハンターのハンターボルト",
  // 幻想水滸伝 batch 1 all-target skills.
  "天魁の号令", "秘伝のシチュー", "隠し里の風",
  "傭兵隊の突撃", "雷の紋章", "輝く盾の加護",
  // 幻想水滸伝 batch 2 all-target skills.
  "宿命の対決", "げんきの声援", "風の紋章の嵐", "反乱の号令",
  "赤騎士の突撃", "自由の舞踏", "遊び人の口説き文句", "カレカの計略",
  "新同盟軍の号令", "銃声の残響", "歴戦の剣閃", "第三軍の突撃",
  "ツーリバーの守り", "サーカスの喝采", "満月の咆哮", "竜騎士団の突撃",
  // 幻想水滸伝 batch 3 all-target skills.
  "占星の予言", "忍びの煙玉", "鎧騎兵の号令", "毒薔薇アントワネット",
  "ハイランドの咆哮", "青騎士の突撃", "クスクスの喝采", "カラヤの雄叫び",
  "ゼクセン騎士の号令", "第12部隊の突撃", "赦しの紋章", "ガイエン騎士の号令",
  "忍びの毒煙", "暁の紋章の光", "夕闇の守り", "女王騎士の喝采",
  // 幻想水滸伝 batch 4 all-target skills.
  "ブライトの咆哮", "破壊の残響", "ゾンビの行進", "幻影の召喚",
  "族長の号令", "悠久の魔法", "瞬間移動の嵐", "噂の調査",
  "女王騎士の突撃", "ファレナの号令", "若き女王の号令", "隠棲の策謀",
  "海賊女王の号令", "オベルの号令", "放浪の剣閃", "戦士の村の雄叫び",
  // 幻想水滸伝 batch 5 all-target skills.
  "黒騎士の追撃", "青い月の呪い", "影殺しの槍", "男の試練の剣閃",
  "隼の剣閃", "王女の号令", "ハルモニアの策謀", "司祭の祈り",
  "星々の裁き", "ファレナの計略", "女王騎士団の突撃", "太陽の審判",
  "沈黙の突撃", "赤竜の咆哮", "異界の軍勢", "解放軍の采配",
  // 幻想水滸伝 batch 6 all-target skills.
  "海軍の砲撃", "砂漠の剣閃", "共和国の号令", "守り手の火矢",
  "猪の紋章の突進", "セイカの采配", "ミューズ軍の号令", "逃亡者の銃声",
  "シルバーバーグの采配", "湖の城の号令", "密偵の奇襲", "カラヤの矢雨",
  "オベルの守り", "ロードレイクの守り", "ダハク号の砲撃", "遺跡の謎かけ",
  // 幻想水滸伝 batch 7 all-target skills.
  "モルモットの大行進", "六将軍の号令", "師匠の喝", "燃える鏡の閃光",
  "要塞の号令", "怒りの剣閃", "雷霆の剣閃", "第三軍の采配",
  "ミューズの号令", "市長代理の号令", "寝返りの号令", "ゼクセンの采配",
  "湖の城の守り", "クロウリー直伝の占い", "古代文字の謎かけ", "宝探しの罠",
  // 幻想水滸伝 batch 8 all-target skills.
  "フェイタス川の砲撃", "猛薬の暴走", "軍医の采配", "武術指南の号令",
  "老騎士団の突撃", "毒矢の雨", "神行の残像", "紋章連合の閃光",
  "いたずらの嵐", "大食漢の宴", "翼人の奇襲", "疾風の号令",
  "怒りの咆哮", "ラジオ体操の嵐", "からくり人形の行進", "火の海の実験",
  // 幻想水滸伝 batch 9 all-target skills.
  "エルフの矢の雨", "釣り人の投網", "蔵書の重み", "料理の香り",
  "従者の号令", "復興の号令", "黄昏の閃光", "暗殺者の罠",
  "ゴドウィンの威光", "太陽の威光", "南岳の進軍", "恩義の守り",
  "倉庫番の采配", "紋章砲の轟き", "拳闘士の連打", "豹の舞",
  // 幻想水滸伝 batch 10 all-target skills.
  "竜騎士の突撃", "子獅子の咆哮", "防具の采配", "巻き髪の旋風",
  "印鑑職人の細工", "古文書の重み", "獣紋の咆哮", "山岳兵団の進軍",
  "幽世の暗殺術", "隼の疾風", "雇い主の号令", "忍者の微笑み",
  "守備隊の号令", "紫の小袖の舞", "サーカスの火炎", "知識の講義",
  // 幽遊白書 batch 5 all-target skills (all power 110 or less).
  "地裂拳", "不干渉の号令", "黄泉破りの爪", "軟体くねり",
  "暗殺の罠", "打倒・軀の意気", "霊界の号令", "妹の共鳴",
  "和気藹々ムード", "兄の共鳴", "準優勝の意地", "千年の再戦",
  "金物臭い突進", "尊大な説法", "ウナギの尻尾",
  // 幽遊白書 batch 6 all-target skills (all power 110 or less).
  "解体の号令", "裏切りの寝返り", "雷禅への忠誠", "僧侶の読経",
  "鉄山の突進", "電光の体当たり", "三田村への恩義", "同門の絆",
  "操血瘤の解放", "轟炸拳", "三重殺奏", "王座への野望",
  "猫の威嚇", "戦闘妖液",
  // 幽遊白書 batch 7 all-target skills (all power 110 or less).
  "柘榴返し", "獄錠の粧", "霧隠れの連撃", "弟子たちへの信頼",
  "舞う分身の乱撃", "三重の残像", "一つ目の突進", "緑の酸の雨",
  "無痛の猛攻", "優勝候補の咆哮", "雷禅への想い", "光を奪う一撃",
  "卑劣な嘲笑",
  // 聖闘士星矢 batch 1 all-target skills (all power 110 or less).
  "ペガサス彗星拳",
  // 聖闘士星矢 batch 2 all-target skills (all power 110 or less).
  "廬山龍飛翔", "オーロラエクスキューション", "ネビュラストーム", "鳳凰幻魔拳",
  "ユニコーンの角", "ライオネットタックル", "鎌鼬の乱舞", "ビッグタックル",
  "ハイドラの牙", "流星拳", "サンダークロス", "フォトンインフェルノ", "ソウルバスター",
  // 聖闘士星矢 batch 3 all-target skills (all power 110 or less).
  "ブラックウィング", "鋼球の乱舞", "ソーサーの幻影", "ゴルゴンの盾",
  "巨犬の牙", "ヘラクレスの投げ技", "銀蝿の急襲", "黄金の矢",
  "デス・トリップ・セレナーデ", "光明真言", "蓮華の爆風", "毒蜘蛛の糸",
  "スターライトエクスティンクション", "教皇の威光", "金牛の突進",
  // 聖闘士星矢 batch 4 all-target skills (all power 110 or less).
  "アナザーディメンション", "ゴールデントライアングル", "積尸気", "ライトニングプラズマ",
  "天舞宝輪", "廬山亢龍覇", "アンタレス", "ジャンピングストーン", "ロイヤルデモンローズ",
  "炎の拳", "暗黒彗星拳", "暗黒龍飛翔", "暗黒星雲鎖", "黒鳥の凍てつく羽",
  // 聖闘士星矢 batch 5 all-target skills (all power 110 or less).
  "暗黒鳳翼天翔", "暗黒三連撃", "暗黒フェニックスの幻影", "黒死の連撃", "黒鳥の羽根",
  "暗黒龍の爪", "幻朧の洗脳", "大海嘯", "珊瑚の檻", "魔笛の旋律", "ゴッドブレス",
  "六聖獣の襲撃", "最愛の幻影", "クラーケンの触手", "マハローシニー", "グレイテストエクリプス",
  // 20世紀少年 batch all-target skills (damaging ones at power 110
  // or less; ウイルス散布 is ともだち's LR third skill at 150).
  "みんなへの呼びかけ", "氷の女王の号令", "修行僧の瞑想波", "税関の取り調べ",
  "政治犯救出の号令", "花形の咆哮", "カエルの合唱", "万博への招待",
  "巨大ロボットの進撃", "ウイルス散布",
  // 聖闘士星矢 batch 6 all-target skills (all power 110 or less).
  "眠りの霧", "死の波動", "冥府の調べ", "ワイバーンの翼撃",
  "ギャラクティカイリュージョン", "グリフォンの糸", "スウィートチョコレート",
  "バジリスクの毒霧", "ミノタウロスの咆哮", "アルラウネの花粉",
  "アケローンの渡し賃", "バルロンの審判書", "スフィンクスの魔笛",
  "ゴーレムの地響き", "豪腕の振り下ろし", "リュカオンの爪",
  // 聖闘士星矢 batch 7 all-target skills (all power 110 or less).
  "デッドリービートルの咆哮", "粘液の沼", "大地の踏み鳴らし", "死の香りの霧",
  "念動力の渦", "地底のうねり", "デュラハンの首投げ", "妖精の囁き",
  "石化の咆哮", "雑兵の意地の一撃", "ニーベルングの指輪", "オーディーンソード",
  "グレートアーデントプレッシャー", "ミョルニルハンマー", "ネイチャーユーニティ",
  "ウルフクルエルティクロウ",
  // 聖闘士星矢 batch 8 all-target skills (all power 110 or less).
  "タイガーの咆哮", "影の奇襲", "レクイエムの調べ",
  // ゼルダの伝説 batch 1 all-target skills (all power 110 or less).
  "砂嵐の舞", "ローリングアタック", "賢者の裁き", "羽ばたきの風",
  "種のばらまき", "レンタル品一斉投げ", "ロウラルの闇", "いたずらの笛",
  "ダイヤの刃", "トワイライトの侵食", "スカイウォード", "詩人の波動", "緊張の悲鳴",
  // ゼルダの伝説 batch 2 all-target skills (all power 110 or less;
  // the two heals are display only, like the GTA precedent —
  // battle routing uses ALL_HEAL_SKILLS first).
  "風のタクト", "コログの森の踊り", "魔物マスクの奇襲", "財宝投げ",
  "爆弾花の連射", "魂の秘石の光", "三日目の鐘", "小さくなる魔法",
  "ネールの愛", "季節の舞", "コキリの森の胞子", "幼生の大群", "不死の雄叫び",
  "かもめの歌声", "あたたかいスープ",
  // ゼルダの伝説 batch 3 all-target skills (all power 110 or less;
  // the heal is display only, like the batch 2 heals).
  "ルピー投げ", "墓場の亡霊", "テニスの稲妻", "火炎の渦",
  "砂嵐の咆哮", "魔眼の嵐", "甲冑の突進", "斧の薙ぎ払い",
  "魂の収穫", "デクの実連射", "岩の雨", "感電の嵐",
  "吹雪の帳", "灼熱の風", "大妖精の加護",
  // ゼルダの伝説 batch 4 all-target skills (all power 110 or less;
  // the heal is display only, like the batch 2 heals).
  "マグマの噴出", "水柱の渦", "極寒の嵐", "太鼓の響き",
  "ローリング突進", "影分身の連撃", "ワープの奇襲", "死の抱擁",
  "砂漠の呪い", "石の雨", "消化液の噴射", "影の落下",
  "スーパークッコの号令", "草原の疾走", "牛乳バーの癒し",
  // ゼルダの伝説 batch 5 all-target skills (all power 110 or less;
  // the heals are display only, like the batch 2 heals).
  "ねえねえ！の注意", "兄妹の鈴音", "体内の激流", "放電の渦",
  "卵の雨", "蜘蛛の巣の罠", "夜の大行進", "群れの襲撃",
  "商人の交渉術", "王の咆哮", "トルネードの舞",
  "ガーディアンの再起動", "月の落下", "遠吠えの衝撃波",
  "復活の泉の光", "バナナの落とし穴",
  // ゼルダの伝説 batch 6 all-target skills (all power 110 or less;
  // the heals are display only, like the batch 2 heals).
  "壁画の嵐", "憎悪の渦", "影の分身斬り", "幽霊船の呼び声",
  "ゾーラの癒しの水", "魔獣の咆哮", "怨念の嵐", "女神の祝福",
  "風の子の歌", "退魔の聖光", "ヤハハ！の奇襲", "砂漠の罠",
  "一斉突撃", "時の逆転", "新緑の加護", "古代の号令",
  // ゼルダの伝説 batch 7 all-target skills (all power 110 or less;
  // the heal is display only, like the batch 2 heals).
  "オルドンの誓い", "レジスタンスの号令", "天空のついばみ",
  "クロックタウンの鐘", "10秒の試練", "競馬場の疾走",
  "プルアパッドの閃光", "引退の旅立ち", "骨の蹴り",
  "試練のビーム", "突風の羽ばたき", "影の結界",
  "骨のブーメラン", "呪いの体当たり", "看病の手当て",
  // ゼルダの伝説 batch 8 all-target skills (all power 110 or less;
  // the two heals are display only, like the batch 7 heal).
  "黄金虫の大行進", "ペダル全開セール", "甲板の大掃除",
  "ニコの紙芝居", "空の民の祈り", "竜神の咆哮", "案山子の歌",
  "妖精の慈愛", "聖なる雷雨", "精霊の鉄槌", "木漏れ日の旋風",
  "エルディンの噴火", "タヌキダンス", "鎖の暴走", "復讐の航海",
  "山鳴りの地響き",
  // ゼルダの伝説 batch 9 all-target skills (all power 110 or less;
  // the two heals are display only, like the batch 8 heals).
  "イーガの残影", "虚像の召喚", "帆の追風",
  "巨人の行進", "悪夢の渦", "アグニムの分身",
  "将軍の地割れ", "時の影", "フクロウの導き",
  "時の砂の加護", "召喚の門", "黒の幻影",
  "竜騎士の咆哮", "召喚の指輪",
  // ゼルダの伝説 batch 10 all-target skills (all power 110 or less;
  // the two heals are display only, like the batch 9 heals).
  "かりもの大行進", "夢の子守歌", "コンパスの導き",
  "ゾーラの戦歌",
  "雪山の雄叫び", "砂塵の突進", "魔神の眼光",
  "卵への子守歌", "大地の歌の祈り", "時の逆行撃",
  "時の塔の号令", "隠遁の煙幕", "丸呑みの砂渦",
  "渦巻くアップ気流", "頑固な説教",
  // ゼルダの伝説 batch 11 all-target skills (all power 110 or less;
  // the four heals are display only, like the batch 10 heals).
  "コキリの森の罠", "月光のワルツ", "ロールゴールの玉転がし",
  "金の葉の舞", "ワンワン三匹の散歩", "太陽キノコの胞子",
  "ゾナウ文字の解読",
  "ロフトバードの急降下", "恋の矢", "水面の跳躍",
  "カエル合唱団の合唱", "尻尾の薙ぎ払い",
  "ミルクの恵み", "ハテノの収穫祭", "女神の教え", "占いの加護",
  // ゼルダの伝説 batch 12 all-target skills (all power 110 or less;
  // the two heals are display only, like the batch 11 heals).
  "双子の炎の輪", "双子の氷の嵐", "ゾーラの里の水流",
  "紫炎のブレス", "海賊の奇襲", "滝のリングくぐり",
  "ガロの炎の輪", "モーからの首飾り", "樽射撃の乱射",
  "夢幻の砂時計", "弓の一斉射撃", "金の狼の遠吠え",
  "鉄球の鎖薙ぎ", "雷雲の放電",
  "癒しの子守歌", "マンボウのマンボ",
  // ゼルダの伝説 batch 13 all-target skills (all power 110 or less;
  // the heal is display only, like the batch 12 heals).
  "迷いの森の調べ", "カモメの大群", "古代の解析光",
  "爆弾矢の雨", "分身バナナの術", "デスマウンテンの噴火",
  "手紙の嵐", "爆炎のブレス", "ボコブリンの投げ飛ばし",
  "電気ゼリーの放電", "ロックオンの連射", "爆弾投げの雨",
  "無数の目の睨み", "コッコの大群", "食べちゃいたい恋文",
  "王子の癒しの水",
  // ゼルダの伝説 batch 14 all-target skills (all power 110 or less;
  // the heal is display only, like the batch 13 heal).
  "デスマウンテンの噴石", "凍結ボムの雨", "嵐の歌",
  "沼地の号令", "癒しの沼の歌", "疾風の剣舞",
  "炎と砂の旋風", "ジャングルの呪縛", "沼の泡ブレス",
  "イカーナの進軍", "分身の舞踏", "火炎ブレスの薙ぎ",
  "旋風の翼", "コウモリの群れ", "毒胞子の拡散",
  "作曲家の残響",
  // ゼルダの伝説 batch 15 all-target skills (all power 110 or less;
  // the heals are display only, like the batch 14 heals).
  "分身の火球", "監視の連射", "影の手の群れ",
  "吹雪の壁", "月の遊び場", "種集めの歌",
  "森のざわめき", "花火の舞", "落ち葉の嵐",
  "棘の散布", "マップの光", "アップ気流の恵み",
  "スクラビルドの巨岩", "子守歌の風", "女神の守りの光",
  "引き寄せの鎖",
  // 葬送のフリーレン batch 1 all-target skills (all power 110 or less;
  // the heals are display only, like the batch 15 heals).
  "魔力弾の雨", "大地割り", "仲間の笑顔",
  "女神の加護", "震撃の踏み込み", "花畑の結界",
  "呪いの奔流", "魔力の触手", "魔族の軍勢",
  "花の鞭の嵐", "糸の結界網", "血の雨",
  "竜巻の壁", "凍てつく嵐", "花畑を出す魔法",
  // ゼルダの伝説 batch 16 all-target skills (all power 110 or less;
  // the heals are display only, like the batch 15 heals).
  "ポウ狩りの群れ", "焚き火の恵み", "謎の言葉",
  "右手の加護", "黄金虫の放流", "孫への特製スープ",
  "炎の炉の熱波", "シャカシャカダンス", "号外の嵐",
  "砂嵐の行進", "世界の綻び",
  "鉱石の吸引", "骸骨の咆哮", "子守歌の調べ",
  "洞窟の残響", "祈りの雨",
  // ゼルダの伝説 batch 17 all-target skills (all power 110 or less;
  // the heals are display only, like the batch 16 heals).
  "アップ気流の恵み", "リトの子守歌", "瘴気の津波", "守りの旋律",
  "魅惑のバナナ", "遺跡の知識", "亡霊王の号令", "竜巻ジャンプ",
  "大波の体当たり", "秘薬のスプレー", "落雷の嵐", "兜投げ",
  "勇気の灯火", "ロフトバードの突撃", "マロマートの宣伝", "蒸気の爆発", "爆弾花の散布",
  // ゼルダの伝説 batch 18 all-target skills (all power 110 or less).
  "大海のうねり", "旋回フック", "海賊団の掛け声",
  // 葬送のフリーレン batch 2 all-target skills (all power 110 or less;
  // the heal is display only, like the batch 1 heals).
  "雨の水弾", "氷結の檻", "大地の波動", "疾風の連撃",
  "岩石の弾幕", "翼の乱舞", "女神の癒し", "幻影の波",
  "花弁の嵐", "ゴーレムの突進", "黄金の魔弾", "人類の魔法",
  // 葬送のフリーレン batch 3 all-target skills (all power 110 or less).
  "黄金の贖い", "深層の暗示", "旋風の連打", "影の矢雨",
  "楽園の幻影", "鏡像の乱舞", "影の帳", "運命の束縛",
  "結界の波動", "血の旋風", "呪いの天幕", "拒絶の波動",
  "髪の嵐", "鉄壁の衝撃", "残影の乱舞", "念動の波",
  // 葬送のフリーレン batch 4 all-target skills (all power 110 or less).
  "三人の連携", "歴戦の雄叫び", "蝶の舞踏", "酒場の乱舞",
  "神技の嵐", "沈黙の波動", "大逆の魔弾", "毒見の笑顔",
  "占いの凶兆", "指揮の号令", "追跡の銀貨", "流浪の剣舞",
  "戦士ゴリラの雄叫び", "黄金郷の報告", "飽和の矢雨", "帝国の粛清",
  // 葬送のフリーレン batch 5 all-target skills (all power 110 or less).
  "鍛冶場の火花", "制圧の斉射", "瓦礫の質量攻撃", "足止めの陣",
  "村の静寂", "戦士の村の咆哮", "思い出の花束", "支配の波動",
  "玄武岩の壁", "稲妻の連弾", "叛乱の炎", "倉庫の圧殺",
  "灰の帳", "領民への号令", "三大騎士の突撃", "未来への一閃",
  // 葬送のフリーレン batch 6 all-target skills (all power 110 or less).
  "オルデンの突撃", "後継者の号令", "礼儀の波動", "もてなしの宴",
  "酔いどれの雄叫び", "銀鉱の波動", "峡谷の雄叫び", "宝剣奪還の号令",
  "伯爵家の号令", "視界を断つ霧", "旋風の乱舞", "いたずらの波動",
  "銘酒の調べ", "創世の裁き", "大戦の号令", "村襲いの旋風",
  // 葬送のフリーレン batch 7 all-target skills (all power 110 or less).
  "影の戦士の号令", "老師の号令", "懐かしい幻", "太陽の吐息",
  "火花の乱舞", "山道の奇襲", "荒くれの雄叫び", "荒くれの乱舞",
  "軽業の舞踏", "荒くれの投擲", "銅貨の号令", "商会の威光",
  "没落の波動", "品揃えの波動", "関所の号令", "海峡の波動",
  // 葬送のフリーレン batch 8 all-target skills (all power 110 or less).
  "偽物の壺", "収穫の恵み", "薬草の湯気", "昔話の語り",
  "パンの香り", "衛兵の号令", "酒場の喧騒", "荷車の突進",
  "村の結束", "祈りの鐘", "刈り込みの嵐",
  // ポケモン人間キャラ batch 1 all-target skills (all power 110 or less).
  "ハナダの波", "ニビの岩雪崩", "神話の調べ", "チャンピオンタイム",
  "アローラの光",
  // ポケモン人間キャラ batch 2 all-target skills (all power 110 or less).
  "ドラゴンアリーナの嵐", "エール団の声援", "ライバルの意地", "チャンピオンのバトル",
  "カシオペアの作戦", "ひでんスパイスの香り", "ホウエンの大冒険", "コンテストの華",
  "ガラルの大応援", "フリージング・スロープ", "キタカミの仮面", "抹茶の香り",
  "竜の軍団", "鋼の輝き", "太陽の鱗粉", "プラズマ団の支配",
  // ポケモン人間キャラ batch 3 all-target skills (all power 110 or less).
  "カロスのスポットライト", "ロイヤルマスクの挑戦", "ポケモン図鑑の記録", "デボンの石の雨",
  "水の芸術", "ロケット団の襲撃", "理想の調べ", "スカル団の乱入",
  "メガシンカの波動", "バウタウンの波", "格闘の型", "トップチャンピオンの号令",
  "ドラゴンの調べ", "地面の罠", "焼けた塔の怪談", "優等生の講義",
  // ポケモン人間キャラ batch 4 all-target skills (all power 110 or less).
  "なまけのあくび", "カロスの研究発表", "スパイクタウンのライブ", "お茶会のマジカルシャイン",
  "チャンプルの定食", "竜の穴の試練", "コガネのミルク", "キキョウの風",
  "虫取り少年の網", "忍びの毒霧", "タンバの格闘道場", "あくの美学",
  "未来予知の瞳", "ホウエンの竜巻", "シンオウの研究ノート", "ホウエンのフィールドワーク",
  // ポケモン人間キャラ batch 5 all-target skills (all power 110 or less).
  "イッシュの研究発表", "幼なじみの応援", "ミツルの決意", "流星の民の祈り",
  "チョウジの吹雪", "グレンタウンのクイズ", "クチバの電撃作戦", "タマムシの花の香り",
  "ヤマブキのサイコウェーブ", "セキチクの忍びの術", "セキエイの吹雪", "格闘王の修行",
  "フキヨセの追い風", "ライモンのスポットライト", "しまキングの試練", "ターフタウンの草原",
  // ポケモン人間キャラ batch 6 all-target skills (all power 110 or less).
  "ダイマックスの研究発表", "英雄の伝説", "四天王の呪い", "送り火山の祈り",
  "アローラの海", "ギンガ団の号令", "マスター道場の試練", "ハウの元気",
  "エーテル財団の追憶", "ホクラニの星空", "エンジンの炎", "仮面の向こう側",
  "フェアリーの調べ", "紳士のエスパー", "かわいいの追求", "ガラル粒子の野望",
  // ポケモン人間キャラ batch 7 all-target skills (all power 110 or less).
  "マクロコスモスの毒霧", "アドベンチャーツアー", "メレメレの大試練", "コニコシティの宝石店",
  "ポニ島の大試練", "サーシェスターの岩雪崩", "サーシェスターの吹雪", "コンゴウ団の結束",
  "シンジュ団の祈り", "アルタゾンの芸術", "イオノゾーンの配信", "パティスリーソープベリー",
  "魔法のメイクアップ", "MCオブRIPのラップバトル", "エリアゼロの時間機械", "エリアゼロの古代の力",
  // ポケモン人間キャラ batch 8 all-target skills (all power 110 or less).
  "フタバタウンの疾風", "カロスの栄光", "ダンスチームの競演", "ポケビジョンの輝き",
  "図鑑完成への道", "紅蓮の湿地の恵み", "ポルトマリネードの競り", "バトル学の講義",
  "エーテルハウスの怪談", "ハノ・グランドリゾートの風", "ポピーのおやつタイム", "タロのクイズ大会",
  "イチョウ商会の商談", "ヒスイのポケモン図鑑", "海の民の村の絵画", "バトルキャッスルの優雅",
  // ポケモン人間キャラ batch 9 all-target skills (all power 110 or less).
  "クノエシティのファッションショー", "ヒワマキシティの舞", "フエンタウンの湯けむり", "カナズミシティの授業",
  "クロガネシティの採掘", "ハクタイシティの森", "トバリシティの修行", "ナギサシティの灯り",
  "ヨスガシティのコンテスト", "キッサキシティの吹雪", "むしポケモンの行進", "大地の観察",
  "炎の情熱", "ミオシティの読書", "ワカバタウンの研究", "ホドモエシティの鉱山",
  // ポケモン人間キャラ batch 10 all-target skills (all power 110 or less).
  "ムロタウンの波乗り", "シダケタウンの発電所", "ルネシティの水柱", "災いの予兆",
  "氷の宮殿", "ハウオリシティの試練", "コニコニシティの料理", "純白の凍土",
  "黒曜の原野", "疾風のステップ", "コンゴウ団の悪戯", "峠クイーンの舞",
  "シノビの暗躍", "ギアステーションの発車", "古の神話", "歴史の授業",
  // ポケモン人間キャラ batch 11 + 女神転生・ペルソナ batch 1
  // all-target skills (all power 110 or less).
  "タイムの数学授業", "保健室の手当て", "甘いもの好きの秘密", "テラスタルの輝き",
  "裏番長の実力", "ライブハウスの熱狂", "大海原のうねり", "氷の映画スター",
  "ギャンブラーの勝負", "修行の型", "小説家の物語", "ライバルの闘志",
  "市長の威厳", "怪盗団の総攻撃", "稲羽の絆", "タナトスの呪縛",
  // 女神転生・ペルソナ batch 2 all-target skills (all power 105).
  "ゾロのマハガルーラ", "キャプテン・キッドのマハジオダイン", "カルメンのマハラギダイン",
  "ゴエモンのマハブフダイン", "ヨハンナのマハフレイ", "ネクロノミコンの呪いの波動",
  "ミラディの園芸の香り", "ロビンフッドのマハエイガオン", "ジライヤのマハガルーラ",
  "トモエのマハブフダイン", "コノハナサクヤヒメのマハラギダイン", "スクナヒコナのマハンマオン",
  "イオのマハガルーラ", "ヘルメスのマハラギダイン", "ペンテシレアのマハブフダイン",
  "ポリデュークスのマハジオダイン",
  // 女神転生・ペルソナ batch 3 all-target skills (all power 105).
  "パラディオンのマハンマオン", "カストールの大地の咆哮", "ルキアのマハガルーラ",
  "ネメシスのマハジオダイン", "アヌビスのマハエイガオン", "マガツイザナギのマハエイガオン",
  "ヒミコのマハンマオン", "タケミカヅチのマハジオダイン", "キントキドウジのマハブフダイン",
  "スラオシャのマハンマオン", "サンドリヨンのマハンマオン", "アザトースのマハエイガオン",
  "ミトラのマハラギダイン", "モートのマハエイガオン", "ツクヨミのマハエイガオン",
  "リリスのマハエイガオン",
  // 女神転生・ペルソナ batch 4 all-target skills (all power 105).
  "オシリスのマハエイガオン", "ゼウスのマハジオダイン", "スサノオのマハガルーラ",
  "アマテラスのマハンマオン", "ミミックのマハエイガオン", "ヘスティアのマハラギダイン",
  "マモンのマハエイガオン", "レヴィアタンのマハブフダイン", "ゴウトのマハジオダイン",
  "ヤタガラスのマハガルーラ", "アメノウズメのマハンマオン", "マソのマハブフダイン",
  "ニケのマハンマオン", "マイアのマハンマオン", "プシュケのマハンマオン",
  "ビシュヌのマハンマオン",
  // 女神転生・ペルソナ batch 5 all-target skills (all power 105).
  "アポロのマハンマオン", "エロスのマハンマオン", "ヴェスタのマハブフダイン",
  "ブレスのマハエイガオン", "アイゼンミョウオウのマハジオダイン", "ラダマンティスのマハエイガオン",
  "ネヴァンのマハガルーラ", "メタトロンのマハンマオン", "ヨシツネのマハジオダイン",
  "タナトスのマハエイガオン", "ルシファーのマハラギダイン", "メルカバーのマハンマオン",
  "アルテミスのマハブフダイン", "ピクシーのマハンマオン", "マサカドのマハガルーラ",
  "リバース・ヴォルカヌスのマハラギダイン",
  // メタファー：リファンタジオ batch 1 all-target skills (all power 105).
  "シーカーの閃光乱舞", "マジシャンの幻惑の粉", "ウォリアーの旋風大剣",
  "ナイトの毒槍乱舞", "シーフの幻影手裏剣", "マスクドダンサーの子守唄",
  "ベルセルクの恐怖の咆哮", "ブロウラーの灼熱連打", "ガンナーの電撃銃弾",
  "デストロイヤーの恐怖の号令", "死人使いの死者の行進", "アカデメイアの封印の書",
  "サマナーの氷結召喚", "参謀の麻痺の策", "代行者の呪いの号令",
  "サントレスの混乱の説教",
  // メタファー：リファンタジオ batch 2 all-target skills (all power 105).
  "聖女の死の呪い", "番犬の唸り声", "詐欺師の幻の言葉",
  "衛兵隊長の封印の号令", "宿の女主人の子守唄", "教皇の恐怖の説教",
  "剣術指南の幻惑の舞", "癒し手の鎮静の冷気", "異教の長の古の呪い",
  "僧兵隊長の威圧の号令", "美の候補者の幻の美貌", "享楽の候補者の燃える宴",
  "軍事独裁の候補者の毒の戦術", "工房の娘の冷却弾", "解体屋の衝撃爆破",
  "自由主義者の惑わせの演説",
  // 星のカービィ第1弾 all-target skills (all power 105).
  "大王の混乱ハンマー", "仮面の騎士の封印の衝撃波", "槍のワドルディの麻痺の槍投げ",
  "プププの住民のうとうとパラソル", "道化の魔法使いの呪いのブラックホール", "虚言の魔術師の幻のローア",
  "蜘蛛の魔法使いの恐怖の蜘蛛の巣", "フロラルドの女王の燃える美貌", "社長秘書の麻痺のハルトマン光線",
  "絵描きの少女の幻の絵画", "リップルスターの妖精の凍結の羽ばたき", "舌の長い相棒の呪いのダークレーザー",
  "新世界の仲間の恐怖のワープホール", "ビースト軍団の王の凍てつく咆哮", "空の暴れん坊の混乱の稲妻",
  "鏡の騎士の毒の鏡像斬り",
  // 星のカービィ第2弾 all-target skills (all power 105).
  "森の大樹の眠りのりんご", "白き翼の巨鳥の凍える突風", "盗賊団の団長の混乱の爆弾",
  "氷華の三魔官の凍てつく氷結", "業火の三魔官の燃える業火", "雷牙の三魔官の麻痺の雷",
  "魔神官の呪いの儀式", "破神の呪いの波動", "極楽の夢見鳥の幻の鱗粉",
  "銀河最強の戦士の封印の衝撃波", "冥蝶の騎士の毒の鱗粉", "ダークマターの親玉の恐怖の眼差し",
  "堕ちた天使の恐怖の笑顔", "暗黒物質の麻痺の暗黒弾", "七つの力の化身の混乱の変身",
  "悪夢の魔法使いの幻の悪夢",
  // マリオ第1弾 all-target skills (all power 105).
  "サラサランドの姫の花の眠り", "星の見守り人の星の封印", "キノピオのアイドルの混乱のダンス",
  "クッパの息子のマジックブラシの炎", "クッパの側近の魔法使いの呪いの魔法", "最初の敵の毒の胞子",
  "クッパ軍団の兵士の麻痺のコウラ", "土管の食虫植物の混乱の花粉", "照れ屋のお化けの恐怖の笑い声",
  "テレサたちの王の王の呪い", "仮面のシャイガイの幻の仮面", "雲を操るカメの麻痺のパイポ",
  "ハンマーを投げる双子の凍えるハンマー", "砦のボスの恐怖の突進", "クッパ軍のくノ一の幻の分身",
  "タマゴを吐くピンクの恐竜の凍えるタマゴ",
  // マリオ第2弾 all-target skills (all power 105).
  "ルイージのライバルのいたずらの罠", "ドンキーコングの相棒の恐怖のバレル", "キノピオ探検隊の隊長の幻のライト",
  "ニュードンクシティの市長の眠りの歌声", "爆発する爆弾兵の爆発の火花", "トゲ付きの赤甲羅の麻痺のトゲ",
  "弾丸の敵の凍える弾丸", "巨大な食虫植物の毒の花粉", "しつこいイカのインクの封印",
  "鎖につながれた犬の恐怖の噛みつき", "石のお化けの呪いの落下", "硬い甲羅のカメの混乱の甲羅",
  "水中の魚の麻痺の跳ね", "花のイモムシの幻の花粉", "ブロックを投げるメットの凍えるブロック",
  "穴掘りのモグラの呪いの石つぶて",
  // モンスターハンター第1弾 all-target skills (all power 105).
  "火竜の王の爆炎ブレス", "雌火竜の女王の毒ブレス", "轟竜の咆哮",
  "雷狼竜の雷撃", "迅竜の隠密奇襲", "海竜の帯電",
  "恐暴竜の龍属性ブレス", "砕竜の粘菌爆発", "黒蝕竜の狂竜ウイルス",
  "千刃竜の刃鱗の嵐", "斬竜の爆発尾撃", "泡狐竜の眠りの泡",
  "嵐龍の幻の嵐", "鋼龍の凍てつく竜巻", "炎王龍の爆塵の封印",
  "幻獣の雷霆",
  // モンスターハンター第2弾 all-target skills (all power 105).
  "滅尽龍の滅尽の棘雨", "黒龍の黒炎ブレス", "煌黒龍の氷の審判",
  "金獅子の雷光咆哮", "角竜の砂漠の咆哮", "怪鳥の耳をつんざく鳴き声",
  "毒怪鳥の毒の閃光", "奇怪竜の帯電の霧", "岩竜の岩の封圧",
  "鎧竜の灼熱の熱線", "霞龍の眠りの霧", "炎妃龍の陽炎の舞",
  "天廻龍の狂竜の鱗粉", "天彗龍の彗星の衝撃", "怨虎竜の鬼火の爆裂",
  "爵銀龍の精気吸収",
  // ウィッチャー第1弾 all-target skills (all power 105).
  "白狼の狼の遠吠え", "燕の古き血脈の閃き", "紫の魔女のライラックの呪い",
  "丘の魔女の燃える薬瓶", "狼の師匠の印の封印", "毒舌の狼の痺れる罵倒",
  "傷跡の狼の北風の爆弾", "吟遊詩人の惑わしの歌声", "高等吸血鬼の眠りの眼差し",
  "王殺しの蛇の毒霧", "赤い鳶の痺れる矢の雨", "フクロウの魔女の幻の羽ばたき",
  "白炎の皇帝の恐怖の白炎", "マハカムのドワーフの酔いどれの罵声", "カロネッタの子守唄",
  "裏切りの魔術師の毒の実験",
  // まめきちまめこ all-target skills (the heal is display only).
  "ペット自慢", "おもちゃの雨", "のんびり毛づくろい", "水筒シャワー",
  // GTA batch all-target heals (display only: battle routing uses ALL_HEAL_SKILLS first,
  // so this does not change combat; MCD precedent: "朝食の応援" / "おばさんの看病")
  "ヒッピーの癒し", "ヨガの癒し",
  // グラブル後続バッチ#1 all-target skills
  "始原の咆哮", "大いなる破局", "混沌の再来", "カースドステークス", "帝国の断罪", "伐雷", "嵐の舞",
  "ハドロンスフィア", "アトミック・サラウンド", "ヴェゼルフォール", "紫電散華", "パンテラ", "メガロス・ウェントス", "アップヒーバル",
  // シャドウバース後続バッチ#1 all-target skills
  "イグニスドラゴンの咆哮", "月下の葬送", "勝利の剣舞", "策士の帳", "スケルトンレイダーの行進", "ジェネシスの裁き",
  "武装ドラゴンの突撃", "マスカレードゴースト", "レヴィオンの突撃", "地獄の三つ首牙", "人形の輪舞", "妖精の舞踏会",
  "寄生の刃", "マナリアの炎",
  // SCP後続バッチ#1 all-target skills
  "夜闇の子らの咆哮", "観客の暴動", "文明再建の号令", "110-モントークの苦痛", "星の目の願い", "絵文字の罠",
  "Y-909の霧", "十一日の帝国", "繰り返すなかれ", "O5への介入", "犬教授の説得", "パラ脅威の殲滅",
  "五の福音", "炎の剣の審判",
  // ピクミン後続バッチ#1 all-target skills
  "噴火の火炎", "凍てつく羽ばたき", "ハリの嵐", "巨ガエルの跳躍", "掃除機の吸引", "催眠ガスのダンス", "星核の鞭",
  "頭頂の口の吸引", "泥の吐き出し", "ウロコの散弾", "感電の綿嵐", "ドレイク号の試運転", "オタカラの値踏み",
  "トレジャーハントの罠", "長男の号令",
  // 超サイヤ人孫悟空's 元気玉 (player spec 2026-12-09):
  // a ranged blast over the whole enemy side.
  "元気玉",
  // テイルズ follow-up batch all-target skills.
  "テトラスペル",
  "死霊の波動",
  "クレイジィコメット",
  // クザン's 氷河時代 (player spec 2026-12-09): a ranged
  // blast over the whole enemy side.
  "氷河時代",
  // ギア5ルフィ's ゴムゴムの雷 (player spec 2026-12-09):
  // a ranged blast over the whole enemy side.
  "ゴムゴムの雷",
  // マクドナルド後続バッチ#1 all-target skills
  "麦わら帽子の旋風", "郵便物の山", "リズムの行進", "号令の一斉射撃", "赤いヘルメットの突撃", "ロックの嵐",
  "ラケットの旋風", "オーストラリアの風", "荒野の決闘", "海の泡の波", "4つの目の睨み",
  // シャドウバース後続バッチ#2 all-target skills
  "守護神の裁き", "ドロシーの次元渦", "氷結の竜息", "コンビクターの審判", "ブロッサムウルフの咆哮", "秩序のタイタンの裁き",
  "ポータルの扉", "月影の太刀", "学園長の策謀", "新入生のきらめき", "竜を生む魔法", "土の秘術の結界",
  "特撮ヒーローの突撃", "国語教師の教鞭",
  // シャドウバース後続バッチ#3 all-target skills
  "死の鎌の旋風", "混沌の天使の翼", "狂騒のデスボイス", "ジェントルマンの教え", "ジェネシスの号令",
  "栄光の突撃", "ヴィランの美学", "灼熱の烈火", "黄金の略奪", "双神の影", "過激派の咆哮",
  "機械仕掛けの反乱", "クリスタルウィッチの結界", "体力勝負の突撃", "小鬼の群れ",
  // シャドウバース後続バッチ#4 all-target skills
  "セブンシャドウズの加護", "分析と計算の罠", "堕天司の囁き", "機械の心の共鳴", "母性の包み込み",
  "交換チケットの呪い", "アナテマの鎮魂歌", "傍死の鎮魂歌", "紅き血の女王の宴", "永遠の花嫁の嘆き",
  "巨大な竜の咆哮", "勇壮の堕天使の翼", "金貨の舞", "咎人の紫煙", "10点パンチ",
  // シャドウバース後続バッチ#5 all-target skills
  "六竜の疾風", "出航の咆哮", "聖教会の加護", "金色の竜息", "迷歌の謎解き",
  "地害の三悪の罠", "アズヴォルトの囚歌", "真理の継承の証明", "再生の門", "永劫の決闘",
  "闇の王子の黙示", "魔将軍の行進", "聖獣の祝福", "ワンダーランドの夢", "常在戦場の突撃",
  // 岳羽ゆかり (fixed SP, player spec 2026-12-09) all-target heal
  "アムリタシャワー",
  // シャドウバース後続バッチ#6 all-target skills
  "九尾の妖火", "血盟の咆哮", "五行の結界", "ノヴァの竜息", "聖夜の祝福",
  "大狼の遠吠え", "万緑の旋風", "安息の試練", "愛絶の誘惑", "沈黙の平等",
  "狩人の追撃", "白銀の号令", "堕天の黒炎", "月光の咆哮", "森の女王の加護",
  // シャドウバース後続バッチ#7 all-target skills
  "恋人の誘惑", "飢餓の波動", "竜炎の咆哮", "唯我の波動", "不殺の旋風",
  "簒奪の行進", "真実の幻影", "空の号令", "大天使の光", "暁の光",
  "古の旋風", "人形の舞踏", "悪魔の炎", "神託の光", "疾風の突撃",
  // シャドウバース後続バッチ#8＋グラブル後続補充バッチ all-target skills
  "公爵の号令", "凍結の嵐", "自傷の波動", "深淵の呼び声", "ジャッジメント・スフィア",
  "森羅万象", "灼熱の舞", "遅延の弾丸", "虹の彼方に", "ブレイドロアー",
  "トライバルソード", "ハミングゲイル", "聖光の矢",
  // グラブルSR枠バッチ all-target skills
  "スリル・センセーション", "ストロングアームII", "リーリエ・ライツ", "ティアーズ・フリック",
  "アニマルパワー", "旋風の調べ", "スプラッシュアサルト", "オールスマッシュ",
  "ウィンドスウェル", "潮流の槍", "グランツファウスト", "アーマーマイニング", "岩砕旋風",
  // グラブルSR枠バッチ all-target skills
  "スリル・センセーション", "ストロングアームII", "リーリエ・ライツ", "ティアーズ・フリック",
  "アニマルパワー", "旋風の調べ", "スプラッシュアサルト", "オールスマッシュ",
  "ウィンドスウェル", "潮流の槍", "グランツファウスト", "アーマーマイニング", "岩砕旋風",
  // SV11バッチ all-target skills
  "一挙両得", "シャープレイ", "双弓の乱れ撃ち", "スヴェルII",
  "ヴィージの風翼", "宝剣乱舞", "メガロヴォルテクス", "ヘルジェネレート",
  "しゃくねつのソウル", "ハロウィンのいたずら", "紫の魔法", "吸血コウモリ",
  "縫い目の乱打", "ジャックの炎",
  // SV12バッチ all-target skills
  "フレイムスコーピオン", "状況整理", "ジュエルリゾートの罠", "ご奉仕！",
  "ヒートブリッツII", "ヴィントシュトース", "エンハンスダイスII", "ワンダラーソング",
  "守り人の加護", "デュアルスタンス", "偃月乱舞", "ペネトレイター",
  "パンタ･レイ", "ロックフォーゲル", "ラウドプレッシャー",

  // 山岸風花 (fixed SP, player spec 2026-12-09) all-target support skills
  "オラクル", "アナライズ",
  // 桐条美鶴 (fixed SP, player spec 2026-12-09) all-target skills
  "テンタラフー",
  // アイギス (fixed SP, player spec 2026-12-09)
  // all-target skills: ミサイル barrages the whole foe
  // side from afar （遠・全体）.
  "ミサイル",
  // スンスン (fixed SP, player spec 2026-12-09)
  // all-target skills: とてと taps the whole foe side
  // from afar （遠・全体）.
  "とてと",
  // コロマル (Persona 3) all-target skills
  "ケルベロスのマハエイガオン",
  // コロマル (fixed SP, player spec 2026-12-09) all-target skills
  "ランダマイザ",
  // 天田乾 (fixed SP, player spec 2026-12-09) all-ally
  // heal (display only: battle routing uses
  // ALL_HEAL_SKILLS first).
  "メディアラハン",
  // 荒垣真次郎 (fixed SP, player spec 2026-12-09) all-target skills
  "ブラッディチャージ",
  // ナミ (player spec 2026-12-09) all-target skills
  "サンダーボルト＝テンポ",
  // ウソップ / チョッパー / エネル / サカズキ
  // (player spec 2026-12-10) all-target skills.
  "緑星・ドクロ爆発草", "怪物強化（モンスターポイント）",
  "万雷（ママラガン）", "流星火山", "大炎戒・炎帝", "八尺瓊勾玉",
  // ガイモン / ベヒーモス (player spec 2026-12-10)
  // all-target skills: the rare beasts charge
  // together, and a meteor falls on the whole side.
  "珍獣たちの援護", "メテオ",
  // 志摩リン / フローラ / 鴨志田卓 (player spec
  // 2026-12-10) all-target skills.
  "焚き火", "イオナズン", "ここにいる全員退学にしてやる",
  // カモシダーマン (player spec 2026-12-10)
  // all-target skills: a close-range shockwave over
  // the whole foe side, and a party-wide speed buff
  // (its resolution branch runs in battle.tsx).
  "ヒーローソニック", "マハスクカジャ",
  // マリア（メタファー）の優しい励まし (fixed SP,
  // player spec 2026-12-10): a party-wide support
  // skill, so it carries the 全 scope mark too.
  "優しい励まし",
  // ヤルダバオト (fixed LR, player spec
  // 2026-12-10) all-target skills: his second
  // skill and the 宣告の鐘 regalia sweep the
  // whole foe side.
  "支配の光線（レイズ・オブ・コントロール）", "宣告の鐘（ベル・オブ・デクラレーション）",
  // ハリー・ポッター's エクスペクト・パトローナム
  // (player spec 2026-12-10) sweeps the whole foe
  // side.
  "エクスペクト・パトローナム",
  "マンドレイクの叫び",
  "降衆天華",
  // 勇者イレブン's 覇王斬 (player spec 2026-12-10):
  // a close-range slash over the whole foe side (not
  // in RANGED_SKILL_NAMES — it stays 近）.
  "覇王斬",
  // ゾロ's 虎狩り and ロビン's 十二輪咲き (player spec
  // 2026-12-09): close-range slashes over the whole foe
  // side.
  "虎狩り", "十二輪咲き",
  // ヒロアカ バッチ#3＋SCP後続 (14 skills): MHA 11枚＋SCP3 5枚の全体技。
  "予知の眼差し",
  "脂肪の吸着",
  "ブリンダータッチ",
  "ヴァストハイブリッド",
  "凝血の麻痺",
  "再構築の棘",
  "サッドマンズパレード",
  "剛躯の突進",
  "ビー玉の解放",
  "ジャバウォックの出来事",
  "カッシーニの儀式",
  "フェアリーの反乱",
  "夜明けの融合",
  "ワームホールの配送",
  // SCP後続バッチ#1 (16 skills): SCP4 16枚の全体技。
  "血塗れの文書",
  "始まりの小道",
  "機密の紙束",
  "口の目",
  "宇宙背景の模様",
  "叙事の改変",
  "セイカーの出撃",
  "逃げるレストラン",
  "異常品の取引",
  "灰色のスーツ",
  "サーベルの一閃",
  "演劇の幕開け",
  "反ミームの帳",
  "クロネッカーの計略",
  "仮面の裏側",
  "契約の砂時計",
  // ピクミン後続バッチ#3（16件）
  "回転急降下", "氷塊の落下", "焼き畑の炎", "緑の胞子の舞", "図鑑の記録", "自説の押しつけ", "スタイリストの閃き", "地学部の星図", "ひなたぼっこの昼寝", "毒舌のスクープ", "洞窟の落盤", "熱気のヘルメット", "新惑星ツアーの行程", "登録者募集の配信", "仕事をしていない団長", "宇宙警察の保護",
  // ピクミン後続バッチ#4（16件）
  "珍しい花の開花", "生態の記録", "倫理の授業", "シザイの山", "過去の文化の音楽", "星の歴史の輝き", "絶対音感の歌声", "地質の講義", "真理の予言", "えがおの配達", "晴れの日の願い", "数字の取れない番組", "家づくりのダンドリ", "粘着カビの再生", "電撃の放出", "氷の爆発",
  // 東京喰種バッチ#1（8件）
  "赫子の薙ぎ払い", "あんていくの守護", "先輩の怒声", "美食の品定め", "魅惑の微笑み", "親友の叫び", "ドウジマの連撃", "クインケの蒐集",
  // 東京喰種バッチ#2（9件）
  "甲赫の花弁盾", "母の花弁舞", "黒狗の追跡", "猿の群れの奇襲", "ヘルタースケルターの誘い", "ノーフェイスの仮面", "半赫者の装甲薙ぎ", "オウルの羽撃", "フエグチの連撃",
  // 東京喰種バッチ#3（10件）
  "アラタの鎧壁", "サソリの乱れ投げ", "梟の羽の嵐", "炎の尾赫薙ぎ", "無数の口の乱舞", "ナルカミの追尾雷撃", "羽赫の結晶乱射", "双子の黒い連撃", "双子の白い連撃", "対策II課の包囲網",

  // じゅうそうびポーキー: とても臭いガス (遠・全体).
  "とても臭いガス",

  // 日向ヒナタ's 守護八卦六十四掌 (fixed SR, player spec
  // 2026-12-16) sweeps the whole foe side.
  "守護八卦六十四掌",
  // ふんか / ばくおんぱ sweep the whole foe side for every user
  // (their descriptions say 敵全体; they were missing here, so
  // they landed on one target only).
  "ふんか", "ばくおんぱ",
  // 環古達's 鎮魂の祈り (fixed SP, player spec
  // 2026-12-10) mends the whole ally side.
  "鎮魂の祈り",
  // ヤクモ（巫女姫霊装）'s 霊妙なる祈り (player spec
  // 2026-12-13) mends the whole ally side (display
  // only; battle routing uses ALL_HEAL_SKILLS first).
  "霊妙なる祈り",
  "大荒神の轟雷",
  // バッチ22 all-target skills (2026-12-11). 妖精族の癒し /
  // 暁の回復手配 are all-ally heals (display only; battle
  // routing uses ALL_HEAL_SKILLS first).
  "ウォールの圧殺", "煉獄の炎", "スターの衝撃波", "妖精の悪戯",
  "裁きの落雷", "妖精族の癒し", "岩盤砕き", "天使の旋風",
  "津波の裁き", "神の閃光", "昼の太陽", "仔猫の咆哮",
  "兄貴の咆哮", "クリスタルの光", "暁の回復手配", "決めポーズの輝き",
  "大地の雄叫び", "海賊の砲撃",
  // バッチ24 all-target skills (2026-12-11). 仙法・寒病鬼差 /
  // 少女の決意 / 乾坤の陣 are all-ally heals; 安神秘法 /
  // 景元の采配 are whole-side supports.
  "ぽんぽん爆弾", "陽華の花", "氷潮の渦", "天街巡遊", "仙法・寒病鬼差",
  "安神秘法", "地心", "断流・斬", "靖妖儺舞", "奥義・夢想真説",
  "神里流・霜滅", "炎槍・炎滅の槍", "少女の決意", "蒼龍濯世",
  "勝利の哨戒", "重力の渦", "アカウントバン", "彼岸葬送",
  "景元の采配", "窮観陣", "乾坤の陣",
  // バッチ25 all-target skills (2026-12-11). 龍女の吐息 /
  // 豊穣の結界 / 厄除けの符 / 道場の応援 are all-ally heals;
  // 伊藤の咆哮 / 京子の声援 are whole-side supports.
  "剣陣・六合", "龍女の吐息", "豊穣の結界", "龍尊の咆哮",
  "霜の剣気", "債務処理", "厄除けの符", "薔薇の雨",
  "残夢の斬撃", "チップの雨", "金髪の威圧", "伊藤の咆哮",
  "紅羽の突撃", "谷川の援護", "道場の応援", "京子の声援",
  "智司の威圧", "相良の咆哮", "中野の奇襲", "高崎の乱打",
  // バッチ27 all-target skills (2026-12-11). セラフィムの盾 is
  // an all-ally heal; 金属化の甲殻 / 防御モード / 挑発の演説 /
  // アベンジャーズ・アッセンブル / ワカンダの咆哮 are supports.
  "金属化の甲殻", "怒号の突進", "魔術師の花火",
  "盗品のばらまき", "暴れ回る", "粘液スプラッシュ",
  "防御モード", "六つの鬼火", "ブロンズオーブ",
  "挑発の演説", "ウェブシューター", "ユニビーム",
  "アベンジャーズ・アッセンブル", "地面砕き",
  "ホークアイの矢雨", "セラフィムの盾", "ワカンダの咆哮",
  "蟻の大群", "羽音の攪乱",
  // ピッコロ all-target skill (2026-12-11).
  "爆力魔波",
  // 結城理: マハエイガオン hits the whole enemy side.
  "マハエイガオン",
  // バッチ53 all-target skills (2026-12-12).
  "境井家の号令", "まめっちの応援", "めめっちのファッション", "くちぱっちのおやつ分け", "ふらわっちの花吹雪", "みみっちの耳センサー", "いちごっちのダンス", "ラブリっちのライブ", "メロディっちの子守唄", "ゆめみっちの星屑", "キラリっちのダンス", "もりりっちのたまもり", "ちゃまめっちのわがまま", "しましまっちの咆哮", "まきこの高笑い", "スペイシーっちの侵略計画", "ひめスペっちの占い", "みらいっちの未来予知",
  // バッチ55 all-target skills (2026-12-12).
  "ジュドーのダブルビームライフル", "ハマーンのファンネル包囲", "シロッコの圧力", "クワトロのメガバズーカランチャー", "バナージの覚悟", "フロンタルのバズーカ", "刹那のトランザム", "ロックオンのGNミサイル", "アレルヤのGNビームサブマシンガン", "ティエリアのGNバズーカ", "ティエリアのトライアルシステム", "キラのフルバースト", "アスランのファトゥム突撃", "ラクスの平和の歌声", "シンのパルマフィオキーナ", "ルナマリアのエクスカリバー投擲", "スレッタのガンビット", "ミオリネの号令", "ドモンの石破天驚拳",
  // バッチ54 all-target skills (2026-12-12).
  "ディクシーのギター", "クランキーの昔話", "ファンキーの号令", "ディンキーの泣き声", "チャンキーの地面ドンドン", "タイニーの応援", "ランキーの逆立ちキック", "クルールの咆哮", "クイーンBのハチ群れ", "クラッシャの咆哮", "キャプテンの大砲", "バロンのマッドサイエンス", "スワンキーのクイズ", "スクイッターの巣作り", "ランビの角薙ぎ", "エクスプレッソの旋風", "スコークスの応援", "シャアのバズーカ",
  // バッチ51 all-target skills (2026-12-12). 星飾りの号令 /
  // ジャクソンの号令 / ファイアフライの号令 / おもちゃの
  // ロボット / ジェシーの号令 are whole-side supports.
  "星飾りの号令", "目利きインパクト", "テスの交渉術", "ジャクソンの号令", "ファイアフライの号令", "釘爆弾", "おもちゃのロボット", "水鉄砲バトル", "デビッドの説教", "ジェシーの号令", "レブの矢雨", "オーウェンの牽制", "ノラの手榴弾",
  // バッチ50 all-target skills (2026-12-12). 空の祝福 /
  // 桜の結界 / クラゲの癒し are all-ally heals; 猫耳ダンス /
  // 雪原の疾走 / 潜入捜査の号令 are whole-side supports.
  "鎖の結界", "青き鎖の波", "猫耳ダンス", "金翼の光", "空の祝福", "機械翼の嵐", "猫耳フレイム", "アイシャの炎薙ぎ", "桜の結界", "歯車の回転", "赤い宝石の輝き", "クラゲの癒し", "紫衣の威圧", "雪原の疾走", "紅蓮の薔薇", "潜入捜査の号令",
  // バッチ49 all-target skills (2026-12-12). さなえの手料理
  // is an all-ally heal; 神崎の見守り / 店長の接客指導 /
  // キャトラの号令 are whole-side supports.
  "芹那の啖呵", "足立の猥談", "神崎の見守り", "太田の地団駄",
  "安堂のスケジュール管理", "香菜の新曲", "さなえの手料理",
  "さなえのお小言", "店長の接客指導", "光の王の翼",
  "キャトラの号令", "ファイオスの闇波", "闇の奔流",
  "シローの旋風",
  // バッチ48 all-target skills (2026-12-12). 母の手料理 /
  // おにぎりの分け合い are all-ally heals; 陽太の見守り is a
  // whole-side support.
  "排熱器官の噴火", "砂の津波", "青白い龍炎", "溶金の奔流",
  "雷光ブレス", "紅蓮の爆鱗雨", "龍属性ブレス", "棘雨",
  "精気吸収の霧", "サッカーのパス", "氷の城壁",
  "美姫の笑顔", "陽太の見守り", "母の手料理",
  "母のお小言", "おにぎりの分け合い",
  // バッチ47 all-target skills (2026-12-12). ファットのスイカ分け /
  // 靖子の麦茶 are all-ally heals; 与謝野先生の号令 is a whole-side
  // support.
  "ファットのスイカ分け", "メガネの観察記録", "沙織の夕涼み",
  "じいちゃんの投網", "与謝野先生の講義", "与謝野先生の号令",
  "ヨシコの笑顔", "アニキの睨み", "シゲルの蛍の光",
  "靖子の麦茶", "仲川の船旅", "サイモンの微笑み",
  "溶岩ブレス", "雪崩ブレス", "マグマの雨", "隕石落とし",
  "タールの奔流", "骸の吐息",
  // バッチ46 all-target skills (2026-12-12). ブルームズベリーの号令は
  // whole-side support; マーガレットの手料理 / ラリーの湖畔ランチ /
  // ペパロニのピザ / おばちゃんのスイカ分け are all-ally heals.
  "スティーブのボール投げ", "ビルの新聞配達", "ロビーの見張り",
  "マーガレットの手料理", "ラリーの湖畔ランチ", "アリーの凧揚げ",
  "チャーキーのバックフリップ", "フレイムスの消火泡", "ペパロニのピザ",
  "クラウディアの気品", "ランキンの畑野菜", "ブルームズベリーの号令",
  "萌の夏の微笑み", "詩の朝顔の歌", "おばちゃんのスイカ分け",
  // バッチ45 all-target skills (2026-12-12). 桜の汽笛 /
  // 黄色い帽子の号令 are whole-side supports; ダグラスの救援 /
  // ピスゲッティのパスタ are all-ally heals.
  "トビーのベル", "港の汽笛", "高原の汽笛", "ダグラスの救援",
  "花畑の汽笛", "桜の汽笛", "銀の輝き", "粘土の山崩し", "粘土の運搬",
  "ひまわりの汽笛", "ジョージのバナナの皮", "黄色い帽子の号令",
  "ドアマンのお出迎え", "科学の講義", "ピスゲッティのパスタ",
  // バッチ44 all-target skills (2026-12-12). 三本脚の疾走 /
  // 汽笛の号令 are whole-side supports; パタピムの手当て is
  // an all-ally heal.
  "三本脚の疾走", "ボンバルディーロ爆撃", "パタピムの根っこ", "パタピムの手当て",
  "リリリの鼻シャワー", "トロッピの泡", "フリゴ冷気", "グジーニ爆撃",
  "シグマの眼光", "ガラマ塩嵐", "シャチの波乗り", "リボンの波",
  "汽笛の号令", "森の汽笛", "威厳の汽笛", "赤い車体の輝き", "夜の郵便列車",
  // バッチ43 all-target skills (2026-12-12). ゲームの設計者 /
  // 母の叱咤 are whole-side supports; ジヨンの祈り is an
  // all-ally heal.
  "ビー玉の裏切り", "だるまさんがころんだ", "ゲームの設計者", "夜の襲撃",
  "ジヨンの祈り", "潜入捜査の記録", "フロントマンの宣告", "MGコインの暴落",
  "ミョンギの凍結相場", "ヒョンジュの援護射撃", "母の叱咤", "弾薬の運搬",
  "監視の威圧射撃", "ジョンデの演説", "タノスのラップ", "サフールの太鼓",
  // バッチ42 all-target skills (2026-12-11). 田中社長の悪徳商法 /
  // サッカー部の号令 / マネージャーの声援 / ギフンのビー玉勝負 are
  // whole-side supports; 辰姫神社の御神木 is an all-ally heal.
  "文吉のパイプ煙", "無達の説法", "田中社長の悪徳商法", "ネットゲームのチャット",
  "柏木先生の色気", "ジュネスの買い物袋", "海老原の睨み", "サッカー部の号令",
  "マネージャーの声援", "夜勤ナースの囁き", "女優のスポットライト", "辰姫神社の御神木",
  "山野アナのニュース速報", "生田目の救済演説", "霧の眼差し", "黄泉比良坂の霧",
  "ギフンのビー玉勝負",
  // バッチ41 all-target skills (2026-12-11). 皇女の号令 /
  // チドリのスケッチ / 健二のナンパ声援 / 慶介の美術鑑賞 /
  // 護の長距離走 are whole-side supports; メデイアの癒し
  // is an all-ally heal.
  "花束の歌声", "星川の星屑シャワー", "サロメの優雅な笑い", "アンジュの錬金爆弾", "皇女の号令", "ヒュプノスの悪夢",
  "ジンの手榴弾", "メデイアの癒し", "チドリのスケッチ", "ファルロスの囁き", "鳥海先生の講釈", "健二のナンパ声援",
  "宮本の気合薙ぎ", "伏見の書類整理", "慶介の美術鑑賞", "末光のロブ", "護の長距離走", "神木の太陽の光",
  // バッチ40 all-target skills (2026-12-11). きびだんごの号令 /
  // 天使の囁き / 残業の号令 / 加賀美社長の号令 are whole-side
  // supports; かさじぞうの恩返し is an all-ally heal.
  "ダラボッチの大踏み", "山脈の咆哮", "かさじぞうの恩返し", "きびだんごの号令",
  "玉手箱の煙", "月の羽衣の光", "ケサランパサランの吹き飛ばし", "超射程の遅延波",
  "楓の歌声", "制服の毒舌", "ガクの陰陽ショー", "天使の囁き",
  "笹の葉シャワー", "ひまわりの陽射し", "椎名のいたずら電話", "サキュバスの誘惑",
  "残業の号令", "加賀美社長の号令", "湊のシャンパンコール",
  // バッチ39 all-target skills (2026-12-11). 砂嵐のまどろみ /
  // リングの咆哮 / ボウの地雷原 / キモネコの見下ろし are
  // whole-side supports; 戦乙女の祝福 is an all-ally heal.
  "眠気の砂まき", "砂嵐のまどろみ", "大爆発バレル", "ブラックホールの重力", "吸血コウモリの群れ", "アンコールの音波",
  "リングの咆哮", "熊の衝撃波", "ボウの地雷原", "功夫の回し蹴り", "斧の回転薙ぎ", "キモネコの見下ろし",
  "牛群のなだれ", "羽ばたき旋風", "潮のうねり", "トカゲの火炎ブレス", "竜翼の衝撃波", "戦乙女の祝福",
  // バッチ38 all-target skills (2026-12-11). 静寂の凝視 /
  // 逆トラバサミの罠 / レッグサックの脅し / カメラの盗撮 are
  // whole-side supports.
  "静寂の凝視", "チェーンソーの大暴れ", "夢の世界への引き込み",
  "逆トラバサミの罠", "催涙ガスの瓶", "怨念の囁き",
  "レッグサックの脅し", "黒死病の嘔吐", "カメラの盗撮",
  "花弁の顎の咆哮", "血の怒りの突進", "西部の威嚇射撃",
  "スーパーシェルの吹き飛ばし", "バレットストーム",
  "散弾の薙ぎ払い", "ロケットレイン", "トリックショットの跳弾",
  "トゲトゲグレネード", "空中ダイブの毒雨",
  // バッチ37 all-target skills (2026-12-11). 聖なる門の加護 is
  // an all-ally heal; 戦場の救助 / 航空支援の号令 / 暗号機の解読 /
  // 杖の探知 / 荒野の口笛 / フクロウの守護 / 幻影の罠 are
  // whole-side supports.
  "戦場の救助", "航空支援の号令", "聖なる門の加護",
  "暗号機の解読", "スクラムの咆哮", "音の反響",
  "杖の探知", "荒野の口笛", "オルゴールの旋律",
  "フクロウの守護", "鉱脈の衝撃", "呪術の囁き",
  "仕掛け罠の連鎖", "嘆きの鐘", "幻影の罠",
  "狂気の放電", "子守唄のハミング",
  // バッチ36 all-target skills (2026-12-11). 正義の声援 /
  // 荘園の応急処置 are all-ally heals; 便利屋の号令 /
  // アル様への忠誠 / 行政官の号令 / 古書の朗読 /
  // ティーパーティーの号令 / 幸運の箱開け / 地図の解析 /
  // 庭師の声援 / 物語の朗読 are whole-side supports.
  "砂嵐の掃射", "便利屋の号令", "ムツキの爆弾袋",
  "アル様への忠誠", "行政官の号令", "突撃掃射", "氷の掃射",
  "正義の声援", "古書の朗読", "ティーパーティーの号令",
  "委員長の咆哮", "幸運の箱開け", "荘園の応急処置",
  "地図の解析", "庭師の声援", "奇術の煙幕", "物語の朗読",
  // バッチ35 all-target skills (2026-12-11). ビデオ屋の声援 /
  // 蒼角のおにぎり分け are all-ally heals; ホロウの道案内 /
  // 借金取りの交渉術 / 白祇社長の号令 / 治安局の号令 /
  // 副課長の采配 are whole-side supports.
  "ホロウの道案内", "ビデオ屋の声援", "エーテル手榴弾",
  "借金取りの交渉術", "雷光の斬撃波", "スターライトの輝き",
  "二本の尻尾", "杭の衝撃", "白祇社長の号令",
  "掘削の衝撃波", "執事の威圧", "ハサミの旋回",
  "狐火の斬撃波", "蒼角のおにぎり分け", "治安局の号令",
  "三節棍の旋風", "変装の撹乱", "副課長の采配",
  "燃料タンクの火炎",
  // バッチ34 all-target skills (2026-12-11). シャイレーンの子守歌 is an
  // all-ally heal; ビブリオフィルの朗読 is a support.
  "シャイレーンの子守歌", "ビブリオフィルの朗読", "ハエの群れ", "アマルガムのうめき", "リーパーの蝶", "溶けた翼",
  "ウィムサムの羽音", "ミゴスプの群れ", "ルークスのにらみ", "モールドスモールのうねり", "泣き声の波紋", "ポットの泡",
  "飛行機雲の舞", "溶けた犬の群れ", "色鮮やかな花粉", "糸の巣", "六つのソウル",
  // バッチ33 all-target skills (2026-12-11). バーのもてなし is an
  // all-ally heal; ゴーストミックス / キッドの応援 / 守護の号令 are supports.
  "アンダインの槍雨", "ゴーストミックス", "クモの群れ",
  "虚空の囁き", "バーのもてなし", "キッドの応援",
  "マネキンの群れ", "みゅうみゅうの舞踏", "グランバーガー乱投",
  "吹雪のギャグ", "守護の号令", "王立騎士の咆哮",
  "グライドの自慢大会", "グレータードッグの突進", "夫婦の連携",
  "ジェリーのうざ絡み",
  // バッチ32 all-target skills (2026-12-11). みんなと仲良く /
  // バタースコッチパイ are all-ally heals; テント幹部の号令 /
  // モニターの連絡網 / エネルギー事業部の号令 / 別班の采配 /
  // アルフィーの応援 are supports.
  "テント幹部の号令", "GFL社の資金網", "チンギスの制圧射撃",
  "サムの援護射撃", "送金システム改変", "モニターの連絡網",
  "エネルギー事業部の号令", "別班の采配", "鈴木の援護",
  "廣瀬の疾走", "砂漠の誓い", "みんなと仲良く",
  "ジェノサイドの囁き", "バタースコッチパイ", "王の炎弾",
  "フラウィの嘲笑", "アルフィーの応援", "脚の舞踏",
  // バッチ31 all-target skills (2026-12-11). プラナリアの再生 /
  // 医療の祈り are all-ally heals; 第2班の号令 / マルコスの声援 /
  // 第3班の号令 / ジョセフの号令 / バトラカの号令 are supports.
  "第2班の号令", "電撃の棘", "マルコスの声援",
  "鷲の羽ばたき", "ライト級の連打", "燕の羽音",
  "第3班の号令", "幻覚の花粉", "中国拳法の連撃",
  "ジョセフの号令", "プラナリアの再生", "紅の細菌散布",
  "ボヤの群れ", "ソナーの波紋", "アシモフの咆哮",
  "夜の羽音", "バッタの跳躍蹴り", "医療の祈り",
  "バトラカの号令",
  // バッチ30 all-target skills (2026-12-11). 空色のステージ /
  // 開拓のメロディ / 大空の声援 / 角巻の子守唄 are all-ally
  // heals; ロボ子の応援 / 夏色の声援 / 白銀騎士の号令 are
  // whole-side supports.
  "天舟マアンナ", "クルガルラの檻", "クラレントの赤雷",
  "妖精王の羽ばたき", "空色のステージ", "ロボ子の応援",
  "開拓のメロディ", "夏色の声援", "鬼火の舞", "大空の声援",
  "おにぎりの誘惑", "炎の矢雨", "白銀騎士の号令", "角巻の子守唄",
  "常闇の炎", "雪花の吹雪", "ライオンの咆哮", "スズメバチの羽音",
  // バッチ29 all-target skills (2026-12-11). 水辺の子守唄 /
  // 決意の盾 are all-ally heals; 黄眉の説法 / 英雄作成 /
  // 魔境の智慧 are whole-side supports.
  "糸繰りの舞", "水辺の子守唄", "盤糸洞の網", "紅の糸雨",
  "牛魔王の咆哮", "鉄扇の旋風", "三昧真火", "黄眉の説法",
  "決意の盾", "竜の旗", "黄金劇場", "桜吹雪の斬撃",
  "二天一流・双剣", "三千世界", "黄金の斧", "英雄作成",
  "魔境の智慧", "溶解の舞", "BBの囁き",
  // バッチ28 all-target skills (2026-12-11). 八戒の応援 /
  // 三姐の織物 are all-ally heals; 密度操作 / Xメンの号令 /
  // 猿の導き are whole-side supports.
  "コズミックバースト", "ワンダの現実改変", "密度操作",
  "ロキの幻術", "俺ちゃんの銃撃", "Xメンの号令",
  "金属の嵐", "指パッチン", "定身術", "大聖の分身",
  "天眼の光", "八戒の応援", "猿の導き", "運命の卦",
  "亢金龍の氷息", "亢宿の星光", "毒糸の網", "三姐の織物",
  // バッチ26 all-target skills (2026-12-11). 明美の声援 /
  // 平静の瞑想 / ネオーの祝福 are all-ally heals; 舎弟の声援 /
  // 悟の必死の声援 / 田中の正義の声援 / 椋木の号令 /
  // 強化の火花 / 狂信の詠唱 are whole-side supports.
  "舎弟の声援", "朋美の威圧", "明美の声援", "涼子の面打ち",
  "悟の必死の声援", "柳の笑顔の威圧", "大嶽の地響き",
  "小山の雄叫び", "田中の正義の声援", "椋木の号令",
  "旋風刃", "霧の毒", "オーブバラージ", "平静の瞑想",
  "ネオーの祝福", "商人の品揃え", "強化の火花",
  "狂信の詠唱", "魂の霧", "セントリーの砲撃",
  // バッチ23 all-target skills (2026-12-11). 森の癒し /
  // ヴェーネスの癒し / タルコットの応援 / 星降る祈り /
  // 風神の詩 are all-ally heals; 雪原の号令 /
  // リベルトの咆哮 are whole-side supports.
  // バッチ24 ranged skills (2026-12-11).
  "ぽんぽん爆弾", "ドッカン花火", "陽華の花", "創生法・擬似陽華",
  "天街巡遊", "仙法・寒病鬼差", "地心", "天星", "奥義・夢想真説",
  "神里流・霜滅", "氷結の矢", "少女の決意", "蒼龍濯世", "軌道砲撃",
  "勝利の哨戒", "重力の渦", "擬似ブラックホール", "システムクラッシュ",
  "アカウントバン", "神君・斬勘破邪", "窮観陣", "乾坤の陣",
  "森の癒し", "雪原の号令", "終末の波動", "ヴェーネスの癒し",
  "魔導義手の衝撃", "王都の光", "竜騎士の急降下", "タルコットの応援",
  "遠吠えの導き", "魔導兵の砲撃", "リベルトの咆哮", "風渦の竜巻",
  "星降る祈り", "ウサギ伯爵", "氷結の波動", "黎明の不死鳥", "風神の詩",
]);

export function skillScopeMark(skillName: string): "単" | "全" {
  return ALL_TARGET_SKILL_NAMES.has(skillName) ? "全" : "単";
}

// Species-keyed scope overrides, for skills whose name is
// shared with single-target users: ピジョット's and
// メガピジョット's ぼうふう and メガライチュウY's
// ほうでん roll over the whole enemy side only on those
// forms (user-confirmed for the ピジョット line).
export function skillScopeMarkFor(skillName: string, species?: string): "単" | "全" {
  const krS = species ? TABLE_EFFECTS[species] : null; if (krS) return skillName === krS.s2 ? krS.s2Scope : krS.s1Scope;
  // nda-cardsA-20261219 範囲
  if (["起きよ（おきよ）","黒稲妻（くろいなずま）","糸の罠（いとのわな）","ウェーブタックル","超音波エコー（ちょうおんぱエコー）","海震（かいしん）"].includes(skillName) && ["slshun","rimuru","machi","quaquaval","leorio","whitebeard"].includes(species ?? "")) return "全";
  if (["kastrohxh","slshun","rimuru","machi","quaquaval","hsamurott","leorio","whitebeard"].includes(species ?? "")) return "単";
  // nda-ajuro-rush-random-all-v1: アジュロラッシュは全体攻撃として
  // ランダムな相手へ合計5回（1人あたり50×5ではない）。
  if (species === "ajurozak" && skillName === "アジュロラッシュ") return "全";
  if (species === "metagroudon" && skillName === "大地のエネルギー吸収（だいちのエネルギーきゅうしゅう）") return "全"; // player spec 2026-12-19
  if (species === "metagroudon") return "単";
  if (species === "hagoromo" && skillName === "地爆天星") return "全"; // nda-hagoromo-photo-v1
  if (species === "hagoromo") return "単";
  if (species === "floette" && skillName === "ようせいのかぜ") return "全"; // nda-floette-photo-v1
  if (species === "floette") return "単";
  if (species === "hatterene" && skillName === "マジカルシャイン") return "全"; // nda-hatterene-photo-v1
  if (species === "hatterene") return "単";
  if (species === "jirachi") return "単"; // nda-jirachi-fixed-v1
  if (species === "regieleki") return "単"; // nda-regieleki-fixed-v1
  if ((species === "asuka-soryu" && skillName === "弐号機・獣化") || (species === "asuka-shikinami" && skillName === "パレットライフル")) return "全"; // nda-asuka-two-v1
  if (species === "asuka-soryu" || species === "asuka-shikinami") return "単";
  if (species === "regidrago" && skillName === "ドラゴンエナジー") return "全"; // nda-regidrago-fixed-v1
  if (species === "regidrago") return "単";
  if (species === "ogerpon" && skillName === "パワーウィップ") return "全"; // nda-all-20261219b
if (["ogerpon","ogerponwellspring","ogerponhearthflame","ogerponcornerstone"].includes(species)) return "単";
if (species === "franky-shogun" && skillName.startsWith("フラン剣")) return "全";
if (species === "franky" || species === "franky-shogun") return "単";
if (species === "eva01" && skillName.startsWith("捕食")) return "全";
if (species === "eva01") return "単";
if (species === "garbodor" && skillName === "ヘドロウェーブ") return "全";
if (species === "garbodor") return "単";
if (species === "watchog" || species === "aloe-pokemon") return "単";
if (species === "padvalkyrie" && skillName === "セイクリッドレイ") return "全";
if (species === "padvalkyrie") return "単";
if (species === "usapyon2026" && skillName.startsWith("あられの術")) return "全"; // nda-all-20261219c
if (species === "usapyon2026") return "単";
if (species === "usapyon-vader" && skillName.startsWith("極太USAビーム")) return "全";
if (species === "usapyon-vader") return "単";
if (species === "usapyon-emperor" && skillName === "インペリアルビーム") return "全";
if (species === "usapyon-emperor") return "単";
if (species === "kurapika2026" || species === "kurapika-emperor") return "単";
if (species === "christa2026" || species === "historia2026") return "単"; // nda-christa-20261222
if (species === "mikasa2026" && skillName.startsWith("回転斬り")) return "全"; // nda-mikasa-20261222
if (species === "mikasa2026") return "単";
if (species === "armin2026" && skillName.startsWith("撹乱作戦")) return "全"; // nda-armin-20261222
if (species === "armin2026") return "単";
if (species === "smartfalcon2026" && skillName.startsWith("目を逸らしちゃダメだよ")) return "全"; // nda-falcon-20261222
if (species === "smartfalcon2026") return "単";
if (species === "eishinflash2026" && skillName.startsWith("乗り換え上手")) return "全"; // nda-eishin-20261222
if (species === "eishinflash2026") return "単";
if (species === "sakuralaurel2026" && skillName.startsWith("一気呵成")) return "全"; // nda-sakura-20261222
if (species === "sakuralaurel2026") return "単";
if (species === "naritatoproad2026" && skillName.startsWith("先陣の心得")) return "全"; // nda-narita-20261222
if (species === "naritatoproad2026") return "単";
if (species === "mejiroardan2026") return "単"; // nda-ardan-20261222
if (species === "kitasanblack2026" && skillName.startsWith("烈風一閃")) return "全"; // nda-kitasan-20261222
if (species === "kitasanblack2026") return "単";
if (species === "ghislaine2026" && skillName.startsWith("光の太刀")) return "全"; // nda-grms-20261223
if (species === "ghislaine2026") return "単";
if (species === "roxy2026" && skillName.startsWith("豪雷積層雲")) return "全"; // nda-grms-20261223
if (species === "roxy2026") return "単";
if (species === "madara2026" && skillName.startsWith("火遁")) return "全"; // nda-grms-20261223
if (species === "madara2026") return "単";
if (species === "madararikudo2026" && skillName.startsWith("地爆天星")) return "全"; // nda-grms-20261223
if (species === "madararikudo2026") return "単";
if (species === "shino2026" && skillName.startsWith("蟲の壁")) return "全"; // nda-grms-20261223
if (species === "shino2026") return "単";
if (species === "konan2026" && skillName.startsWith("神の紙者")) return "全"; // nda-kjhgrk-20261223
if (species === "konan2026") return "単";
if (species === "juubi2026" && skillName.startsWith("天変地異")) return "全";
if (species === "juubi2026") return "単";
if (species === "hoshino2026" && skillName.startsWith("防御姿勢強化")) return "全";
if (species === "hoshino2026") return "単";
if (species === "hoshinorinsen2026" && skillName.startsWith("制圧射撃")) return "全";
if (species === "hoshinorinsen2026") return "単";
if (species === "gentiana2026" && skillName.startsWith("氷晶繚乱")) return "全";
if (species === "gentiana2026") return "単";
if (species === "kenny2026") return "単";
if (species === "rin2026") return "単";
if (species === "uvogin2026" && skillName.startsWith("破岩弾")) return "全";
if (species === "uvogin2026") return "単";
if (species === "gonsan2026" && skillName === "ジャンケンパー") return "全"; // nda-gonsan-v1
if (species === "gonsan2026") return "単";
if (species === "razor2026" && skillName === "ドッジボール") return "全"; // nda-razor-v1
if (species === "razor2026") return "単";
if (species === "gawain2026" && skillName.startsWith("炸裂する太陽")) return "全"; // 指定仕様
if (species === "gawain2026") return "単";
// nda-all-20261219e scope
// nda-ff-20261219 範囲
if (species === "auron" && skillName.startsWith("牙龍")) return "全";
if (species === "auron") return "単";
if (["スーパーノヴァ","シューティング・パワー","カウンター","ケアルガ","メガデス","リトルナーレ","デルタアタック","グラビジャ・全体","グラビデ","デスペナルティ","サタンスラム","アルテマ"].includes(skillName) && ["sephiroth","safer-sephiroth","seymour-final","ffyuna","ffxyunalesca","ffxyunalesca2","ffxyunalescafinal","ffxmagus","ffxyuyevon","sin-gui","ffvincent","chaos-vincent"].includes(species ?? "")) return "全";
if (["sephiroth","safer-sephiroth","ffseymour","seymour-final","ffyuna","ffxlulu","ffxwakka","ffxyunalesca","ffxyunalesca2","ffxyunalescafinal","ffxmagus","ffxyuyevon","sin-gui","ffvincent","chaos-vincent"].includes(species ?? "")) return "単";
if (species === "darkrai" && skillName === "ダークホール") return "全";
if (["darkrai","gon","gon-san","mimikyu","mimikyu-busted","razor2026"].includes(species)) return "単";
if (species === "ran2026") return "単"; // nda-ran-v1
if (species === "shinichi2026" && skillName.startsWith("推理披露")) return "全";
if (species === "conan2026" || species === "shinichi2026") return "単"; // nda-conan-v1
if (species === "dragapult") return "単"; // nda-dragapult-fixed-v1
  if (species === "primalgroudon" && skillName === "だんがいのつるぎ") return "全";
  if (species === "primalgroudon") return "単";
  if (species === "groudon" && skillName === "かえんほうしゃ") return "全"; // nda-groudon-omega-v1
  if (species === "groudon") return "単";
  if (species === "primalkyogre" && skillName === "しおふき") return "全";
  if (species === "primalkyogre") return "単";
  if (species === "kyogre" && skillName === "れいとうビーム") return "全"; // nda-kyogre-alpha-v1
  if (species === "kyogre") return "単";
  if (species === "malamar") return "単"; // nda-malamar-photo-v1
if (species === "metagross" && skillName === "ラスターカノン") return "全";
if (species === "metagross") return "単";
  if (species === "darkdialga" && skillName === "ときのほうこう") return "全";
  if (species === "darkdialga") return "単";
  if (species === "megarayquaza") return "単";
  // 固定カード追加 (player specs 2026-12-18): 範囲。
  if (species === "izuna" && skillName === "須佐能乎") return "全";
  if (species === "kuboyasu" && skillName === "威圧") return "全";
  if (species === "spidops" && skillName === "糸を吐く") return "全";
  if (species === "futon2026" && skillName === "わ、ざと") return "全";
  if (species === "phinks" && skillName === "旅団の拳") return "全";
  if (species === "prompto" && skillName === "スターシェル") return "全";
  if (species === "chrollo" && skillName === "栞のテーマ") return "全";
  if (species === "meruem" && skillName === "王のオーラ（おうのオーラ）") return "全";
  if (species === "morau" && skillName === "スモーキージャイル") return "全";
  if (species === "morau") return "単";
  if (species === "zenohxh" && skillName === "龍星群（ドラゴンダイブ）") return "全";
  if (species === "silva" && skillName === "オーラ爆発（オーラばくはつ）") return "全";
  if (species === "pitou" && skillName === "円（えん）") return "全";
  if (species === "feitan-rising" && skillName === "太陽に灼かれて（たいようにやかれて）") return "全";
  if (species === "knov" && skillName === "四次元マンションへの誘い（ハイドアンドシークへのいざない）") return "全";
  if (species === "jahagaros" && skillName === "はげしいいなずま") return "全";
  if (species === "retis" && skillName === "いてつく波動（いてつくはどう）") return "全";
  if (species === "lucci-awakened" && skillName === "手銃・斑（シュガン・マダラ）") return "全";
  if (species === "dhoulmagus" && skillName === "まばゆい光（まばゆいひかり）") return "全";
  if (species === "dhoulmagus-bird" && skillName === "闇のブレス（やみのブレス）") return "全";
  if (species === "leopardo" && skillName === "翼刃の豪雨（よくじんのごうう）") return "全";
  if (species === "mireyu2026" && skillName === "スクルト") return "全";
  if (species === "hachiware2026") return "単";
  if (species === "hassan2026" || species === "mireyu2026") return "単";
  if (species === "leopardo") return "単";
  if (species === "chamoro" && skillName === "バギマ") return "全";
  if (species === "terry2026" && skillName === "らいめいのけん") return "全";
  if (species === "terry2026") return "単";
  if (species === "yoshinama2026" && skillName === "運命の歯車（うんめいのはしゃ）") return "全";
  if (species === "yoshinama2026") return "単";
  if (species === "barbara2026") return "全";
  if (species === "maomao2026") return "単";
  if (species === "jinshi2026" && skillName === "月の君（つきのきみ）") return "全";
  if (species === "jinshi2026") return "単";
  if (species === "pisaro2026") return "全";
  if (species === "despisaro2026" && skillName === "かがやくいき") return "全";
  if (species === "despisaro2026") return "単";
  if (species === "evilpriest2026" && skillName === "イオグランデ") return "全";
  if (species === "evilpriest2026") return "単";
  if (species === "ultimateevilpriest2026" && skillName === "マダンテ") return "全";
  if (species === "ultimateevilpriest2026") return "単";
  if (species === "famsul") return "単";
  if (species === "katojun2026" && skillName === "とてつもない大声（とてつもないおおごえ）") return "全";
  if (species === "katojun2026") return "単";
  if (species === "garumazzo2026" && skillName === "イオナズン") return "全";
 if (species === "king2026" && skillName === "光華（サンフラワー）") return "全";
 if (species === "king2026") return "単";
 if (species === "smoker2026" && skillName === "ホワイト・アウト") return "全";
 if (species === "smoker2026") return "単";
 if (species === "usagi2026" && skillName === "ウラララ") return "全";
 if (species === "usagi2026") return "単";
 if (species === "tashigi2026" && skillName === "乱香蝶（らんがちょう）") return "全";
 if (species === "tashigi2026") return "単";
  if (species === "garumazzo2026") return "単";
  if (species === "siren2026" && skillName === "人魚のコーラス（にんぎょのコーラス）") return "全";
  if (species === "siren2026") return "単";
  if (species === "gloriosa2026") return "単";
  if (species === "valkhazak2026" && skillName === "瘴気拡散（しょうきかくさん）") return "全";
  if (species === "valkhazak2026") return "単";
  if (species === "bakugo2026" && skillName === "閃光弾（スタングレネード）") return "全";
  if (species === "bakugo2026") return "単";
  if (species === "rakko2026" && skillName === "師匠の教え（ししょうのおしえ）") return "全";
  if (species === "rakko2026") return "単";
  if (species === "nyxavatar2026" && skillName === "アポカリプス") return "全";
  if (species === "nyxavatar2026") return "単";
  if (species === "hendrickson2026" && skillName === "万物の腐壊") return "全";
  if (species === "hendrickson2026") return "単";
  if (species === "hendrickson-grey" && skillName === "暗黒の環") return "全";
  if (species === "hendrickson-grey") return "単";
  if (species === "reze2026" && skillName === "誘惑（ゆうわく）") return "全";
  if (species === "reze2026") return "単";
  if (species === "reze-bomb" && skillName === "全身爆破（ぜんしんばくは）") return "全";
  if (species === "reze-bomb") return "単";
  if (species === "deku2026" && skillName === "デラウェアスマッシュ") return "全";
  if (species === "deku2026") return "単";
  if (species === "barboros2026" && skillName === "破滅の魔球（はめつのまきゅう）") return "全";
  if (species === "barboros2026") return "単";
  if (species === "greynal2026" && skillName === "ライトニングブレス") return "全";
  if (species === "greynal2026") return "単";
  if (species === "jorogumo2026" && skillName === "くもの糸にからめる") return "全";
  if (species === "jorogumo2026") return "単";
  if (species === "gyumei2026" && skillName === "居合一閃（いあいいっせん）") return "全";
  if (species === "gyumei2026") return "単";
  if (species === "chiikabu2026" && skillName === "いたずら") return "全";
  if (species === "chiikabu2026") return "単";
  if (species === "achilles2026" && skillName === "騎士の剣") return "全";
  if (species === "achilles2026") return "単";
  if (species === "golurk2026" && skillName === "じしん") return "全";
  if (species === "golurk2026") return "単";
  if (species === "stunfisk2026" && skillName === "ほうでん") return "全";
  if (species === "stunfisk2026") return "単";
  if (species === "zeldris2026" && skillName === "怒りの日") return "全";
  if (species === "meliodas2026" && skillName === "トリリオン・ダーク") return "全";
  if (species === "meliodas2026") return "単";
  if (species === "zeldris2026") return "単";
  if (species === "daigo2026" && skillName === "じしん") return "全";
  if (species === "daigo2026") return "単";
  if (species === "yumeko2026" && skillName === "ふぶき") return "全";
  if (species === "yumeko2026") return "単";
  if (species === "momonga2026" && skillName === "おねだり") return "全";
  if (species === "momonga2026") return "単";
  if (species === "delmeze2026" && skillName === "魔蝕") return "全";
  if (species === "delmeze2026") return "単";
if (species === "aizawa2026" && skillName === "抹消の視線") return "全";
if (species === "aizawa2026") return "単";
if (species === "demonking2026") return "全";
if (species === "mael2026" && skillName === "真実の鐘") return "全";
if (species === "mael2026") return "単";
if (species === "mael-commandment" && skillName === "純潔の香＆慈愛の光玉") return "全";
if (species === "mael-commandment") return "単";
if (species === "supreme2026" && skillName === "竜巻") return "全";
if (species === "supreme2026") return "単";
if (species === "jelzark2026" && skillName === "リミットボルケーノ") return "全";
if (species === "jelzark2026") return "単";
if (species === "barashuna2026" && skillName === "八門崩絶") return "全";
if (species === "barashuna2026") return "単";
if (species === "kazuma2026") return "単";
if (species === "regilrazzo2026" && skillName === "シールドブーメラン") return "全";
if (species === "regilrazzo2026") return "単";
if (species === "android172026" && skillName === "バリヤー") return "全";
if (species === "android172026") return "単";
if (species === "android182026" && skillName === "パワーブリッツ") return "全";
if (species === "android182026") return "単";
if (species === "abengane2026" && skillName === "森の精霊の儀式") return "全";
if (species === "abengane2026") return "単";
if (species === "android162026" && skillName === "ヘルズフラッシュ") return "全";
if (species === "android162026") return "単";
if (species === "satoshi" && skillName === "ゲットだぜ！") return "全";
if (species === "satoshi") return "単";
if (species === "cellmax2026" && skillName === "怪光線") return "全";
if (species === "cellmax2026") return "単";
if (species === "torneko2026" && skillName === "けんじゃの石") return "全";
if (species === "torneko2026") return "単";
if (species === "ryanhoimin2026") return "単";
if (species === "ryza2026" && skillName === "フォトンクエーサー") return "全";
if (species === "ryza2026") return "単";
if (species === "megaheatran" && skillName === "ねっぷう") return "全";
if (species === "heatran" || species === "megaheatran") return "単";
  if (species === "druddigon2026" || species === "conkeldurr2026") return "単";
  if (species === "chiikabu-true" && skillName === "羽音（はおと）") return "全";
  if (species === "chiikabu-true") return "単";
  if (species === "chamoro") return "単";
  if (species === "lucci" || species === "lucci-awakened" || species === "dhoulmagus" || species === "dhoulmagus-bird") return "単";
  if (species === "jahagaros" || species === "retis") return "単";
  if (species === "feitan" || species === "feitan-rising" || species === "knov") return "単";
  if (species === "zenohxh" || species === "silva" || species === "pitou") return "単";
  if (species === "biscuit-true" && skillName === "大地砕き（だいちくだき）") return "全";
  if (species === "biscuit2026" || species === "biscuit-true") return "単";
  if (species === "netero" && skillName === "百式観音・零の掌（ひゃくしきかんのん・ゼロのて）") return "全";
  if (species === "netero") return "単";
  if (species === "meruem") return "単";
  if (species === "hydreigon" || species === "izuna" || species === "kuboyasu" || species === "escavalier" || species === "spidops" || species === "ceruledge" || species === "bellibolt" || species === "futon2026" || species === "phinks" || species === "prompto" || species === "genthru" || species === "chrollo") return "単";
  if (species === "citron" && skillName === "じしん") return "全";
  if (species === "hydreigon" || species === "izuna" || species === "kuboyasu" || species === "escavalier" || species === "spidops" || species === "ceruledge" || species === "bellibolt" || species === "futon2026" || species === "phinks" || species === "prompto" || species === "citron" || species === "zoroark2026" || species === "marshadow2026" || species === "pheromosa2026") return "単";
  if ((species === "megapidgeot" || species === "pidgeot" || species === "lugia" || species === "megadragonite") && skillName === "ぼうふう") return "全";
  if (species === "megadragonite") return "単";
  if (species === "luida" && skillName === "酒場の応援") return "全";
  if (species === "fuura" && (skillName === "バギクロス" || skillName === "ピオリム")) return "全";
  if (species === "megaraichuy" && skillName === "ほうでん") return "全";
  if (species === "kanari" && skillName === "ほうでん") return "全";
  if (species === "smtjoker" && skillName === "総攻撃") return "全";
  if (species === "megavictreebel" && skillName === "ヘドロウェーブ") return "全";
  if (species === "megaglalie" && skillName === "ふぶき") return "全";
  if (species === "megameowstic" && skillName === "みわくのボイス") return "全";
  if (species === "azfloette" && skillName === "マジカルシャイン") return "全";
  if (species === "megafloette" && skillName === "マジカルシャイン") return "全";
  if (species === "glastrier" && skillName === "ゆきなだれ") return "全";
  // ユフィ's 忍術 (player spec 2026-12-10) sweeps the
  // whole foe side; ハンゾー's same-named 忍術 stays 単.
  if (species === "yuffie" && skillName === "忍術") return "全";
  // ライチュウ（アローラのすがた）'s 10まんボルト
  // (player spec 2026-12-11) is 遠・全; other users'
  // 10まんボルト stays 単.
  if (species === "araichu" && skillName === "10まんボルト") return "全";
  // マスキッパ's しびれごな (player request 2026-12-13)
  // dusts the whole foe side; other users' stays 単.
  if (species === "carnivine" && skillName === "しびれごな") return "全";
  if (species === "choji" && skillName === "部分倍化の術") return "全";
  if (species === "choji-butterfly" && skillName === "蝶弾爆撃") return "単";
  if (species === "choji-butterfly" && skillName === "超倍化の術") return "全";
  // マイト・ガイ's 木ノ葉大旋風 is 近・単; lee-kyomon's
  // same-named move stays 近・全.
  if (species === "gai" && skillName === "木ノ葉大旋風") return "単";
  // 十尾の人柱力's 尾獣玉 rolls over the whole foe
  // side; 九喇嘛/牛鬼's same-named move stays 単.
  if (species === "obito-juubi" && skillName === "尾獣玉") return "全";
  return skillScopeMark(skillName);
}

// ---- Revive skills ---------------------------------------------------------
// Revival comes in exactly two shapes: single-ally revive (which
// always carries a cooldown of 3 turns or more) and all-ally
// revive (which costs the user almost all of its own HP — the
// battle engine drops the user to 1 HP). Like heals, revives have
// no range: they show only their 単/全 scope mark.
export const REVIVE_SINGLE_SKILLS: ReadonlySet<string> = new Set(["ヘブンズゲート", "反転術式の蘇生", "アレイズ", "蘇生処置", "蘇生の奇跡", "蘇生魔法", "川の神の蘇生", "円環の蘇生", "友人帳の蘇生", "闇医者の蘇生", "結界の蘇生", "リザレクト", "レザレクション", "魂の蘇生", "千年の蘇生", "ループの蘇生", "命の蘇生", "世代の蘇生", "修理の蘇生", "運命の蘇生", "王子の蘇生", "星屑の蘇生", "組紐の蘇生", "仏の蘇生", "輪廻の蘇生", "蘇生の口車", "トリオンの再構成", "大図書室の蘇生", "妖狐の蘇生", "創造神の蘇生", "顧問の救助", "フィクサービーム", "伝説の蘇生", "出口の蘇生", "未来改変の蘇生", "死者の蘇生", "救出のゲーム", "弟子の蘇生", "夫婦の蘇生", "月の蘇生", "恩師の蘇生", "ザオリク", "家族の蘇生", "祖父の蘇生", "祖母の蘇生", "母の蘇生", "エアシップの蘇生", "ループの再起", "衛生兵の蘇生", "R.O.B.の蘇生", "英雄の蘇生", "ヒカリツユの蘇生", "死衾の蘇生", "時の賢者の蘇生", "死に戻りの加護", "十天の祈り", "聖なる蘇生", "死者蘇生の手術", "犠牲の蘇生", "マジックバッグの蘇生", "巫女の蘇生", "方舟の蘇生", "ノアの方舟の蘇生", "ブードゥーの蘇生"]);
export const REVIVE_ALL_SKILLS: ReadonlySet<string> = new Set(["転生の炎"]);

export function isReviveSkill(skillName: string): boolean {
  return REVIVE_SINGLE_SKILLS.has(skillName) || REVIVE_ALL_SKILLS.has(skillName);
}

// The marks printed beside a skill's power. Heal and revive
// skills carry no 近/遠 range mark — only their scope （単/全）.
export function skillMarkText(skillName: string): string {
  if (isHealSkill(skillName) || isReviveSkill(skillName)) return skillScopeMark(skillName);
  return skillRangeMark(skillName) + skillScopeMark(skillName);
}

// ---- Multi-hit skills -------------------------------------------------------
// Skills the battle engine resolves as several hits show
// their power as 威力×回数 (player steer 2026-12-10: every
// multi-hit skill, not just the new one). The stored power
// is always the PER-HIT power — the engine folds the hits
// into one linear damage roll (battle.tsx's power lifts) —
// so the label is display-only and never changes damage.
// The hit count is species-keyed where the same skill name
// is single-hit for other users: ダブルニードル only
// strikes twice for メガスピアー, and ミサイルばり /
// ロックブラスト only land five hits under メガヘラクロス's
// スキルリンク. 伝説の弓射 is 源義経（究極体）'s third skill
// and only ever exists as the five-arrow volley.
export function skillHitCount(skillName: string, species?: string | null): number {
  const yw3Hits = {"yw3003|ツンツンようじ": 3, "yw3006|つばめがえし": 2, "yw3014|閃光ぎり": 2, "yw3016|閃光ぎり": 3, "yw3021|ねぶたでらっせ～ら～": 3, "yw3039|からくりマシンガン": 3, "yw3043|ワンツーパンチ": 2, "yw3053|ワンツーパンチ": 2, "yw3065|閃光ぎり": 3, "yw3066|風魔流五月雨殺法": 3, "yw3069|アイム ゾーリー": 3, "yw3085|ほじほじほ～じほじ": 3}[`${species}|${skillName}`]; if (yw3Hits) return yw3Hits; // nda-yw3-100-v1
  // FFX未公開分C (2026-12-19): 回数表示。
  if (species === "ffxlulu" && skillName === "テンプテーション") return 3;
  if (species === "ffxmagus" && skillName === "リトルナーレ") return 15;
  if (species === "ffxmagus" && skillName === "デルタアタック") return 6;
  // nda-ff-20261219 多段 (メーガスはランダム全体の汎用処理で回すため含めない)
  if (species === "sephiroth" && skillName.startsWith("八刀一閃")) return 8;
  if (species === "seymour-final" && skillName.startsWith("四連続魔法")) return 4;
  if (species === "ffxlulu" && skillName === "テンプテーション") return 3;
  if (species === "kastrohxh" && skillName.startsWith("虎咬真拳")) return 2; // nda-cardsA-20261219 120x2
  // nda-ff20261219-v1 多段
  if (species === "seymourfinal" && skillName.startsWith("四連続魔法")) return 4;
  if (species === "ffxlulu" && skillName === "テンプテーション") return 3;
  if (species === "ffxmagus" && skillName === "リトルナーレ") return 15;
  if (species === "ffxmagus" && skillName === "デルタアタック") return 6;
  if (species === "sephiroth2026" && skillName.startsWith("八刀一閃")) return 8;
  if (species === "ffxwakka" && skillName === "アタックリール") { const n = 1 + Math.floor(Math.random() * 12); return Math.random() < 0.25 ? n * 2 : n; } // スロット: 1〜12回、揃うと2倍 (nda-wakka-slot-v1 battle側と25%統一)
  if (species === "ajurozak" && skillName === "アジュロラッシュ") return 5;
  if (species === "urshifu-rapid-gigantamax" && skillName === "キョダイレンゲキ") return 3;
  if (species === "urshifu-rapid" && skillName === "すいりゅうれんだ") return 3;
  if (species === "dragapult" && skillName === "ドラゴンアロー") return 2; // nda-dragapult-fixed-v1 120x2
  if (species === "mikasa2026" && skillName.startsWith("超硬質ブレード")) return 3; // nda-mikasa-20261222 90x3
  if (species === "konan2026" && skillName.startsWith("紙手裏剣")) return 3; // nda-kjhgrk-20261223 90x3
  if (species === "kenny2026" && skillName.startsWith("散弾銃射撃")) return 3; // nda-kjhgrk-20261223 90x3
  if (species === "neji" && skillName === "柔拳法・八卦六十四掌") return 5;
  if (skillName === "伝説の弓射") return 5;
  switch (species) {
    case "ganryu":
      return skillName === "燕返し" ? 2 : 1;
    case "yoshitsune":
      return skillName === "連続斬り" ? 2 : 1;
    case "megabeedrill":
      return skillName === "ダブルニードル" ? 2 : 1;
    case "megaheracross":
      return skillName === "ミサイルばり" || skillName === "ロックブラスト" ? 5 : 1;
    case "yusha11":
      return skillName === "つるぎのまい" ? 4 : 1;
    case "cloud":
      return skillName === "凶斬り" || skillName === "超究武神覇斬" ? 3 : 1;
    case "tifa":
      // ティファ's 秘技 forms of 強打 (player spec
      // 2026-12-10): 爆裂拳 and 掌打ラッシュ each
      // land four hits.
      return skillName === "爆裂拳" || skillName === "掌打ラッシュ" ? 4 : 1;
    case "brtung":
      // トゥントゥントゥンサフール's bat strikes three
      // times at 78 (バッチ43).
      return skillName === "トゥントゥントゥン・バット" ? 3 : 1;
    case "brcappuccino":
      // カプチーノ・アサシーノ's twin blades strike twice
      // at 104 (バッチ44).
      return skillName === "アサシーノ双刀" ? 2 : 1;
    case "tobirama":
      return skillName === "互乗起爆札" ? 4 : 1;
    case "sasuke-curse2":
      return skillName === "鳳仙火爪紅" ? 3 : 1;
    case "haku":
      return skillName === "魔鏡氷晶" ? 3 : 1;
    case "kiba":
      return skillName === "牙通牙" ? 3 : 1;
    case "barboros2026":
      return skillName === "闇竜のアギト（あんりゅうのアギト）" ? 4 : 1;
    case "lucci":
      // ロブ・ルッチ's 指銃・黄連 (player spec
      // 2026-12-18) strikes three times at 90.
      return skillName === "指銃・黄連（しがん・おうれん）" ? 3 : 1;
    case "pheromosa2026":
      // フェローチェ's トリプルアクセル (player spec
      // 2026-12-18) strikes three times at 80.
      return skillName === "トリプルアクセル" ? 3 : 1;
    case "melmetal":
      // メルメタル's ダブルパンツァー (player spec
      // 2026-12-11) strikes twice at 125.
      return skillName === "ダブルパンツァー" ? 2 : 1;
    case "bscrow":
      // クロウ's 毒ダガーの三連投: ランダムな相手へ3回攻撃.
      return skillName === "毒ダガーの三連投" ? 3 : 1;
    case "terrybogard":
      // テリー・ボガード's バーンナックル (player
      // spec 2026-12-10) strikes twice.
      return skillName === "バーンナックル" ? 2 : 1;
    default:
      return 1;
  }
}

// The power label printed in the orange round font: the
// plain number for ordinary skills, 威力×回数 for the
// multi-hit skills above, and "-" for powerless skills.
export function skillPowerLabel(skillName: string, power: number, species?: string | null): string {
  if (!power) return "-";
  if (species === "ffxwakka" && skillName === "アタックリール") return "25×？"; // nda-ff20261219-v1
  if (species === "ffxwakka" && skillName === "アタックリール") return `${power}×?`; // FFX スロット回数可変
  // nda-ff-20261219: ランダム回数・ランダム全体の表示。
  if (species === "ffxwakka" && skillName === "アタックリール") return "25×？";
  if (species === "ffxmagus" && skillName === "リトルナーレ") return "20×15";
  if (species === "ffxmagus" && skillName === "デルタアタック") return "25×6";
  const hits = skillHitCount(skillName, species);
  return hits > 1 ? `${power}×${hits}` : `${power}`;
}

// skillMarkText with the species-keyed scope overrides
// (see skillScopeMarkFor).
// Skill-name ruby (furigana) readings the player asked to
// show in small type above the name (2026-12-09: クザン's
// 氷河時代 reads アイス・エイジ).
export const SKILL_RUBY: Record<string, string> = {
  "静血装": "ブルート・ヴェーネ", // nda-bleach-200-v1
  "神聖滅矢": "ハイリッヒ・プファイル", // nda-bleach-200-v1
  "至近距離の霊子短弓": "れいしたんきゅう", // nda-bleach-200-v1
  "強い霊感": "れいかん", // nda-bleach-200-v1
  "夏梨流絶命シュート": "かりんりゅうぜつめいシュート", // nda-bleach-200-v1
  "家族の食卓": "かぞくのしょくたく", // nda-bleach-200-v1
  "滅却師の矜持": "めっきゃくしのきょうじ", // nda-bleach-200-v1
  "滅却師の教え": "めっきゃくしのおしえ", // nda-bleach-200-v1
  "乱装天傀": "らんそうてんがい", // nda-bleach-200-v1
  "母の祈り": "ははのいのり", // nda-bleach-200-v1
  "空手の受け返し": "からてのうけかえし", // nda-bleach-200-v1
  "回し蹴り": "まわしげり", // nda-bleach-200-v1
  "逃げ足の速さ": "にげあしのはやさ", // nda-bleach-200-v1
  "借り物の斬魄刀": "ざんぱくとう", // nda-bleach-200-v1
  "大声で撹乱": "かくらん", // nda-bleach-200-v1
  "度胸と機転": "どきょうときてん", // nda-bleach-200-v1
  "ガス缶の投擲": "とうてき", // nda-bleach-200-v1
  "携帯で情報共有": "けいたいでじょうほうきょうゆう", // nda-bleach-200-v1
  "教科書の知識": "きょうかしょのちしき", // nda-bleach-200-v1
  "高い霊感": "たかいれいかん", // nda-bleach-200-v1
  "観音寺弾": "キャノンボール", // nda-bleach-200-v1
  "二連観音寺弾": "ゴールデンキャノンボール", // nda-bleach-200-v1
  "危険認識": "きけんにんしき", // nda-bleach-200-v1
  "千連魄殺大砲": "せんれんばくさつたいほう", // nda-bleach-200-v1
  "千連魄殺大砲・斉射": "せんれんばくさつたいほう・せいしゃ", // nda-bleach-200-v1
  "負けず嫌い": "まけずぎらい", // nda-bleach-200-v1
  "無敵鉄棍": "むてきてっこん", // nda-bleach-200-v1
  "完現術の吸収": "フルブリングのきゅうしゅう", // nda-bleach-200-v1
  "過去への介入": "かこへのかいにゅう", // nda-bleach-200-v1
  "弱点を知る一太刀": "じゃくてんをしるひとたち", // nda-bleach-200-v1
  "ドールハウスへの招待": "ドールハウスへのしょうたい", // nda-bleach-200-v1
  "時の契約": "ときのけいやく", // nda-bleach-200-v1
  "時の炎": "ときのほのお", // nda-bleach-200-v1
  "大当たりの一撃": "おおあたりのいちげき", // nda-bleach-200-v1
  "確率操作の連打": "かくりつそうさのれんだ", // nda-bleach-200-v1
  "汚れたブーツの蹴り": "よごれたブーツのけり", // nda-bleach-200-v1
  "黒い液体を纏う蹴撃": "くろいえきたいをまとうしゅうげき", // nda-bleach-200-v1
  "晒し巻きの拳": "さらしまきのこぶし", // nda-bleach-200-v1
  "隊長格の一太刀": "たいちょうかくのひとたち", // nda-bleach-200-v1
  "満たせ・瓠丸": "ひさごまる", // nda-bleach-200-v1
  "朱色瓠丸": "あけいろひさごまる", // nda-bleach-200-v1
  "霊圧解析": "れいあつかいせき", // nda-bleach-200-v1
  "解析装置の干渉": "かいせきそうちのかんしょう", // nda-bleach-200-v1
  "技術開発局の防衛網": "ぎじゅつかいはつきょくのぼうえいもう", // nda-bleach-200-v1
  "春塵": "しゅんじん", // nda-bleach-200-v1
  "巻きて昇れ・春塵": "まきてのぼれ・しゅんじん", // nda-bleach-200-v1
  "劈烏": "つんざきがらす", // nda-bleach-200-v1
  "羽搏きなさい・劈烏": "はばたきなさい・つんざきがらす", // nda-bleach-200-v1
  "崩山": "ほうざん", // nda-bleach-200-v1
  "崩山剣舞": "ほうざんけんぶ", // nda-bleach-200-v1
  "土鯰": "つちなまず", // nda-bleach-200-v1
  "お早う・土鯰": "おはよう・つちなまず", // nda-bleach-200-v1
  "十三番隊の斬撃": "じゅうさんばんたいのざんげき", // nda-bleach-200-v1
  "浮竹隊への忠義": "うきたけたいへのちゅうぎ", // nda-bleach-200-v1
  "必死の一太刀": "ひっしのひとたち", // nda-bleach-200-v1
  "志乃との連携": "しのとのれんけい", // nda-bleach-200-v1
  "白打": "はくだ", // nda-bleach-200-v1
  "十一番隊の突撃": "じゅういちばんたいのとつげき", // nda-bleach-200-v1
  "区画封鎖の結界": "くかくふうさのけっかい", // nda-bleach-200-v1
  "異形の体術": "いぎょうのたいじゅつ", // nda-bleach-200-v1
  "霊圧記録": "れいあつきろく", // nda-bleach-200-v1
  "解析装置": "かいせきそうち", // nda-bleach-200-v1
  "伝令・通信支援": "でんれい・つうしんしえん", // nda-bleach-200-v1
  "墨月暈の吸収": "すみつきがさのきゅうしゅう", // nda-bleach-200-v1
  "墨月暈": "すみつきがさ", // nda-bleach-200-v1
  "覇錠空蔾": "はじょうくうり", // nda-bleach-200-v1
  "治療系鬼道": "ちりょうけいきどう", // nda-bleach-200-v1
  "救護班の連携": "きゅうごはんのれんけい", // nda-bleach-200-v1
  "素手の受け止め": "すでのうけとめ", // nda-bleach-200-v1
  "補給と治療": "ほきゅうとちりょう", // nda-bleach-200-v1
  "石波": "せっぱ", // nda-bleach-200-v1
  "連環石波扇": "れんかんせっぱせん", // nda-bleach-200-v1
  "十三番隊の剣術": "じゅうさんばんたいのけんじゅつ", // nda-bleach-200-v1
  "都の祈り": "みやこのいのり", // nda-bleach-200-v1
  "姉の祈り": "あねのいのり", // nda-bleach-200-v1
  "朽木家の約束": "くちきけのやくそく", // nda-bleach-200-v1
  "瞬閧": "しゅんこう", // nda-bleach-200-v1
  "瞬閧・炎の拳": "しゅんこう・ほのおのこぶし", // nda-bleach-200-v1
  "瞬閧・爆炎無双": "しゅんこう・ばくえんむそう", // nda-bleach-200-v1
  "銀白風花紗": "ぎんぱくかざはなのうすぎぬ", // nda-bleach-200-v1
  "六番隊隊長の斬撃": "ろくばんたいたいちょうのざんげき", // nda-bleach-200-v1
  "朽木家の威厳": "くちきけのいげん", // nda-bleach-200-v1
  "九天鏡谷": "くてんきょうこく", // nda-bleach-200-v1
  "艶羅鏡典": "えんらきょうてん", // nda-bleach-200-v1
  "艶羅鏡典・幻の鏡": "えんらきょうてん・まぼろしのかがみ", // nda-bleach-200-v1
  "餓樂廻廊": "ががくかいろう", // nda-bleach-200-v1
  "餓樂廻廊・卍解": "ががくかいろう・ばんかい", // nda-bleach-200-v1
  "雨露柘榴・体内刃": "うろざくろ・たいないば", // nda-bleach-200-v1
  "雨露柘榴・空間支配": "うろざくろ・くうかんしはい", // nda-bleach-200-v1
  "巨躯の圧": "きょくのあつ", // nda-bleach-200-v1
  "巨刀の斬撃": "きょとうのざんげき", // nda-bleach-200-v1
  "剣八の力押し": "けんぱちのちからおし", // nda-bleach-200-v1
  "全知全能": "ジ・アルマイティ", // nda-bleach-200-v1
  "魂の循環": "たましいのじゅんかん", // nda-bleach-200-v1
  "未来改変": "みらいかいへん", // nda-bleach-200-v1
  "静止": "せいし", // nda-bleach-200-v1
  "静止の眼": "せいしのめ", // nda-bleach-200-v1
  "星を巡れ・已己巳己巴": "ほしをめぐれ・いこみきどもえ", // nda-bleach-200-v1
  "葬送り記せ・已己巳己巴": "ほうむりしるせ・いこみきどもえ", // nda-bleach-200-v1
  "煙化": "えんか", // nda-bleach-200-v1
  "霊子の触手": "れいしのしょくしゅ", // nda-bleach-200-v1
  "霊子の海": "れいしのうみ", // nda-bleach-200-v1
  "歌匡の想い": "かきょうのおもい", // nda-bleach-200-v1
  "励ましの声": "はげましのこえ", // nda-bleach-200-v1
  "正義への祈り": "せいぎへのいのり", // nda-bleach-200-v1
  "貴族の護衛": "きぞくのごえい", // nda-bleach-200-v1
  "霊圧を隠す笠": "れいあつをかくすかさ", // nda-bleach-200-v1
  "霞大路家の威光": "かすみおうじけのいこう", // nda-bleach-200-v1
  "男爵蹴脚術": "バロン・プンタピエス", // nda-bleach-200-v1
  "単鳥嘴脚": "エル・ウノ・ピコテアル", // nda-bleach-200-v1
  "双鳥脚": "アベ・メジーソス", // nda-bleach-200-v1
  "断翼": "アラ・コルタドーラ", // nda-bleach-200-v1
  "断翼“散”": "アラ・コルタドーラ“さん”", // nda-bleach-200-v1
  "主よ我等を許し給え": "ディオス・ルエゴ・ノス・ペルドーネ", // nda-bleach-200-v1
  "龍哮拳": "リュヒル・デル・ドラゴン", // nda-bleach-200-v1
  "蒼角王子・突進": "デルトロ・とっしん", // nda-bleach-200-v1
  "突き砕け": "つきくだけ", // nda-bleach-200-v1
  "五鋏蟲の爪": "ティヘレタのつめ", // nda-bleach-200-v1
  "五鋏蟲の尾刃": "ティヘレタのびじん", // nda-bleach-200-v1
  "手甲掌": "パルマ・プランチャ", // nda-bleach-200-v1
  "火山獣の炎": "ボルカニカのほのお", // nda-bleach-200-v1
  "怪力の平手": "かいりきのひらて", // nda-bleach-200-v1
  "巨躯の圧し潰し": "きょくのへしつぶし", // nda-bleach-200-v1
  "響転": "ソニード", // nda-bleach-200-v1
  "鋼皮の爪": "イエロのつめ", // nda-bleach-200-v1
  "百刺毒娼の刃": "エスコロペンドラのやいば", // nda-bleach-200-v1
  "毒せ": "どくせ", // nda-bleach-200-v1
  "後方支援": "こうほうしえん", // nda-bleach-200-v1
  "虚弾": "バラ", // nda-bleach-200-v1
  "支援の霊圧": "しえんのれいあつ", // nda-bleach-200-v1
  "翼状爪弾": "ウニャ・ティロテアル", // nda-bleach-200-v1
  "翼状爪弾・一斉射": "いっせいしゃ", // nda-bleach-200-v1
  "霊子": "れいし）を込めた平手（ひらて", // nda-bleach-200-v1
  "舌柱砲": "レングア・トロンコ", // nda-bleach-200-v1
  "髑髏兵団": "がいこつへいだん", // nda-bleach-200-v1
  "巨大な体": "からだ）の突進（とっしん", // nda-bleach-200-v1
  "霊蟲": "れいちゅう）の体当たり（たいあたり", // nda-bleach-200-v1
  "記憶": "きおく）の疑似餌（ぎじえ", // nda-bleach-200-v1
  "伸ばした毛": "け）の攻撃（こうげき", // nda-bleach-200-v1
  "攻撃": "こうげき）しにくい姿（すがた）の疑似餌（ぎじえ", // nda-bleach-200-v1
  "斬魄刀消滅": "ざんぱくとうしょうめつ）の触腕（しょくわん", // nda-bleach-200-v1
  "触腕": "しょくわん）の斬魄刀消滅（ざんぱくとうしょうめつ", // nda-bleach-200-v1
  "霊体融合": "れいたいゆうごう", // nda-bleach-200-v1
  "虚": "ホロウ）の因子（いんし）侵食（しんしょく", // nda-bleach-200-v1
  "両腕": "りょううで）の刀状部位（とうじょうぶい", // nda-bleach-200-v1
  "角": "つの）の間（あいだ）からの虚閃（セロ", // nda-bleach-200-v1
  "兄": "あに）の執着（しゅうちゃく", // nda-bleach-200-v1
  "脚": "あし）と口（くち）の近距離攻撃（きんきょりこうげき", // nda-bleach-200-v1
  "巨体": "きょたい）の圧（あつ", // nda-bleach-200-v1
  "巨大": "きょだい）な体（からだ）の近接攻撃（きんせつこうげき", // nda-bleach-200-v1
  "音叉状": "おんさじょう）の舌（した", // nda-bleach-200-v1
  "浮遊": "ふゆう）する触手（しょくしゅ", // nda-bleach-200-v1
  "種": "たね）の弾（たま", // nda-bleach-200-v1
  "砂": "すな）の体（からだ）の再生（さいせい", // nda-bleach-200-v1
  "蟻地獄": "ありじごく", // nda-bleach-200-v1
  "怪槌": "エル・マルティージョ", // nda-bleach-200-v1
  "巨獣": "きょじゅう）の殴打（おうだ", // nda-bleach-200-v1
  "眼": "め）からの虚閃（セロ", // nda-bleach-200-v1
  "最初": "さいしょ）の虚（ホロウ）の咆哮（ほうこう", // nda-bleach-200-v1
  "背鰭": "せびれ）の体当たり（たいあたり", // nda-bleach-200-v1
  "紆余曲折": "ザ・ワインド", // nda-bleach-200-v1
  "体": "からだ）を捻（ね）じ曲（ま）げる指（ゆび", // nda-bleach-200-v1
  "捻": "ね）じ曲（ま）げ切断（せつだん", // nda-bleach-200-v1
  "咆哮": "ザ・ロア）の威圧（いあつ", // nda-bleach-200-v1
  "大猿": "おおざる）の腕（うで", // nda-bleach-200-v1
  "衝撃波": "しょうげきは）の咆哮（ほうこう", // nda-bleach-200-v1
  "異議": "ザ・クエスチョン）の饒舌（じょうぜつ", // nda-bleach-200-v1
  "存在": "そんざい）への異議（いぎ", // nda-bleach-200-v1
  "答": "こた）えられぬ異議（いぎ", // nda-bleach-200-v1
  "貴方自身": "ジ・ユアセルフ", // nda-bleach-200-v1
  "模倣": "もほう）した剣技（けんぎ", // nda-bleach-200-v1
  "完全模倣": "かんぜんもほう", // nda-bleach-200-v1
  "皇帝の姿での斬撃": "こうていのすがたでのざんげき", // nda-bleach-200-v1
  "聖痕": "スティグマ", // nda-bleach-200-v1
  "霊子を取り込む再生": "れいしをとりこむさいせい", // nda-bleach-200-v1
  "雷火": "らいか", // nda-bleach-200-v1
  "雷炎弾": "らいえんだん", // nda-bleach-200-v1
  "業炎龍牙・焔": "ごうえんりゅうが・ほむら", // nda-bleach-200-v1
  "烈風": "れっぷう", // nda-bleach-200-v1
  "烈風の回転斬撃": "れっぷうのかいてんざんげき", // nda-bleach-200-v1
  "斬魄刀への囁き": "ざんぱくとうへのささやき", // nda-bleach-200-v1
  "囁け、村正": "ささやけ、むらまさ", // nda-bleach-200-v1
  "斬魄刀の反乱": "ざんぱくとうのはんらん", // nda-bleach-200-v1
  "封印からの復活": "ふういんからのふっかつ", // nda-bleach-200-v1
  "村正による斬撃": "むらまさによるざんげき", // nda-bleach-200-v1
  "斬魄刀を扇動する囁き": "ざんぱくとうをせんどうするささやき", // nda-bleach-200-v1
  "メッサーとの融合": "めっさーとのゆうごう", // nda-bleach-200-v1
  "風の剣": "かぜのけん", // nda-bleach-200-v1
  "風と大気の摩擦による雷": "かぜとたいきのまさつによるかみなり", // nda-bleach-200-v1
  "人を操る歌": "ひとをあやつるうた", // nda-bleach-200-v1
  "ゲーテの火炎": "げーてのかえん", // nda-bleach-200-v1
  "金色の炎との融合": "こんじきのほのおとのゆうごう", // nda-bleach-200-v1
  "フリードの変幻": "ふりーどのへんげん", // nda-bleach-200-v1
  "フリードの蛇撃": "ふりーどのじゃげき", // nda-bleach-200-v1
  "魂魄の吸収": "こんぱくのきゅうしゅう", // nda-bleach-200-v1
  "バウラの出現": "ばうらのしゅつげん", // nda-bleach-200-v1
  "吸収した霊子の鬼道": "きゅうしゅうしたれいしのきどう", // nda-bleach-200-v1
  "リズの高速侵入": "りずのこうそくしんにゅう", // nda-bleach-200-v1
  "リズの乗っ取り": "りずののっとり", // nda-bleach-200-v1
  "ビットの毒": "びっとのどく", // nda-bleach-200-v1
  "ダルクの再結合": "だるくのさいけつごう", // nda-bleach-200-v1
  "ダルクの鉄球": "だるくのてっきゅう", // nda-bleach-200-v1
  "鉄の巣": "てつのす", // nda-bleach-200-v1
  "虹霞の光刃": "にじがすみのこうじん", // nda-bleach-200-v1
  "虹霞": "にじがすみ", // nda-bleach-200-v1
  "彩玉虹霞": "さいぎょくにじがすみ", // nda-bleach-200-v1
  "思念珠の記憶": "しねんじゅのきおく", // nda-bleach-200-v1
  "弥勒丸": "みろくまる", // nda-bleach-200-v1
  "夕闇に誘え、弥勒丸": "ゆうやみにいざなえ、みろくまる", // nda-bleach-200-v1
  "ダークワンの首領": "だーくわんのしゅりょう", // nda-bleach-200-v1
  "欠魂の武器": "けっこんのぶき", // nda-bleach-200-v1
  "姿を消す瞬歩": "すがたをけすしゅんぽ", // nda-bleach-200-v1
  "氷輪丸": "ひょうりんまる", // nda-bleach-200-v1
  "王印の力・氷竜": "おういんのちから・ひょうりゅう", // nda-bleach-200-v1
  "炎の障壁": "ほのおのしょうへき", // nda-bleach-200-v1
  "高速の炎弾": "こうそくのえんだん", // nda-bleach-200-v1
  "炎の分身": "ほのおのぶんしん", // nda-bleach-200-v1
  "触手の再生": "しょくしゅのさいせい", // nda-bleach-200-v1
  "鞭状の触手": "べんじょうのしょくしゅ", // nda-bleach-200-v1
  "触手の乱舞": "しょくしゅのらんぶ", // nda-bleach-200-v1
  "霊子の吸収": "れいしのきゅうしゅう", // nda-bleach-200-v1
  "溜めた霊子のエネルギー弾": "ためたれいしのえねるぎーだん", // nda-bleach-200-v1
  "武器を飲み込む口": "ぶきをのみこむくち", // nda-bleach-200-v1
  "地獄の鎖": "じごくのくさり", // nda-bleach-200-v1
  "黒い刀": "くろいかたな", // nda-bleach-200-v1
  "青いエネルギーの斬撃": "あおいえねるぎーのざんげき", // nda-bleach-200-v1
  "卍解・天鎖斬月": "てんさざんげつ", // nda-bleach-100-v1
  "月牙天衝": "げつがてんしょう", // nda-bleach-100-v1
  "月牙十字衝": "げつがじゅうじしょう", // nda-bleach-100-v1
  "袖白雪": "そでのしらゆき", // nda-bleach-100-v1
  "次の舞・白漣": "つぎのまい・はくれん", // nda-bleach-100-v1
  "白霞罸": "はっかのとがめ", // nda-bleach-100-v1
  "盾舜六花": "しゅんしゅんりっか", // nda-bleach-100-v1
  "孤天斬盾": "こてんざんしゅん", // nda-bleach-100-v1
  "双天帰盾": "そうてんきしゅん", // nda-bleach-100-v1
  "巨人の右腕": "ブラソ・デレチャ・デ・ヒガンテ", // nda-bleach-100-v1
  "巨人の一撃": "エル・ディレクト", // nda-bleach-100-v1
  "魔人の一撃": "ラ・ムエルテ", // nda-bleach-100-v1
  "飛廉脚": "ひれんきゃく", // nda-bleach-100-v1
  "光の雨": "リヒト・レーゲン", // nda-bleach-100-v1
  "完全反立": "アンチサーシス", // nda-bleach-100-v1
  "突ッ撥ね紅姫": "つっぱねべにひめ", // nda-bleach-100-v1
  "啼け紅姫": "なけべにひめ", // nda-bleach-100-v1
  "縛り紅姫・火遊紅姫 数珠繋": "しばりべにひめ・ひあそびべにひめじゅずつなぎ", // nda-bleach-100-v1
  "空蝉": "うつせみ", // nda-bleach-100-v1
  "雷王拳": "らいおうけん", // nda-bleach-100-v1
  "瞬閧・雷神戦形": "しゅんこう・らいじんせんけい", // nda-bleach-100-v1
  "鬼道衆総帥": "きどうしゅうそうすい", // nda-bleach-100-v1
  "破道の八十八・飛竜撃賊震天雷炮": "はどうのはちじゅうはち・ひりゅうげきぞくしんてんらいほう", // nda-bleach-100-v1
  "時間停止": "じかんていし", // nda-bleach-100-v1
  "剡月": "えんげつ", // nda-bleach-100-v1
  "鬼デコピン": "おにでこぴん", // nda-bleach-100-v1
  "花鶴射法": "かかくしゃほう", // nda-bleach-100-v1
  "破道の六十三・雷吼炮": "はどうのろくじゅうさん・らいこうほう", // nda-bleach-100-v1
  "花鶴射法・拘咲": "かかくしゃほう・かぎざき", // nda-bleach-100-v1
  "残日獄衣": "ざんじつごくい", // nda-bleach-100-v1
  "旭日刃": "きょくじつじん", // nda-bleach-100-v1
  "天地灰尽": "てんちかいじん", // nda-bleach-100-v1
  "花天狂骨枯松心中": "かてんきょうこつからまつしんじゅう", // nda-bleach-100-v1
  "影鬼": "かげおに", // nda-bleach-100-v1
  "糸切鋏血染喉": "いときりばさみちぞめののどぶえ", // nda-bleach-100-v1
  "隠密機動": "おんみつきどう", // nda-bleach-100-v1
  "雀蜂": "すずめばち", // nda-bleach-100-v1
  "雀蜂雷公鞭": "じゃくほうらいこうべん", // nda-bleach-100-v1
  "神殺鎗の猛毒": "かみしにのやりのもうどく", // nda-bleach-100-v1
  "神鎗": "しんそう", // nda-bleach-100-v1
  "無踏連刃": "ぶとうれんば", // nda-bleach-100-v1
  "金沙羅舞踏団": "きんしゃらぶとうだん", // nda-bleach-100-v1
  "金沙羅奏曲第十一番“十六夜薔薇”": "きんしゃらそうきょくだいじゅういちばん“いざよいばら”", // nda-bleach-100-v1
  "第一の演目 海流": "シー・ドリフト", // nda-bleach-100-v1
  "初代剣八": "しょだいけんぱち", // nda-bleach-100-v1
  "肉雫唼": "みなづき", // nda-bleach-100-v1
  "皆尽": "みなづき", // nda-bleach-100-v1
  "完全催眠": "かんぜんさいみん", // nda-bleach-100-v1
  "雷吼炮": "らいこうほう", // nda-bleach-100-v1
  "黒棺": "くろひつぎ", // nda-bleach-100-v1
  "虚化": "こか", // nda-bleach-100-v1
  "逆撫": "さかなで", // nda-bleach-100-v1
  "逆様邪八宝塞": "さかしまよこしまはっぽうふさがり", // nda-bleach-100-v1
  "無傷圏": "むしょうけん", // nda-bleach-100-v1
  "千本桜": "せんぼんざくら", // nda-bleach-100-v1
  "千本桜景厳": "せんぼんざくらかげよし", // nda-bleach-100-v1
  "明王との連動": "みょうおうとのれんどう", // nda-bleach-100-v1
  "天譴": "てんけん", // nda-bleach-100-v1
  "黒縄天譴明王": "こくじょうてんげんみょうおう", // nda-bleach-100-v1
  "清虫": "すずむし", // nda-bleach-100-v1
  "清虫終式・閻魔蟋蟀": "すずむしついしき・えんまこおろぎ", // nda-bleach-100-v1
  "断地風": "たちかぜ", // nda-bleach-100-v1
  "鐵拳断風": "てっけんたちかぜ", // nda-bleach-100-v1
  "天相従臨": "てんそうじゅうりん", // nda-bleach-100-v1
  "氷竜旋尾": "ひょうりゅうせんび", // nda-bleach-100-v1
  "氷天百華葬": "ひょうてんひゃっかそう", // nda-bleach-100-v1
  "戦闘狂": "せんとうきょう", // nda-bleach-100-v1
  "野晒": "のざらし", // nda-bleach-100-v1
  "両断": "りょうだん", // nda-bleach-100-v1
  "超人薬": "ちょうじんやく", // nda-bleach-100-v1
  "疋殺地蔵": "あしそぎじぞう", // nda-bleach-100-v1
  "金色疋殺地蔵": "こんじきあしそぎじぞう", // nda-bleach-100-v1
  "双魚理": "そうぎょのことわり", // nda-bleach-100-v1
  "神掛": "かみかけ", // nda-bleach-100-v1
  "回道": "かいどう", // nda-bleach-100-v1
  "凍雲": "いてぐも", // nda-bleach-100-v1
  "奔れ・凍雲": "はしれ・いてぐも", // nda-bleach-100-v1
  "天狗丸": "てんぐまる", // nda-bleach-100-v1
  "打ち砕け・天狗丸": "うちくだけ・てんぐまる", // nda-bleach-100-v1
  "厳霊丸": "ごんりょうまる", // nda-bleach-100-v1
  "黄煌厳霊離宮": "こうこうごんりょうりきゅう", // nda-bleach-100-v1
  "八鏡剣": "はっきょうけん", // nda-bleach-100-v1
  "鬼道・縛道": "きどう・ばくどう", // nda-bleach-100-v1
  "神剣・八鏡剣": "しんけん・はっきょうけん", // nda-bleach-100-v1
  "五形頭": "げげつぶり", // nda-bleach-100-v1
  "打っ潰せ・五形頭": "ぶっつぶせ・げげつぶり", // nda-bleach-100-v1
  "侘助": "わびすけ", // nda-bleach-100-v1
  "面を上げろ・侘助": "おもてをあげろ・わびすけ", // nda-bleach-100-v1
  "飛梅": "とびうめ", // nda-bleach-100-v1
  "弾け・飛梅": "はじけ・とびうめ", // nda-bleach-100-v1
  "蛇尾丸": "ざびまる", // nda-bleach-100-v1
  "双王蛇尾丸": "そうおうざびまる", // nda-bleach-100-v1
  "風死": "かぜしに", // nda-bleach-100-v1
  "風死絞縄": "ふしのこうじょう", // nda-bleach-100-v1
  "灰猫": "はいねこ", // nda-bleach-100-v1
  "唸れ・灰猫": "うなれ・はいねこ", // nda-bleach-100-v1
  "野生の勘": "やせいのかん", // nda-bleach-100-v1
  "三歩剣獣": "さんぽけんじゅう", // nda-bleach-100-v1
  "でておいで・三歩剣獣": "さんぽけんじゅう", // nda-bleach-100-v1
  "鬼灯丸": "ほおずきまる", // nda-bleach-100-v1
  "龍紋鬼灯丸": "りゅうもんほおずきまる", // nda-bleach-100-v1
  "瑠璃色孔雀": "るりいろくじゃく", // nda-bleach-100-v1
  "藤孔雀": "ふじくじゃく", // nda-bleach-100-v1
  "眠八號": "ねむりはちごう", // nda-bleach-100-v1
  "義魂": "ぎこん）の献身（けんしん", // nda-bleach-100-v1
  "捩花": "ねじばな", // nda-bleach-100-v1
  "破道の三十一 赤火砲": "はどうのさんじゅういちしゃっかほう", // nda-bleach-100-v1
  "斬魄刀による斬撃": "名称不明", // nda-bleach-100-v1
  "鉄漿蜻蛉": "はぐろとんぼ", // nda-bleach-100-v1
  "虚閃": "セロ", // nda-bleach-100-v1
  "馘大蛇": "くびきりおろち", // nda-bleach-100-v1
  "虚化の蹴撃": "きょかのしゅうげき", // nda-bleach-100-v1
  "縛道の六十三 鎖条鎖縛": "ばくどうのろくじゅうさんさじょうさばく", // nda-bleach-100-v1
  "縛道の七十五 五柱鉄貫": "ばくどうのななじゅうごごちゅうてっかん", // nda-bleach-100-v1
  "マシロ・スーパー虚閃": "ましろ・すーぱーせろ", // nda-bleach-100-v1
  "破道の四 白雷": "はどうのよんびゃくらい", // nda-bleach-100-v1
  "一文字": "いちもんじ", // nda-bleach-100-v1
  "しら筆一文字": "しらふでいちもんじ", // nda-bleach-100-v1
  "鞘伏": "さやふし", // nda-bleach-100-v1
  "浅打": "あさうち）の連閃（れんせん", // nda-bleach-100-v1
  "雷迅": "らいじん", // nda-bleach-100-v1
  "金毘迦": "きんぴか", // nda-bleach-100-v1
  "白骨地獄": "はっこつじごく）の湯（ゆ", // nda-bleach-100-v1
  "刺絡": "しがらみ", // nda-bleach-100-v1
  "娑闥迦羅骸刺絡辻": "しゃたつからがらしがらみのつじ", // nda-bleach-100-v1
  "命の料理": "いのちのりょうり", // nda-bleach-100-v1
  "無限装弾虚閃": "せろ・めとらじぇった", // nda-bleach-100-v1
  "群狼": "ロス・ロボス）の狼弾（ろうだん", // nda-bleach-100-v1
  "死の息吹": "れすぴら", // nda-bleach-100-v1
  "滅亡の斧": "ぐらん・かいーだ", // nda-bleach-100-v1
  "戦雫": "ら・ごーた", // nda-bleach-100-v1
  "断瀑": "かすけーだ", // nda-bleach-100-v1
  "超速再生": "ちょうそくさいせい", // nda-bleach-100-v1
  "黒虚閃": "せろ・おすきゅらす", // nda-bleach-100-v1
  "雷霆の槍": "らんさ・でる・れらんぱーご", // nda-bleach-100-v1
  "聖哭螳螂": "サンタテレサ）の鎌（かま", // nda-bleach-100-v1
  "豹鉤": "がら・で・ら・ぱんてら", // nda-bleach-100-v1
  "豹王の爪": "ですがあるん", // nda-bleach-100-v1
  "愛": "アモール", // nda-bleach-100-v1
  "双児響転": "ヘメロス・ソニード", // nda-bleach-100-v1
  "守胚姿勢": "エル・エンブリオン", // nda-bleach-100-v1
  "人形芝居": "テアトロ・デ・ティテレ", // nda-bleach-100-v1
  "受胎告知": "ガブリエール", // nda-bleach-100-v1
  "認識同期": "にんしきどうき", // nda-bleach-100-v1
  "喰虚": "グロトネリア", // nda-bleach-100-v1
  "憤獣": "イーラ", // nda-bleach-100-v1
  "魂吸": "ごんずい", // nda-bleach-100-v1
  "羚騎士": "ガミューサ", // nda-bleach-100-v1
  "重奏虚閃": "セロ・ドーブル", // nda-bleach-100-v1
  "翠の射槍": "ランサドール・ヴェルデ", // nda-bleach-100-v1
  "超加速": "ちょうかそく", // nda-bleach-100-v1
  "無限の滑走": "インフィナイト・スリック", // nda-bleach-100-v1
  "融合虚閃": "セロ・シンクレティコ", // nda-bleach-100-v1
  "体内収納": "たいないしゅうのう", // nda-bleach-100-v1
  "蔦嬢": "トレパドーラ", // nda-bleach-100-v1
  "蝕槍": "ランサ・テンタクーロ", // nda-bleach-100-v1
  "旋腕陣": "ラ・ヘリーセ", // nda-bleach-100-v1
  "滅火皇子": "エスティンギル", // nda-bleach-100-v1
  "百奇皇手": "センチュリオン", // nda-bleach-100-v1
  "宮廷薔薇園ノ美女王": "レイナ・デ・ロサス", // nda-bleach-100-v1
  "白薔薇ノ刑": "ロサ・ブランカ", // nda-bleach-100-v1
  "空戦鷲": "アギラ", // nda-bleach-100-v1
  "餓翼連砲": "デボラル・プルーマ", // nda-bleach-100-v1
  "噴血餓相": "デボラル・エルプシオン", // nda-bleach-100-v1
  "彫面": "アフィナール", // nda-bleach-100-v1
  "海王鋏": "ティヘラス・ネプトゥネア", // nda-bleach-100-v1
  "呼虚笛": "シルビード", // nda-bleach-100-v1
  "鋼皮": "イエロ", // nda-bleach-100-v1
  "巨腕鯨": "カルデロン", // nda-bleach-100-v1
  "虎牙迅風": "ティグレストーク", // nda-bleach-100-v1
  "双射牙": "ミシル・ディエンテ", // nda-bleach-100-v1
  "虎牙迅風・大剣": "ティグレストーク・エル・サーブル", // nda-bleach-100-v1
  "踏み潰せ": "ふみつぶせ", // nda-bleach-100-v1
  "巨象兵": "マムート", // nda-bleach-100-v1
  "碧鹿闘女": "シエルバ", // nda-bleach-100-v1
  "角輪": "プルセラ・クエルノ", // nda-bleach-100-v1
  "金獅子将": "レオーナ", // nda-bleach-100-v1
  "混獣神": "キメラ・パルカ", // nda-bleach-100-v1
  "白蛇姫": "アナコンダ", // nda-bleach-100-v1
  "蛇殻砦": "ミューダ", // nda-bleach-100-v1
  "牙鎧士": "ベルーガ", // nda-bleach-100-v1
  "視虚閃": "セロ・コルネア", // nda-bleach-100-v1
  "牙盾": "プラート・コルミージョ", // nda-bleach-100-v1
  "聖文字“A”全知全能": "ジ・オールマイティ", // nda-bleach-100-v1
  "大聖弓": "ザンクト・ボーゲン", // nda-bleach-100-v1
  "聖別": "アウスヴェーレン", // nda-bleach-100-v1
  "世界調和": "せかいちょうわ", // nda-bleach-100-v1
  "霊子兵装の剣": "れいしへいそうのけん", // nda-bleach-100-v1
  "身代わりの盾": "フロイントシルト", // nda-bleach-100-v1
  "強制執行": "きょうせいしっこう", // nda-bleach-100-v1
  "神経侵食": "しんけいしんしょく", // nda-bleach-100-v1
  "神経による肉体支配": "しんけいによるにくたいしはい", // nda-bleach-100-v1
  "致死量": "ちしりょう", // nda-bleach-100-v1
  "毒入りボール": "ギフト・バル", // nda-bleach-100-v1
  "猛毒領域": "ギフト・ベライヒ", // nda-bleach-100-v1
  "奇跡": "きせき", // nda-bleach-100-v1
  "希望の剣": "ホーフヌング", // nda-bleach-100-v1
  "神の権能": "アシュトニグ", // nda-bleach-100-v1
  "万物貫通": "ばんぶつかんつう", // nda-bleach-100-v1
  "ディアグラムの狙撃": "ディアグラムのそげき", // nda-bleach-100-v1
  "灼熱": "しゃくねつ", // nda-bleach-100-v1
  "バーナーフィンガー1": "ワン", // nda-bleach-100-v1
  "恐怖の棘": "きょうふのとげ", // nda-bleach-100-v1
  "滅却師完聖体": "クインシー・フォルシュテンディッヒ", // nda-bleach-100-v1
  "食いしん坊": "くいしんぼう", // nda-bleach-100-v1
  "巨大な口で噛み砕く": "きょだいなくちでかみくだく", // nda-bleach-100-v1
  "神の飢え": "ガガエル", // nda-bleach-100-v1
  "爆撃": "ばくげき", // nda-bleach-100-v1
  "霊子爆弾": "れいしばくだん", // nda-bleach-100-v1
  "神の炎": "ゾフィエル", // nda-bleach-100-v1
  "死者": "ししゃ", // nda-bleach-100-v1
  "血飛沫": "ちしぶき", // nda-bleach-100-v1
  "神の死": "アザルビオラ", // nda-bleach-100-v1
  "力": "ちから", // nda-bleach-100-v1
  "建造物を投げ飛ばす": "けんぞうぶつをなげとばす", // nda-bleach-100-v1
  "神の力": "ポーニポラ", // nda-bleach-100-v1
  "雷霆": "らいてい", // nda-bleach-100-v1
  "雷撃": "らいげき", // nda-bleach-100-v1
  "電滅刑": "エレクトロキューション", // nda-bleach-100-v1
  "夢想家": "むそうか", // nda-bleach-100-v1
  "想像した銃撃": "そうぞうしたじゅうげき", // nda-bleach-100-v1
  "隕石召喚": "いんせきしょうかん", // nda-bleach-100-v1
  "二丁拳銃の速射": "にちょうけんじゅうのそくしゃ", // nda-bleach-100-v1
  "神速の狙撃": "しんそくのそげき", // nda-bleach-100-v1
  "大量虐殺": "たいりょうぎゃくさつ", // nda-bleach-100-v1
  "霊子兵装の投擲": "れいしへいそうのとうてき", // nda-bleach-100-v1
  "奪った卍解・黄煌厳霊離宮": "うばったばんかい・こうこうごんりょうりきゅう", // nda-bleach-100-v1
  "鋼鉄": "こうてつ", // nda-bleach-100-v1
  "鋼鉄の拳": "こうてつのこぶし", // nda-bleach-100-v1
  "鋼の体当たり": "はがねのたいあたり", // nda-bleach-100-v1
  "データ分析": "データぶんせき", // nda-bleach-100-v1
  "ミサイル斉射": "ミサイルせいしゃ", // nda-bleach-100-v1
  "無防備": "むぼうび", // nda-bleach-100-v1
  "霊圧の穴を突く": "れいあつのあなをつく", // nda-bleach-100-v1
  "観察眼の拘束": "かんさつがんのこうそく", // nda-bleach-100-v1
  "監獄": "かんごく", // nda-bleach-100-v1
  "霊子の檻": "れいしのおり", // nda-bleach-100-v1
  "英雄": "えいゆう", // nda-bleach-100-v1
  "溶接": "ようせつ", // nda-heroaca-99-v1
  "早業着工ウェルドクラフト": "はやわざちゃっこうウェルドクラフト", // nda-heroaca-99-v1
  "旋回": "せんかい", // nda-heroaca-99-v1
  "全身旋回": "ぜんしんせんかい", // nda-heroaca-99-v1
  "刃鋭": "じんえい", // nda-heroaca-99-v1
  "全身の刃": "ぜんしんのやいば", // nda-heroaca-99-v1
  "黒": "ブラック", // nda-heroaca-99-v1
  "影からの奇襲": "かげからのきしゅう", // nda-heroaca-99-v1
  "大拳": "たいけん", // nda-heroaca-99-v1
  "サイズ変更": "へんこう）の投擲（とうてき", // nda-heroaca-99-v1
  "巨大化": "きょだいか）した瓦礫（がれき", // nda-heroaca-99-v1
  "キノコの胞子": "ほうし", // nda-heroaca-99-v1
  "茨": "いばら）の鞭（むち", // nda-heroaca-99-v1
  "獣": "けもの）の爪撃（そうげき", // nda-heroaca-99-v1
  "衝撃": "しょうげき）の追撃（ついげき", // nda-heroaca-99-v1
  "角砲": "ホーンホウ", // nda-heroaca-99-v1
  "空気凝固": "くうきぎょうこ", // nda-heroaca-99-v1
  "空気": "くうき）の壁（かべ", // nda-heroaca-99-v1
  "凝固": "ぎょうこ）した空気（くうき）の塊（かたまり", // nda-heroaca-99-v1
  "分割": "ぶんかつ）した体（からだ）の襲撃（しゅうげき", // nda-heroaca-99-v1
  "パーツの拘束": "こうそく", // nda-heroaca-99-v1
  "擬音": "ぎおん）の具現化（ぐげんか", // nda-heroaca-99-v1
  "柔化": "じゅうか", // nda-heroaca-99-v1
  "泥": "どろ）に沈（しず）める策（さく", // nda-heroaca-99-v1
  "セメダインの噴射": "ふんしゃ", // nda-heroaca-99-v1
  "接着剤": "せっちゃくざい）の塊（かたまり", // nda-heroaca-99-v1
  "コピーした個性": "こせい", // nda-heroaca-99-v1
  "複数": "ふくすう）の個性（こせい）の切替（きりかえ", // nda-heroaca-99-v1
  "鱗": "うろこ", // nda-heroaca-99-v1
  "ベイビーの整備": "べいびーのせいび", // nda-heroaca-99-v1
  "ズーム": "ずーむ", // nda-heroaca-99-v1
  "サポートアイテムの試作品": "さぽーとあいてむのしさくひん", // nda-heroaca-99-v1
  "ペルソナコード": "ぺるそなこーど", // nda-heroaca-99-v1
  "洗脳": "せんのう", // nda-heroaca-99-v1
  "熱血": "ねっけつ）の旋風（せんぷう", // nda-heroaca-99-v1
  "旋風": "せんぷう", // nda-heroaca-99-v1
  "爆風": "ばくふう）の巻き上げ（まきあげ", // nda-heroaca-99-v1
  "幻惑": "げんわく）の残像（ざんぞう", // nda-heroaca-99-v1
  "幻の誘導": "まぼろしのゆうどう", // nda-heroaca-99-v1
  "精肉": "せいにく）の再形成（さいけいせい", // nda-heroaca-99-v1
  "肉塊": "にくかい）の操作（そうさ", // nda-heroaca-99-v1
  "余震": "よしん）の反動（はんどう", // nda-heroaca-99-v1
  "揺らす": "ゆらす", // nda-heroaca-99-v1
  "大地震動": "だいちしんどう", // nda-heroaca-99-v1
  "体毛": "たいもう）のクッション（くっしょん", // nda-heroaca-99-v1
  "伸毛": "しんもう", // nda-heroaca-99-v1
  "ハイスペック": "はいすぺっく", // nda-heroaca-99-v1
  "校長": "こうちょう）の采配（さいはい", // nda-heroaca-99-v1
  "雄英": "ゆうえい）の防衛網（ぼうえいもう", // nda-heroaca-99-v1
  "B組": "びーぐみ）の担任（たんにん", // nda-heroaca-99-v1
  "操血": "そうけつ", // nda-heroaca-99-v1
  "血": "ち）の拘束（こうそく", // nda-heroaca-99-v1
  "ステージ設営": "すてーじせつえい", // nda-heroaca-99-v1
  "セメント": "せめんと", // nda-heroaca-99-v1
  "コンクリートの壁": "こんくりーとのかべ", // nda-heroaca-99-v1
  "分身": "ぶんしん）の影武者（かげむしゃ", // nda-heroaca-99-v1
  "鉄爪": "てっそう）の掘削（くっさく", // nda-heroaca-99-v1
  "地中": "ちちゅう）からの奇襲（きしゅう", // nda-heroaca-99-v1
  "スナイプ": "すないぷ", // nda-heroaca-99-v1
  "ホーミング": "ほーみんぐ）の先制（せんせい", // nda-heroaca-99-v1
  "追尾弾": "ついびだん）の連射（れんしゃ", // nda-heroaca-99-v1
  "災害救助": "さいがいきゅうじょ）の心得（こころえ", // nda-heroaca-99-v1
  "ブラックホール": "ぶらっくほーる", // nda-heroaca-99-v1
  "救助": "きゅうじょ）の吸引（きゅういん", // nda-heroaca-99-v1
  "犬": "いぬ）の嗅覚（きゅうかく", // nda-heroaca-99-v1
  "猟犬": "りょうけん）の突進（とっしん", // nda-heroaca-99-v1
  "唸り声": "うなりごえ）の威圧（いあつ", // nda-heroaca-99-v1
  "紙肢": "しし）の潜入（せんにゅう", // nda-heroaca-99-v1
  "忍法千枚通し": "にんぽうせんまいどおし", // nda-heroaca-99-v1
  "樹木": "じゅもく）の盾（たて", // nda-heroaca-99-v1
  "先制必縛ウルシ鎖牢": "せんせいひつばくうるしさろう", // nda-heroaca-99-v1
  "キャニオンカノン": "きゃにおんかのん", // nda-heroaca-99-v1
  "タイタンクリフ": "たいたんくりふ", // nda-heroaca-99-v1
  "鯱": "しゃち）の威圧（いあつ", // nda-heroaca-99-v1
  "超音波": "ちょうおんぱ", // nda-heroaca-99-v1
  "竜": "りゅう）の翼（つばさ", // nda-heroaca-99-v1
  "ドラグーンパニッシュ": "どらぐーんぱにっしゅ", // nda-heroaca-99-v1
  "ウイングスラッシュ": "ういんぐすらっしゅ", // nda-heroaca-99-v1
  "盾": "シールド", // nda-heroaca-99-v1
  "泡": "あわ）の救助（きゅうじょ", // nda-heroaca-99-v1
  "鎧武者": "よろいむしゃ）の斬撃（ざんげき", // nda-heroaca-99-v1
  "武者": "むしゃ）の構え（かまえ", // nda-heroaca-99-v1
  "施錠": "せじょう", // nda-heroaca-99-v1
  "固定": "こてい）した瓦礫（がれき）の落下（らっか", // nda-heroaca-99-v1
  "燃髪": "ねんぱつ）の加速（かそく", // nda-heroaca-99-v1
  "堅実": "けんじつ）な支援（しえん", // nda-heroaca-99-v1
  "水": "みず）の援護（えんご", // nda-heroaca-99-v1
  "私怨": "しえん）で動（うご）かない信条（しんじょう", // nda-heroaca-99-v1
  "海": "うみ）の救助（きゅうじょ", // nda-heroaca-99-v1
  "ジェット噴射": "ふんしゃ）の加速（かそく", // nda-heroaca-99-v1
  "エアジェットの急降下": "きゅうこうか", // nda-heroaca-99-v1
  "パワー系": "けい）の意地（いじ", // nda-heroaca-99-v1
  "滑走": "かっそう）の加速（かそく", // nda-heroaca-99-v1
  "滑": "すべ）り込（こ）みの後始末（あとしまつ", // nda-heroaca-99-v1
  "テレパスの指揮": "しき", // nda-heroaca-99-v1
  "司令塔": "しれいとう）の格闘（かくとう", // nda-heroaca-99-v1
  "土流": "どりゅう）の地形（ちけい）操作（そうさ", // nda-heroaca-99-v1
  "土獣": "どじゅう", // nda-heroaca-99-v1
  "サーチの弱点": "じゃくてん）把握（はあく", // nda-heroaca-99-v1
  "盛": "も）り上（あ）げ役（やく）の応援（おうえん", // nda-heroaca-99-v1
  "軟体": "なんたい）の伸（の）びる拳（こぶし", // nda-heroaca-99-v1
  "ターボヒーローの指揮": "しき", // nda-heroaca-99-v1
  "エンジンの全開": "ぜんかい", // nda-heroaca-99-v1
  "バブルの分配": "ぶんぱい", // nda-heroaca-99-v1
  "ライオンの威圧": "いあつ", // nda-heroaca-99-v1
  "ライオンの爪": "つめ", // nda-heroaca-99-v1
  "獅子": "しし）の咆哮（ほうこう", // nda-heroaca-99-v1
  "ワープゲートの転移": "てんい", // nda-heroaca-99-v1
  "空間": "くうかん）の狭間（はざま", // nda-heroaca-99-v1
  "磁力": "じりょく）の姉御肌（あねごはだ", // nda-heroaca-99-v1
  "反発破局": "はんぱつはきょく）・夜逃（よに）げ砲（ほう", // nda-heroaca-99-v1
  "歯刃": "しじん", // nda-heroaca-99-v1
  "筋肉増強": "きんにくぞうきょう", // nda-heroaca-99-v1
  "筋繊維": "きんせんい）の鎧（よろい", // nda-heroaca-99-v1
  "ガスの感知": "かんち", // nda-heroaca-99-v1
  "拳銃": "けんじゅう）の射撃（しゃげき", // nda-heroaca-99-v1
  "耐久": "たいきゅう", // nda-heroaca-99-v1
  "モールの突進": "とっしん", // nda-heroaca-99-v1
  "摂生": "せっせい", // nda-heroaca-99-v1
  "個性複製": "こせいふくせい）の実験（じっけん", // nda-heroaca-99-v1
  "ストレスの蓄積": "ちくせき", // nda-heroaca-99-v1
  "煽動": "せんどう）の演説（えんぜつ", // nda-heroaca-99-v1
  "心求党": "しんきゅうとう）の演説（えんぜつ", // nda-heroaca-99-v1
  "地雷": "じらい", // nda-heroaca-99-v1
  "情報工作": "じょうほうこうさく", // nda-heroaca-99-v1
  "人形": "ひとがた", // nda-heroaca-99-v1
  "氷操": "ひょうそう）の冷気（れいき", // nda-heroaca-99-v1
  "氷結": "ひょうけつ）の波濤（はとう", // nda-heroaca-99-v1
  "髪": "かみ）の弾丸（だんがん）の曲射（きょくしゃ", // nda-heroaca-99-v1
  "弾性": "エラスティシティ）の膜（まく", // nda-heroaca-99-v1
  "短針": "たんしん）の静止（せいし", // nda-heroaca-99-v1
  "長針": "ちょうしん", // nda-heroaca-99-v1
  "擬態": "ぎたい）の迷宮（めいきゅう", // nda-heroaca-99-v1
  "生": "い）きる迷宮（めいきゅう", // nda-heroaca-99-v1
  "活力を奪う吸息": "きゅうそく", // nda-heroaca-99-v1
  "触": "ふ）れて吸息（きゅうそく）する活力吸収（かつりょくきゅうしゅう", // nda-heroaca-99-v1
  "周囲": "しゅうい）の活力を吸（す）う吸息（きゅうそく", // nda-heroaca-99-v1
  "泥酔": "でいすい", // nda-heroaca-99-v1
  "酒瓶": "さかびん）の殴打（おうだ", // nda-heroaca-99-v1
  "奪": "うば）った武器（ぶき）の反撃（はんげき", // nda-heroaca-99-v1
  "バリアの盾": "たて", // nda-heroaca-99-v1
  "バリアによる拘束": "こうそく", // nda-heroaca-99-v1
  "結晶": "けっしょう）の装甲（そうこう", // nda-heroaca-99-v1
  "強者との勝負": "きょうしゃとのしょうぶ", // nda-heroaca-99-v1
  "強肩": "きょうけん）の連打（れんだ", // nda-heroaca-99-v1
  "真実吐": "まことつ）きの尋問（じんもん", // nda-heroaca-99-v1
  "携帯": "けいたい）した銃（じゅう）の射撃（しゃげき", // nda-heroaca-99-v1
  "ショック吸収": "きゅうしゅう", // nda-heroaca-99-v1
  "超再生": "ちょうさいせい）を活（い）かした突進（とっしん", // nda-heroaca-99-v1
  "変容": "へんよう）する腕（うで", // nda-heroaca-99-v1
  "肩部": "けんぶ）のジェット機構（きこう", // nda-heroaca-99-v1
  "液体化": "えきたいか）の回避（かいひ", // nda-heroaca-99-v1
  "炸裂": "さくれつ", // nda-heroaca-99-v1
  "ヴォルフラム": "ゔぉるふらむ", // nda-heroaca-99-v1
  "金属操作": "きんぞくそうさ", // nda-heroaca-99-v1
  "気象操作": "きしょうそうさ", // nda-heroaca-99-v1
  "母": "はは）の手料理（てりょうり", // nda-heroaca-99-v1
  "家族": "かぞく）をつなぐ笑顔（えがお", // nda-heroaca-99-v1
  "轟家": "とどろきけ）の食卓（しょくたく", // nda-heroaca-99-v1
  "医療福祉": "いりょうふくし）の知識（ちしき", // nda-heroaca-99-v1
  "応急手当": "おうきゅうてあて", // nda-heroaca-99-v1
  "サポートアイテム開発": "かいはつ", // nda-heroaca-99-v1
  "開発": "かいはつ）した装置（そうち）の支援（しえん", // nda-heroaca-99-v1
  "ぐにゃぐにゃ指": "ゆび）の精密作業（せいみつさぎょう", // nda-heroaca-99-v1
  "サポートアイテムの調整": "ちょうせい", // nda-heroaca-99-v1
  "個性増幅装置": "こせいぞうふくそうち", // nda-heroaca-99-v1
  "パルクールの逃走": "とうそう", // nda-heroaca-99-v1
  "ピノとの連携": "れんけい", // nda-heroaca-99-v1
  "嘘発見器": "うそはっけんき", // nda-heroaca-99-v1
  "警察": "けいさつ）の包囲網（ほういもう", // nda-heroaca-99-v1
  "譲渡": "じょうと）の意志（いし", // nda-heroaca-99-v1
  "次代": "じだい）へ託（たく）す力（ちから", // nda-heroaca-99-v1
  "危機感知": "ききかんち", // nda-heroaca-99-v1
  "山": "やま）に籠（こ）もって培（つちか）った力（ちから", // nda-heroaca-99-v1
  "ラリアットの気合": "きあい", // nda-heroaca-99-v1
  "黒鞭": "くろむち", // nda-heroaca-99-v1
  "煙幕": "えんまく）の攪乱（かくらん", // nda-heroaca-99-v1
  "無限の飢餓": "むげんのきが", // nda-heroaca-200-v1
  "食の噛み砕き": "しょくのかみくだき", // nda-heroaca-200-v1
  "何でも食べる大口": "なんでもたべるおおぐち", // nda-heroaca-200-v1
  "新秩序の宣言": "ニューオーダーのせんげん", // nda-heroaca-200-v1
  "新秩序": "ニューオーダー", // nda-heroaca-200-v1
  "大気の巨人": "たいきのきょじん", // nda-heroaca-200-v1
  "蛇髪の索敵": "じゃはつのさくてき", // nda-heroaca-200-v1
  "蛇髪": "じゃはつ", // nda-heroaca-200-v1
  "蛇の締め付け": "へびのしめつけ", // nda-heroaca-200-v1
  "任侠の盾": "にんきょうのたて", // nda-heroaca-200-v1
  "四本腕の連打": "よんほんうでのれんだ", // nda-heroaca-200-v1
  "義理の投げ飛ばし": "ぎりのなげとばし", // nda-heroaca-200-v1
  "G・M・A": "ガンヘッド・マーシャル・アーツ", // nda-heroaca-200-v1
  "消火の構え": "しょうかのかまえ", // nda-heroaca-200-v1
  "放水": "ほうすい", // nda-heroaca-200-v1
  "水のバリケード": "みずのバリケード", // nda-heroaca-200-v1
  "リングの輪舞": "リングのりんぶ", // nda-heroaca-200-v1
  "爆笑の余韻": "ばくしょうのよいん", // nda-heroaca-200-v1
  "爆笑": "ばくしょう", // nda-heroaca-200-v1
  "笑い転げる一撃": "わらいころげるいちげき", // nda-heroaca-200-v1
  "毟毛の剣": "むしりげのけん", // nda-heroaca-200-v1
  "毟毛": "むしりげ", // nda-heroaca-200-v1
  "髪の束縛": "かみのそくばく", // nda-heroaca-200-v1
  "砂化の体": "さかのからだ", // nda-heroaca-200-v1
  "砂化": "さか", // nda-heroaca-200-v1
  "砂の捕縛": "すなのほばく", // nda-heroaca-200-v1
  "眼銃の照準": "がんじゅうのしょうじゅん", // nda-heroaca-200-v1
  "光線": "こうせん", // nda-heroaca-200-v1
  "光線の掃射": "こうせんのそうしゃ", // nda-heroaca-200-v1
  "電光石火": "でんこうせっか", // nda-heroaca-200-v1
  "袈裟斬り": "けさぎり", // nda-heroaca-200-v1
  "忍の連撃": "しのびのれんげき", // nda-heroaca-200-v1
  "保須の守り": "ほすのまもり", // nda-heroaca-200-v1
  "保須の格闘": "ほすのかくとう", // nda-heroaca-200-v1
  "大地の踏み込み": "だいちのふみこみ", // nda-heroaca-200-v1
  "豪快なスイング": "ごうかいなスイング", // nda-heroaca-200-v1
  "怪腕の意地": "かいわんのいじ", // nda-heroaca-200-v1
  "怪腕の殴打": "かいわんのおうだ", // nda-heroaca-200-v1
  "瓦礫の投擲": "がれきのとうてき", // nda-heroaca-200-v1
  "食堂の賄い": "しょくどうのまかない", // nda-heroaca-200-v1
  "フルコースの振る舞い": "フルコースのふるまい", // nda-heroaca-200-v1
  "大食堂のランチ": "だいしょくどうのランチ", // nda-heroaca-200-v1
  "シリウス": "しりうす", // nda-heroaca-200-v1
  "グッドイヤーの索敵": "グッドイヤーのさくてき", // nda-heroaca-200-v1
  "伸縮警棒": "しんしゅくけいぼう", // nda-heroaca-200-v1
  "ミック": "みっく", // nda-heroaca-200-v1
  "沖マリナーの守り": "おきマリナーのまもり", // nda-heroaca-200-v1
  "船員の格闘": "せんいんのかくとう", // nda-heroaca-200-v1
  "甲板の号令": "かんぱんのごうれい", // nda-heroaca-200-v1
  "軌道変更": "きどうへんこう", // nda-heroaca-200-v1
  "軌道": "きどう", // nda-heroaca-200-v1
  "炎の軌道": "ほのおのきどう", // nda-heroaca-200-v1
  "耐熱の構え": "たいねつのかまえ", // nda-heroaca-200-v1
  "炎の中の格闘": "ほのおのなかのかくとう", // nda-heroaca-200-v1
  "熱風の援護": "ねっぷうのえんご", // nda-heroaca-200-v1
  "エニグマ": "えにぐま", // nda-heroaca-200-v1
  "巨大化の身代わり": "きょだいかの身代わり", // nda-heroaca-200-v1
  "分身の救助": "ぶんしんのきゅうじょ", // nda-heroaca-200-v1
  "パピルスの先制": "パピルスのせんせい", // nda-heroaca-200-v1
  "砂塵の紙片": "さじんのしへん", // nda-heroaca-200-v1
  "大海嘯の水圧": "だいかいしょうのすいあつ", // nda-heroaca-200-v1
  "大海嘯": "だいかいしょう", // nda-heroaca-200-v1
  "海嘯の救助": "かいしょうのきゅうじょ", // nda-heroaca-200-v1
  "透視の看破": "ボヤンスのかんぱ", // nda-heroaca-200-v1
  "透視": "ボヤンス", // nda-heroaca-200-v1
  "弱点の指摘": "じゃくてんのしてき", // nda-heroaca-200-v1
  "猫の勘": "ねこのかん", // nda-heroaca-200-v1
  "警察の追跡": "けいさつのついせき", // nda-heroaca-200-v1
  "応援要請": "おうえんようせい", // nda-heroaca-200-v1
  "公安の事務処理": "こうあんのじむしょり", // nda-heroaca-200-v1
  "情報統制": "じょうほうとうせい", // nda-heroaca-200-v1
  "避難誘導": "ひなんゆうどう", // nda-heroaca-200-v1
  "ヘドロの体": "ヘドロのからだ", // nda-heroaca-200-v1
  "ヘドロの捕縛": "ヘドロのほばく", // nda-heroaca-200-v1
  "身体の乗っ取り": "しんたいの乗っ取り", // nda-heroaca-200-v1
  "独裁の傀儡": "どくさいのかいらい", // nda-heroaca-200-v1
  "独裁": "どくさい", // nda-heroaca-200-v1
  "傀儡の襲撃": "かいらいのしゅうげき", // nda-heroaca-200-v1
  "白線の足止め": "はくせんの足止め", // nda-heroaca-200-v1
  "白線": "はくせん", // nda-heroaca-200-v1
  "白線の暴走": "はくせんのぼうそう", // nda-heroaca-200-v1
  "ブローカーの斡旋": "ブローカーのあっせん", // nda-heroaca-200-v1
  "混濁": "こんだく", // nda-heroaca-200-v1
  "物資の手配": "ぶっしのてはい", // nda-heroaca-200-v1
  "羞恥の増幅": "しゅうちのぞうふく", // nda-heroaca-200-v1
  "羞恥の拳": "しゅうちのこぶし", // nda-heroaca-200-v1
  "人前の露出": "ひとまえのろしゅつ", // nda-heroaca-200-v1
  "異能解放の思想": "いのうかいほうのしそう", // nda-heroaca-200-v1
  "解放の演説": "かいほうのえんぜつ", // nda-heroaca-200-v1
  "現在を壊す一撃": "げんざいをこわすいちげき", // nda-heroaca-200-v1
  "盗人の先手": "ぬすっとのせんて", // nda-heroaca-200-v1
  "盗み取る手": "ぬすみとるて", // nda-heroaca-200-v1
  "夜の逃走": "よるのとうそう", // nda-heroaca-200-v1
  "キメラ": "きめら", // nda-heroaca-200-v1
  "キメラの耐久": "キメラのたいきゅう", // nda-heroaca-200-v1
  "獣の爪撃": "けもののそうげき", // nda-heroaca-200-v1
  "岩の投擲": "いわのとうてき", // nda-heroaca-200-v1
  "マミー": "まみー", // nda-heroaca-200-v1
  "包帯の身代わり": "ほうたいの身代わり", // nda-heroaca-200-v1
  "木乃伊化": "みいらか", // nda-heroaca-200-v1
  "包帯の操り人形": "ほうたいのあやつりにんぎょう", // nda-heroaca-200-v1
  "スライス": "すらいす", // nda-heroaca-200-v1
  "髪の盾": "かみのたて", // nda-heroaca-200-v1
  "髪の刃": "かみのやいば", // nda-heroaca-200-v1
  "リフレクトの反射": "リフレクトのはんしゃ", // nda-heroaca-200-v1
  "反射の打撃": "はんしゃのだげき", // nda-heroaca-200-v1
  "ロング・ボウの先制": "ロング・ボウのせんせい", // nda-heroaca-200-v1
  "追尾の矢": "ついびのや", // nda-heroaca-200-v1
  "鉄球の盾": "てっきゅうのたて", // nda-heroaca-200-v1
  "鉄球の弾幕": "てっきゅうのだんまく", // nda-heroaca-200-v1
  "レヴィアタン": "れゔぃあたん", // nda-heroaca-200-v1
  "ヘリカルサイズの暴走": "ヘリカルサイズのぼうそう", // nda-heroaca-200-v1
  "双子の連携": "ふたごの連携", // nda-heroaca-200-v1
  "双子乱舞": "ふたごらんぶ", // nda-heroaca-200-v1
  "鬼化": "おにか", // nda-heroaca-200-v1
  "鉄棍棒の粉砕": "てつこんぼうの粉砕", // nda-heroaca-200-v1
  "錬金の再構築": "れんきんの再構築", // nda-heroaca-200-v1
  "錬金による物質変換": "れんきんによる物質変換", // nda-heroaca-200-v1
  "空中要塞の落下": "くうちゅうようさいの落下", // nda-heroaca-200-v1
  "幻惑の視線": "げんわくの視線", // nda-heroaca-200-v1
  "精神支配": "せいしんしはい", // nda-heroaca-200-v1
  "怪物召還": "モンスター・サモン", // nda-heroaca-200-v1
  "怪物たちの宴": "かいぶつたちの宴", // nda-heroaca-200-v1
  "遅延空間": "ちえんくうかん", // nda-heroaca-200-v1
  "背後からの奇襲": "はいごからの奇襲", // nda-heroaca-200-v1
  "個性封じの円蓋": "こせいふうじの円蓋", // nda-heroaca-200-v1
  "円蓋の内側からの射撃": "えんがいの内側からの射撃", // nda-heroaca-200-v1
  "回遊": "エクスカーション", // nda-heroaca-200-v1
  "回遊による攪乱": "エクスカーションによる攪乱", // nda-heroaca-200-v1
  "味方の再配置": "みかたの再配置", // nda-heroaca-200-v1
  "任意移動": "エニー・テレポ", // nda-heroaca-200-v1
  "転移からの打撃": "てんいからの打撃", // nda-heroaca-200-v1
  "華麗なステップ": "かれいなステップ", // nda-heroaca-200-v1
  "女王蜂": "じょおうばち", // nda-heroaca-200-v1
  "蜂群の襲撃": "ほうぐんの襲撃", // nda-heroaca-200-v1
  "トリガー注入": "トリガーちゅうにゅう", // nda-heroaca-200-v1
  "超加速の連撃": "ちょうかそくの連撃", // nda-heroaca-200-v1
  "限界突破の加速": "げんかいとっぱの加速", // nda-heroaca-200-v1
  "親友の声援": "しんゆうの声援", // nda-heroaca-200-v1
  "先輩の突撃": "せんぱいの突撃", // nda-heroaca-200-v1
  "応援の声": "おうえんの声", // nda-heroaca-200-v1
  "送辞の言葉": "そうじの言葉", // nda-heroaca-200-v1
  "先輩の一撃": "せんぱいの一撃", // nda-heroaca-200-v1
  "在校生代表の送辞": "ざいこうせいだいひょうの送辞", // nda-heroaca-200-v1
  "巨大ロボの腕": "きょだいロボの腕", // nda-heroaca-200-v1
  "ロボの砲撃": "ロボのほうげき", // nda-heroaca-200-v1
  "試作アイテムの配布": "しさくアイテムの配布", // nda-heroaca-200-v1
  "試作ガジェット": "しさくガジェット", // nda-heroaca-200-v1
  "応急修理": "おうきゅうしゅうり", // nda-heroaca-200-v1
  "広報戦略": "こうほうせんりゃく", // nda-heroaca-200-v1
  "プレゼン資料の山": "プレゼンしりょうの山", // nda-heroaca-200-v1
  "マネジメント支援": "マネジメントしえん", // nda-heroaca-200-v1
  "市場分析": "しじょうぶんせき", // nda-heroaca-200-v1
  "電卓アタック": "でんたくアタック", // nda-heroaca-200-v1
  "予算配分": "よさんはいぶん", // nda-heroaca-200-v1
  "営業トーク": "えいぎょうトーク", // nda-heroaca-200-v1
  "勢いの蹴り": "いきおいの蹴り", // nda-heroaca-200-v1
  "イベント運営": "イベントうんえい", // nda-heroaca-200-v1
  "顎の突進": "あごの突進", // nda-heroaca-200-v1
  "文句の声": "もんくの声", // nda-heroaca-200-v1
  "辛口批評": "からくち", // nda-heroaca-200-v1
  "棘のある言葉": "とげのある言葉", // nda-heroaca-200-v1
  "避難の手伝い": "ひなんの手伝い", // nda-heroaca-200-v1
  "嘘発見器の支援": "うそはっけんきのしえん", // nda-heroaca-200-v1
  "ヒーロー制度の研究": "ヒーローせいどのけんきゅう", // nda-heroaca-200-v1
  "折り畳みの回避": "おりたたみのかいひ", // nda-heroaca-200-v1
  "折り畳み": "おりたたみ", // nda-heroaca-200-v1
  "折り畳んだ体の跳躍": "おりたたんだからだのちょうやく", // nda-heroaca-200-v1
  "硬質化の蓄積": "こうしつかのちくせき", // nda-heroaca-200-v1
  "硬質化": "こうしつか", // nda-heroaca-200-v1
  "硬くした球の投擲": "かたくしたたまのとうてき", // nda-heroaca-200-v1
  "ブーメランの軌道": "ブーメランのきどう", // nda-heroaca-200-v1
  "地中を潜る球": "ちちゅうをもぐるたま", // nda-heroaca-200-v1
  "グリセリンの保湿": "グリセリンのほしつ", // nda-heroaca-200-v1
  "母の叱咤": "ははのしった", // nda-heroaca-200-v1
  "グリセリンの手当て": "グリセリンのてあて", // nda-heroaca-200-v1
  "穏やかな見守り": "おだやかなみまもり", // nda-heroaca-200-v1
  "酸化汗": "さんかかん", // nda-heroaca-200-v1
  "クラシック音楽のひととき": "クラシックおんがくのひととき", // nda-heroaca-200-v1
  "冷気の静寂": "れいきのせいじゃく", // nda-heroaca-200-v1
  "冷気の手当て": "れいきのてあて", // nda-heroaca-200-v1
  "遠くからの応援": "とおくからのおうえん", // nda-heroaca-200-v1
  "火を吹く": "ひをふく", // nda-heroaca-200-v1
  "海外からの仕送り": "かいがいからのしおくり", // nda-heroaca-200-v1
  "父の背中": "ちちのせなか", // nda-heroaca-200-v1
  "蛙の舌": "かえるのした", // nda-heroaca-200-v1
  "家族を守る跳躍": "かぞくをまもるちょうやく", // nda-heroaca-200-v1
  "母の温もり": "ははのぬくもり", // nda-heroaca-200-v1
  "蛙の手当て": "かえるのてあて", // nda-heroaca-200-v1
  "蛙吹家の食卓": "あすいけのしょくたく", // nda-heroaca-200-v1
  "弟の応援": "おとうとのおうえん", // nda-heroaca-200-v1
  "蛙の跳び蹴り": "かえるのとびけり", // nda-heroaca-200-v1
  "五月雨の水しぶき": "さみだれのみずしぶき", // nda-heroaca-200-v1
  "妹の笑顔": "いもうとのえがお", // nda-heroaca-200-v1
  "おたまの水鉄砲": "おたまのみずでっぽう", // nda-heroaca-200-v1
  "姉への応援": "あねへのおうえん", // nda-heroaca-200-v1
  "父のロック魂": "ちちのロックたましい", // nda-heroaca-200-v1
  "ギターの演奏": "ギターのえんそう", // nda-heroaca-200-v1
  "娘へのエール": "むすめへのエール", // nda-heroaca-200-v1
  "イヤホンジャックの感知": "イヤホンジャックのかんち", // nda-heroaca-200-v1
  "母の子守唄": "ははのこもりうた", // nda-heroaca-200-v1
  "父の意地": "ちちのいじ", // nda-heroaca-200-v1
  "厳しい躾": "きびしいしつけ", // nda-heroaca-200-v1
  "水鉄砲の意地": "みずでっぽうのいじ", // nda-heroaca-200-v1
  "水鉄砲": "みずでっぽう", // nda-heroaca-200-v1
  "全力の水鉄砲": "ぜんりょくのみずでっぽう", // nda-heroaca-200-v1
  "傭兵の指揮": "ようへいのしき", // nda-heroaca-200-v1
  "両腕の刃": "りょううでのやいば", // nda-heroaca-200-v1
  "二刀の乱斬": "にとうのらんざん", // nda-heroaca-200-v1
  "獣化の耐久": "じゅうかのたいきゅう", // nda-heroaca-200-v1
  "獣の拳": "けもののこぶし", // nda-heroaca-200-v1
  "発電の蓄積": "はつでんのちくせき", // nda-heroaca-200-v1
  "発電": "はつでん", // nda-heroaca-200-v1
  "蓄電の放電": "ちくでんのほうでん", // nda-heroaca-200-v1
  "ホログラムの幻惑": "ホログラムのげんわく", // nda-heroaca-200-v1
  "弟を守る幻": "おとうとをまもるまぼろし", // nda-heroaca-200-v1
  "細胞活性": "さいぼうかっせい", // nda-heroaca-200-v1
  "姉ちゃんを守る": "ねえちゃんをまもる", // nda-heroaca-200-v1
  "過剰変容": "かじょうへんよう", // nda-heroaca-200-v1
  "暴走する変容因子": "ぼうそうするへんよういんし", // nda-heroaca-200-v1
  "因子相殺": "いんしそうさい", // nda-heroaca-200-v1
  "義手の銃撃": "ぎしゅのじゅうげき", // nda-heroaca-200-v1
  "跳躍": "ちょうやく", // nda-heroaca-200-v1
  "鉄拳の師匠": "てっけんのししょう", // nda-heroaca-200-v1
  "メリケンサックの鉄拳": "メリケンサックのてっけん", // nda-heroaca-200-v1
  "無個性の全力": "むこせいのぜんりょく", // nda-heroaca-200-v1
  "飛行": "ひこう", // nda-heroaca-200-v1
  "飛行の急降下": "ひこうのきゅうこうか", // nda-heroaca-200-v1
  "セレブリティの救助": "セレブリティのきゅうじょ", // nda-heroaca-200-v1
  "IQ": "あいきゅー", // nda-heroaca-200-v1
  "IQの戦況分析": "IQのせんきょうぶんせき", // nda-heroaca-200-v1
  "才子の采配": "さいこのさいはい", // nda-heroaca-200-v1
  "東宝": "とうほう", // nda-heroaca-200-v1
  "怪獣の爪撃": "かいじゅうのそうげき", // nda-heroaca-200-v1
  "怪獣の咆哮": "かいじゅうのほうこう", // nda-heroaca-200-v1
  "堅実な巡回": "けんじつなじゅんかい", // nda-heroaca-200-v1
  "巡回の打撃": "じゅんかいのだげき", // nda-heroaca-200-v1
  "市民の避難誘導": "しみんのひなんゆうどう", // nda-heroaca-200-v1
  "硬化した髪": "こうかしたかみ", // nda-heroaca-200-v1
  "硬い髪の打撃": "かたいかみのだげき", // nda-heroaca-200-v1
  "髪の防御": "かみのぼうぎょ", // nda-heroaca-200-v1
  "竹のしなり": "たけのしなり", // nda-heroaca-200-v1
  "竹の打撃": "たけのだげき", // nda-heroaca-200-v1
  "竹林の守り": "ちくりんのまもり", // nda-heroaca-200-v1
  "鰻の感知": "うなぎのかんち", // nda-heroaca-200-v1
  "白い鰻": "しろいうなぎ", // nda-heroaca-200-v1
  "鰻の群れ": "うなぎのむれ", // nda-heroaca-200-v1
  "ドリルの掘削": "ドリルのくっさく", // nda-heroaca-200-v1
  "巨大ドリル": "きょだいドリル", // nda-heroaca-200-v1
  "地中からの奇襲": "ちちゅうからのきしゅう", // nda-heroaca-200-v1
  "複眼": "ふくがん", // nda-heroaca-200-v1
  "高速飛行の体当たり": "こうそくひこうのたいあたり", // nda-heroaca-200-v1
  "羽音の撹乱": "はおとのかくらん", // nda-heroaca-200-v1
  "警察の指揮": "けいさつのしき", // nda-heroaca-200-v1
  "本部長の号令": "ほんぶちょうのごうれい", // nda-heroaca-200-v1
  "捜査網": "そうさもう", // nda-heroaca-200-v1
  "姉の気遣い": "あねのきづかい", // nda-heroaca-200-v1
  "家族の写真": "かぞくのしゃしん", // nda-heroaca-200-v1
  "姉の励まし": "あねのはげまし", // nda-heroaca-200-v1
  "家族の見守り": "かぞくのみまもり", // nda-heroaca-200-v1
  "手料理": "てりょうり", // nda-heroaca-200-v1
  "支える手": "ささえるて", // nda-heroaca-200-v1
  "応援": "おうえん", // nda-heroaca-200-v1
  "家族の絆": "かぞくのきずな", // nda-heroaca-200-v1
  "現場の連携": "げんばのれんけい", // nda-heroaca-200-v1
  "連携の打撃": "れんけいのだげき", // nda-heroaca-200-v1
  "中央からの援護": "ちゅうおうからのえんご", // nda-heroaca-200-v1
  "爆血の浄化": "ばっけつのじょうか", // nda-kimetsu-100-v1
  "鬼化した蹴撃": "きかしたしゅうげき", // nda-kimetsu-100-v1
  "血鬼術・爆血": "けっきじゅつ・ばっけつ", // nda-kimetsu-100-v1
  "眠りの集中": "眠りのしゅうちゅう", // nda-kimetsu-100-v1
  "雷の呼吸 壱ノ型・霹靂一閃": "かみなりのこきゅう壱ノいちのかた・へきれきいっせん", // nda-kimetsu-100-v1
  "雷の呼吸 漆ノ型・火雷神": "かみなりのこきゅう漆ノしちのかた・ほのいかづちのかみ", // nda-kimetsu-100-v1
  "空間感知": "くうかんかんち", // nda-kimetsu-100-v1
  "獣の呼吸 壱ノ牙・穿ち抜き": "けだもののこきゅう壱ノいちのきば・穿ち抜き", // nda-kimetsu-100-v1
  "獣の呼吸 肆ノ牙・切細裂き": "けだもののこきゅう肆ノしのきば・切細裂き", // nda-kimetsu-100-v1
  "優れた動体視力": "優れたどうたいしりょく", // nda-kimetsu-100-v1
  "花の呼吸 伍ノ型・徒の芍薬": "はなのこきゅう伍ノごのかた・徒のあだのしゃくやく", // nda-kimetsu-100-v1
  "花の呼吸 終ノ型・彼岸朱眼": "はなのこきゅう終ノついのかた・ひがんしゅがん", // nda-kimetsu-100-v1
  "南蛮銃の射撃": "なんばんじゅうのしゃげき", // nda-kimetsu-100-v1
  "鬼化した肉体": "きかしたにくたい", // nda-kimetsu-100-v1
  "凪の静けさ": "なぎの静けさ", // nda-kimetsu-100-v1
  "水の呼吸 壱ノ型・水面切り": "みずのこきゅう壱ノいちのかた・水面切り", // nda-kimetsu-100-v1
  "水の呼吸 拾壱ノ型・凪": "みずのこきゅう拾壱ノじゅういちのかた・なぎ", // nda-kimetsu-100-v1
  "藤の花の毒": "ふじのはなのどく", // nda-kimetsu-100-v1
  "蟲の呼吸 蝶ノ舞・戯れ": "むしのこきゅう蝶ノちょうのまい・戯れ", // nda-kimetsu-100-v1
  "蟲の呼吸 蜂牙ノ舞・真靡き": "むしのこきゅう蜂牙ノほうかのまい・真靡き", // nda-kimetsu-100-v1
  "炎の心": "ほのおのこころ", // nda-kimetsu-100-v1
  "炎の呼吸 壱ノ型・不知火": "ほのおのこきゅう壱ノいちのかた・しらぬい", // nda-kimetsu-100-v1
  "炎の呼吸 奥義 玖ノ型・煉獄": "ほのおのこきゅうおうぎ玖ノくのかた・れんごく", // nda-kimetsu-100-v1
  "譜面の完成": "ふめんのかんせい", // nda-kimetsu-100-v1
  "音の呼吸 壱ノ型・轟": "おとのこきゅう壱ノいちのかた・とどろき", // nda-kimetsu-100-v1
  "音の呼吸 肆ノ型・響斬無間": "おとのこきゅう肆ノしのかた・きょうざんむけん", // nda-kimetsu-100-v1
  "霞の緩急": "かすみのかんきゅう", // nda-kimetsu-100-v1
  "霞の呼吸 壱ノ型・垂天遠霞": "かすみのこきゅう壱ノいちのかた・すいてんとおがすみ", // nda-kimetsu-100-v1
  "霞の呼吸 漆ノ型・朧": "かすみのこきゅう漆ノしちのかた・おぼろ", // nda-kimetsu-100-v1
  "常人の八倍の筋肉": "じょうじんのはちばいのきんにく", // nda-kimetsu-100-v1
  "恋の呼吸 壱ノ型・初恋のわななき": "こいのこきゅう壱ノいちのかた・初恋のわななき", // nda-kimetsu-100-v1
  "恋の呼吸 伍ノ型・揺らめく恋情・乱れ爪": "こいのこきゅう伍ノごのかた・揺らめく恋情・乱れゆらめくれんじょう・みだれづめ", // nda-kimetsu-100-v1
  "蛇の相棒・鏑丸": "へびのあいぼう・かぶらまる", // nda-kimetsu-100-v1
  "蛇の呼吸 壱ノ型・委蛇斬り": "へびのこきゅう壱ノいちのかた・委蛇斬り", // nda-kimetsu-100-v1
  "蛇の呼吸 伍ノ型・蜿蜿長蛇": "へびのこきゅう伍ノごのかた・えんえんちょうだ", // nda-kimetsu-100-v1
  "稀血": "まれち", // nda-kimetsu-100-v1
  "風の呼吸 壱ノ型・塵旋風・削ぎ": "かぜのこきゅう壱ノいちのかた・塵旋風・削ぎ", // nda-kimetsu-100-v1
  "風の呼吸 玖ノ型・韋駄天台風": "かぜのこきゅう玖ノくのかた・いだてんたいふう", // nda-kimetsu-100-v1
  "岩のような体幹": "いわのようなたいかん", // nda-kimetsu-100-v1
  "岩の呼吸 壱ノ型・蛇紋岩・双極": "いわのこきゅう壱ノいちのかた・蛇紋岩・じゃもんがん・そうきょく", // nda-kimetsu-100-v1
  "岩の呼吸 伍ノ型・瓦輪刑部": "いわのこきゅう伍ノごのかた・がりんぎょうぶ", // nda-kimetsu-100-v1
  "先見の明": "せんけんのめい", // nda-kimetsu-100-v1
  "穏やかな声": "穏やかなこえ", // nda-kimetsu-100-v1
  "当主の采配": "とうしゅのさいはい", // nda-kimetsu-100-v1
  "寄り添う看病": "寄り添うかんびょう", // nda-kimetsu-100-v1
  "神職の祈り": "しんしょくの祈り", // nda-kimetsu-100-v1
  "鋭い嗅覚": "鋭いきゅうかく", // nda-kimetsu-100-v1
  "水の呼吸 肆ノ型・打ち潮": "みずのこきゅう肆ノしのかた・打ちうちしお", // nda-kimetsu-100-v1
  "水の呼吸 拾ノ型・生生流転": "みずのこきゅう拾ノじゅうのかた・せいせいるてん", // nda-kimetsu-100-v1
  "厳しい修行": "厳しいしゅぎょう", // nda-kimetsu-100-v1
  "雷の呼吸 陸ノ型・電轟雷轟": "かみなりのこきゅう陸ノろくのかた・でんごうらいごう", // nda-kimetsu-100-v1
  "機能回復訓練": "きのうかいふくくんれん", // nda-kimetsu-100-v1
  "蝶屋敷の手当て": "ちょうやしきの手当て", // nda-kimetsu-100-v1
  "全集中の指導": "ぜんしゅうちゅうのしどう", // nda-kimetsu-100-v1
  "三人娘の応援": "さんにんむすめのおうえん", // nda-kimetsu-100-v1
  "蝶屋敷の看護": "ちょうやしきのかんご", // nda-kimetsu-100-v1
  "蝶屋敷の手当": "ちょうやしきのてあて", // nda-kimetsu-100-v1
  "薬湯の世話": "やくとうのせわ", // nda-kimetsu-100-v1
  "機能回復訓練の補助": "きのうかいふくくんれんのほじょ", // nda-kimetsu-100-v1
  "包帯の巻き直し": "ほうたいのまきなおし", // nda-kimetsu-100-v1
  "蝶屋敷の食事": "ちょうやしきのしょくじ", // nda-kimetsu-100-v1
  "地味な生存本能": "じみなせいぞんほんのう", // nda-kimetsu-100-v1
  "水の呼吸壱ノ型水面切り": "みずのこきゅういちノかたみなもぎり", // nda-kimetsu-100-v1
  "水の呼吸肆ノ型打ち潮": "みずのこきゅうしノかたうちしお", // nda-kimetsu-100-v1
  "隠の段取り": "かくしのだんどり", // nda-kimetsu-100-v1
  "負傷者の搬送": "ふしょうしゃのはんそう", // nda-kimetsu-100-v1
  "戦場の片付け": "せんじょうのかたづけ", // nda-kimetsu-100-v1
  "花柱の微笑み": "はなばしらのほほえみ", // nda-kimetsu-100-v1
  "花の呼吸伍ノ型徒の芍薬": "はなのこきゅうごノかたあだのしゃくやく", // nda-kimetsu-100-v1
  "花の呼吸陸ノ型渦桃": "はなのこきゅうろくノかたうずもも", // nda-kimetsu-100-v1
  "鬼の始祖": "おにのしそ", // nda-kimetsu-100-v1
  "背の管の刃": "せのくだのやいば", // nda-kimetsu-100-v1
  "生体衝撃波": "せいたいしょうげきは", // nda-kimetsu-100-v1
  "透き通る世界": "すきとおるせかい", // nda-kimetsu-100-v1
  "月の呼吸壱ノ型闇月・宵の宮": "つきのこきゅういちノかたやみづき・よいのみや", // nda-kimetsu-100-v1
  "月の呼吸拾陸ノ型月虹・片割れ月": "つきのこきゅうじゅうろくノかたげっこう・かたわれづき", // nda-kimetsu-100-v1
  "粉凍り": "こなごおり", // nda-kimetsu-100-v1
  "血鬼術蓮葉氷": "けっきじゅつはすはごおり", // nda-kimetsu-100-v1
  "血鬼術霧氷・睡蓮菩薩": "けっきじゅつむひょう・すいれんぼさつ", // nda-kimetsu-100-v1
  "術式展開羅針": "じゅつしきてんかいらしん", // nda-kimetsu-100-v1
  "破壊殺空式": "はかいさつくうしき", // nda-kimetsu-100-v1
  "破壊殺滅式": "はかいさつめっしき", // nda-kimetsu-100-v1
  "感情の分裂": "かんじょうのぶんれつ", // nda-kimetsu-100-v1
  "分身・積怒の雷撃": "ぶんしん・せきどのらいげき", // nda-kimetsu-100-v1
  "憎珀天・無間業樹": "ぞうはくてん・むけんごうじゅ", // nda-kimetsu-100-v1
  "壺間の転移": "つぼかんのてんい", // nda-kimetsu-100-v1
  "血鬼術千本針・魚殺": "けっきじゅつせんぼんばり・ぎょさつ", // nda-kimetsu-100-v1
  "血鬼術水獄鉢": "けっきじゅつすいごくばち", // nda-kimetsu-100-v1
  "猛毒の血鎌": "もうどくのちがま", // nda-kimetsu-100-v1
  "血鬼術飛び血鎌": "けっきじゅつとびちがま", // nda-kimetsu-100-v1
  "血鬼術円斬旋回・飛び血鎌": "けっきじゅつえんざんせんかい・とびちがま", // nda-kimetsu-100-v1
  "帯の収納": "おびのしゅうのう", // nda-kimetsu-100-v1
  "血鬼術八重帯斬り": "けっきじゅつやえおびぎり", // nda-kimetsu-100-v1
  "帯の乱舞": "おびのらんぶ", // nda-kimetsu-100-v1
  "無限城の操作": "むげんじょうのそうさ", // nda-kimetsu-100-v1
  "琵琶の空間転移": "びわのくうかんてんい", // nda-kimetsu-100-v1
  "無限城の落下": "むげんじょうのらっか", // nda-kimetsu-100-v1
  "黒雷の血鬼術": "こくらいのけっきじゅつ", // nda-kimetsu-100-v1
  "雷の呼吸弐ノ型稲魂": "かみなりのこきゅうにノかたいなだま", // nda-kimetsu-100-v1
  "雷の呼吸陸ノ型電轟雷轟": "かみなりのこきゅうろくノかたでんごうらいごう", // nda-kimetsu-100-v1
  "夢の支配": "ゆめのしはい", // nda-kimetsu-100-v1
  "血鬼術強制昏倒催眠の囁き": "けっきじゅつきょうせいこんとうさいみんのささやき", // nda-kimetsu-100-v1
  "血鬼術強制昏倒睡眠・眼": "けっきじゅつきょうせいこんとうすいみん・め", // nda-kimetsu-100-v1
  "下弦の執念": "かげんのしゅうねん", // nda-kimetsu-100-v1
  "鬼の爪撃": "おにのそうげき", // nda-kimetsu-100-v1
  "血を求める渇望": "ちをもとめるかつぼう", // nda-kimetsu-100-v1
  "高速移動の爪撃": "こうそくいどうのそうげき", // nda-kimetsu-100-v1
  "傷模様の威圧": "きずもようのいあつ", // nda-kimetsu-100-v1
  "怯えた弁明": "おびえたべんめい", // nda-kimetsu-100-v1
  "鬼の突進": "おにのとっしん", // nda-kimetsu-100-v1
  "怯えの叫び": "おびえのさけび", // nda-kimetsu-100-v1
  "疑似家族の絆": "ぎじかぞくのきずな", // nda-kimetsu-100-v1
  "血鬼術刻糸牢": "けっきじゅつこくしろう", // nda-kimetsu-100-v1
  "血鬼術殺目籠": "けっきじゅつあやめかご", // nda-kimetsu-100-v1
  "下弦の意地": "かげんのいじ", // nda-kimetsu-100-v1
  "無惨への畏怖": "むざんへのいふ", // nda-kimetsu-100-v1
  "鼓の空間": "つづみのくうかん", // nda-kimetsu-100-v1
  "鼓打": "つづみうち", // nda-kimetsu-100-v1
  "尚速鼓打": "しょうそくつづみうち", // nda-kimetsu-100-v1
  "無数の腕": "むすうのうで", // nda-kimetsu-100-v1
  "腕の薙ぎ払い": "うでのなぎはらい", // nda-kimetsu-100-v1
  "掴んで潰す": "つかんでつぶす", // nda-kimetsu-100-v1
  "沼への潜行": "ぬまへのせんこう", // nda-kimetsu-100-v1
  "沼からの奇襲": "ぬまからのきしゅう", // nda-kimetsu-100-v1
  "三身の包囲": "さんしんのほうい", // nda-kimetsu-100-v1
  "毬遊びの興奮": "まりあそびのこうふん", // nda-kimetsu-100-v1
  "手毬の投擲": "てまりのとうてき", // nda-kimetsu-100-v1
  "六本腕の毬乱打": "ろっぽんうでのまりらんだ", // nda-kimetsu-100-v1
  "紅潔の目": "こうけつのめ", // nda-kimetsu-100-v1
  "紅潔の矢": "こうけつのや", // nda-kimetsu-100-v1
  "方向の反転": "ほうこうのはんてん", // nda-kimetsu-100-v1
  "累への恐怖": "るいへのきょうふ", // nda-kimetsu-100-v1
  "糸による操演": "いとによるそうえん", // nda-kimetsu-100-v1
  "人形たちの襲撃": "にんぎょうたちのしゅうげき", // nda-kimetsu-100-v1
  "脱皮による強化": "だっぴによるきょうか", // nda-kimetsu-100-v1
  "怪力の殴打": "かいりきのおうだ", // nda-kimetsu-100-v1
  "巨体の圧殺": "きょたいのあっさつ", // nda-kimetsu-100-v1
  "毒の注入": "どくのちゅうにゅう", // nda-kimetsu-100-v1
  "斑毒痰": "ふどくたん", // nda-kimetsu-100-v1
  "蜘蛛化の毒": "くもかのどく", // nda-kimetsu-100-v1
  "繭の罠": "まゆのわな", // nda-kimetsu-100-v1
  "糸の繭": "いとのまゆ", // nda-kimetsu-100-v1
  "溶解の繭": "ようかいのまゆ", // nda-kimetsu-100-v1
  "職人の執念": "しょくにんのしゅうねん", // nda-kimetsu-100-v1
  "包丁を手に追い回す": "ほうちょうをてにおいまわす", // nda-kimetsu-100-v1
  "古刀の研磨": "ことうのけんま", // nda-kimetsu-100-v1
  "担当の責任感": "たんとうのせきにんかん", // nda-kimetsu-100-v1
  "刀の手入れ": "かたなのていれ", // nda-kimetsu-100-v1
  "石で叩く怒り": "いしでたたくいかり", // nda-kimetsu-100-v1
  "里長の統率": "さとおさのとうそつ", // nda-kimetsu-100-v1
  "薄刃の日輪刀": "うすばのにちりんとう", // nda-kimetsu-100-v1
  "里の職人たちの技": "さとのしょくにんたちのわざ", // nda-kimetsu-100-v1
  "毒舌の指導": "どくぜつのしどう", // nda-kimetsu-100-v1
  "縁壱零式の操作": "よりいちぜろしきのそうさ", // nda-kimetsu-100-v1
  "修行の手伝い": "しゅぎょうのてつだい", // nda-kimetsu-100-v1
  "託した設計図": "たくしたせっけいず", // nda-kimetsu-100-v1
  "刀の設計": "かたなのせっけい", // nda-kimetsu-100-v1
  "見守る心": "みまもるこころ", // nda-kimetsu-100-v1
  "医師の薬学": "いしのやくがく", // nda-kimetsu-100-v1
  "惑血・視覚夢幻の香": "わくち・しかくむげんのこう", // nda-kimetsu-100-v1
  "惑血・白日の魔香": "わくち・はくじつのまこう", // nda-kimetsu-100-v1
  "紙眼の札": "しがんのふだ", // nda-kimetsu-100-v1
  "紙眼": "しがん", // nda-kimetsu-100-v1
  "珠世様への忠誠": "たまよさまへのちゅうせい", // nda-kimetsu-100-v1
  "姿を消す札": "すがたをけすふだ", // nda-kimetsu-100-v1
  "猫の引っ掻き": "ねこのひっかき", // nda-kimetsu-100-v1
  "血液サンプルの運搬": "けつえきサンプルのうんぱん", // nda-kimetsu-100-v1
  "ヒノカミ神楽": "ヒノカミかぐら", // nda-kimetsu-100-v1
  "雪の中の神楽舞": "ゆきのなかのかぐらまい", // nda-kimetsu-100-v1
  "母の見守り": "ははのみまもり", // nda-kimetsu-100-v1
  "兄への意地": "あにへのいじ", // nda-kimetsu-100-v1
  "薪割りの手伝い": "まきわりのてつだい", // nda-kimetsu-100-v1
  "一緒にやる約束": "いっしょにやるやくそく", // nda-kimetsu-100-v1
  "弟の面倒見": "おとうとのめんどうみ", // nda-kimetsu-100-v1
  "家事の手伝い": "かじのてつだい", // nda-kimetsu-100-v1
  "しっかり者の叱咤": "しっかりもののしった", // nda-kimetsu-100-v1
  "甘えん坊の笑顔": "あまえんぼうのえがお", // nda-kimetsu-100-v1
  "兄についていく": "あにについていく", // nda-kimetsu-100-v1
  "荷台に乗せてもらう": "にだいにのせてもらう", // nda-kimetsu-100-v1
  "末っ子の素直さ": "すえっこのすなおさ", // nda-kimetsu-100-v1
  "ぐずる末っ子": "ぐずるすえっこ", // nda-kimetsu-100-v1
  "背負われて眠る": "せおわれてねむる", // nda-kimetsu-100-v1
  "失った覇気": "うしなったはき", // nda-kimetsu-100-v1
  "炎の呼吸の斬撃": "ほのおのこきゅうのざんげき", // nda-kimetsu-100-v1
  "立ち直る元炎柱": "たちなおるもとえんばしら", // nda-kimetsu-100-v1
  "母の教え": "ははのおしえ", // nda-kimetsu-100-v1
  "弱き人を助ける": "よわきひとをたすける", // nda-kimetsu-100-v1
  "強く生まれた者の務め": "つよくいまれたもののつとめ", // nda-kimetsu-100-v1
  "兄の遺した言葉": "あにののこしたことば", // nda-kimetsu-100-v1
  "手紙を託す": "てがみをたくす", // nda-kimetsu-100-v1
  "鎹鴉の便り": "かすがいがらすのたより", // nda-kimetsu-100-v1
  "弟を止める言葉": "おとうとをとめることば", // nda-kimetsu-100-v1
  "樵の斧": "きこりのおの", // nda-kimetsu-100-v1
  "無一郎の無は無限の無": "むいちろうのむはむげんのむ", // nda-kimetsu-100-v1
  "日の呼吸 壱ノ型 円舞": "ひのこきゅういちノかたえんぶ", // nda-kimetsu-100-v1
  "滅の刃": "めつのやいば", // nda-kimetsu-100-v1
  "寄り添う優しさ": "よりそうやさしさ", // nda-kimetsu-100-v1
  "二人の暮らし": "ふたりのくらし", // nda-kimetsu-100-v1
  "守るべき命": "まもるべきいのち", // nda-kimetsu-100-v1
  "継承の約束": "けいしょうのやくそく", // nda-kimetsu-100-v1
  "ヒノカミ神楽の舞": "ヒノカミかぐらのまい", // nda-kimetsu-100-v1
  "耳飾りを受け継ぐ": "みみかざりをうけつぐ", // nda-kimetsu-100-v1
  "家に招く心": "いえにまねくこころ", // nda-kimetsu-100-v1
  "型を見せてほしい": "かたをみせてほしい", // nda-kimetsu-100-v1
  "無垢な笑顔": "むくなえがお", // nda-kimetsu-100-v1
  "抱っこ": "だっこ", // nda-kimetsu-100-v1
  "はしゃぐ笑い声": "はしゃぐわらいごえ", // nda-kimetsu-100-v1
  "厄除けの面": "やくよけのめん", // nda-kimetsu-100-v1
  "水の呼吸の斬撃": "みずのこきゅうのざんげき", // nda-kimetsu-100-v1
  "全集中の呼吸の教え": "ぜんしゅうちゅうのこきゅうのおしえ", // nda-kimetsu-100-v1
  "兄弟子の稽古": "あにでしのけいこ", // nda-kimetsu-100-v1
  "半年の稽古": "はんとしのけいこ", // nda-kimetsu-100-v1
  "姉の形見": "あねのかたみ", // nda-kimetsu-100-v1
  "弟を隠す": "おとうとをかくす", // nda-kimetsu-100-v1
  "祝言前日の祈り": "しゅうげんぜんじつのいのり", // nda-kimetsu-100-v1
  "鬼化した母": "きかしたはは", // nda-kimetsu-100-v1
  "子どもを守る母の意地": "こどもをまもるははのいじ", // nda-kimetsu-100-v1
  "兄弟の絆": "きょうだいのきずな", // nda-kimetsu-100-v1
  "兄たちへの応援": "あにたちへのおうえん", // nda-kimetsu-100-v1
  "弟の元気": "おとうとのげんき", // nda-kimetsu-100-v1
  "走り回る弟": "はしりまわるおとうと", // nda-kimetsu-100-v1
  "兄弟そろって": "きょうだいそろって", // nda-kimetsu-100-v1
  "兄への手紙": "あにへのてがみ", // nda-kimetsu-100-v1
  "家族の笑顔": "かぞくのえがお", // nda-kimetsu-100-v1
  "手料理のお裾分け": "てりょうりのおすそわけ", // nda-kimetsu-100-v1
  "兄を呼ぶ声": "あにをよぶこえ", // nda-kimetsu-100-v1
  "見守る手": "みまもるて", // nda-kimetsu-100-v1
  "温かい手当て": "あたたかいてあて", // nda-kimetsu-100-v1
  "参謀の判断": "さんぼうのはんだん", // nda-kimetsu-100-v1
  "藤の毒クナイ": "ふじのどくクナイ", // nda-kimetsu-100-v1
  "潜入捜査の采配": "せんにゅうそうさのさいはい", // nda-kimetsu-100-v1
  "木登りの身のこなし": "きのぼりのみのこなし", // nda-kimetsu-100-v1
  "大型クナイの格闘": "おおがたクナイのかくとう", // nda-kimetsu-100-v1
  "天元様への檄": "てんげんさまへのげき", // nda-kimetsu-100-v1
  "泣きながらの根性": "なきながらのこんじょう", // nda-kimetsu-100-v1
  "小型クナイの連投": "こがたクナイのれんとう", // nda-kimetsu-100-v1
  "練り切りのお裾分け": "ねりきりのおすそわけ", // nda-kimetsu-100-v1
  "当主の指揮": "とうしゅのしき", // nda-kimetsu-100-v1
  "無限城の指揮": "むげんじょうのしき", // nda-kimetsu-100-v1
  "最終選別の案内": "さいしゅうせんべつのあんない", // nda-kimetsu-100-v1
  "叱咤の平手": "しったのひらて", // nda-kimetsu-100-v1
  "気合の平手": "きあいのひらて", // nda-kimetsu-100-v1
  "兄を支える声": "あにをささえるこえ", // nda-kimetsu-100-v1
  "正確な記憶": "せいかくなきおく", // nda-kimetsu-100-v1
  "無限城の把握": "むげんじょうのはあく", // nda-kimetsu-100-v1
  "案内役の言葉": "あんないやくのことば", // nda-kimetsu-100-v1
  "父への献身": "ちちへのけんしん", // nda-kimetsu-100-v1
  "手紙の朗読": "てがみのろうどく", // nda-kimetsu-100-v1
  "身を捧げる覚悟": "みをささげるかくご", // nda-kimetsu-100-v1
  "状況を報せる声": "じょうきょうをしらせるこえ", // nda-kimetsu-100-v1
  "周囲の報せ": "しゅういのしらせ", // nda-kimetsu-100-v1
  "父への寄り添い": "ちちへのよりそい", // nda-kimetsu-100-v1
  "厳しい指導": "きびしいしどう", // nda-kimetsu-100-v1
  "指令の伝達": "しれいのでんたつ", // nda-kimetsu-100-v1
  "嘴の突き": "くちばしのつき", // nda-kimetsu-100-v1
  "チュンの励まし": "チュンのはげまし", // nda-kimetsu-100-v1
  "うこぎご飯のお裾分け": "うこぎごごはんのおすそわけ", // nda-kimetsu-100-v1
  "雀の羽音": "すずめのはおと", // nda-kimetsu-100-v1
  "隠れる知恵": "かくれるちえ", // nda-kimetsu-100-v1
  "どんぐりの実の飾り": "どんぐりのみのかざり", // nda-kimetsu-100-v1
  "距離を取る伝令": "きょりをとるでんれい", // nda-kimetsu-100-v1
  "長年の伝令": "ながねんのでんれい", // nda-kimetsu-100-v1
  "ゆっくりした伝令": "ゆっくりしたでんれい", // nda-kimetsu-100-v1
  "老鴉の羽ばたき": "ろうあのはばたき", // nda-kimetsu-100-v1
  "忠義の伝令": "ちゅうぎのでんれい", // nda-kimetsu-100-v1
  "悲報を伝える翼": "ひほうをつたえるつばさ", // nda-kimetsu-100-v1
  "炎柱の鴉の突き": "えんばしらのからすのつき", // nda-kimetsu-100-v1
  "溺愛の嫉妬": "できあいのしっと", // nda-kimetsu-100-v1
  "高飛車な伝令": "たかびしゃなでんれい", // nda-kimetsu-100-v1
  "長いまつ毛の羽ばたき": "ながいまつげのはばたき", // nda-kimetsu-100-v1
  "気品ある佇まい": "きひんあるたたずまい", // nda-kimetsu-100-v1
  "丁寧な伝令": "ていねいなでんれい", // nda-kimetsu-100-v1
  "蝶のような羽ばたき": "ちょうのようなはばたき", // nda-kimetsu-100-v1
  "派手な装飾": "はでなそうしょく", // nda-kimetsu-100-v1
  "宝石の煌めき": "ほうせきのきらめき", // nda-kimetsu-100-v1
  "派手な急降下": "はでなきゅうこうか", // nda-kimetsu-100-v1
  "縁壱の剣技の再現": "よりいちのけんぎのさいげん", // nda-kimetsu-100-v1
  "六本腕の連撃": "ろっぽんうでのれんげき", // nda-kimetsu-100-v1
  "日の呼吸の型の再現": "ひのこきゅうのかたのさいげん", // nda-kimetsu-100-v1
  "母の愛": "ははのあい", // nda-kimetsu-100-v1
  "子守唄": "こもりうた", // nda-kimetsu-100-v1
  "崖から子を逃す手": "がけからこをのがすて", // nda-kimetsu-100-v1
  "移動攻撃の囮": "移動攻撃のおとり", // nda-haikyuu-99-v1
  "虎の咆哮": "虎のほうこう", // nda-haikyuu-99-v1
  "速攻": "そっこう", // nda-haikyuu-99-v1
  "黒尾鉄朗": "くろおてつろう", // nda-haikyuu-99-v1
  "海信行": "かいのぶゆき", // nda-haikyuu-99-v1
  "夜久衛輔": "やくもりすけ", // nda-haikyuu-99-v1
  "山本猛虎": "やまもとたけとら", // nda-haikyuu-99-v1
  "孤爪研磨": "こづめけんま", // nda-haikyuu-99-v1
  "福永招平": "ふくながしょうへい", // nda-haikyuu-99-v1
  "犬岡走": "いぬおかそう", // nda-haikyuu-99-v1
  "灰羽リエーフ": "はいばリエーフ", // nda-haikyuu-99-v1
  "木兎光太郎": "ぼくとこうたろう", // nda-haikyuu-99-v1
  "赤葦京治": "あかあしけいじ", // nda-haikyuu-99-v1
  "木葉秋紀": "このはあきのり", // nda-haikyuu-99-v1
  "猿杙大和": "さるくいやまと", // nda-haikyuu-99-v1
  "鷲尾辰生": "わしおたつき", // nda-haikyuu-99-v1
  "小見春樹": "おみはるき", // nda-haikyuu-99-v1
  "尾長渉": "おながわたる", // nda-haikyuu-99-v1
  "大将優": "だいしょうすぐる", // nda-haikyuu-99-v1
  "沼井和馬": "ぬまいかずま", // nda-haikyuu-99-v1
  "先島伊澄": "さきしまいすみ", // nda-haikyuu-99-v1
  "高千穂恵也": "たかちほよしや", // nda-haikyuu-99-v1
  "広尾倖児": "ひろおこうじ", // nda-haikyuu-99-v1
  "潜尚保": "くぐりなおやす", // nda-haikyuu-99-v1
  "飯綱掌": "いいづなつかさ", // nda-haikyuu-99-v1
  "佐久早聖臣": "さくさきよおみ", // nda-haikyuu-99-v1
  "古森元也": "こもりもとや", // nda-haikyuu-99-v1
  "猫又育史": "ねこまたやすふみ", // nda-haikyuu-99-v1
  "北信介": "きたしんすけ", // nda-haikyuu-99-v1
  "大耳練": "おおみみれん", // nda-haikyuu-99-v1
  "尾白アラン": "おじろアラン", // nda-haikyuu-99-v1
  "銀島結": "ぎんじまひとし", // nda-haikyuu-99-v1
  "宮侑": "みやあつむ", // nda-haikyuu-99-v1
  "角名倫太郎": "すなりんたろう", // nda-haikyuu-99-v1
  "宮治": "みやおさむ", // nda-haikyuu-99-v1
  "小作裕渡": "こさくゆうと", // nda-haikyuu-99-v1
  "理石平介": "りせきへいすけ", // nda-haikyuu-99-v1
  "赤木路成": "あかぎみちなり", // nda-haikyuu-99-v1
  "黒須法宗": "くろすのりむね", // nda-haikyuu-99-v1
  "諏訪愛吉": "すわあいきち", // nda-haikyuu-99-v1
  "野沢出": "のざわいずる", // nda-haikyuu-99-v1
  "星海光来": "ほしうみこうらい", // nda-haikyuu-99-v1
  "昼神幸郎": "ひるがみさちろう", // nda-haikyuu-99-v1
  "別所千源": "べっしょかずよし", // nda-haikyuu-99-v1
  "白馬芽生": "はくばがお", // nda-haikyuu-99-v1
  "上林鯨一郎": "かんばやしけいいちろう", // nda-haikyuu-99-v1
  "添川仁": "そえかわじん", // nda-haikyuu-99-v1
  "瀬見英太": "せみえいた", // nda-haikyuu-99-v1
  "川西太一": "かわにしたいち", // nda-haikyuu-99-v1
  "鷲匠鍛治": "わしじょうたんじ", // nda-haikyuu-99-v1
  "松川一静": "まつかわいっせい", // nda-haikyuu-99-v1
  "花巻貴大": "はなまきたかひろ", // nda-haikyuu-99-v1
  "渡親治": "わたりしんじ", // nda-haikyuu-99-v1
  "青根高伸": "あおねたかのぶ", // nda-haikyuu-99-v1
  "二口堅治": "ふたくちけんじ", // nda-haikyuu-99-v1
  "茂庭要": "もにわかなめ", // nda-haikyuu-99-v1
  "鎌先靖志": "かまさきやすし", // nda-haikyuu-99-v1
  "笹谷武仁": "ささやたけひと", // nda-haikyuu-99-v1
  "黄金川貫至": "こがねがわかんじ", // nda-haikyuu-99-v1
  "作並浩輔": "さくなみこうすけ", // nda-haikyuu-99-v1
  "中島猛": "なかしまたける", // nda-haikyuu-99-v1
  "川渡瞬己": "かわたびしゅんき", // nda-haikyuu-99-v1
  "花山一雅": "はなやまかずまさ", // nda-haikyuu-99-v1
  "鳴子哲平": "なるこてっぺい", // nda-haikyuu-99-v1
  "秋保和光": "あきうかずてる", // nda-haikyuu-99-v1
  "照島遊児": "てるしまゆうじ", // nda-haikyuu-99-v1
  "母畑和馬": "ぼばたかずま", // nda-haikyuu-99-v1
  "二岐丈春": "ふたまたたけはる", // nda-haikyuu-99-v1
  "沼尻凛太郎": "ぬまじりりんたろう", // nda-haikyuu-99-v1
  "飯坂信義": "いいざかのぶよし", // nda-haikyuu-99-v1
  "百沢雄大": "ひゃくざわゆうだい", // nda-haikyuu-99-v1
  "古牧譲": "こまきゆずる", // nda-haikyuu-99-v1
  "南田大志": "みなみだたいし", // nda-haikyuu-99-v1
  "十和田良樹": "とわだよしき", // nda-haikyuu-99-v1
  "池尻隼人": "いけじりはやと", // nda-haikyuu-99-v1
  "駒木輝": "こまきひかる", // nda-haikyuu-99-v1
  "小鹿野大樹": "おがのだいき", // nda-haikyuu-99-v1
  "強羅昌己": "ごうらまさき", // nda-haikyuu-99-v1
  "烏養一繋": "うかいいっけい", // nda-haikyuu-99-v1
  "宇内天満": "うだいてんま", // nda-haikyuu-99-v1
  "嶋田誠": "しまだまこと", // nda-haikyuu-99-v1
  "滝ノ上祐輔": "たきのうえゆうすけ", // nda-haikyuu-99-v1
  "月島明光": "つきしまあきてる", // nda-haikyuu-99-v1
  "田中冴子": "たなかさえこ", // nda-haikyuu-99-v1
  "日向夏": "ひなたなつ", // nda-haikyuu-99-v1
  "谷地円": "やちまどか", // nda-haikyuu-99-v1
  "道宮結": "みちみやゆい", // nda-haikyuu-99-v1
  "影山美羽": "かげやまみわ", // nda-haikyuu-99-v1
  "千鹿谷栄吉": "ちがやえいきち", // nda-haikyuu-99-v1
  "桐生八": "きりゅうわかつ", // nda-haikyuu-99-v1
  "臼利満": "うすりみちる", // nda-haikyuu-99-v1
  "蝦夷田泉": "えぞたいずみ", // nda-haikyuu-99-v1
  "雲南恵介": "うんなんけいすけ", // nda-haikyuu-99-v1
  "越後栄": "えちごさかえ", // nda-haikyuu-99-v1
  "寺泊基希": "てらどまりもとき", // nda-haikyuu-99-v1
  "姫川葵": "ひめかわあおい", // nda-haikyuu-99-v1
  "丸山一喜": "まるやまかずき", // nda-haikyuu-99-v1
  "舞子侑志": "まいこゆうし", // nda-haikyuu-99-v1
  "芝山優生": "しばやまゆうき", // nda-haikyuu-99-v1
  "矢巾秀": "やはばしげる", // nda-haikyuu-99-v1
  "京谷賢太郎": "きょうたにけんたろう", // nda-haikyuu-99-v1
  "斉藤明": "さいとうあきら", // nda-haikyuu-99-v1
  "竜巻の術": "たつまきのじゅつ", // nda-yw3-500-v1
  "レア玉キタキタの舞": "レアだまキタキタのまい", // nda-yw3-500-v1
  "火炎の術": "かえんのじゅつ", // nda-yw3-500-v1
  "れんごくの術": "れんごくのじゅつ", // nda-yw3-500-v1
  "虫歯伯爵": "むしばはくしゃく", // nda-yw3-500-v1
  "漆黒ミュータンス": "しっこくミュータンス", // nda-yw3-500-v1
  "百々目鬼": "とどめき", // nda-yw3-500-v1
  "いん石の術": "いんせきのじゅつ", // nda-yw3-500-v1
  "トドメの百光線": "トドメのひゃくこうせん", // nda-yw3-500-v1
  "きらめ鬼": "きらめき", // nda-yw3-500-v1
  "雷神の術": "らいじんのじゅつ", // nda-yw3-500-v1
  "胸きゅん★キラー光線": "むねきゅん★キラーこうせん", // nda-yw3-500-v1
  "ドケチの呪い": "ドケチののろい", // nda-yw3-500-v1
  "水流の術": "すいりゅうのじゅつ", // nda-yw3-500-v1
  "常闇の呪い": "とこやみののろい", // nda-yw3-500-v1
  "死神の術": "しにがみのじゅつ", // nda-yw3-500-v1
  "劇毒ヤブレカブレ": "げきどくヤブレカブレ", // nda-yw3-500-v1
  "魔天王": "まてんおう", // nda-yw3-500-v1
  "嵐の術": "あらしのじゅつ", // nda-yw3-500-v1
  "まっさきフライング王": "まっさきフライングおう", // nda-yw3-500-v1
  "火花の術": "ひばなのじゅつ", // nda-yw3-500-v1
  "帰りタイ帰れナイト": "かえりタイかえれナイト", // nda-yw3-500-v1
  "すいとりの術": "すいとりのじゅつ", // nda-yw3-500-v1
  "ヨマレズの怨念": "ヨマレズのおんねん", // nda-yw3-500-v1
  "電流の術": "でんりゅうのじゅつ", // nda-yw3-500-v1
  "吸収の術": "きゅうしゅうのじゅつ", // nda-yw3-500-v1
  "粘着ヒッパレード": "ねんちゃくヒッパレード", // nda-yw3-500-v1
  "放水の術": "ほうすいのじゅつ", // nda-yw3-500-v1
  "氷結の術": "ひょうけつのじゅつ", // nda-yw3-500-v1
  "雨ふらし": "あめふらし", // nda-yw3-500-v1
  "大滝の術": "おおたきのじゅつ", // nda-yw3-500-v1
  "雨雨スコール": "あめあめスコール", // nda-yw3-500-v1
  "つめたい吐息": "つめたいといき", // nda-yw3-500-v1
  "化けあられ": "ばけあられ", // nda-yw3-500-v1
  "吹雪の術": "ふぶきのじゅつ", // nda-yw3-500-v1
  "あられ流星弾": "あられりゅうせいだん", // nda-yw3-500-v1
  "鼻血ボンバー": "はなぢボンバー", // nda-yw3-500-v1
  "命よこど～り": "いのちよこど～り", // nda-yw3-500-v1
  "ぶんぶん鳥": "ぶんぶんどり", // nda-yw3-500-v1
  "へんな顔プレス": "へんなかおプレス", // nda-yw3-500-v1
  "あられの術": "あられのじゅつ", // nda-yw3-500-v1
  "音漏れロックフェス": "おともれロックフェス", // nda-yw3-500-v1
  "爆音ならし": "ばくおんならし", // nda-yw3-500-v1
  "パラリラ大爆走": "パラリラだいばくそう", // nda-yw3-500-v1
  "死神鳥": "しにがみどり", // nda-yw3-500-v1
  "奈落へGO！": "ならくへゴー", // nda-yw3-500-v1
  "じんめん犬": "じんめんけん", // nda-yw3-500-v1
  "三途の犬": "さんずのいぬ", // nda-yw3-500-v1
  "三途の石つぶて": "さんずのいしつぶて", // nda-yw3-500-v1
  "こいしの術": "こいしのじゅつ", // nda-yw3-500-v1
  "ファサファサ厄払い": "ファサファサやくばらい", // nda-yw3-500-v1
  "ふさふさの世界へ…": "ふさふさのせかいへ", // nda-yw3-500-v1
  "さすがデス！": "爆）（さすがデスばく", // nda-yw3-500-v1
  "回復の術": "かいふくのじゅつ", // nda-yw3-500-v1
  "鼻毛でてナーイヨー": "はなげでてナーイヨー", // nda-yw3-500-v1
  "黄ばミスト": "きばミスト", // nda-yw3-500-v1
  "念のため乱れ撃ち": "ねんのためみだれうち", // nda-yw3-500-v1
  "ローリングたらい地獄": "ローリングたらいじごく", // nda-yw3-500-v1
  "口だけおんな": "くちだけおんな", // nda-yw3-500-v1
  "おつぼね様": "おつぼねさま", // nda-yw3-500-v1
  "落石の術": "らくせきのじゅつ", // nda-yw3-500-v1
  "ドンヨリ砲": "ドンヨリほう", // nda-yw3-500-v1
  "かなり湿っぽい話": "かなりしめっぽいはなし", // nda-yw3-500-v1
  "砂ン丘入道": "さんきゅうにゅうどう", // nda-yw3-500-v1
  "砂サンキュー": "すなサンキュー", // nda-yw3-500-v1
  "もう砂ノーサンキュー": "もうすなノーサンキュー", // nda-yw3-500-v1
  "いかずちの術": "いかずちのじゅつ", // nda-yw3-500-v1
  "アッパレ自画自賛の舞": "アッパレじがじさんのまい", // nda-yw3-500-v1
  "くねくね踊り": "くねくねおどり", // nda-yw3-500-v1
  "おすべり様": "おすべりさま", // nda-yw3-500-v1
  "恐怖のすべり芸": "きょうふのすべりげい", // nda-yw3-500-v1
  "わらえま千年": "わらえませんねん", // nda-yw3-500-v1
  "おひとり様": "おひとりさま", // nda-yw3-500-v1
  "おひとり天国": "おひとりてんごく", // nda-yw3-500-v1
  "ずんだれ放浪記": "ずんだれほうろうき", // nda-yw3-500-v1
  "おならず者": "おならずもの", // nda-yw3-500-v1
  "へこ鬼神": "へこきじん", // nda-yw3-500-v1
  "呪野花子": "のろいのはなこ", // nda-yw3-500-v1
  "呪いのラブレター": "のろいのラブレター", // nda-yw3-500-v1
  "自爆でスイマ千円": "じばくでスイマせんえん", // nda-yw3-500-v1
  "アンラッキー体操第四": "アンラッキーたいそうだいよん", // nda-yw3-500-v1
  "うっぷっぷ酔いの宵": "うっぷっぷよいのよい", // nda-yw3-500-v1
  "老いらん": "おいらん", // nda-yw3-500-v1
  "美美美ビーム": "びびびビーム", // nda-yw3-500-v1
  "ふじみ御前": "ふじみごぜん", // nda-yw3-500-v1
  "不死不死ドレイン": "ふじふじドレイン", // nda-yw3-500-v1
  "決めて魔王": "きめてまおう", // nda-yw3-500-v1
  "魔王のキメキメ号令": "まおうのキメキメごうれい", // nda-yw3-500-v1
  "おとろし奇岩": "おとろしきがん", // nda-yw3-500-v1
  "今夜もねむれナイト": "こんやもねむれナイト", // nda-yw3-500-v1
  "おねむの精": "おねむのせい", // nda-yw3-500-v1
  "女郎蜘蛛": "じょろうぐも", // nda-yw3-500-v1
  "桃色ドトンドトーン": "ももいろドトンドトーン", // nda-yw3-500-v1
  "幻影座流星群": "げんえいざりゅうせいぐん", // nda-yw3-500-v1
  "地獄げり": "じごくげり", // nda-yw3-500-v1
  "アゲ揚げファイアー": "アゲあげファイアー", // nda-yw3-500-v1
  "ねちがえ朝シャワー": "ねちがえあさシャワー", // nda-yw3-500-v1
  "吹っ切れすぎバンジー": "ふっきれすぎバンジー", // nda-yw3-500-v1
  "本来は不要な一撃": "ほんらいはふような一撃", // nda-yw3-500-v1
  "福福スマイル": "ふくふくスマイル", // nda-yw3-500-v1
  "極楽の術": "ごくらくのじゅつ", // nda-yw3-500-v1
  "宇宙の神秘的パワー": "うちゅうのしんぴてきパワー", // nda-yw3-500-v1
  "ビックリ驚愕のアゴ力": "ビックリきょうがくのあごりょく", // nda-yw3-500-v1
  "ゴイスー5本立てSP": "ゴイスーごほんだてエスピー", // nda-yw3-500-v1
  "いやしの術": "いやしのじゅつ", // nda-yw3-500-v1
  "大笑いのツボ": "おおわらいのツボ", // nda-yw3-500-v1
  "人生うなぎ節": "じんせいうなぎぶし", // nda-yw3-500-v1
  "大蛇の毒霧": "だいじゃのどくぎり", // nda-yw3-500-v1
  "たこやっ鬼": "たこやっき", // nda-yw3-500-v1
  "くいだおれ突き": "くいだおれつき", // nda-yw3-500-v1
  "たこや鬼神": "たこやきじん", // nda-yw3-500-v1
  "やっぱ突っきゃねん": "やっぱつっきゃねん", // nda-yw3-500-v1
  "逆上地獄": "ぎゃくじょうじごく", // nda-yw3-500-v1
  "悪霊スッポンぽん！": "あくりょうスッポンぽん", // nda-yw3-500-v1
  "おもいだ神": "おもいだしん", // nda-yw3-500-v1
  "ムカムカ尻尾ッポ！": "ムカムカしっぽッポ", // nda-yw3-500-v1
  "ドラゴン激一発！": "ドラゴンげきいっぱつ", // nda-yw3-500-v1
  "龍神ロック": "りゅうじんロック", // nda-yw3-600-v1
  "水神の大滝": "すいじんのおおたき", // nda-yw3-600-v1
  "渚のハイカラウェーブ": "なぎさのハイカラウェーブ", // nda-yw3-600-v1
  "海神の大波": "かいじんのおおなみ", // nda-yw3-600-v1
  "誕生ビッグウェーブ": "たんじょうビッグウェーブ", // nda-yw3-600-v1
  "破壊王": "はかいおう", // nda-yw3-600-v1
  "地団駄デストロイヤー": "じだんだデストロイヤー", // nda-yw3-600-v1
  "知ったかぶり": "しったかぶり", // nda-yw3-600-v1
  "シッタカブリ吐息": "シッタカブリといき", // nda-yw3-600-v1
  "切りすぎ": "きりすぎ", // nda-yw3-600-v1
  "オクト神拳": "オクトしんけん", // nda-yw3-600-v1
  "うらみの炎": "うらみのほのお", // nda-yw3-600-v1
  "鉄板アツアツ地獄": "てっぱんアツアツじごく", // nda-yw3-600-v1
  "借金地獄絵図": "しゃっきんじごくえず", // nda-yw3-600-v1
  "たたき売りパンチ": "たたきうりパンチ", // nda-yw3-600-v1
  "果汁100%": "かじゅう100%", // nda-yw3-600-v1
  "保留": "ほりゅう", // nda-yw3-600-v1
  "超電磁パワー": "ちょうでんじパワー", // nda-yw3-600-v1
  "伝統の油": "でんとうのあぶら", // nda-yw3-600-v1
  "火のようじん": "ひのようじん", // nda-yw3-600-v1
  "うっちゃり毒牙": "うっちゃりどくが", // nda-yw3-600-v1
  "池の主": "いけのぬし", // nda-yw3-600-v1
  "どっこい大漁節": "どっこいたいりょうぶし", // nda-yw3-600-v1
  "これがオレ流の水竜": "これがオレりゅうのすいりゅう", // nda-yw3-600-v1
  "影流やまたのおろち": "かげりゅうやまたのおろち", // nda-yw3-600-v1
  "やわらか肉球": "やわらかにくきゅう", // nda-yw3-600-v1
  "アンドロイド化": "アンドロイドか", // nda-yw3-600-v1
  "厄介な呪い": "やっかいなのろい", // nda-yw3-600-v1
  "呪いの天才": "のろいのてんさい", // nda-yw3-600-v1
  "不快なキッス": "ふかいなキッス", // nda-yw3-600-v1
  "超クリティカル": "ちょうクリティカル", // nda-yw3-600-v1
  "豪快な守り": "ごうかいなまもり", // nda-yw3-600-v1
  "木魚のリズム": "もくぎょのリズム", // nda-yw3-600-v1
  "難解な呪文": "なんかいなじゅもん", // nda-yw3-600-v1
  "破壊の一撃": "はかいのいちげき", // nda-yw3-600-v1
  "妖気のけむり": "ようきのけむり", // nda-yw3-600-v1
  "カッパッ波ー！": "カッパッパー", // nda-yw3-600-v1
  "カラカラからっ風": "カラカラからっかぜ", // nda-yw3-600-v1
  "未来予知": "みらいよち", // nda-yw3-600-v1
  "ながい首": "ながいくび", // nda-yw3-600-v1
  "よゆうの風格": "よゆうのふうかく", // nda-yw3-600-v1
  "光オーラ": "ひかりオーラ", // nda-yw3-600-v1
  "ピョンQ無限の愛": "ピョンクイーンむげんのあい", // nda-yw3-600-v1
  "魔法の羽": "まほうのはね", // nda-yw3-600-v1
  "七世目Jソウル乱舞": "ななせいめジェイソウルらんぶ", // nda-yw3-600-v1
  "十郎のツンツンテン": "じゅうろうのツンツンテン", // nda-yw3-600-v1
  "不幸を招くJの大鎌": "ふこうをまねくジェイのおおがま", // nda-yw3-600-v1
  "弁天サンダービート": "べんてんサンダービート", // nda-yw3-600-v1
  "堪忍袋": "かんにんぶくろ", // nda-yw3-600-v1
  "グッド風フィーリング": "グッドかぜフィーリング", // nda-yw3-600-v1
  "めでたい小槌": "めでたいこづち", // nda-yw3-600-v1
  "開運ふっどいハンマー": "かいうんふっどいハンマー", // nda-yw3-600-v1
  "水あそび": "みずあそび", // nda-yw3-600-v1
  "ちょっと贅沢なヒール": "ちょっとぜいたくなヒール", // nda-yw3-600-v1
  "炎の光輪": "ほのおのこうりん", // nda-yw3-600-v1
  "邪風百槍撃": "じゃふうひゃくそうげき", // nda-yw3-600-v1
  "1％のヒラメキ閃光": "いちパーセントのヒラメキせんこう", // nda-yw3-600-v1
  "ガラパゴス回復術": "ガラパゴスかいふくじゅつ", // nda-yw3-600-v1
  "武士道": "ぶしどう", // nda-yw3-600-v1
  "雷あそび": "かみなりあそび", // nda-yw3-600-v1
  "KIRA☆KIRA星": "キラキラぼし", // nda-yw3-600-v1
  "ドクロ割り": "ドクロわり", // nda-yw3-600-v1
  "鬼にプラチナアーマー": "おににプラチナアーマー", // nda-yw3-600-v1
  "マネーの神ふぶき": "マネーのかみふぶき", // nda-yw3-600-v1
  "伝説の金棒": "でんせつのかなぼう", // nda-yw3-600-v1
  "満開サクラサク": "まんかいサクラサク", // nda-yw3-600-v1
  "うんざりうんちく地獄": "うんざりうんちくじごく", // nda-yw3-600-v1
  "イケメン様のほほえみ": "イケメンさまのほほえみ", // nda-yw3-600-v1
  "8枚舌": "はちまいじた", // nda-yw3-600-v1
  "やまタン8枚タン！": "やまタンはちまいたん", // nda-yw3-600-v1
  "Q": "キュー", // nda-yw3-600-v1
  "三途の川まで逝ってQ": "さんずのかわまでいってキュー", // nda-yw3-600-v1
  "竜宮城のおもてなし": "りゅうぐうじょうのおもてなし", // nda-yw3-600-v1
  "修羅の心": "しゅらのこころ", // nda-yw3-600-v1
  "流星パンチ": "りゅうせいパンチ", // nda-yw3-600-v1
  "修羅場ラ乱舞": "しゅらばららんぶ", // nda-yw3-600-v1
  "ジャスティス肉球": "ジャスティスにくきゅう", // nda-yw3-600-v1
  "ど根性ストレート肉球": "どこんじょうストレートにくきゅう", // nda-yw3-600-v1
  "山土のポーズ": "やまつちのポーズ", // nda-yw3-600-v1
  "ガッチリ金融バリア": "ガッチリきんゆうバリア", // nda-yw3-600-v1
  "空洞": "くうどう", // nda-yw3-600-v1
  "ようこそ虚空へ…": "ようこそ こくうへ…", // nda-yw3-600-v1
  "骨伝導": "こつでんどう", // nda-yw3-600-v1
  "正拳突き": "せいけんづき", // nda-yw3-600-v1
  "機械の体": "きかいのからだ", // nda-yw3-600-v1
  "超ガードくずし": "ちょうガードくずし", // nda-yw3-600-v1
  "悪夢の金棒": "あくむの かなぼう", // nda-yw3-600-v1
  "九尾式レーザー刃": "きゅうびしきレーザーブレード", // nda-yw3-600-v1
  "究極フォーム": "きゅうきょくフォーム", // nda-yw3-600-v1
  "Uミサイルシステム": "アルティメットミサイルシステム", // nda-yw3-600-v1
  "恋のカラメルかしらん": "こいのカラメルかしらん", // nda-yw3-600-v1
  "ミーフー乙女ハート": "ミーフーおとめハート", // nda-yw3-600-v1
  "百列トレジャー肉球": "ひゃくれつトレジャーにくきゅう", // nda-yw3-600-v1
  "罠よけ師": "わなよけし", // nda-yw3-600-v1
  "エッグい乱舞ぞよ": "エッグいらんぶぞよ", // nda-yw3-600-v1
  "ワルノリおふざ剣": "ワルノリおふざけん", // nda-yw3-600-v1
  "シャキっとサラダ体操": "シャキっとサラダたいそう", // nda-yw3-600-v1
  "いい転機にな～れ！": "いい てんきに な～れ", // nda-yw3-600-v1
  "モルモル大盛況": "モルモルだいせいきょう", // nda-yw3-600-v1
  "見返りカムバック": "みかえりカムバック", // nda-yw3-600-v1
  "一旦ヒール": "いったんヒール", // nda-yw3-600-v1
  "苦寝苦寝オドリ～": "くねくねオドリ～", // nda-yw3-700-v1
  "ダークファントム乱舞": "ダークファントムらんぶ", // nda-yw3-700-v1
  "生卵": "なまたまご", // nda-yw3-700-v1
  "豆乳USAビーム": "とうにゅううさビーム", // nda-yw3-700-v1
  "暗殺": "あんさつ", // nda-yw3-700-v1
  "邪眼ノ魔名刺死": "じゃがんのまなざし", // nda-yw3-700-v1
  "ゴージャス三昧": "ゴージャスざんまい", // nda-yw3-700-v1
  "無敵バリア": "むてきバリア", // nda-yw3-700-v1
  "メガヒット連発ビーム": "メガヒットれんぱつビーム", // nda-yw3-700-v1
  "がっかりビックリ箱": "がっかりビックリばこ", // nda-yw3-700-v1
  "お奇抜コレクション": "おきばつコレクション", // nda-yw3-700-v1
  "軍師": "ぐんし", // nda-yw3-700-v1
  "口からでまかせブレス": "くちからでまかせブレス", // nda-yw3-700-v1
  "精気吸収": "せいききゅうしゅう", // nda-yw3-700-v1
  "寿命ダウンロード": "じゅみょうダウンロード", // nda-yw3-700-v1
  "寿": "ことぶき", // nda-yw3-700-v1
  "福寿の陽光": "ふくじゅのようこう", // nda-yw3-700-v1
  "ファラ男の呪い": "ファラおののろい", // nda-yw3-700-v1
  "超合金": "ちょうごうきん", // nda-yw3-700-v1
  "不死王の豪剣": "ふしおうのごうけん", // nda-yw3-700-v1
  "パンドラの箱": "パンドラのはこ", // nda-yw3-700-v1
  "開けてお死舞☆": "あけておしまい", // nda-yw3-700-v1
  "ひっぱり名人芸": "ひっぱりめいじんげい", // nda-yw3-700-v1
  "古代の加護": "こだいのかご", // nda-yw3-700-v1
  "ニャステト肉球": "ニャステトにくきゅう", // nda-yw3-700-v1
  "冥界の使者": "めいかいのししゃ", // nda-yw3-700-v1
  "魂の儀式ズラ": "たましいのぎしきズラ", // nda-yw3-700-v1
  "大喝采スピーチ天国": "だいかっさいスピーチてんごく", // nda-yw3-700-v1
  "素晴らしきクマ知識": "すばらしきクマちしき", // nda-yw3-700-v1
  "紳士": "しんし", // nda-yw3-700-v1
  "私の犬顔おじさん": "わたしのいぬがおおじさん", // nda-yw3-700-v1
  "カムチカラ自慢": "カムチカラじまん", // nda-yw3-700-v1
  "竜王": "りゅうおう", // nda-yw3-700-v1
  "難陀水凍拳": "なんだすいとうけん", // nda-yw3-700-v1
  "神速": "しんそく", // nda-yw3-700-v1
  "神剣ヌラノツルギ": "しんけんヌラノツルギ", // nda-yw3-700-v1
  "メガヒット御礼ビーム": "メガヒットおれいビーム", // nda-yw3-700-v1
  "神の裁き": "かみのさばき", // nda-yw3-700-v1
  "地獄行きの審判": "じごくいきのしんぱん", // nda-yw3-700-v1
  "覚醒": "かくせい", // nda-yw3-700-v1
  "魔眼獄滅波": "まがんごくめつは", // nda-yw3-700-v1
  "予言": "よげん", // nda-yw3-700-v1
  "あの日予言した流星": "あのひよげんしたりゅうせい", // nda-yw3-700-v1
  "目の仇": "めのかたき", // nda-yw3-700-v1
  "疾風づき": "しっぷうづき", // nda-yw3-700-v1
  "守りの拍子": "まもりのひょうし", // nda-yw3-700-v1
  "百鬼夜行のマーチ": "ひゃっきやこうのマーチ", // nda-yw3-700-v1
  "守護": "しゅご", // nda-yw3-700-v1
  "仁王立ちファイナル": "におうだちファイナル", // nda-yw3-700-v1
  "憤怒": "ふんぬ", // nda-yw3-700-v1
  "はじまりの仁王拳": "はじまりのにおうけん", // nda-yw3-700-v1
  "滅": "めつ", // nda-yw3-700-v1
  "炎の花ちょうちん": "ほのおのはなちょうちん", // nda-yw3-700-v1
  "怒涛のお説教タイム": "どとうのおせっきょうタイム", // nda-yw3-700-v1
  "海の恵み": "うみのめぐみ", // nda-yw3-700-v1
  "荒波千秋楽": "あらなみせんしゅうらく", // nda-yw3-700-v1
  "山の恵み": "やまのめぐみ", // nda-yw3-700-v1
  "咲くやこの生命": "さくやこのいのち", // nda-yw3-700-v1
  "月の恵み": "つきのめぐみ", // nda-yw3-700-v1
  "夜半の月落とし": "やはんのつきおとし", // nda-yw3-700-v1
  "尻たたき": "しりたたき", // nda-yw3-700-v1
  "姫のおしおきビンタ": "ひめのおしおきビンタ", // nda-yw3-700-v1
  "MONGEスクラッチ": "もんげースクラッチ", // nda-yw3-700-v1
  "太陽神": "たいようしん", // nda-yw3-700-v1
  "日輪破魔炎舞": "にちりんはまえんぶ", // nda-yw3-700-v1
  "時空神": "じくうしん", // nda-yw3-700-v1
  "超天夢幻輪廻": "ちょうてんむげんりんね", // nda-yw3-700-v1
  "暗黒神": "あんこくしん", // nda-yw3-700-v1
  "絶望滅亡暗黒砲": "ぜつぼうめつぼうあんこくほう", // nda-yw3-700-v1
  "ジョーズな狙い撃ち": "ジョーズなねらいうち", // nda-yw3-700-v1
  "埋めちゃいますね！": "うめちゃいますね", // nda-yw3-700-v1
  "キレキレチョッパ斬り": "キレキレチョッパぎり", // nda-yw3-700-v1
  "おしゃぶり卒業宣言": "おしゃぶりそつぎょうせんげん", // nda-yw3-700-v1
  "クレクレ欲しがり熱線": "クレクレほしがりねっせん", // nda-yw3-700-v1
  "超ガマン": "ちょうガマン", // nda-yw3-700-v1
  "神剣ボケノムラクモ": "しんけんボケノムラクモ", // nda-yw3-700-v1
  "黄金龍": "おうごんりゅう", // nda-yw3-700-v1
  "黄金の吐息": "おうごんのといき", // nda-yw3-700-v1
  "不死鳥": "ふしちょう", // nda-yw3-700-v1
  "不死鳥の豪火な遊び": "ふしちょうのごうかなあそび", // nda-yw3-700-v1
  "いやしの術": "いやしのじゅつ", // nda-yw3-400-v1
  "ワンクリック自爆": "ワンクリックじばく", // nda-yw3-400-v1
  "いやしの術": "いやしのじゅつ", // nda-yw3-400-v1
  "回復の術": "かいふくのじゅつ", // nda-yw3-400-v1
  "嵐の術": "あらしのじゅつ", // nda-yw3-400-v1
  "放水の術": "ほうすいのじゅつ", // nda-yw3-400-v1
  "おきらくヒーロー参上": "おきらくヒーローさんじょう", // nda-yw3-400-v1
  "いやしの術": "いやしのじゅつ", // nda-yw3-400-v1
  "無邪気ワールド": "むじゃきワールド", // nda-yw3-400-v1
  "極楽の術": "ごくらくのじゅつ", // nda-yw3-400-v1
  "五穀豊穣の舞": "ごこくほうじょうのまい", // nda-yw3-400-v1
  "いやしの術": "いやしのじゅつ", // nda-yw3-400-v1
  "絶好調ヘブン": "ぜっこうちょうヘブン", // nda-yw3-400-v1
  "すいとりの術": "すいとりのじゅつ", // nda-yw3-400-v1
  "絶交オーラ": "ぜっこうオーラ", // nda-yw3-400-v1
  "極楽の術": "ごくらくのじゅつ", // nda-yw3-400-v1
  "極楽の術": "ごくらくのじゅつ", // nda-yw3-400-v1
  "いやしの術": "いやしのじゅつ", // nda-yw3-400-v1
  "いやしの吉兆": "いやしのきっちょう", // nda-yw3-400-v1
  "極楽の術": "ごくらくのじゅつ", // nda-yw3-400-v1
  "猪突モー進撃！": "ちょとつモーしんげき", // nda-yw3-400-v1
  "回復の術": "かいふくのじゅつ", // nda-yw3-400-v1
  "火炎の術": "かえんのじゅつ", // nda-yw3-400-v1
  "晴れ晴れファイヤー": "はれはれファイヤー", // nda-yw3-400-v1
  "回復の術": "かいふくのじゅつ", // nda-yw3-400-v1
  "三択プレゼント": "さんたくプレゼント", // nda-yw3-400-v1
  "いかずちの術": "いかずちのじゅつ", // nda-yw3-400-v1
  "一択プレゼント": "いったくプレゼント", // nda-yw3-400-v1
  "水流の術": "すいりゅうのじゅつ", // nda-yw3-400-v1
  "よく考えられた蹴り": "よくかんがえられたけり", // nda-yw3-400-v1
  "癒しのカミカミ説法": "いやしのカミカミせっぽう", // nda-yw3-400-v1
  "リサイクルHP": "リサイクルエイチピー", // nda-yw3-400-v1
  "鳴かズバ撃タレ舞": "なかズバうタレまい", // nda-yw3-400-v1
  "元気がヨーデル体操": "げんきがヨーデルたいそう", // nda-yw3-400-v1
  "麗しホワイトニング": "うるわしホワイトニング", // nda-yw3-400-v1
  "メシハマダカノン砲": "メシハマダカノンほう", // nda-yw3-400-v1
  "運命すごろく": "うんめいすごろく", // nda-yw3-400-v1
  "必中大当たり！": "ひっちゅうおおあたり", // nda-yw3-400-v1
  "から傘バリケード": "からかさバリケード", // nda-yw3-400-v1
  "オープン・ザ・救急箱": "オープン・ザ・きゅうきゅうばこ", // nda-yw3-400-v1
  "心づくしのおもてなし": "こころづくしのおもてなし", // nda-yw3-400-v1
  "雷神の術": "らいじんのじゅつ", // nda-yw3-400-v1
  "おやじの雷ロック": "おやじのかみなりロック", // nda-yw3-400-v1
  "雷神の術": "らいじんのじゅつ", // nda-yw3-400-v1
  "超絶ちゃぶ台返し": "ちょうぜつちゃぶだいがえし", // nda-yw3-400-v1
  "おふくろさんの愛": "おふくろさんのあい", // nda-yw3-400-v1
  "極楽の術": "ごくらくのじゅつ", // nda-yw3-400-v1
  "極楽の術": "ごくらくのじゅつ", // nda-yw3-400-v1
  "天下泰平の響き": "てんかたいへいのひびき", // nda-yw3-400-v1
  "極楽の術": "ごくらくのじゅつ", // nda-yw3-400-v1
  "一本イットク？": "いっぽんイットク", // nda-yw3-400-v1
  "骨くだき": "ほねくだき", // nda-yw3-400-v1
  "速すぎワラッターW": "はやすぎワラッター", // nda-yw3-400-v1
  "骨くだき": "ほねくだき", // nda-yw3-400-v1
  "マッハ飛竜脚": "マッハひりゅうきゃく", // nda-yw3-400-v1
  "※麦茶でやんす。": "むぎちゃでやんす", // nda-yw3-400-v1
  "兵どもがゴミの跡": "つわものどもがゴミのあと", // nda-yw3-400-v1
  "鬼さんこちら": "おにさんこちら", // nda-yw3-400-v1
  "すいとりの術": "すいとりのじゅつ", // nda-yw3-400-v1
  "特別ごひいきハンド": "とくべつごひいきハンド", // nda-yw3-400-v1
  "肩たたき拳": "かたたたきけん", // nda-yw3-400-v1
  "四十肩がため": "しじゅうかたがため", // nda-yw3-400-v1
  "いん石の術": "いんせきのじゅつ", // nda-yw3-400-v1
  "腰痛バスター": "ようつうバスター", // nda-yw3-400-v1
  "放水の術": "ほうすいのじゅつ", // nda-yw3-400-v1
  "妖怪失格": "ようかいしっかく", // nda-yw3-400-v1
  "火炎の術": "かえんのじゅつ", // nda-yw3-400-v1
  "今夜もお肉パーリー": "こんやもおにくパーリー", // nda-yw3-400-v1
  "電流の術": "でんりゅうのじゅつ", // nda-yw3-400-v1
  "いかずちの術": "いかずちのじゅつ", // nda-yw3-400-v1
  "終わらない１５の夜": "おわらないじゅうごのよる", // nda-yw3-400-v1
  "世界平和のつぶやき": "せかいへいわのつぶやき", // nda-yw3-400-v1
  "すいとりの術": "すいとりのじゅつ", // nda-yw3-400-v1
  "ネガティブ菌": "ネガティブきん", // nda-yw3-400-v1
  "吸収の術": "きゅうしゅうのじゅつ", // nda-yw3-400-v1
  "雷神の術": "らいじんのじゅつ", // nda-yw3-400-v1
  "かゆかゆ地獄": "かゆかゆじごく", // nda-yw3-400-v1
  "ジミーな一発": "ジミーないっぱつ", // nda-yw3-400-v1
  "カゲローの舞": "カゲローのまい", // nda-yw3-400-v1
  "嵐の術": "あらしのじゅつ", // nda-yw3-400-v1
  "こっそり一撃の舞": "こっそりいちげきのまい", // nda-yw3-400-v1
  "放水の術": "ほうすいのじゅつ", // nda-yw3-400-v1
  "火炎の術": "かえんのじゅつ", // nda-yw3-400-v1
  "ガキンチョの乱": "ガキンチョのらん", // nda-yw3-400-v1
  "いかずちの術": "いかずちのじゅつ", // nda-yw3-400-v1
  "ギスギス好かーん！": "ギスギスすかーん", // nda-yw3-400-v1
  "弓矢": "ゆみや", // nda-yw3-400-v1
  "竜巻の術": "たつまきのじゅつ", // nda-yw3-400-v1
  "嵐の術": "あらしのじゅつ", // nda-yw3-400-v1
  "すいとりの術": "すいとりのじゅつ", // nda-yw3-400-v1
  "元気かりパックン": "げんきかりパックン", // nda-yw3-400-v1
  "吸収の術": "きゅうしゅうのじゅつ", // nda-yw3-400-v1
  "元気ドロボー": "げんきドロボー", // nda-yw3-400-v1
  "吸収の術": "きゅうしゅうのじゅつ", // nda-yw3-400-v1
  "無線混LAN環境構築": "むせんこんランかんきょうこうちく", // nda-yw3-400-v1
  "死神の術": "しにがみのじゅつ", // nda-yw3-400-v1
  "脳内不正アクセス": "のうないふせいアクセス", // nda-yw3-400-v1
  "吸収の術": "きゅうしゅうのじゅつ", // nda-yw3-400-v1
  "らくらく長寿の術": "らくらくちょうじゅのじゅつ", // nda-yw3-400-v1
  "勝手に変えチャンネル": "かってにかえチャンネル", // nda-yw3-400-v1
  "自己中ウザイでチュー": "じこちゅうウザイでチュー", // nda-yw3-400-v1
  "こいしの術": "じゅつ", // nda-yw3-100-v1
  "雪かき": "ゆきかき", // nda-yw3-100-v1
  "エクストリーム枕投げ": "まくらなげ", // nda-yw3-100-v1
  "火花の術": "ひばなのじゅつ", // nda-yw3-100-v1
  "特攻精神": "とっこうせいしん", // nda-yw3-100-v1
  "きりこみ一番": "いちばん", // nda-yw3-100-v1
  "つむじ風の術": "かぜのじゅつ", // nda-yw3-100-v1
  "一太刀": "ひとたち", // nda-yw3-100-v1
  "あられの術": "じゅつ", // nda-yw3-100-v1
  "怪刀だんびら": "かいとうだんびら", // nda-yw3-100-v1
  "おかたづけの陣": "じん", // nda-yw3-100-v1
  "洗浄": "せんじょう", // nda-yw3-100-v1
  "スプレー発射": "はっしゃ", // nda-yw3-100-v1
  "ピカピカ除菌の術": "じょきんのじゅつ", // nda-yw3-100-v1
  "刀はまだ早い拳！": "かたなはまだはやいけん", // nda-yw3-100-v1
  "満を持す": "まんをじす", // nda-yw3-100-v1
  "氷結の術": "ひょうけつのじゅつ", // nda-yw3-100-v1
  "開眼・獅子抜刀": "かいがん・ししばっとう", // nda-yw3-100-v1
  "閃光ぎり": "せんこうぎり", // nda-yw3-100-v1
  "狂気": "きょうき", // nda-yw3-100-v1
  "恐怖のなまなま祭り": "きょうふのなまなままつり", // nda-yw3-100-v1
  "モチモチ拳": "けん", // nda-yw3-100-v1
  "やきモチ拳": "けん", // nda-yw3-100-v1
  "閃光": "せんこう", // nda-yw3-100-v1
  "落石の術": "らくせきのじゅつ", // nda-yw3-100-v1
  "田を返せ～田を返せ～": "たをかえせ", // nda-yw3-100-v1

  // nda-ff-20261219
  "征伐（せいばつ）": "せいばつ", "牙龍（がりゅう）": "がりゅう",
  "八刀一閃（はっとういっせん）": "はっとういっせん", "片翼の天使（かたよくのてんし）": "かたよくのてんし",
  "絶望（ぜつぼう）": "ぜつぼう", "連続魔法（れんぞくまほう）": "れんぞくまほう",
  "アニマ召喚（アニましょうかん）": "アニましょうかん", "四連続魔法（よんれんぞくまほう）": "よんれんぞくまほう",
  "幻光天極（げんこうてんきょく）": "げんこうてんきょく", "召喚士（しょうかんし）": "しょうかんし",
  "黒魔法（くろまほう）": "くろまほう", "変身（へんしん）": "へんしん",
  "三姉妹の連携（さんしまいのれんけい）": "さんしまいのれんけい", "毒液（どくえき）": "どくえき",
  // メリオダス/ゼルドリス (player spec 2026-12-18):
  // （）の中は読みで、文字の上にルビ表示する。
  "石マニア": "いしマニア",
  "褒めろ": "ほめろ",
  "滑空": "かっくう",
  "邪蒼鎧": "じゃそうがい",
 "抹消": "まっしょう",
"捕縛布": "ほばくふ",
"抹消の視線": "まっしょうのしせん",
"支配者": "ザ・ルーラー",
"薙ぎ払い": "なぎはらい",
"嘆息の賢人": "たんそくのけんじん",
"太陽": "サンシャイン",
"救済の矢": "アロー・オブ・サルベーション",
"真実の鐘": "しんじつのかね",
"堕落天使": "だらくてんし",
"沈黙の大鎌": "ちんもくのおおがま",
"純潔の香＆慈愛の光玉": "じゅんけつのかおり＆じあいのひかりだま",
"魔力無効化": "まりょくむこうか",
"閃光": "フラッシュ",
"竜巻": "トルネード",
"徴兵の号令": "ちょうへいのごうれい",
"翠光魔弾": "すいこうまだん",
"羅刹王の覇道": "らせつおうのはどう",
"羅刹弾": "らせつだん",
"八門崩絶": "はちもんほうぜつ",
"高い幸運": "たかいこううん",
"窃盗": "スティール",
"二体連携": "にたいれんけい",
"狂い裂き": "くるいざき",
"永久エネルギー炉": "えいきゅうエネルギーろ",
"気円斬": "きえんざん",
"除念": "じょねん",
"念獣": "ねんじゅう",
"森の精霊の儀式": "もりのせいれいのぎしき",
"優しい心": "やさしいこころ",
"暴走": "ぼうそう",
"怪光線": "かいこうせん",
"商人の知恵": "しょうにんのちえ",
"友情タッグ": "ゆうじょうタッグ",
"疾風コンビネーション": "しっぷうコンビネーション",
"絆のいやし": "きずなのいやし",
"錬金術の真髄": "れんきんじゅつのしんずい",
"錬金爆弾": "れんきんばくだん",
  "魔蝕": "ましょく",
  "全反撃": "フルカウンター",
  "神千斬り": "かみちぎり",
  "全反応": "フルリアクト",
  "無慈悲な刃": "むじひなやいば",
  "怒りの日": "ディエス・イレ",
  "腐蝕の塔": "アシッドタワー",
  "万物の腐壊": "アシッド・ダウン",
  "魔神の血": "まじんのち",
  "獄炎": "ヘルブレイズ",
  "黒雪": "ダーク・スノウ",
  "暗黒の環": "ダーク・ネビュラ",
  // 固定カード追加 (player specs 2026-12-18): 読みはルビ。
  "万華鏡写輪眼": "まんげきょうしゃりんがん",
  "火遁・豪火球の術": "かとん・ごうかきゅうのじゅつ",
  "須佐能乎": "すさのお",
  "喧嘩パンチ": "けんかパンチ",
  "威圧": "いあつ",
  "糸を吐く": "いとをはく",
  "講釈ハリケーン": "こうしゃくハリケーン",
  "氷河時代": "アイス・エイジ",
  // ルイーダ (player spec 2026-12-17): readings as ruby.
  "仲間集め": "なかまあつめ",
  "酒場の料理": "さかばのりょうり",
  "酒場の応援": "さかばのおうえん",
  // ポポロ (player spec 2026-12-17): readings as ruby.
  "父への憧れ": "ちちへのあこがれ",
  "木の剣": "きのけん",
  "お守りの力": "おまもりのちから",
  // フウラ (player spec 2026-12-17): reading as ruby.
  "風の精霊": "かぜのせいれい",
  // カナリィ (player spec 2026-12-17): reading as ruby.
  "生配信": "なまはいしん",
  // ジョーカー (player spec 2026-12-17): reading as ruby.
  "総攻撃": "そうこうげき",
  // ロビン's 十二輪咲き reads ドーセフルール (player
  // spec 2026-12-09).
  "十二輪咲き": "ドーセフルール",
  // ハンコック's skills (player spec 2026-12-09):
  // メロメロ甘風 reads メロメロメロウ and 芳香脚
  // reads パフュームフェムル.
  "メロメロ甘風": "メロメロメロウ",
  "芳香脚": "パフュームフェムル",
  // 綱手 (player spec 2026-12-16): readings shown as ruby,
  // never as parenthetical text.
  "百豪の術": "びゃくごうのじゅつ",
  "怪力": "かいりき",
  "蛞蝓大活劇": "なめくだいかつげき",
  "天照": "あまてらす",
  "月読": "つくよみ",
  "須佐能乎・十拳剣": "すさのお・とつかのつるぎ",
  "鮫肌": "さめはだ",
  "水遁・水鮫弾の術": "すいとん・すいこうだんのじゅつ",
  "水遁・大鮫弾の術": "すいとん・だいこうだんのじゅつ",
  "飛雷神の術": "ひらいしんのじゅつ",
  "光輪冷菓発起旋毛自来也双式ノ丸": "こうりんれいかはっきつむじじらいやそうしきのがん",
  "飛雷神・二の段": "ひらいしん・にのだん",
  "蝦蟇仙人": "がませんにん",
  "螺旋丸": "らせんがん",
  "火遁・蝦蟇油炎弾": "かとん・がまゆえんだん",
  "仙人の力": "せんにんのちから",
  "仙法・五右衛門": "せんぽう・ごえもん",
  "仙法・超大玉螺旋丸": "せんぽう・ちょうおおだまらせんがん",
  "起爆粘土": "きばくねんど",
  "C3": "シースリー",
  "C2・ドラゴン": "シーツー・ドラゴン",
  "九尾のチャクラ": "きゅうびのチャクラ",
  "影分身の術": "かげぶんしんのじゅつ",
  "九尾螺旋丸": "きゅうびらせんがん",
  "九尾の咆哮": "きゅうびのほうこう",
  "天の呪印": "てんのじゅいん",
  "千鳥": "ちどり",
  "火遁・豪火球の術": "かとん・ごうかきゅうのじゅつ",
  "呪印状態2": "じゅいんじょうたいツー",
  "忌まわしき千鳥": "いまわしきちどり",
  "鳳仙火爪紅": "ほうせんかそうべに",
  "天才的な頭脳": "てんさいてきなずのう",
  "影真似の術": "かげまねのじゅつ",
  "影首縛りの術": "かげくびしばりのじゅつ",
  "幻術の使い手": "げんじゅつのつかいて",
  "魔幻・樹縛殺": "まげん・じゅばくさつ",
  "霞幻術": "かげんじゅつ",
  "チャクラ刀": "チャクラとう",
  "風遁・風塵の術": "ふうとん・ふうじんのじゅつ",
  "灰積焼": "はいせきしょう",
  "火影への憧れ": "ほかげへのあこがれ",
  "火遁・豪炎の術": "かとん・ごうえんのじゅつ",
  "輪廻眼": "りんねがん",
  "神羅天征": "しんらてんせい",
  "地爆天星": "ちばくてんせい",
  "無音殺人術": "むおんさつじんじゅつ",
  "霧隠れの術": "きりがくれのじゅつ",
  "水遁・水龍弾の術": "すいとん・すいりゅうだんのじゅつ",
  "氷遁の血継限界": "ひょうとんのけっけいげんかい",
  "魔鏡氷晶": "まきょうひょうしょう",
  "千殺水翔": "せんさつすいしょう",
  "人傀儡": "ひとかいらい",
  "傀儡の術・三代目風影": "くぐつのじゅつ・さんだいめかぜかげ",
  "赤秘技・百機の操演": "あかひぎ・ひゃっきのそうえん",
  "地怨虞": "じおんぐ",
  "風遁・圧害": "ふうとん・あつがい",
  "雷遁・偽暗": "らいとん・ぎあん",
  "不死身の仮面": "ふじみのかめん",
  "火遁・爆風乱舞": "かとん・ばくふうらんぶ",
  "神威": "かむい",
  "分裂": "ぶんれつ",
  "胞子の術": "ほうしのじゅつ",
  "地下潜航": "ちかせんこう",
  "超チョウチョウ蝶モード": "ちょうちょうちょうちょうちょうモード",
  "部分倍化の術": "ぶぶんばいかのじゅつ",
  "蝶弾爆撃": "ちょうだんばくげき",
  "蝶のチャクラ": "ちょうのチャクラ",
  "蝶モード・怪力拳": "ちょうモード・かいりきけん",
  "蝶モード・超爆発": "ちょうモード・ちょうばくはつ",
  "山中一族の秘伝忍術": "やまなかいちぞくのひでんにんじゅつ",
  "心転身の術": "しんてんしんのじゅつ",
  "忍法・心乱身の術": "にんぽう・しんらんしんのじゅつ",
  "白眼": "びゃくがん",
  "柔拳法・八卦六十四掌": "じゅうけんぽう・はっけろくじゅうよんしょう",
  "八卦掌回天": "はっけしょうかいてん",
  "柔歩双獅拳": "じゅうほそうしけん",
  "守護八卦六十四掌": "しゅごはっけろくじゅうよんしょう",
  "不死身の神樹": "ふじみのしんじゅ",
  "共殺の灰骨": "ともごろしのはいこつ",
  "膨脹求道玉": "ぼうちょうぐどうだま",
  "武器創造": "ぶきそうぞう",
  "神斧": "しんぷ",
  "猛進": "もうしん",
  "少名毘古那": "すくなびこな",
  "黒棒": "こくぼう",
  "大黒天": "だいこくてん",
  "仙人モード": "せんにんもーど",
  "潜影蛇手": "せんえいじゃしゅ",
  "風遁・突破": "ふうとん・とっぱ",
  "仙術チャクラ": "せんじゅつちゃくら",
  "蛇雷": "じゃらい",
  "仙法・白激の術": "せんぽう・はくげきのじゅつ",
  "蝶モード": "ちょうもーど",
  "肉弾戦車": "にくだんせんしゃ",
  "超倍化の術": "ちょうばいかのじゅつ",
  "超獣偽画": "ちょうじゅうぎが",
  "虎視眈弾": "こしたんたん",
  "超獣偽画・鷹": "ちょうじゅうぎが・たか",
  "柱間の細胞": "はしらまのさいぼう",
  "木遁・大樹林の術": "もくとん・だいじゅりんのじゅつ",
  "木遁・樹縛永葬": "もくとん・じゅばくえいそう",
  "脱皮": "だっぴ",
  "草薙の剣・空の太刀": "くさなぎのつるぎ・くうのたち",
  "潜影多蛇手": "せんえいたじゃしゅ",
  "忍の神": "しのびのかみ",
  "火遁・火龍炎弾": "かとん・かりゅうえんだん",
  "屍鬼封尽": "しきふうじん",
  "風遁・真空連波": "ふうとん・しんくうれんぱ",
  "裏四象封印": "うらししょうふういん",
  "獣人分身": "じゅうじんぶんしん",
  "牙通牙": "がつうが",
  "牙狼牙": "がろうが",
  "八門遁甲": "はちもんとんこう",
  "木ノ葉旋風": "このはせんぷう",
  "裏蓮華": "うられんげ",
  "驚門": "きょうもん",
  "裏蓮華・極": "うられんげ・きわみ",
  "木ノ葉大旋風": "このはだいせんぷう",
  "武器封印": "ぶきふういん",
  "操具・天鎖災": "そうぐ・てんささい",
  "操具・爆龍撃": "そうぐ・ばくりゅうげき",
  "朝孔雀": "あさくじゃく",
  "死門": "しもん",
  "夜ガイ": "よるがい",
  "昼虎": "ひるどら",
  "十尾の人柱力": "じゅうびのじんちゅうりき",
  "六道の力": "りくどうのちから",
  "求道玉": "ぐどうだま",
  "尾獣玉": "びじゅうだま",
"幻獣種・大口真神": "げんじゅうしゅ・おおくちのまかみ",
"雷鳴八卦": "らいめいはっけ",
"無侍氷牙": "なむじひょうが",
"大口真神の加護": "おおくちのまかみのかご",
"神足・白蛇駆": "しんそく・はくじゃく",
  "鏡山": "かがみやま",
  "世界最強の生物": "せかいさいきょうのせいぶつ",
  "熱息": "ボロブレス",
  "龍の鱗": "りゅうのうろこ",
  "火龍大炬": "かえんダイコ",
  "壊風": "かいふう",
  "石の体": "いしのからだ",
  "巨人の体": "きょじんのからだ",
  "巨人の拳": "きょじんのこぶし",
  "地形操作": "ちけいそうさ",
  "オペオペの実・覚醒": "おぺおぺのみ・かくせい",
  "覚醒したROOM": "かくせいしたるーむ",
  "無限の体": "むげんのからだ",
  "ダイマックスほう・拡散": "だいまっくすほう・かくさん",
};
// Card-name ruby readings (player spec 2026-12-16).
export const NAME_RUBY: Record<string, string> = {
  "枕返し": "まくらがえし", // nda-yw3-100-v1
  "ぶようじん坊": "ぶようじんぼう", // nda-yw3-100-v1
  "がらあきん坊": "がらあきんぼう", // nda-yw3-100-v1
  "さきがけの助": "さきがけのすけ", // nda-yw3-100-v1
  "ダラケ刀": "だらけとう", // nda-yw3-100-v1
  "ザンバラ刀": "ざんばらとう", // nda-yw3-100-v1
  "かたづ家来": "かたづけらい", // nda-yw3-100-v1
  "アライ魔将": "あらいましょう", // nda-yw3-100-v1
  "獅子まる": "ししまる", // nda-yw3-100-v1
  "万尾獅子": "まんおじし", // nda-yw3-100-v1
  "おこ武者": "おこむしゃ", // nda-yw3-100-v1
  "くしゃ武者": "くしゃむしゃ", // nda-yw3-100-v1
  "一瞬ボーイ": "いっしゅんぼーい", // nda-yw3-100-v1
  "寝ブタ": "ねぶた", // nda-yw3-100-v1
  "ひつま武士": "ひつまぶし", // nda-yw3-100-v1
  "ひまつ武士": "ひまつぶし", // nda-yw3-100-v1
  "ゲンマ将軍": "げんましょうぐん", // nda-yw3-100-v1
  "黄泉ゲンスイ": "よみげんすい", // nda-yw3-100-v1
  "おにぎり侍": "おにぎりざむらい", // nda-yw3-100-v1
  "焼きおに斬り": "やきおにぎり", // nda-yw3-100-v1
  "総ナメ": "そうなめ", // nda-yw3-100-v1
  "ガチン小僧": "がちんこぞう", // nda-yw3-100-v1
  "天下無僧": "てんかむそう", // nda-yw3-100-v1
  "ニクヤ鬼": "にくやき", // nda-yw3-100-v1
  "シラ切りスズメ": "しらきりすずめ", // nda-yw3-100-v1
  "とどろき獅子": "とどろきじし", // nda-yw3-100-v1
  "妖怪ガッツK": "ようかいがっつK", // nda-yw3-100-v1
  "妖怪ガッツF": "ようかいがっつF", // nda-yw3-100-v1
  "カブキ猿": "かぶきざる", // nda-yw3-100-v1
  "クワノ武士": "くわのぶし", // nda-yw3-100-v1
  "クワガ大将": "くわがたいしょう", // nda-yw3-100-v1
  "オオクワノ神": "おおくわのかみ", // nda-yw3-100-v1
  "ニャン騎士": "にゃんきし", // nda-yw3-100-v1
  "ブリー隊長": "ぶりーたいちょう", // nda-yw3-100-v1
  "ブリー元帥": "ぶりーげんすい", // nda-yw3-100-v1
  "鬼食い": "おにくい", // nda-yw3-100-v1
  "鬼蜘蛛": "おにぐも", // nda-yw3-100-v1
  "椿姫": "つばきひめ", // nda-yw3-100-v1
  "さかさっ傘": "さかさっかさ", // nda-yw3-100-v1
  "化け草履": "ばけぞうり", // nda-yw3-100-v1
  "口すべらし": "くちすべらし", // nda-yw3-100-v1
  "つづかな僧": "つづかなそう", // nda-yw3-100-v1
  "やめたい師": "やめたいし", // nda-yw3-100-v1
  "もうせん和尚": "もうせんおしょう", // nda-yw3-100-v1
  "わすれん帽": "わすれんぼう", // nda-yw3-100-v1
  "ばか頭巾": "ばかずきん", // nda-yw3-100-v1
  "のっぺら坊": "のっぺらぼう", // nda-yw3-100-v1
  "ハナホ人": "はなほじん", // nda-yw3-100-v1
  "わらえ姉": "わらえねえ", // nda-yw3-100-v1
  "青くちびる": "あおくちびる", // nda-yw3-100-v1
  "ドクロ婆": "どくろばあ", // nda-yw3-100-v1
  "モテモ天": "もてもてん", // nda-yw3-100-v1
  "一旦ゴメン": "いったんごめん", // nda-yw3-100-v1
  "あやまり倒し": "あやまりたおし", // nda-yw3-100-v1
  "でんぱく小僧": "でんぱくこぞう", // nda-yw3-100-v1
  "泥田坊": "どろたぼう", // nda-yw3-100-v1
  "スットン卿": "スットンきょう", // nda-yw3-200-v1
  "家ーイ": "いえーい", // nda-yw3-200-v1
  "まぼ老師": "まぼろうし", // nda-yw3-200-v1
  "かげ老師": "かげろうし", // nda-yw3-200-v1
  "ほう老師": "ほうろうし", // nda-yw3-200-v1
  "うんがい鏡": "うんがいきょう", // nda-yw3-200-v1
  "うんがい三面鏡": "うんがいさんめんきょう", // nda-yw3-200-v1
  "ヤミ鏡": "やみかがみ", // nda-yw3-200-v1
  "せいでん鬼": "せいでんき", // nda-yw3-200-v1
  "紙かくし": "かみかくし", // nda-yw3-200-v1
  "ヒマ神": "ひまじん", // nda-yw3-200-v1
  "ニャン魔女": "にゃんまじょ", // nda-yw3-200-v1
  "天狗": "てんぐ", // nda-yw3-200-v1
  "ほむら天狗": "ほむらてんぐ", // nda-yw3-200-v1
  "犬神": "いぬがみ", // nda-yw3-200-v1
  "風魔猿": "ふうまざる", // nda-yw3-200-v1
  "鬼ガマ": "おにがま", // nda-yw3-200-v1
  "うらや飯": "うらやめし", // nda-yw3-200-v1
  "プライ丼": "ぷらいどん", // nda-yw3-200-v1
  "迷い車": "まよいぐるま", // nda-yw3-200-v1
  "ドキ土器": "どきどき", // nda-yw3-200-v1
  "怒気ドキ土器": "どきどきどき", // nda-yw3-200-v1
  "むりだ城": "むりだじょう", // nda-yw3-200-v1
  "アニ鬼": "あにき", // nda-yw3-200-v1
  "あまん汁": "あまんじる", // nda-yw3-200-v1
  "ギュウ汁": "ぎゅうじる", // nda-yw3-200-v1
  "ポン骨": "ぽんこつ", // nda-yw3-200-v1
  "魔ウンテン": "まうんてん", // nda-yw3-200-v1
  "横綱うどん": "よこづなうどん", // nda-yw3-200-v1
  "あっそう山": "あっそうざん", // nda-yw3-200-v1
  "あそっ火山": "あそっかざん", // nda-yw3-200-v1
  "雷蔵": "らいぞう", // nda-yw3-200-v1
  "ヒライ神": "ひらいしん", // nda-yw3-200-v1
  "あっけら艦": "あっけらかん", // nda-yw3-200-v1
  "シレイ艦": "しれいかん", // nda-yw3-200-v1
  "あせっか鬼": "あせっかき", // nda-yw3-200-v1
  "武者かぶと": "むしゃかぶと", // nda-yw3-200-v1
  "かぶと無双": "かぶとむそう", // nda-yw3-200-v1
  "オオツノノ神": "おおつののかみ", // nda-yw3-200-v1
  "ロボニャンF型": "エフがた", // nda-yw3-200-v1
  "大ガマ": "おおがま", // nda-yw3-200-v1
  "大やもり": "おおやもり", // nda-yw3-200-v1
  "赤鬼": "あかおに", // nda-yw3-200-v1
  "青鬼": "あおおに", // nda-yw3-200-v1
  "黒鬼": "くろおに", // nda-yw3-200-v1
  "しゃれこ婦人": "しゃれこふじん", // nda-yw3-300-v1
  "ほね美人": "ほねびじん", // nda-yw3-300-v1
  "大化ケット": "おおばケット", // nda-yw3-300-v1
  "ガリ王子": "ガリおうじ", // nda-yw3-300-v1
  "アンビリバ坊": "アンビリバぼう", // nda-yw3-300-v1
  "バッド坊や": "バッドぼうや", // nda-yw3-300-v1
  "激辛ボーイ": "げきからボーイ", // nda-yw3-300-v1
  "寝コロンブス": "ねコロンブス", // nda-yw3-300-v1
  "ハク": "はく", // nda-yw3-300-v1
  "おバク様": "おばくさま", // nda-yw3-300-v1
  "江戸っ子パンダ": "えどっこぱんだ", // nda-yw3-300-v1
  "大江戸忍者パンダ": "おおえどにんじゃぱんだ", // nda-yw3-300-v1
  "カンペちゃん": "かんぺちゃん", // nda-yw3-300-v1
  "無茶ぶりっ子": "むちゃぶりっこ", // nda-yw3-300-v1
  "たびガッパ": "たびがっぱ", // nda-yw3-300-v1
  "なみガッパ": "なみがっぱ", // nda-yw3-300-v1
  "Bジバニャン": "ビーじばにゃん", // nda-yw3-300-v1
  "ジバニャンS": "じばにゃんエス", // nda-yw3-300-v1
  "ジバニャン劉備": "じばにゃんりゅうび", // nda-yw3-300-v1
  "アカマル": "あかまる", // nda-yw3-300-v1
  "トゲニャン": "とげにゃん", // nda-yw3-300-v1
  "ワルニャン": "わるにゃん", // nda-yw3-300-v1
  "Bコマさん": "ビーこまさん", // nda-yw3-300-v1
  "コマさんS": "こまさんエス", // nda-yw3-300-v1
  "コマさん孫策": "こまさんそんさく", // nda-yw3-300-v1
  "ジバコマ": "じばこま", // nda-yw3-300-v1
  "コマじろうS": "こまじろうエス", // nda-yw3-300-v1
  "雨女": "あめおんな", // nda-yw3-300-v1
  "キュン太郎": "きゅんたろう", // nda-yw3-300-v1
  "ズキュキュン太": "ずきゅきゅんた", // nda-yw3-300-v1
  "裏キュン太": "うらきゅんた", // nda-yw3-300-v1
  "KKブラザーズ": "ケーケーブラザーズ", // nda-yw3-300-v1
  "百鬼姫": "ひゃっきひめ", // nda-yw3-300-v1
  "天コマ": "てんこま", // nda-yw3-300-v1
  "河童": "かっぱ", // nda-yw3-300-v1
  "水虎": "すいこ", // nda-yw3-300-v1
  "烏天狗": "からすてんぐ", // nda-yw3-300-v1
  "モ作": "もさく", // nda-yw3-300-v1
  "くいい爺": "くいいじい", // nda-yw3-300-v1
  "こめ爺": "こめじい", // nda-yw3-300-v1
  "ハングリーG": "はんぐりーじー", // nda-yw3-300-v1
  "砂夫": "すなお", // nda-yw3-300-v1
  "大山砂夫": "おおやますなお", // nda-yw3-300-v1
  "風呂ずきん": "ふろずきん", // nda-yw3-300-v1
  "アフロ13": "あふろじゅうさん", // nda-yw3-300-v1
  "テンテコ米": "てんてこまい", // nda-yw3-300-v1

  "メーガス三姉妹": "メーガスさんしまい", // nda-ffx-c-v1
  // nda-ff-20261219
  "シーモア・最終異体": "シーモア・さいしゅういたい",
  "メーガス三姉妹": "メーガスさんしまい",
  "ユウナレスカ（第二形態）": "ユウナレスカ（だいにけいたい）",
  "ユウナレスカ（最終形態）": "ユウナレスカ（さいしゅうけいたい）",
  "邪蒼鎧デルメゼ": "じゃそうがいデルメゼ",
  "人造人間17号": "じんぞうにんげん17ごう",
  "人造人間18号": "じんぞうにんげん18ごう",
  "人造人間16号": "じんぞうにんげん16ごう",
  "窪谷須亜蓮": "くぼやす あれん",
  "綱手": "つなで",
  "ゼツ": "ぜつ",
  "秋道チョウチョウ": "あきみち ちょうちょう",
  "秋道チョウチョウ（超蝶）": "あきみち ちょうちょう（ちょうちょう）",
  "山中いの": "やまなか いの",
  "日向ネジ": "ひゅうが ねじ",
  "日向ヒナタ": "ひゅうが ひなた",
  "大筒木カグヤ": "おおつつき かぐや",
  "大筒木キンシキ": "おおつつき きんしき",
  "大筒木イッシキ": "おおつつき いっしき",
  "ミツキ（仙人モード）": "ミツキ（せんにんモード）",
  "秋道チョウジ": "あきみち ちょうじ",
  "秋道チョウジ（蝶モード）": "あきみち ちょうじ（ちょうモード）",
  "大蛇丸": "おろちまる",
  "千手柱間": "せんじゅ はしらま",
  "千手扉間": "せんじゅ とびらま",
  "干柿鬼鮫": "ほしがき きさめ",
  "波風ミナト": "なみかぜ ミナト",
  "自来也": "じらいや",
  "自来也（仙人モード）": "じらいや（せんにんモード）",
  "うちはサスケ": "うちは さすけ",
  "うちはサスケ（呪印状態2）": "うちは さすけ（じゅいんじょうたいツー）",
  "夕日紅": "ゆうひ くれない",
  "猿飛アスマ": "さるとび アスマ",
  "猿飛木ノ葉丸": "さるとび このはまる",
  "ペイン": "ぺいん",
  "桃地再不斬": "ももち ざぶざ",
  "白（NARUTO）": "はく（NARUTO）",
   "ヤマト（人獣型）": "ヤマト（じんじゅうがた）",
  "カイドウ（青龍形態）": "カイドウ（せいりゅうけいたい）",
  "ピーカ（巨大石像）": "ピーカ（きょだいせきぞう）",
  "トラファルガー・ロー（覚醒形態）": "トラファルガー・ロー（かくせいけいたい）",
  "ムゲンダイナ（ムゲンダイマックス）": "ムゲンダイナ（ムゲンダイマックス）",
  "赤砂のサソリ": "あかすなのさそり",
  "角都": "かくず",
  "猿飛ヒルゼン": "さるとび ひるぜん",
  "志村ダンゾウ": "しむら だんぞう",
  "犬塚キバ": "いぬづか キバ",
  "ロック・リー（八門遁甲・驚門）": "ロック・リー（はちもんとんこう・きょうもん）",
  "マイト・ガイ（八門遁甲・死門）": "マイト・ガイ（はちもんとんこう・しもん）",
  "うちはオビト": "うちは おびと",
  "うちはオビト（十尾の人柱力）": "うちは おびと（じゅうびのじんちゅうりき）",
};
export function nameRubyOf(name: string): string | null {
  return NAME_RUBY[name] ?? null;
}
export function skillRubyOf(skillName: string): string | null {
  return SKILL_RUBY[skillName] ?? null;
}

export function skillMarkTextFor(skillName: string, species?: string): string {
  // 邪神アジュロザーク: 近遠なし — scope mark only.
  if (species === "ajurozak") return skillScopeMarkFor(skillName, species);
  if (isHealSkill(skillName) || isReviveSkill(skillName)) return skillScopeMarkFor(skillName, species);
  return skillRangeMarkFor(skillName, species) + skillScopeMarkFor(skillName, species);
}

// Advantage cycle: ヒート > ウィンド > エレキ > ウォータ > ヒート;
// リーフ > ウォータ・グラウンド (weak to ヒート・アイス);
// ホラー <-> ラブリー, クリーピー <-> ラブリー.
// Category relations: ブレイブ > ホラー・ダークネス (weak to
// フェイカー・クリーピー); ブレイブ > フェイカー・クリーピー
// (weak to ホラー・ダークネス・ラブリー); ダークネス >
// ブレイブ・フェイカー; フェイカー > ダークネス・ブレイブ;
// クリーピー > ブレイブ・ラブリー (weak to ラブリー, hence
// the mutual pair above). ホーリー (restored) > ダークネス・
// ホラー, and ダークネス > ホーリー as well — light and
// darkness are a mutual pair, like ホラー <-> ラブリー.
// サイコ (psychic, added later) > ブレイブ・フェイカー — the
// mind outreads muscle and tricks — and ダークネス・ホラー
// > サイコ: darkness and dread cloud the mind.
// グラウンド > ヒート and ドラゴン > ドラゴン were added
// to the chart by the player (2026-12-09).
// Renewed chart (player request 2026-12-12): each row is
// "element — strong against — weak against" exactly as the
// player specified. Strong and weak are separate tables
// (they are not perfect mirrors: e.g. ファイア is weak to
// ドラゴン even though ドラゴン does not list ファイア), so
// both are stored and elementMultiplier reads both.
const BEATS: Record<string, string[]> = {
  fire: ["leaf", "ice", "metal"],
  water: ["fire", "earth"],
  thunder: ["water", "wind"],
  wind: ["leaf", "brave"],
  dark: ["psycho", "holy"],
  holy: ["dark", "dragon"],
  // バトル→ブレイブ統一: 旧バトルとブレイブの相性を統合。
  brave: ["metal", "dark", "normal", "creepy"],
  horror: ["brave", "psycho"],
  creepy: ["horror", "lovely"],
  ice: ["wind", "leaf", "dragon"],
  metal: ["ice", "faker"],
  dragon: ["dragon", "brave"],
  lovely: ["dark", "horror"],
  faker: ["psycho", "lovely"],
  earth: ["thunder", "metal"],
  psycho: ["brave", "faker"],
  leaf: ["water", "earth"],
};
const WEAK_TO: Record<string, string[]> = {
  fire: ["water", "dragon"],
  water: ["leaf", "dragon"],
  thunder: ["earth", "leaf"],
  wind: ["thunder", "metal"],
  dark: ["brave", "lovely"],
  holy: ["metal", "psycho"],
  brave: ["wind", "psycho", "horror", "dragon"],
  horror: ["holy", "lovely"],
  creepy: ["brave", "metal"],
  ice: ["fire", "metal"],
  metal: ["fire", "thunder"],
  dragon: ["ice", "holy"],
  lovely: ["creepy", "faker"],
  faker: ["metal", "holy"],
  earth: ["water", "leaf"],
  psycho: ["dark", "horror"],
  leaf: ["fire", "ice"],
};

// The type chart's single source of truth: TYPE_BEATS is
// the same table elementMultiplier fights by, and the
// chart lists every element that can appear on a card in
// TYPE_CHART_ORDER (legacy ids — flame/forest/light/holy —
// are folded into their modern element by normElement and
// noted under the chart instead of taking rows of their
// own).
export const TYPE_BEATS = BEATS;
export const TYPE_CHART_ORDER: string[] = [
  "fire", "water", "thunder", "wind", "dark", "holy",
  "brave", "horror", "creepy", "ice", "metal", "dragon", "lovely",
  "faker", "earth", "psycho", "leaf", "normal",
];
// おまかせ編成 (2026-12-12): auto-build a legal deck from
// the collection — three monsters (LR counts as one
// card, nda-lr-one-slot-v2, at most one LR), preferring a
// spread of elements, plus up to three random items.
export function omakaseDeck(cards: Card[]): { cardIds: number[]; itemIds: number[] } {
  const shuffle = <T,>(arr: T[]): T[] => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i] as T; a[i] = a[j] as T; a[j] = t;
    }
    return a;
  };
  const monsters = shuffle(cards.filter((c) => c.classId !== "item"));
  const picked: Card[] = [];
  let weight = 0;
  let lrUsed = false; // nda-lr-one-slot-v2
  // First pass: one per element for a colourful spread.
  for (const c of monsters) {
    if (weight >= 3) break;
    if (c.rarity === "lr" && lrUsed) continue;
    const w = 1;
    if (weight + w > 3) continue;
    if (picked.some((x) => x.elementId === c.elementId)) continue;
    picked.push(c); weight += w; if (c.rarity === "lr") lrUsed = true;
  }
  // Second pass: fill any remaining slots.
  for (const c of monsters) {
    if (weight >= 3) break;
    if (picked.includes(c)) continue;
    if (c.rarity === "lr" && lrUsed) continue;
    const w = 1;
    if (weight + w > 3) continue;
    picked.push(c); weight += w; if (c.rarity === "lr") lrUsed = true;
  }
  // Nothing picked (e.g. only LR cards): deploy one.
  if (picked.length === 0 && monsters.length > 0) picked.push(monsters[0] as Card);
  const items = shuffle(cards.filter((c) => c.classId === "item")).slice(0, 3);
  return { cardIds: picked.map((c) => c.id), itemIds: items.map((c) => c.id) };
}

export function typeWeakTo(id: string): string[] {
  return WEAK_TO[normElement(id)] ?? [];
}

function normElement(id: string): string {
  // ファイア fights exactly like ヒート; 森 is the plant
  // element and fights as リーフ.
  if (id === "flame") return "fire";
  // ホーリー is back: both of its ids ("light", and the
  // older "holy") fight as the one ホーリー element.
  if (id === "light" || id === "holy") return "holy";
  // バトル属性はブレイブに全概念統一 (player
  // 2026-12-18): owned/legacy battle cards fight,
  // match and display as ブレイブ.
  if (id === "battle") return "brave";
  // nda-element-alias-fix-v1: 混入した存在しない属性idを正規属性へ寄せる
  if (id === "electric") return "thunder";
  if (id === "ground") return "earth";
  if (id === "none") return "normal";
  if (id === "poison") return "creepy";
  return id === "forest" ? "leaf" : id;
}

export function elementMultiplier(atk: string, def: string): number {
  const a = normElement(atk);
  const d = normElement(def);
  if (BEATS[a]?.includes(d)) return 1.25;
  if (WEAK_TO[a]?.includes(d)) return 0.8;
  return 1;
}

// Type match (STAB): a skill whose element matches its user's element
// deals 1.2x damage. ファイア and ヒート count as the same element.
export function isTypeMatch(skillElement: string, userElement: string): boolean {
  return normElement(skillElement) === normElement(userElement);
}

// STAB against a (possibly dual-type) fighter: matching either the
// main or the sub element counts.
export function isFighterTypeMatch(
  skillElement: string,
  user: { elementId: string; subElementId?: string | null },
): boolean {
  if (isTypeMatch(skillElement, user.elementId)) return true;
  return user.subElementId ? isTypeMatch(skillElement, user.subElementId) : false;
}

// Effectiveness against a (possibly dual-type) defender: the
// multipliers against each of its elements multiply together.
export function elementMultiplierVs(
  atk: string,
  def: { elementId: string; subElementId?: string | null },
): number {
  const main = elementMultiplier(atk, def.elementId);
  if (!def.subElementId) return main;
  const sub = elementMultiplier(atk, def.subElementId);
  // A same-element pair (main === sub) must not double-count.
  if (normElement(def.subElementId) === normElement(def.elementId)) return main;
  return main * sub;
}

// nda-no-efficacy-in-card-detail-v1 (2026-12-19): カード詳細の
// 効く/効かない一覧(skillEfficacyRows)は完全削除。
export type SkillEfficacyTone = "great" | "good" | "bad" | "none";

// ロックオン中の敵にそのわざが効くかどうか
// (player request 2026-12-18): the battle skill buttons
// show this badge per move while an enemy is locked on,
// read from the same multiplier the fight itself uses.
export function skillEfficacyVs(
  elementId: string,
  def: { elementId: string; subElementId?: string | null },
): { label: string; tone: SkillEfficacyTone | "normal"; mult: number } {
  const mult = elementMultiplierVs(elementId, def);
  if (mult >= 1.5) return { label: "とても効く", tone: "great", mult };
  if (mult > 1) return { label: "効く", tone: "good", mult };
  if (mult <= 0.7) return { label: "全く効かない", tone: "none", mult };
  if (mult < 1) return { label: "効かない", tone: "bad", mult };
  return { label: "ふつう", tone: "normal", mult };
}

// レアリティは N / R / SR / SSR / UR / LR の6段階
// (player request 2026-12-15), assigned by card strength
// on the server. super/sp are legacy ids that are never
// nda-sp-abolish-v1: legacy QR codes normalize sp->SSR,
// splr->LR, super->SR on decode; never assigned or shown.
export const RARITY_LABEL: Record<string, string> = {
  normal: "N",
  rare: "R",
  sr: "SR", super: "SR", // nda-yw3-rarity-fix-v1
  ultra: "SSR", ssr: "SSR",
  legend: "UR",
  lr: "LR",
};

export const RARITY_STARS: Record<string, string> = {
  normal: "★",
  rare: "★★",
  sr: "★★★", super: "★★★",
  ultra: "★★★★", ssr: "★★★★",
  legend: "★★★★★",
  lr: "★★★★★★",
};

// ---- Card exchange codes (QR) -------------------------------------------
// A card's QR code carries the whole fighter as a compact positional JSON
// array, UTF-8 encoded and base64url-wrapped behind an "NC1." prefix, so
// another player can scan it and summon the very same card. ASCII-only,
// so any QR reader returns it byte-for-byte.
export function encodeCardCode(f: Fighter): string {
  const a = f.appearance;
  const s = f.scene;
  const data = [
    1, f.name, f.epithet, f.classId, f.elementId, f.rarity, f.hp, f.atk, f.spd,
    [f.skill1Name, f.skill1Power, f.skill1Desc, f.skill1Element],
    [f.skill2Name, f.skill2Power, f.skill2Desc, f.skill2Element],
    [a.form ?? "humanoid", a.species ?? "", a.skin, a.hairStyle, a.hair, a.primary, a.secondary, a.accent, a.headgear, a.weapon, a.back, a.eye],
    [s.bgTop, s.bgBottom, s.pattern, s.effect, s.effectColor],
    f.subElementId ?? "",
    f.abilityName ?? "",
    f.abilityDesc ?? "",
    // Canonical registry reference: normalized name id +
    // canonical art hash. The importer resolves the shared
    // canonical card / illustration from these.
    f.canonicalId ?? f.name.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase(),
    f.artHash ?? "",
  ];
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  const b64 = btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `NC1.${b64}`;
}

function codeStr(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}
function codeNum(v: unknown, fallback = 0): number {
  return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}

// Parses a scanned/pasted exchange code back into a fighter, or null when
// the text is not a valid code.
export function decodeCardCode(text: string): Fighter | null {
  const m = text.replace(/\s+/g, "").match(/NC1\.([A-Za-z0-9_-]+)/);
  if (!m || !m[1]) return null;
  try {
    const b64 = m[1].replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const data: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!Array.isArray(data) || data[0] !== 1) return null;
    const sk1 = Array.isArray(data[9]) ? data[9] : [];
    const sk2 = Array.isArray(data[10]) ? data[10] : [];
    const ap = Array.isArray(data[11]) ? data[11] : [];
    const sc = Array.isArray(data[12]) ? data[12] : [];
    const name = codeStr(data[1]);
    if (!name) return null;
    const species = codeStr(ap[1]);
    return {
      name,
      epithet: codeStr(data[2]),
      classId: codeStr(data[3], "monster"),
      elementId: codeStr(data[4], "normal"),
      rarity: (({ sp: "ultra", splr: "lr", super: "sr" } as Record<string, string>)[codeStr(data[5])] ?? (["normal", "rare", "sr", "ultra", "legend", "lr"].includes(codeStr(data[5])) ? codeStr(data[5]) : "normal")) as Fighter["rarity"],
      hp: codeNum(data[6]),
      atk: codeNum(data[7]),
      spd: codeNum(data[8]),
      skill1Name: codeStr(sk1[0]),
      skill1Power: codeNum(sk1[1]),
      skill1Desc: typeof sk1[2] === "string" ? sk1[2] : null,
      // Codes written before skill elements existed count as type-matched.
      skill1Element: codeStr(sk1[3], codeStr(data[4], "normal")),
      skill2Name: codeStr(sk2[0]),
      skill2Power: codeNum(sk2[1]),
      skill2Desc: typeof sk2[2] === "string" ? sk2[2] : null,
      skill2Element: codeStr(sk2[3], codeStr(data[4], "normal")),
      canonicalId: codeStr(data[16]) || undefined,
      artHash: codeStr(data[17]) || undefined,
      subElementId: codeStr(data[13]) || null,
      abilityName: codeStr(data[14]) || null,
      abilityDesc: codeStr(data[15]) || null,
      appearance: {
        form: codeStr(ap[0], "humanoid"),
        ...(species ? { species } : {}),
        skin: codeStr(ap[2], "#f2c79b"),
        hairStyle: codeNum(ap[3]),
        hair: codeStr(ap[4], "#3a2a1a"),
        primary: codeStr(ap[5], "#5a5a72"),
        secondary: codeStr(ap[6], "#5a5a72"),
        accent: codeStr(ap[7], "#c8ccd8"),
        headgear: codeStr(ap[8], "none"),
        weapon: codeStr(ap[9], "none"),
        back: codeStr(ap[10], "none"),
        eye: codeStr(ap[11], "#20242e"),
      },
      scene: {
        bgTop: codeStr(sc[0], "#232c4a"),
        bgBottom: codeStr(sc[1], "#0a0f24"),
        pattern: (["rays", "stars", "waves", "flames", "aurora", "vortex", "grid", "rings"].includes(codeStr(sc[2]))
          ? codeStr(sc[2])
          : "stars") as Fighter["scene"]["pattern"],
        effect: (["sparkles", "embers", "bubbles", "snow", "leaves", "petals", "bolts", "motes", "none"].includes(codeStr(sc[3]))
          ? codeStr(sc[3])
          : "sparkles") as Fighter["scene"]["effect"],
        effectColor: codeStr(sc[4], "#c8ccd8"),
      },
    };
  } catch {
    return null;
  }
}


// プリキュア変身フォーム (2026-12-19): 変身アビリティ
// (HP50%以下) と変身アイテムでこの姿になる。HPは変身前
// の残りを引き継ぎ、こうげき/すばやさが1段階ずつ上がる
// (battle.tsx precureTransformCheck / applyItemEffect)。
export const PRECURE_TRANSFORM_FORMS: Record<string, any> = {
  pcblack: { name: "スーパーキュアブラック", epithet: "虹の力の戦士", species: "pcsuperblack", hp: 1100, atk: 48, spd: 44,
    s1: ["レインボーストーム", 290, "lovely", "虹の光の嵐を敵1体に遠距離から放つ。"], s2: ["マーブルスクリュー・マックス", 150, "light", "虹色の光を敵全体に放つ。30%の確率で相手を幻状態にする。使った後は2ターン使えない。"] },
  pcwhite: { name: "スーパーキュアホワイト", epithet: "虹の力の戦士", species: "pcsuperwhite", hp: 1100, atk: 47, spd: 45,
    s1: ["レインボーストーム", 290, "lovely", "虹の光の嵐を敵1体に遠距離から放つ。"], s2: ["マーブルスクリュー・マックス", 150, "light", "虹色の光を敵全体に放つ。30%の確率で相手を幻状態にする。使った後は2ターン使えない。"] },
  pcblossom: { name: "キュアブロッサム・スーパーシルエット", epithet: "大地に咲く一輪の花", species: "pcsuperblossom", hp: 1100, atk: 48, spd: 43,
    s1: ["ブロッサムシャワー・フォルテ", 290, "lovely", "花びらの光を敵1体に遠距離から放つ。"], s2: ["ハートキャッチ・オーケストラ", 150, "light", "心の花の光を敵全体に放つ。30%の確率で相手を幻状態にする。使った後は2ターン使えない。"] },
  pcheart: { name: "キュアハート・パルテノンモード", epithet: "愛の女神", species: "pcparthenonheart", hp: 1100, atk: 48, spd: 44,
    s1: ["マイスイートハート", 290, "lovely", "愛の光を敵1体に遠距離から放つ。"], s2: ["ラブリーフォースアロー", 150, "light", "愛の矢を敵全体に放つ。30%の確率で相手を魅了状態にする。使った後は2ターン使えない。"] },
  pcflora: { name: "キュアフローラ・グランプリンセス", epithet: "花のプリンセス", species: "pcgrandflora", hp: 1100, atk: 48, spd: 44,
    s1: ["フローラル・トルビヨン", 290, "leaf", "花の竜巻を敵1体に遠距離から放つ。"], s2: ["グランプリンセス・セレブレーション", 150, "light", "花と光の祝福を敵全体に放つ。30%の確率で相手を幻状態にする。使った後は2ターン使えない。"] },
};
export function precureTransformForm(f: Fighter): Fighter | null {
  const form = PRECURE_TRANSFORM_FORMS[(f.appearance as any).species];
  if (!form) return null;
  return { ...f, name: form.name, epithet: form.epithet, hp: form.hp, atk: form.atk, spd: form.spd,
    skill1Name: form.s1[0], skill1Power: form.s1[1], skill1Element: form.s1[2], skill1Desc: form.s1[3],
    skill2Name: form.s2[0], skill2Power: form.s2[1], skill2Element: form.s2[2], skill2Desc: form.s2[3],
    abilityName: "変身パワー", abilityDesc: "変身中、与えるダメージが20%アップする。",
    appearance: { ...f.appearance, species: form.species } };
}


// 文豪ストレイドッグス変身系 (2026-12-19): 月下獣・天魔纏鎧・
// 汚濁・旧支配者はHP50%以下で変身、夜叉白雪はプレビュー。
export const BSD_TRANSFORM_FORMS: Record<string, any> = {"bsdatsushi": {"name": "中島敦（月下獣・虎化）", "epithet": "月下に吼える白虎", "species": "bsdatsushitiger", "hp": 1080, "atk": 46, "spd": 50, "rarity": "legend", "element": "brave", "subElement": "wind", "abilityName": "白虎の再生", "abilityDesc": "毎ターン終了時、自分のHPが回復する。", "s1": ["白虎の爪撃", 260, "brave", "敵1体に近距離から攻撃する。相手ぼうぎょ-1段階。使った後は1ターン使えない。"], "s2": ["虎の跳躍", 150, "wind", "敵1体に近距離から攻撃する。自分のすばやさ+1段階。"]}, "bsdkyouka": {"name": "泉鏡花（夜叉白雪）", "epithet": "白雪を纏う夜叉", "species": "bsdyasha", "hp": 1000, "atk": 45, "spd": 48, "rarity": "legend", "element": "dark", "subElement": "ice", "abilityName": "夜叉の守護", "abilityDesc": "攻撃を受けたとき、相手に状態異常を与えることがある。", "s1": ["夜叉白雪・乱舞", 110, "dark", "敵全体に近距離から攻撃する。30%の確率ですくみ状態にする。使った後は2ターン使えない。"], "s2": ["白雪の太刀", 260, "ice", "敵1体に近距離から攻撃する。30%の確率で凍結状態にする。使った後は1ターン使えない。"]}, "bsdakutagawa": {"name": "芥川龍之介（天魔纏鎧）", "epithet": "天魔を纏う羅生門", "species": "bsdakutagawatenma", "hp": 2600, "atk": 48, "spd": 46, "rarity": "lr", "element": "dark", "subElement": "brave", "abilityName": "天魔纏鎧", "abilityDesc": "HPが半分以下のとき、与えるダメージが25%アップする。", "s1": ["天魔纏鎧・拳撃", 290, "dark", "敵1体に近距離から攻撃する。30%の確率ですくみ状態にする。使った後は2ターン使えない。"], "s2": ["羅生門・空間断絶", 220, "dark", "敵1体に近距離から攻撃する。相手ぼうぎょ-2段階。使った後は1ターン使えない。"]}, "bsdchuuya": {"name": "中原中也（汚濁）", "epithet": "汚濁に吼える荒覇吐", "species": "bsdchuuyacorruption", "hp": 2800, "atk": 50, "spd": 50, "rarity": "lr", "element": "earth", "subElement": "dark", "abilityName": "荒覇吐", "abilityDesc": "HPが半分以下のとき、与えるダメージが25%アップする。", "s1": ["重力球・ブラックホール", 300, "earth", "敵1体に遠距離から攻撃する。相手ぼうぎょ-2段階。使った後は2ターン使えない。"], "s2": ["汚濁の暴走", 110, "dark", "敵全体に遠距離から攻撃する。30%の確率で恐怖状態にする。使った後は1ターン使えない。"]}, "bsdlovecraft": {"name": "ハワード（旧支配者化）", "epithet": "深淵の旧支配者", "species": "bsdlovecraftbeast", "hp": 2650, "atk": 47, "spd": 40, "rarity": "lr", "element": "horror", "subElement": "brave", "abilityName": "深淵の再生", "abilityDesc": "毎ターン終了時、自分のHPが回復する。", "s1": ["触手乱舞", 110, "horror", "敵全体に近距離から攻撃する。30%の確率で恐怖状態にする。使った後は2ターン使えない。"], "s2": ["旧支配者の顎", 290, "horror", "敵1体に近距離から攻撃する。相手ぼうぎょ-2段階。使った後は2ターン使えない。"]}};
export function bsdTransformForm(f: Fighter): Fighter | null {
  const form = BSD_TRANSFORM_FORMS[(f.appearance as any).species];
  if (!form) return null;
  return { ...f, name: form.name, epithet: form.epithet, rarity: form.rarity, hp: Math.min(1300, form.hp), atk: form.atk, spd: form.spd,
    elementId: form.element, subElementId: form.subElement,
    skill1Name: form.s1[0], skill1Power: form.s1[1], skill1Element: form.s1[2], skill1Desc: form.s1[3],
    skill2Name: form.s2[0], skill2Power: form.s2[1], skill2Element: form.s2[2], skill2Desc: form.s2[3],
    abilityName: form.abilityName, abilityDesc: form.abilityDesc,
    appearance: { ...f.appearance, species: form.species } };
}

// ユウナレスカ変身 (2026-12-19, nda-ffx-c-v1): HP66%以下で第二形態、
// 33%以下で最終形態。プレビュー/直接召喚は各形態カード自体。
export const FFX_TRANSFORM_FORMS: Record<string, any> = {"ffxyunalesca": {"name": "ユウナレスカ（第二形態）", "epithet": "最初の大召喚士", "species": "ffxyunalesca2", "hp": 2900, "atk": 48, "spd": 40, "rarity": "lr", "element": "dark", "subElement": "light", "abilityName": "ゾンビ", "abilityDesc": "バトル開始時と変身時に、相手全体を呪い状態にする。", "s1": ["ヘルバイター", 290, "dark", "敵1体に遠距離から攻撃する。呪い状態にする。使った後は1ターン使えない。"], "s2": ["ケアルガ", 200, "light", "相手全体に遠距離からダメージを与える。呪い状態の相手を傷つける。使った後は2ターン使えない。"]}, "ffxyunalesca2": {"name": "ユウナレスカ（最終形態）", "epithet": "最初の大召喚士", "species": "ffxyunalescafinal", "hp": 2900, "atk": 50, "spd": 42, "rarity": "lr", "element": "dark", "subElement": "light", "abilityName": "メガデス", "abilityDesc": "変身時に相手全体を恐怖と呪い状態にする。", "s1": ["マインドブラスト", 300, "psycho", "敵1体に遠距離から攻撃する。30%の確率で恐怖状態にする。使った後は1ターン使えない。"], "s2": ["メガデス", 150, "dark", "相手全体に遠距離から攻撃する。30%の確率で呪い状態にする。使った後は2ターン使えない。"]}};
export function ffxTransformForm(f: Fighter): Fighter | null {
  const form = FFX_TRANSFORM_FORMS[(f.appearance as any).species];
  if (!form) return null;
  return { ...f, name: form.name, epithet: form.epithet, rarity: form.rarity, hp: Math.min(1300, form.hp), atk: form.atk, spd: form.spd,
    elementId: form.element, subElementId: form.subElement,
    skill1Name: form.s1[0], skill1Power: form.s1[1], skill1Element: form.s1[2], skill1Desc: form.s1[3],
    skill2Name: form.s2[0], skill2Power: form.s2[1], skill2Element: form.s2[2], skill2Desc: form.s2[3],
    abilityName: form.abilityName, abilityDesc: form.abilityDesc,
    appearance: { ...f.appearance, species: form.species } };
}

// ---- Ability fusion forms (preview) ---------------------------------------
// Cards whose ability fuses them with a partner into a different
// card: ゲッコウガ's きずなへんげ fuses with サトシ into
// サトシゲッコウガ — the same form battle.tsx's bondTransform
// builds when both stand on one side (HP 2015, こうげき 41,
// すばやさ 44, 絆のみずしゅりけん 270 ranged, いあいぎり 280
// ノーン close/single, with its own dedicated art under the
// "satoshigekkouga" species key). The card preview's 合体
// button swaps the shown fighter for this form and back.
// ブラックキュレム (fixed form, player spec 2026-12-09):
// 【変身後・対戦中のみ】 — when キュレム and ゼクロム stand
// on the same side, they fuse into this form (battle.tsx's
// kyuremFusionTransform builds the very same fighter).
// HP 2000 (player spec 2026-12-11), こうげき 50, すばやさ 35, ドラゴン/アイス.
// Ability 合体 (テラボルテージ): while fused, his skills
// ignore the foe's ability effects. フリーズボルト
// （近・単・アイス, 220) can paralyze at 30%, and
// クロスサンダー （近・単・エレキ, 220) can drop the
// foe's すばやさ a stage at 30% (riders in battle.tsx).
export function blackKyuremForm(f: Fighter): Fighter {
  return {
    ...f,
    name: "ブラックキュレム",
    epithet: "きょうかいポケモン",
    rarity: "lr",
    hp: 1300,
    atk: 50,
    spd: 35,
    skill1Name: "フリーズボルト",
    skill1Power: 220,
    skill1Desc: "凍てつく電撃の塊を敵1体に近距離から叩き込む。30%の確率で相手を麻痺状態にする。",
    skill1Element: "ice",
    skill2Name: "クロスサンダー",
    skill2Power: 220,
    skill2Desc: "交差する雷を敵1体に近距離から落とす。30%の確率で相手のすばやさを1段階下げる。",
    skill2Element: "thunder",
    abilityName: "合体",
    abilityDesc: "いでんしのくさびを使うと、場のゼクロムと合体してこの姿になる。合体中は、相手のアビリティの効果を無視してわざを出せる（テラボルテージ）。",
    appearance: { ...f.appearance, species: "blackkyurem" },
  };
}

// ホワイトキュレム (fixed form, player spec 2026-12-09):
// 【変身後・対戦中のみ】 — キュレム fuses with レシラム
// into this form. HP 2000 (player spec 2026-12-11), こうげき 50, すばやさ 30.
// Ability ターボブレイズ: his skills ignore the foe's
// ability effects. コールドフレア （遠・単・アイス, 220)
// can burn at 30%, and クロスフレイム （遠・単・ファイア,
// 220) can drop the foe's こうげき a stage at 30%.
export function whiteKyuremForm(f: Fighter): Fighter {
  return {
    ...f,
    name: "ホワイトキュレム",
    epithet: "きょうかいポケモン",
    rarity: "lr",
    hp: 1300,
    atk: 50,
    spd: 30,
    skill1Name: "コールドフレア",
    skill1Power: 220,
    skill1Desc: "凍てつく炎を敵1体に遠距離から放つ。30%の確率で相手を火傷状態にする。",
    skill1Element: "ice",
    skill2Name: "クロスフレイム",
    skill2Power: 220,
    skill2Desc: "交差する炎を敵1体に遠距離から放つ。30%の確率で相手のこうげきを1段階下げる。",
    skill2Element: "flame",
    abilityName: "ターボブレイズ",
    abilityDesc: "相手のアビリティの効果を無視してわざを出せる。いでんしのくさびを使うと、場のレシラムと合体してこの姿になる。",
    appearance: { ...f.appearance, species: "whitekyurem" },
  };
}

// 超サイヤ人ベジータ (fixed form, player spec
// 2026-12-09): 【変身後・対戦中のみ】 — ベジータ turns
// into this form at HP 1/2 or below （サイヤ人の誇り).
// HP 400, こうげき 44, すばやさ 50. Ability 超サイヤ人:
// on transforming, his こうげき and すばやさ rise a
// stage each (applied by the battle transform).
// ビッグバンアタック （遠・単・バトル, 210) can make
// the foe すくみ at 30%, and ファイナルフラッシュ
// （遠・単・ブレイブ, 270) drops his own こうげき a
// stage after use.
export function ssjVegetaForm(f: Fighter): Fighter {
  return {
    ...f,
    name: "超サイヤ人ベジータ",
    epithet: "サイヤ人の王子",
    hp: 600,
    atk: 44,
    spd: 50,
    skill1Name: "ビッグバンアタック",
    skill1Power: 210,
    skill1Desc: "圧縮したエネルギー弾を敵1体に遠距離から放つ。30%の確率で相手をすくみ状態にする。",
    skill1Element: "brave",
    skill2Name: "ファイナルフラッシュ",
    skill2Power: 270,
    skill2Desc: "全身の気を束ねた極大のエネルギー波を敵1体に遠距離から放つ。使うと自分のこうげきが1段階下がる。",
    skill2Element: "brave",
    abilityName: "超サイヤ人",
    abilityDesc: "変身したとき、こうげきが1段階上がり、すばやさが1段階上がる。",
    subElementId: "brave",
    appearance: { ...f.appearance, species: "ssjvegeta" },
  };
}

// 超サイヤ人孫悟空 (fixed form, player spec 2026-12-09):
// 【変身後・対戦中のみ】 — 孫悟空 turns into this form
// at HP 1/2 or below （瞬間移動）. HP 400, こうげき 46,
// すばやさ 45, バトル/ブレイブ. Ability 超サイヤ人: on
// transforming, his こうげき and すばやさ rise a stage
// each (applied by the battle transform). 超かめはめ波
// （遠・単・バトル, 250) drops his own こうげき a stage
// after use, and 元気玉 （遠・全体・ブレイブ, 150) has
// no extra effect.
export function ssjGokuForm(f: Fighter): Fighter {
  return {
    ...f,
    name: "超サイヤ人孫悟空",
    epithet: "サイヤ人",
    hp: 600,
    atk: 46,
    spd: 45,
    skill1Name: "超かめはめ波",
    skill1Power: 250,
    skill1Desc: "限界を超えた気を束ねた極大のエネルギー波を敵1体に遠距離から放つ。使うと自分のこうげきが1段階下がる。",
    skill1Element: "brave",
    skill2Name: "元気玉",
    skill2Power: 150,
    skill2Desc: "みんなから集めた元気の巨大な玉を、敵全体に遠距離から放つ。",
    skill2Element: "brave",
    abilityName: "超サイヤ人",
    abilityDesc: "変身したとき、こうげきが1段階上がり、すばやさが1段階上がる。",
    subElementId: "brave",
    appearance: { ...f.appearance, species: "goku-ssj" },
  };
}

// ギア5ルフィ (fixed form, player spec 2026-12-09):
// 【変身後・対戦中のみ】 — ルフィ turns into this form
// at HP 1/2 or below （ゴムゴムの実）. HP 400, こうげき
// 41, すばやさ 42, バトル/ブレイブ. Ability ニカ: on
// transforming, his こうげき and すばやさ rise a stage
// each (applied by the battle transform), and the
// damage he takes is cut by 20% (luffyDefenseMult).
// ゴムゴムの雷 （遠・全体・エレキ, 120) can paralyze at
// 30% (STATUS_ON_HIT), and ゴムゴムの猿神銃 （近・単・
// バトル, 250) drops his own すばやさ a stage after use
// (luffySelfEffectsOnUse).
export function gear5LuffyForm(f: Fighter): Fighter {
  return {
    ...f,
    name: "ギア5ルフィ",
    epithet: "麦わらのルフィ",
    hp: 600,
    atk: 41,
    spd: 42,
    skill1Name: "ゴムゴムの雷",
    skill1Power: 120,
    skill1Desc: "雷を掴んで投げつけ、敵全体を遠距離から打つ。30%の確率で相手を麻痺状態にする。",
    skill1Element: "thunder",
    skill2Name: "ゴムゴムの猿神銃",
    skill2Power: 250,
    skill2Desc: "巨大化した拳を叩き込み、敵1体を近距離から打ち砕く。使うと自分のすばやさが1段階下がる。",
    skill2Element: "brave",
    abilityName: "ニカ",
    abilityDesc: "変身したとき、こうげきが1段階上がり、すばやさが1段階上がる。ぼうぎょが上がって受けるダメージを20%減らす。",
    subElementId: "brave",
    appearance: { ...f.appearance, species: "luffy-gear5" },
  };
}

// ボア・ハンコック(覚醒) (fixed form, player spec
// 2026-12-09): 【覚醒・対戦中のみ】 — petrifying a foe
// twice with her own attacks during a battle awakens
// her (覇王色の覇気's added rider, battle.tsx
// hancockOnHit): the name gains (覚醒), the illustration
// changes to its own glossy dot art, and both skills'
// petrify chance rises from 30% to 40%. Stats and skill
// names / powers stay hers. The card preview can also
// show this form (card.tsx's 覚醒 button, the same way
// the mega forms are previewed).
export function hancockAwakenedForm(f: Fighter): Fighter {
  return {
    ...f,
    name: "ボア・ハンコック(覚醒)",
    skill1Desc: "メロメロの実の甘い風を敵1体へ遠距離から放つ。40%の確率で相手を石化にする。相手がこうげきアップ中のときは効果なし。",
    skill2Desc: "香り立つ脚で敵1体を近距離から蹴りつける。40%の確率で相手を石化にする。",
    abilityDesc: "場に出たとき、相手のカード全体のすばやさが1段階下がる。覚醒状態では、わざで石化させる確率が40%になる。",
    appearance: { ...f.appearance, species: "hancock-awakened" },
  };
}

// アイギス（オルギアモード） (fixed form, player spec
// 2026-12-09): 【変身後・対戦中のみ】 — アイギス turns
// into this form at HP 1/2 or below （兵装）. HP 400,
// こうげき 42, すばやさ 35, メタル/バトル. Ability
// オルギアモード: on transforming, her こうげき rises
// 2 stages (applied by the battle transform), but the
// damage she takes is multiplied by 1.2
// (battle.tsx aigisOrgiaDefenseMult). 銃撃 （遠・単・
// メタル, 190) and ミサイル （遠・全体・メタル, 120)
// have no extra effects. The illustration is her own
// glossy dot art drawn from the player's reference.
// The base card's artUrl is dropped (artUrl: null): it
// points at the un-transformed アイギス's picture, and
// every art slot (CardView, the ability cut-in) prefers
// a fighter's artUrl over its species art — carrying it
// over left the Orgia form wearing the base illustration,
// which is exactly the "イラストが変わらない" bug the
// player reported.
// ヤクモ（大荒神武装） (fixed form, player spec
// 2026-12-13): 【変身後・対戦中のみ】 — ヤクモ（巫女姫霊装）
// mode-changes into this form once per battle on her own
// action （大荒神武装, battle.tsx transformYakumo / CPU
// auto-transform), healing 10% of max HP on transforming;
// HP otherwise carries over (hp: f.hp keeps the max).
// 荒ぶる大荒神, バトル, こうげき48, すばやさ35. Ability
// 大荒神の力: her landed attack moves drop the target's
// こうげき 1 stage, once per opponent (battle.tsx
// yakumoreisoOnHit). 天叢雲 （近・単・バトル, 280) ignores
// the target's defense effects (battle.tsx calcDamage);
// 大荒神の轟雷 （遠・全体・バトル, 130) drops each hit
// foe's すばやさ 1 stage. Art generated from the player's
// attached reference as ultra-dense dot art with an
// original storm-shrine background, face visible, whole
// head in frame, owned in sprite.tsx. artUrl dropped for
// the same reason as orgiaAigisForm.

// 自来也（仙人モード） (fixed form, player spec 2026-12-16):
// 【変身後・対戦中のみ】 — 蝦蟇仙人 transforms him once
// per battle when HP first falls to half or below
// (battle.tsx round-end sweep); HP carries over as-is
// (hp: f.hp keeps the max) and he cannot revert.
// 白夜叉・仙人モード, ホーリー, こうげき50, すばやさ43.
// Ability 仙人の力: damage dealt +30% (calcDamage),
// status ailment success on him cut by 30%
// (applyStatusKind). 仙法・五右衛門 （遠・単・ファイア,
// 280); 仙法・超大玉螺旋丸 （近・全体・ホーリー, 150,
// CT3). Art embedded-art/jiraiya-sage-art.webp.
export function jiraiyaSageForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "自来也（仙人モード）",
    epithet: "白夜叉・仙人モード",
    elementId: "light",
    subElementId: null,
    hp: f.hp,
    atk: 50,
    spd: 43,
    skill1Name: "仙法・五右衛門",
    skill1Power: 280,
    skill1Desc: "ガマブン太、フカサク、シマと連携し、油・風・火を組み合わせた炎で遠距離から相手1体を攻撃する。",
    skill1Element: "flame",
    skill2Name: "仙法・超大玉螺旋丸",
    skill2Power: 150,
    skill2Desc: "仙術チャクラを込めた巨大な螺旋丸で、近距離から敵全体を攻撃する。使った後は3ターン使えない。",
    skill2Element: "light",
    abilityName: "仙人の力",
    abilityDesc: "自分の与えるダメージが30%上昇する。状態異常を受ける確率を30%低下させる。",
    appearance: { ...f.appearance, species: "jiraiya-sage" },
  };
}

// うずまきナルト（暴走モード） (fixed form, player spec
// 2026-12-16): 【変身後・対戦中のみ】 — 九尾のチャクラ
// transforms him once per battle when HP first falls to
// half or below (battle.tsx); HP carries over as-is and
// he cannot revert. 九尾に呑み込まれた少年, ダークネス,
// こうげき43, すばやさ42. Ability 九尾のチャクラ:
// damage dealt +30% (calcDamage). 九尾螺旋丸 （近・単・
// ダークネス, 260, CT1); 九尾の咆哮 （遠・全体・
// ダークネス, 130, CT1). Art
// embedded-art/naruto-berserk-art.webp.
export function narutoBerserkForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "うずまきナルト（暴走モード）",
    epithet: "九尾に呑み込まれた少年",
    elementId: "dark",
    subElementId: null,
    hp: f.hp,
    atk: 43,
    spd: 42,
    skill1Name: "九尾螺旋丸",
    skill1Power: 260,
    skill1Desc: "九尾のチャクラを込めた螺旋丸で、近距離から相手1体を攻撃する。使った後は1ターン使えない。",
    skill1Element: "dark",
    skill2Name: "九尾の咆哮",
    skill2Power: 130,
    skill2Desc: "九尾の咆哮で遠距離から敵全体を攻撃する。使った後は1ターン使えない。",
    skill2Element: "dark",
    abilityName: "九尾のチャクラ",
    abilityDesc: "自分の与えるダメージが30%上昇する。",
    appearance: { ...f.appearance, species: "naruto-berserk" },
  };
}

// うちはサスケ（呪印状態2） (fixed form, player spec
// 2026-12-16): 【変身後・対戦中のみ】 — 天の呪印
// transforms him once per battle when HP first falls to
// half or below (battle.tsx); HP carries over as-is and
// he cannot revert. 天の呪印を解放した姿,
// ダークネス・ウィンド, こうげき42, すばやさ42.
// Ability 呪印状態2: damage dealt +30% (calcDamage).
// 忌まわしき千鳥 （近・単・エレキ, 260); 鳳仙火爪紅
// （遠・単・ファイア, 70x3 — skillHitCount, hitSplit
// shows each hit's damage separately). Art
// embedded-art/sasuke-curse2-art.webp.
// 秋道チョウチョウ（超蝶） (fixed form, player spec 2026-12-16):
// 【SR・変身後・対戦中のみ】 — 超チョウチョウ蝶モード
// transforms 秋道チョウチョウ once per battle at/below
// half HP (battle.tsx); HP carries over, cannot revert.
// 超チョウチョウ蝶モード, バトル・ブレイブ, こうげき46,
// すばやさ43. Ability 蝶のチャクラ: こうげき+1 stage on
// transform and damage taken -20% while transformed
// (battle.tsx). 蝶モード・怪力拳 （近・単・バトル, 260,
// ぼうぎょ-1); 蝶モード・超爆発 （遠・全体・ブレイブ,
// 140, CT2). Art embedded-art/chocho-butterfly-art.webp.
export function chochoButterflyForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "秋道チョウチョウ（超蝶）",
    epithet: "超チョウチョウ蝶モード",
    elementId: "brave",
    subElementId: "brave",
    hp: f.hp,
    atk: 46,
    spd: 43,
    skill1Name: "蝶モード・怪力拳",
    skill1Power: 260,
    skill1Desc: "蝶のチャクラを込めた怪力拳で近距離から相手1体を打ち抜き、ぼうぎょを1段階下げる。",
    skill1Element: "brave",
    skill2Name: "蝶モード・超爆発",
    skill2Power: 140,
    skill2Desc: "巨大な蝶のチャクラを遠距離から敵全体に爆発させる。使った後は2ターン使えない。",
    skill2Element: "brave",
    abilityName: "蝶のチャクラ",
    abilityDesc: "変身時にこうげきが1段階上昇し、変身中はぼうぎょが上がって受けるダメージが20%減る。",
    appearance: { ...f.appearance, species: "chocho-butterfly" },
  };
}


// キルア（神速形態） (player spec 2026-12-18):
// HP50%以下で神速（カンムル）により変身、HP引き継ぎ、
// こうげき42・すばやさ50。電光石火: 必ず先行・30%回避。
export function killuaKannmuruForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "キルア＝ゾルディック（神速形態）",
    epithet: "暗殺一家の三男",
    elementId: "thunder",
    subElementId: "brave",
    hp: f.hp,
    atk: 42,
    spd: 50,
    skill1Name: "疾風迅雷（しっぷうじんらい）",
    skill1Power: 260,
    skill1Desc: "電気を纏って目にも止まらぬ速さで近距離から相手1体を攻撃する。命中した相手に30%の確率で麻痺を付与する。",
    skill1Element: "thunder",
    skill2Name: "神速・雷掌（カンムル・イズツシ）",
    skill2Power: 130,
    skill2Desc: "神速で近距離の相手全員に雷掌を叩き込む。命中した相手に30%の確率ですくみを付与する。使った後は2ターン使えない。",
    skill2Element: "thunder",
    abilityName: "電光石火（でんこうせっか）",
    abilityDesc: "必ず相手より先に行動でき、攻撃を30%の確率で回避する。",
    appearance: { ...f.appearance, species: "killua-kannmuru" },
  };
}

// ビスケット＝クルーガー（真の姿） (player spec
// 2026-12-18): HP50%以下で真の姿（しんのすがた）により
// 変身、HP引き継ぎ、ブレイブ、こうげき44・すばやさ36。
// 鍛え抜かれた肉体: 被ダメ20%軽減 (rikyuDamageMult)。
// 剛拳270近単30%能力上昇解除、大地砕き130近全
// グラウンド30%すばやさ-1 CT2。
export function biscuitTrueForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ビスケット＝クルーガー（真の姿）",
    epithet: "魔法美容師",
    elementId: "brave",
    subElementId: null,
    hp: f.hp,
    atk: 44,
    spd: 36,
    skill1Name: "剛拳（ごうけん）",
    skill1Power: 270,
    skill1Desc: "筋肉を活かした拳を近距離から相手1体に叩き込む。命中した相手の能力上昇を30%の確率で解除する。",
    skill1Element: "brave",
    skill2Name: "大地砕き（だいちくだき）",
    skill2Power: 130,
    skill2Desc: "地面を殴って衝撃波を起こし、近距離の相手全員を攻撃する。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "earth",
    abilityName: "鍛え抜かれた肉体（きたえぬかれたにくたい）",
    abilityDesc: "被ダメを20%軽減する。",
    appearance: { ...f.appearance, species: "biscuit-true" },
  };
}

// フェイタン＝ポートオ（ライジングサン） (player spec
// 2026-12-18): HP50%以下で許されざる者により変身、
// HP引き継ぎ、ファイア・ダークネス、こうげき47・
// すばやさ48。太陽の鎧: ファイア無効・被弾時30%相手
// やけど (feitanSunArmorNullify / zetsuOnHit)。
// 許されざる者280遠単ファイア30%やけどCT1、
// 太陽に灼かれて150遠全ファイア30%やけどCT3。
export function feitanRisingForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "フェイタン＝ポートオ（ライジングサン）",
    epithet: "幻影旅団",
    elementId: "fire",
    subElementId: "dark",
    hp: f.hp,
    atk: 47,
    spd: 48,
    skill1Name: "許されざる者（ライジングサン）",
    skill1Power: 280,
    skill1Desc: "小さな太陽を生み出して遠距離から相手1体を灼く。命中した相手に30%の確率でやけどを付与する。使った後は1ターン使えない。",
    skill1Element: "fire",
    skill2Name: "太陽に灼かれて（たいようにやかれて）",
    skill2Power: 150,
    skill2Desc: "太陽の熱で遠距離から相手全員を灼き尽くす。命中した相手に30%の確率でやけどを付与する。使った後は3ターン使えない。",
    skill2Element: "fire",
    abilityName: "太陽の鎧（たいようのよろい）",
    abilityDesc: "ファイアの攻撃を受けない。攻撃を受けた時、30%の確率で相手にやけどを付与する。",
    appearance: { ...f.appearance, species: "feitan-rising" },
  };
}


// ロブ・ルッチ（覚醒） (player spec 2026-12-18):
// HP50%以下でネコネコの実・モデル豹により覚醒、HP
// 引き継ぎ、ブレイブ・ダークネス、こうげき48・
// すばやさ50。動物系覚醒: ターン終了時最大HP5%回復
// (battle.tsx)＋被弾時30%回避 (rkEvadeChance)。
// 手銃280近単ブレイブ30%恐怖CT1、手銃・斑140近全
// ブレイブ30%すくみCT2。
export function lucciAwakenedForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ロブ・ルッチ（覚醒）",
    epithet: "CP0",
    elementId: "brave",
    subElementId: "dark",
    hp: f.hp,
    atk: 48,
    spd: 50,
    skill1Name: "手銃（シュガン）",
    skill1Power: 280,
    skill1Desc: "目にも留まらぬ速さで貫手を叩き込み、近距離から相手1体を攻撃する。命中した相手に30%の確率で恐怖を付与する。使った後は1ターン使えない。",
    skill1Element: "brave",
    skill2Name: "手銃・斑（シュガン・マダラ）",
    skill2Power: 140,
    skill2Desc: "両手で手銃を連打して近距離から相手全員を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は2ターン使えない。",
    skill2Element: "brave",
    abilityName: "動物系覚醒（どうぶつけいかくせい）",
    abilityDesc: "ターン終了時、HPを最大HPの5%回復する。攻撃を受けた時、30%の確率で回避する。",
    appearance: { ...f.appearance, species: "lucci-awakened" },
  };
}

// ドルマゲス（魔鳥形態） (player spec 2026-12-18):
// HP50%以下で暗黒神ラプソーンの杖により変身、HP
// 引き継ぎ、ダークネス・ウィンド、こうげき47・
// すばやさ44。魔鳥の翼: グラウンド無効
// (megaChimechoGroundNullify)＋被弾時30%回避
// (rkEvadeChance)。闇の爪270近単ダークネス30%恐怖、
// 闇のブレス140遠全ダークネス30%こうげき-1 CT2。
export function dhoulmagusBirdForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ドルマゲス（魔鳥形態）",
    epithet: "暗黒の道化師",
    elementId: "dark",
    subElementId: "wind",
    hp: f.hp,
    atk: 47,
    spd: 44,
    skill1Name: "闇の爪（やみのつめ）",
    skill1Power: 270,
    skill1Desc: "鋭い爪で切り裂いて近距離から相手1体を攻撃する。命中した相手に30%の確率で恐怖を付与する。",
    skill1Element: "dark",
    skill2Name: "闇のブレス（やみのブレス）",
    skill2Power: 140,
    skill2Desc: "闇の息を吐いて遠距離から相手全員を攻撃する。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "dark",
    abilityName: "魔鳥の翼（まちょうのつばさ）",
    abilityDesc: "グラウンドの攻撃を受けない。攻撃を受けた時、30%の確率で回避する。",
    appearance: { ...f.appearance, species: "dhoulmagus-bird" },
  };
}

// デスピサロ (player spec 2026-12-18): アイテム
// 進化の秘宝でピサロから進化、HPは変身前の残りを
// 引き継ぎ。進化した魔族の王、ダークネス・ドラゴン、
// こうげき48・すばやさ38。進化の秘宝: ターン終了時
// 最大HP5%回復・HP50%以下与ダメ20%アップ
// (battle.tsx)。魔族の爪280近単・能力上昇解除CT1、
// かがやくいき150遠全アイス30%凍結CT3。
export function despisaroForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "デスピサロ",
    epithet: "進化した魔族の王",
    elementId: "dark",
    subElementId: "dragon",
    hp: f.hp,
    atk: 48,
    spd: 38,
    skill1Name: "魔族の爪（まぞくのつめ）",
    skill1Power: 280,
    skill1Desc: "魔族の爪で近距離から相手1体を攻撃する。相手の能力上昇を解除する。使った後は1ターン使えない。",
    skill1Element: "dark",
    skill2Name: "かがやくいき",
    skill2Power: 150,
    skill2Desc: "輝く息で遠距離から相手全員を攻撃する。命中した相手に30%の確率で凍結を付与する。使った後は3ターン使えない。",
    skill2Element: "ice",
    abilityName: "進化の秘宝（しんかのひほう）",
    abilityDesc: "ターン終了時、最大HPの5%回復する。HPが50%以下の間、与えるダメージが20%アップする。",
    appearance: { ...f.appearance, species: "despisaro2026" },
  };
}

// 究極エビルプリースト (player spec 2026-12-18):
// アイテム進化の秘宝でエビルプリーストから進化、
// HPは変身前の残りを引き継ぎ。【UR】邪教司祭、
// ダークネス・ドラゴン、こうげき49・すばやさ42。
// 進化の秘宝: ターン終了時最大HP5%回復・HP50%以下
// 与ダメ20%アップ (battle.tsx)。連続ドルマドン
// 280遠単ダークネス30%呪いCT1、マダンテ150遠全
// ホーリー30%恐怖CT3。
export function ultimateEvilPriestForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "究極エビルプリースト",
    epithet: "邪教司祭",
    rarity: "legend",
    classId: "monster",
    elementId: "dark",
    subElementId: "dragon",
    hp: f.hp,
    atk: 49,
    spd: 42,
    skill1Name: "連続ドルマドン（れんぞくドルマドン）",
    skill1Power: 280,
    skill1Desc: "闇の魔力を連続で放ち、遠距離から相手1体を攻撃する。命中した相手に30%の確率で呪いを付与する。使った後は1ターン使えない。",
    skill1Element: "dark",
    skill2Name: "マダンテ",
    skill2Power: 150,
    skill2Desc: "魔力の全てを爆発させ、遠距離から相手全体を攻撃する。命中した相手に30%の確率で恐怖を付与する。使った後は3ターン使えない。",
    skill2Element: "light",
    abilityName: "進化の秘宝（しんかのひほう）",
    abilityDesc: "ターン終了時、最大HPの5%回復する。HPが50%以下の間、与えるダメージが20%アップする。",
    appearance: { ...f.appearance, species: "ultimateevilpriest2026" },
  };
}

// ミツキ（仙人モード） (fixed form, player spec
// 2026-12-17): 【SR・変身後・対戦中のみ】 — 仙人モード
// transforms ミツキ once per battle at/below half HP
// (battle.tsx); HP carries over, cannot revert.
// 月を照らす太陽の側, ウィンド・ホーリー, こうげき42,
// すばやさ50. Ability 仙術チャクラ: damage dealt +20%
// (calcDamage) and 3% max-HP regen at round end.
// 蛇雷 （遠・単・エレキ, 260, 30%麻痺); 仙法・白激の術
// （遠・全体・ホーリー, 130, CT2, 30%幻). Art
// embedded-art/nrtmitsuki-sage-art.webp.
export function mitsukiSageForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ミツキ（仙人モード）",
    epithet: "月を照らす太陽の側",
    elementId: "wind",
    subElementId: "light",
    hp: f.hp,
    atk: 42,
    spd: 50,
    skill1Name: "蛇雷",
    skill1Power: 260,
    skill1Desc: "蛇のような雷を遠距離から相手1体に放つ。30%の確率で相手を麻痺状態にする。",
    skill1Element: "thunder",
    skill2Name: "仙法・白激の術",
    skill2Power: 130,
    skill2Desc: "白い光と音で遠距離から敵全体を攻撃する。30%の確率で相手を幻状態にする。使った後は2ターン使えない。",
    skill2Element: "light",
    abilityName: "仙術チャクラ",
    abilityDesc: "変身中、自分の与えるダメージが20%上昇する。ターン終了時、最大HPの3%を回復する。",
    appearance: { ...f.appearance, species: "nrtmitsuki-sage" },
  };
}

// 秋道チョウジ（蝶モード） (fixed form, player spec
// 2026-12-17): 【SR・変身後・対戦中のみ】 — 蝶モード
// transforms 秋道チョウジ once per battle at/below half
// HP (battle.tsx); HP carries over, cannot revert.
// 十六代目当主, グラウンド・ブレイブ, こうげき44,
// すばやさ36. Ability カロリーコントロール: damage
// dealt +25% (calcDamage), damage taken -15%.
// 蝶弾爆撃 （近・単・バトル, 270, dispels raised
// stages — scope override keeps チョウチョウ's 全）;
// 超倍化の術 （近・全体・グラウンド, 130, CT2,
// 30%すばやさ-1). Art embedded-art/choji-butterfly-art.webp.
export function chojiButterflyForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "秋道チョウジ（蝶モード）",
    epithet: "十六代目当主",
    elementId: "earth",
    subElementId: "brave",
    hp: f.hp,
    atk: 44,
    spd: 36,
    skill1Name: "蝶弾爆撃",
    skill1Power: 270,
    skill1Desc: "蝶のチャクラを拳に込めて近距離から相手1体を打ち抜く。命中した相手の能力上昇を解除する。",
    skill1Element: "brave",
    skill2Name: "超倍化の術",
    skill2Power: 130,
    skill2Desc: "体を巨大化させて近距離の敵全体を押し潰す。30%の確率で相手のすばやさを1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "earth",
    abilityName: "カロリーコントロール",
    abilityDesc: "変身中、自分の与えるダメージが25%上昇し、受けるダメージが15%軽減される。",
    appearance: { ...f.appearance, species: "choji-butterfly" },
  };
}

// ヤマト（人獣型） (fixed form, player spec 2026-12-17):
// — 幻獣種・大口真神
// transforms ヤマト (ONE PIECE) once per battle at/below
// half HP (battle.tsx); HP carries over, cannot revert.
// ワノ国の守り神, アイス・ホーリー, こうげき47,
// すばやさ46. Ability 大口真神の加護: damage dealt
// +20% (calcDamage), damage taken -15%. 神足・白蛇駆
// （近・単・アイス, 280, CT1, dispels raised stages);
// 鏡山 （全体・アイス, power -, CT2, allies take 30%
// less damage for 1 turn). Art: instruction pending —
// species yamato-humanbeast falls back to the base art
// until its own illustration is supplied.
export function yamatoHumanBeastForm(f: Fighter): Fighter {
return {
...f,
artUrl: null,
name: "ヤマト（人獣型）",
epithet: "ワノ国の守り神",
elementId: "ice",
subElementId: "light",
hp: f.hp,
atk: 47,
spd: 46,
skill1Name: "神足・白蛇駆",
skill1Power: 280,
skill1Desc: "神速で踏み込み、近距離から相手1体を打ち抜く。命中した相手の能力上昇を解除する。使った後は1ターン使えない。",
skill1Element: "ice",
skill2Name: "鏡山",
skill2Power: 0,
skill2Desc: "氷の鏡山を築き、味方全員の受けるダメージを1ターン30%軽減する。使った後は2ターン使えない。",
skill2Element: "ice",
abilityName: "大口真神の加護",
abilityDesc: "変身中、自分の与えるダメージが20%上昇し、受けるダメージが15%軽減される。",
appearance: {...f.appearance, species: "yamato-humanbeast"},
};
}

// カイドウ（青龍形態） (fixed form, player spec
// 2026-12-17): 【LR・変身後・対戦中のみ】 —
// 世界最強の生物 transforms カイドウ once per battle
// at/below half HP (battle.tsx); HP carries over,
// cannot revert. 四皇, ドラゴン・ウィンド, こうげき50,
// すばやさ42. Ability 龍の鱗: damage taken -25%,
// heals 3% of max HP at round end. 火龍大炬
// （近・単・ファイア, 300, CT2, dispels raised
// stages); 壊風 （遠・全体・ウィンド, 150, CT3,
// 30%すばやさ-1). Art: instruction pending — species
// kaido-seiryu currently maps to the base art.
export function kaidoSeiryuForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "カイドウ（青龍形態）",
    epithet: "四皇",
    elementId: "dragon",
    subElementId: "wind",
    hp: f.hp,
    atk: 50,
    spd: 42,
    skill1Name: "火龍大炬",
    skill1Power: 300,
    skill1Desc: "炎の龍を纏って近距離から相手1体を焼き尽くす。命中した相手の能力上昇を解除する。使った後は2ターン使えない。",
    skill1Element: "flame",
    skill2Name: "壊風",
    skill2Power: 150,
    skill2Desc: "鋭い風の刃を遠距離から敵全体へ放つ。30%の確率で相手のすばやさを1段階低下させる。使った後は3ターン使えない。",
    skill2Element: "wind",
    abilityName: "龍の鱗",
    abilityDesc: "変身中、受けるダメージが25%軽減される。ターン終了時、最大HPの3%を回復する。",
    appearance: { ...f.appearance, species: "kaido-seiryu" },
  };
}

// トラファルガー・ロー（覚醒形態） (fixed form, player
// spec 2026-12-17): 【SSR・変身後・対戦中のみ】 —
// オペオペの実・覚醒 transforms ロー once per battle
// when 解析 reaches 3 (battle.tsx); HP carries over,
// cannot revert. ハートの海賊団船長, サイコ・エレキ,
// こうげき47, すばやさ46. Ability 覚醒したROOM:
// damage dealt +20% (calcDamage), hits dispel raised
// stages at 30%. K・ROOM （近・単・サイコ, 280, CT1,
// 30%麻痺); R・ROOM （遠・全体・サイコ, 140, CT3,
// 30%封印). Art: instruction pending — species
// law-awakened currently maps to the base art.
export function lawAwakenedForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "トラファルガー・ロー（覚醒形態）",
    epithet: "ハートの海賊団船長",
    elementId: "psycho",
    subElementId: "thunder",
    hp: f.hp,
    atk: 47,
    spd: 46,
    skill1Name: "K・ROOM",
    skill1Power: 280,
    skill1Desc: "覚醒したROOMを刀に纏わせ、近距離から相手1体を斬り裂く。30%の確率で相手を麻痺状態にする。使った後は1ターン使えない。",
    skill1Element: "psycho",
    skill2Name: "R・ROOM",
    skill2Power: 140,
    skill2Desc: "巨大なROOMを遠距離から敵全体へ展開する。30%の確率で相手を封印状態にする。使った後は3ターン使えない。",
    skill2Element: "psycho",
    abilityName: "覚醒したROOM",
    abilityDesc: "変身中、自分の与えるダメージが20%上昇する。攻撃が命中した時、30%の確率で相手の能力上昇を解除する。",
    appearance: { ...f.appearance, species: "law-awakened" },
  };
}

// ムゲンダイナ（ムゲンダイマックス） (fixed form,
// player spec 2026-12-17): 【LR・変身後・対戦中のみ】
// — item ダイキノコ transforms ムゲンダイナ once per
// battle (battle.tsx applyItemEffect); HP carries
// over, cannot revert. 無限のエネルギー,
// ドラゴン・ダークネス, こうげき50, すばやさ30.
// Ability 無限の体: damage taken -25%, heals 3% of
// max HP at round end. ムゲンダイビーム （遠・単・
// ドラゴン, 300, CT2, 30%拘束); ダイマックスほう・
// 拡散 （遠・全体・ドラゴン, 150, CT3, 30%こうげき-1).
// Art: instruction pending — species
// eternatus-gigantamax currently maps to the base art.
export function eternatusGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ムゲンダイナ（ムゲンダイマックス）",
    epithet: "無限のエネルギー",
    elementId: "dragon",
    subElementId: "dark",
    hp: 2700,
    atk: 50,
    spd: 30,
    skill1Name: "ムゲンダイビーム",
    skill1Power: 300,
    skill1Desc: "無限のエネルギーを束ねたビームを遠距離から相手1体へ放つ。30%の確率で相手を拘束状態にする。使った後は2ターン使えない。",
    skill1Element: "dragon",
    skill2Name: "ダイマックスほう・拡散",
    skill2Power: 150,
    skill2Desc: "拡散するダイマックスのエネルギーを遠距離から敵全体へ放つ。30%の確率で相手のこうげきを1段階低下させる。使った後は3ターン使えない。",
    skill2Element: "dragon",
    abilityName: "無限の体",
    abilityDesc: "変身中、受けるダメージが25%軽減される。ターン終了時、最大HPの3%を回復する。",
    appearance: { ...f.appearance, species: "eternatus-gigantamax" },
  };
}


// カイリキー（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SR】 item ダイキノコ transforms
// カイリキー once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. 4本腕の巨人, バトル, こうげき45,
// すばやさ24. Ability 巨人の体: damage taken -20%,
// hits raise こうげき 1 stage at 30%.
// キョダイシンゲキ （近・単・バトル, 270, CT1, dispels
// raised stages); ダイナックル （近・全体・バトル,
// 130, CT2, 拘束30%). Art
// embedded-art/machamp-gigantamax-art.webp.
export function machampGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "カイリキー（キョダイマックス）",
    epithet: "4本腕の巨人",
    elementId: "brave",
    subElementId: null,
    hp: 1400,
    atk: 45,
    spd: 24,
    skill1Name: "キョダイシンゲキ",
    skill1Power: 270,
    skill1Desc: "巨大な拳で近距離から相手1体を叩き潰す。命中した相手の能力上昇を解除する。使った後は1ターン使えない。",
    skill1Element: "brave",
    skill2Name: "ダイナックル",
    skill2Power: 130,
    skill2Desc: "巨大な拳の衝撃で近距離の敵全体を薙ぎ払う。命中した相手に30%の確率で拘束状態にする。使った後は2ターン使えない。",
    skill2Element: "brave",
    abilityName: "巨人の体",
    abilityDesc: "受けるダメージが20%軽減される。攻撃が命中した時、30%の確率で自分のこうげきが1段階上がる。",
    appearance: { ...f.appearance, species: "machamp-gigantamax" },
  };
}

// バタフリー（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SR】 item ダイキノコ transforms
// バタフリー once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. ちょうちょポケモン, リーフ・サイコ,
// こうげき36, すばやさ38. Ability りんぷん: status
// ailments negated at 30%, round-end heals whole ally
// side 2% of max HP. キョダイコワク （遠・単・サイコ,
// 240, 毒30%); ダイワーム （遠・全体・リーフ, 120,
// CT1, ねむけ30%). Art
// embedded-art/butterfree-gigantamax-art.webp.
export function butterfreeGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "バタフリー（キョダイマックス）",
    epithet: "ちょうちょポケモン",
    elementId: "leaf",
    subElementId: "psycho",
    hp: 1300,
    atk: 36,
    spd: 38,
    skill1Name: "キョダイコワク",
    skill1Power: 240,
    skill1Desc: "巨大な羽から放つ誘惑の鱗粉を遠距離から相手1体へ浴びせる。命中した相手に30%の確率で毒状態にする。",
    skill1Element: "psycho",
    skill2Name: "ダイワーム",
    skill2Power: 120,
    skill2Desc: "巨大な羽ばたきの衝撃を遠距離から敵全体へ放つ。命中した相手に30%の確率でねむけ状態にする。使った後は1ターン使えない。",
    skill2Element: "leaf",
    abilityName: "りんぷん",
    abilityDesc: "状態異常を30%の確率で無効化する。ターン終了時、味方全体のHPを最大HPの2%回復する。",
    appearance: { ...f.appearance, species: "butterfree-gigantamax" },
  };
}

// リザードン（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// リザードン once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. かえんポケモン, ファイア・ドラゴン,
// こうげき44, すばやさ40. Ability もうか: damage
// dealt +20% at/below half HP. キョダイゴクエン
// （遠・単・ファイア, 270, やけど30%); ダイバーン
// （遠・全体・ファイア, 140, CT2, こうげき-1 30%).
// Art embedded-art/charizard-gigantamax-art.webp.
export function charizardGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "リザードン（キョダイマックス）",
    epithet: "かえんポケモン",
    elementId: "flame",
    subElementId: "dragon",
    hp: 1350,
    atk: 44,
    spd: 40,
    skill1Name: "キョダイゴクエン",
    skill1Power: 270,
    skill1Desc: "翼の炎を巨大な火柱にして遠距離から相手1体へ叩きつける。命中した相手に30%の確率でやけど状態にする。",
    skill1Element: "flame",
    skill2Name: "ダイバーン",
    skill2Power: 140,
    skill2Desc: "燃え盛る炎の渦を遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "flame",
    abilityName: "もうか",
    abilityDesc: "HPが50%以下の時、自分の与えるダメージが20%上昇する。",
    appearance: { ...f.appearance, species: "charizard-gigantamax" },
  };
}

// カメックス（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// カメックス once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. こうらポケモン, ウォータ・メタル,
// こうげき42, すばやさ32. Ability ダイシェルアーマー:
// damage taken -15%, status ailments negated at 30%.
// キョダイホウゲキ （遠・単・ウォータ, 260,
// すばやさ-1 30%); ダイストリーム （遠・全体・
// ウォータ, 140, CT2, 拘束30%). Art
// embedded-art/blastoise-gigantamax-art.webp.
export function blastoiseGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "カメックス（キョダイマックス）",
    epithet: "こうらポケモン",
    elementId: "water",
    subElementId: "metal",
    hp: 1380,
    atk: 42,
    spd: 32,
    skill1Name: "キョダイホウゲキ",
    skill1Power: 260,
    skill1Desc: "甲羅の大砲から高圧の水流を遠距離から相手1体へ叩きつける。命中した相手のすばやさを30%の確率で1段階低下させる。",
    skill1Element: "water",
    skill2Name: "ダイストリーム",
    skill2Power: 140,
    skill2Desc: "巨大な渦潮を遠距離から敵全体へ放つ。命中した相手に30%の確率で拘束状態にする。使った後は2ターン使えない。",
    skill2Element: "water",
    abilityName: "ダイシェルアーマー",
    abilityDesc: "受けるダメージが15%軽減される。状態異常を30%の確率で無効化する。",
    appearance: { ...f.appearance, species: "blastoise-gigantamax" },
  };
}

// フシギバナ（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// フシギバナ once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. たねポケモン, リーフ・クリーピー,
// こうげき43, すばやさ30. Ability 光合成: round-end
// regen 4% of max HP, status ailments negated at
// 30%. キョダイベンタツ （遠・単・リーフ, 260,
// 毒30%); ダイソウゲン （遠・全体・リーフ, 140, CT2,
// ねむけ30%). Art
// embedded-art/venusaur-gigantamax-art.webp.
export function venusaurGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "フシギバナ（キョダイマックス）",
    epithet: "たねポケモン",
    elementId: "leaf",
    subElementId: "creepy",
    hp: 1360,
    atk: 43,
    spd: 30,
    skill1Name: "キョダイベンタツ",
    skill1Power: 260,
    skill1Desc: "巨大な花から伸びる鞭のような蔦を遠距離から相手1体へ叩きつける。命中した相手に30%の確率で毒状態にする。",
    skill1Element: "leaf",
    skill2Name: "ダイソウゲン",
    skill2Power: 140,
    skill2Desc: "草原の力を解き放ち、遠距離から敵全体を草木で覆う。命中した相手に30%の確率でねむけ状態にする。使った後は2ターン使えない。",
    skill2Element: "leaf",
    abilityName: "光合成",
    abilityDesc: "ターン終了時、HPを最大HPの4%回復する。状態異常を30%の確率で無効化する。",
    appearance: { ...f.appearance, species: "venusaur-gigantamax" },
  };
}

// キングラー（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SR】 item ダイキノコ transforms
// キングラー once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. はさみポケモン, ウォータ・メタル,
// こうげき40, すばやさ34. Ability かいりきバサミ:
// こうげき stage never drops, hits raise こうげき
// 1 stage at 30%. キョダイホウマツ （近・単・
// ウォータ, 250, すばやさ-1 30%); ダイストリーム
// （遠・全体・ウォータ, 130, CT2, 拘束30%). Art
// embedded-art/kingler-gigantamax-art.webp.
export function kinglerGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "キングラー（キョダイマックス）",
    epithet: "はさみポケモン",
    elementId: "water",
    subElementId: "metal",
    hp: 1320,
    atk: 40,
    spd: 34,
    skill1Name: "キョダイホウマツ",
    skill1Power: 250,
    skill1Desc: "巨大な泡をまとったハサミを近距離から相手1体へ叩きつける。命中した相手のすばやさを30%の確率で1段階低下させる。",
    skill1Element: "water",
    skill2Name: "ダイストリーム",
    skill2Power: 130,
    skill2Desc: "巨大な渦潮を遠距離から敵全体へ放つ。命中した相手に30%の確率で拘束状態にする。使った後は2ターン使えない。",
    skill2Element: "water",
    abilityName: "かいりきバサミ",
    abilityDesc: "こうげきを下げる効果を受けない。攻撃が命中した時、30%の確率で自分のこうげきが1段階上がる。",
    appearance: { ...f.appearance, species: "kingler-gigantamax" },
  };
}

// ピカチュウ（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SR】 item ダイキノコ transforms
// ピカチュウ once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. ねずみポケモン, エレキ・ラブリー,
// こうげき38, すばやさ48. Ability せいでんき: when
// hit, 30% paralyzes the attacker. キョダイバンライ
// （遠・単・エレキ, 250, 麻痺30%); ダイサンダー
// （遠・全体・エレキ, 130, CT2, すばやさ-1 30%).
// Art embedded-art/pikachu-gigantamax-art.webp.
export function pikachuGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ピカチュウ（キョダイマックス）",
    epithet: "ねずみポケモン",
    elementId: "thunder",
    subElementId: "lovely",
    hp: 1250,
    atk: 38,
    spd: 48,
    skill1Name: "キョダイバンライ",
    skill1Power: 250,
    skill1Desc: "巨大な尻尾から雷を遠距離から相手1体へ落とす。命中した相手に30%の確率で麻痺状態にする。",
    skill1Element: "thunder",
    skill2Name: "ダイサンダー",
    skill2Power: 130,
    skill2Desc: "雷雲を呼び、遠距離から敵全体へ雷を降らせる。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "thunder",
    abilityName: "せいでんき",
    abilityDesc: "攻撃を受けた時、30%の確率で攻撃した相手を麻痺状態にする。",
    appearance: { ...f.appearance, species: "pikachu-gigantamax" },
  };
}

// ロック・リー（八門遁甲・驚門） (fixed form, player
// spec 2026-12-17): 【SR・変身後・対戦中のみ】 —
// 八門遁甲 transforms ロック・リー once per battle
// at/below half HP (battle.tsx); HP carries over,
// cannot revert. 努力の天才, バトル・ブレイブ,
// こうげき45, すばやさ50. Ability 驚門: damage
// dealt +25% (calcDamage), loses 5% of max HP at
// round end. 裏蓮華・極 （近・単・バトル, 280, CT1,
// dispels raised stages); 木ノ葉大旋風 （近・全体・
// ウィンド, 130, CT2, 30%すくみ). Art
// embedded-art/lee-kyomon-art.webp.
export function leeKyomonForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ロック・リー（八門遁甲・驚門）",
    epithet: "努力の天才",
    elementId: "brave",
    subElementId: "brave",
    hp: f.hp,
    atk: 45,
    spd: 50,
    skill1Name: "裏蓮華・極",
    skill1Power: 280,
    skill1Desc: "驚門の力で相手を蹴り上げ、近距離から地面へ叩きつける。命中した相手の能力上昇を解除する。使った後は1ターン使えない。",
    skill1Element: "brave",
    skill2Name: "木ノ葉大旋風",
    skill2Power: 130,
    skill2Desc: "鋭い回し蹴りで近距離の敵全体を薙ぎ払う。30%の確率で相手をすくみ状態にする。使った後は2ターン使えない。",
    skill2Element: "wind",
    abilityName: "驚門",
    abilityDesc: "変身中、自分の与えるダメージが25%上昇する。ターン終了時、最大HPの5%を失う。",
    appearance: { ...f.appearance, species: "lee-kyomon" },
  };
}

// マイト・ガイ（八門遁甲・死門） (fixed form, player
// spec 2026-12-17): 【SSR・変身後・対戦中のみ】 —
// 八門遁甲 transforms マイト・ガイ once per battle
// at/below half HP (battle.tsx); HP carries over,
// cannot revert. 赤き蒸気, バトル・ファイア,
// こうげき50, すばやさ50. Ability 死門: damage
// dealt +30% (calcDamage), loses 8% of max HP at
// round end. 夜ガイ （近・単・バトル, 300, CT3,
// dispels raised stages); 昼虎 （遠・全体・ウィンド,
// 150, CT3, 30%こうげき-1). Art
// embedded-art/gai-shimon-art.webp.
export function gaiShimonForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "マイト・ガイ（八門遁甲・死門）",
    epithet: "赤き蒸気",
    elementId: "brave",
    subElementId: "flame",
    hp: f.hp,
    atk: 50,
    spd: 50,
    skill1Name: "夜ガイ",
    skill1Power: 300,
    skill1Desc: "死門の赤き蒸気を纏い、近距離から相手1体へ渾身の蹴りを放つ。命中した相手の能力上昇を解除する。使った後は3ターン使えない。",
    skill1Element: "brave",
    skill2Name: "昼虎",
    skill2Power: 150,
    skill2Desc: "虎の形の衝撃波を遠距離から相手全体へ放つ。30%の確率で相手のこうげきを1段階下げる。使った後は3ターン使えない。",
    skill2Element: "wind",
    abilityName: "死門",
    abilityDesc: "変身中、自分の与えるダメージが30%上昇する。ターン終了時、最大HPの8%を失う。",
    appearance: { ...f.appearance, species: "gai-shimon" },
  };
}

// うちはオビト（十尾の人柱力） (fixed form, player
// spec 2026-12-17): 【UR・変身後・対戦中のみ】 —
// 十尾の人柱力 transforms うちはオビト once per
// battle at/below half HP (battle.tsx); HP carries
// over, cannot revert. 二代目六道仙人,
// ダークネス・ホーリー, こうげき50, すばやさ48.
// Ability 六道の力: damage dealt +20% (calcDamage),
// damage taken -15%, 30% of status ailments negated
// (applyStatusKind). 求道玉 （近・単・ダークネス,
// 290, CT2, dispels raised stages); 尾獣玉 （遠・
// 全体・ダークネス, 150, CT3, 30%恐怖). Form art
// Art embedded-art/obito-juubi-art.webp.
export function obitoJuubiForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "うちはオビト（十尾の人柱力）",
    epithet: "二代目六道仙人",
    elementId: "dark",
    subElementId: "light",
    hp: f.hp,
    atk: 50,
    spd: 48,
    skill1Name: "求道玉",
    skill1Power: 290,
    skill1Desc: "黒い求道玉を近距離から相手1体に叩きつける。命中した相手の能力上昇を解除する。使った後は2ターン使えない。",
    skill1Element: "dark",
    skill2Name: "尾獣玉",
    skill2Power: 150,
    skill2Desc: "巨大な尾獣玉を遠距離から相手全体に放つ。30%の確率で相手を恐怖状態にする。使った後は3ターン使えない。",
    skill2Element: "dark",
    abilityName: "六道の力",
    abilityDesc: "変身中、自分の与えるダメージが20%上昇し、受けるダメージが15%軽減される。状態異常を30%の確率で無効化する。",
    appearance: { ...f.appearance, species: "obito-juubi" },
  };
}

export function sasukeCurse2Form(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "うちはサスケ（呪印状態2）",
    epithet: "天の呪印を解放した姿",
    elementId: "dark",
    subElementId: "wind",
    hp: f.hp,
    atk: 42,
    spd: 42,
    skill1Name: "忌まわしき千鳥",
    skill1Power: 260,
    skill1Desc: "呪印の力で黒く変化した千鳥を放ち、近距離から相手1体を貫く。",
    skill1Element: "thunder",
    skill2Name: "鳳仙火爪紅",
    skill2Power: 70,
    skill2Desc: "火球の中に手裏剣を仕込み、遠距離から連続して相手1体に3回放つ。",
    skill2Element: "flame",
    abilityName: "呪印状態2",
    abilityDesc: "自分の与えるダメージが30%上昇する。",
    appearance: { ...f.appearance, species: "sasuke-curse2" },
  };
}

export function yakumoDaikojinForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ヤクモ（大荒神武装）",
    epithet: "荒ぶる大荒神",
    elementId: "brave",
    subElementId: null,
    hp: f.hp,
    atk: 48,
    spd: 35,
    skill1Name: "天叢雲",
    skill1Power: 280,
    skill1Desc: "神剣で敵1体を近距離から斬る。相手の防御効果を無視する。",
    skill1Element: "brave",
    skill2Name: "大荒神の轟雷",
    skill2Power: 130,
    skill2Desc: "轟く雷を敵全体へ遠距離から落とす。命中した相手のすばやさを1段階下げる。",
    skill2Element: "brave",
    abilityName: "大荒神の力",
    abilityDesc: "自分の攻撃わざが命中した時、相手のこうげきを1段階低下させる。各相手につき1回まで。",
    appearance: { ...f.appearance, species: "mstyakumodaikojin" },
  };
}

// ゴジータ（超サイヤ人ブルー） (fixed form, player spec
// 2026-12-13): 【変身後・対戦中のみ】 — ゴジータ（超サイ
// ヤ人） awakens into this form once per battle on his own
// action （超サイヤ人ブルーへの覚醒, battle.tsx
// transformGogeta / CPU auto-transform), healing 10% of
// max HP on transforming; HP otherwise carries over
// (hp: f.hp keeps the max). 神の領域に至った融合戦士,
// ホーリー, こうげき50, すばやさ48. Ability 神の気: his
// こうげき stage cannot be lowered (battle.tsx
// changeStage). ゴッドメテオ （遠・単・ホーリー, 250)
// ignores the target's defense effects (battle.tsx
// calcDamage); スターダストフォール （遠・全・ホーリー,
// 140) drops each hit foe's すばやさ 1 stage (battle.tsx
// gogetaOnHit). Art generated from the player's attached
// reference as ultra-dense dot art with an original
// volcanic-canyon background, face visible, whole head
// in frame, owned in sprite.tsx. artUrl dropped for the
// same reason as yakumoDaikojinForm.
export function gogetaBlueForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ゴジータ（超サイヤ人ブルー）",
    epithet: "神の領域に至った融合戦士",
    elementId: "light",
    subElementId: null,
    hp: f.hp,
    atk: 50,
    spd: 48,
    skill1Name: "ゴッドメテオ",
    skill1Power: 250,
    skill1Desc: "神の気を宿した光弾を敵1体へ遠距離から叩き込む。相手の防御効果を無視する。",
    skill1Element: "light",
    skill2Name: "スターダストフォール",
    skill2Power: 140,
    skill2Desc: "星屑の光弾を敵全体へ遠距離から降り注がせる。命中した相手のすばやさを1段階下げる。",
    skill2Element: "light",
    abilityName: "神の気",
    abilityDesc: "相手のアビリティによる自身のこうげき低下を無効化する。",
    appearance: { ...f.appearance, species: "gogetablue" },
  };
}

// 風巻祭里（♀） (fixed form, player spec 2026-12-13):
// 【変身後・対戦中のみ】 — 風巻祭里（♂） transforms into
// this form once per battle on his own action （性転換の術,
// battle.tsx transformMatsuri / CPU auto-transform); HP
// carries over as-is (hp: f.hp keeps the max) and he
// cannot revert until the battle ends. 妖艶なる祓忍,
// ウィンド, こうげき36, すばやさ50. Ability 妖巫女の霊力:
// status ailments inflicted on her succeed at half rate
// (battle.tsx applyStatusKind). 風遁・旋風陣 （遠・全・
// ウィンド, 180); 祓忍・風車 （近・単・ウィンド, 220)
// hits 1.3x harder against a foe whose すばやさ stage is
// raised (battle.tsx matsuriWindLift). Art generated from
// the player's reference image (white-pink spiky hair, red
// eyes, black gold-trimmed uniform dress) as ultra-dense
// dot art with an original moonlit shrine background,
// face visible, whole head in frame, owned in sprite.tsx.
export function matsuriFemaleForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "風巻祭里（♀）",
    epithet: "妖艶なる祓忍",
    elementId: "wind",
    subElementId: null,
    hp: f.hp,
    atk: 36,
    spd: 50,
    skill1Name: "風遁・旋風陣",
    skill1Power: 180,
    skill1Desc: "旋風の陣で敵全体を遠距離から打つ。",
    skill1Element: "wind",
    skill2Name: "祓忍・風車",
    skill2Power: 220,
    skill2Desc: "風車の如き一撃を敵1体に近距離から叩き込む。相手のすばやさがアップしている場合、威力が1.3倍になる。",
    skill2Element: "wind",
    abilityName: "妖巫女の霊力",
    abilityDesc: "女性状態の間、相手から受ける状態異常の成功率を半減する。",
    appearance: { ...f.appearance, species: "atmatsurif" },
  };
}

export function orgiaAigisForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "アイギス（オルギアモード）",
    epithet: "対シャドウ兵器",
    // HP is the same as base アイギス (player spec 2026-12-11).
    hp: f.hp,
    atk: 42,
    spd: 35,
    skill1Name: "銃撃",
    skill1Power: 190,
    skill1Desc: "内蔵の銃で敵1体を遠距離から撃つ。",
    skill1Element: "metal",
    skill2Name: "ミサイル",
    skill2Power: 120,
    skill2Desc: "ミサイルを敵全体へ遠距離から撃ち込む。",
    skill2Element: "metal",
    abilityName: "オルギアモード",
    abilityDesc: "変身したとき、こうげきが2段階上がる。ただし、ぼうぎょが下がって受けるダメージが1.2倍になる。",
    subElementId: "brave",
    appearance: { ...f.appearance, species: "aigis-orgia" },
  };
}

// Every fusion form a card can take (キュレム has two:
// ブラック with ゼクロム, ホワイト with レシラム).
// ゼクロム / レシラム also carry the fusion UI from
// their own side (player request 2026-12-09): ゼクロム
// previews ブラックキュレム, レシラム previews
// ホワイトキュレム, from the same in-preview buttons.
export function fusionFormsFor(f: Fighter): Fighter[] {
  const species = (f.appearance as { species?: string }).species ?? "";
  if (species === "kyurem") {
    return [blackKyuremForm(f), whiteKyuremForm(f)];
  }
  if (species === "zekrom") {
    return [blackKyuremForm(f)];
  }
  if (species === "reshiram") {
    return [whiteKyuremForm(f)];
  }
  const one = fusionFormFor(f);
  return one ? [one] : [];
}

// Whether the card menu's preview slot is reassigned to
// 合体 for this card (opens the preview already fused).
// キュレム is the exception (player fix 2026-12-09): his
// slot stays プレビュー and opens the plain card — the
// fused forms are still reachable from the in-card
// 黒合体 / 白合体 buttons inside the preview.
export function hasFusionPreview(f: Fighter): boolean {
  const species = (f.appearance as { species?: string }).species ?? "";
  if (species === "kyurem") return false;
  return fusionFormFor(f) != null;
}

export function fusionFormFor(f: Fighter): Fighter | null {
  const species = (f.appearance as { species?: string }).species ?? "";
  if (species === "kyurem") {
    return blackKyuremForm(f);
  }
  // 孫悟空 / ベジータ are deliberately NOT here (player fix
  // 2026-12-11): 超サイヤ人 is a 変身, not a 合体 — their
  // forms are previewed through the 変身 button in card.tsx
  // (ssjGokuForm / ssjVegetaForm), never the fusion slot.
  // アイギス is deliberately NOT here (player fix
  // 2026-12-09): オルギアモード is a 変身, not a 合体,
  // so her form is previewed through the mega-style
  // オルギア button in card.tsx (orgiaAigisForm) and
  // never through the fusion （合体） slot.
  // フランキー合体UI (player 2026-12-19: 合体UIがない):
  // battle already transforms at HP50%以下 (battle.tsx);
  // the card/detail 合体 button previews 将軍 from here.
  if (species === "franky") {
    return { ...frankyShogunFighter(f), artUrl: null };
  }
  if (species === "greninja" && f.abilityName === "きずなへんげ") {
    return {
      ...f,
      name: "サトシゲッコウガ",
      hp: 2015,
      atk: 41,
      spd: 44,
      skill1Name: "絆のみずしゅりけん",
      skill1Power: 270,
      skill2Name: "いあいぎり",
      skill2Power: 280,
      skill2Element: "normal",
      appearance: { ...f.appearance, species: "satoshigekkouga" },
    };
  }
  return null;
}

export const RARITY_COLOR: Record<string, string> = {
  normal: "#8d99b8",
  rare: "#3fa7f5",
  // SR gold / SSR purple (player request 2026-12-19).
  sr: "#f5b921", super: "#f5b921",
  ultra: "#9a5cf0", ssr: "#9a5cf0",
  // UR (legend) wears crimson red （紅色）.
  legend: "#e60033",
  // LR (スペシャルレジェンドレア) is shown in a purple /
  // light-blue / silver-white / pale-pink gradient wherever a
  // gradient can be used; this is its representative single color.
  lr: "#9a5cf0",
};

// ---- アイテムカード (item cards) ----
// Item cards are won only through アイテム召喚. An item card
// shows just its epithet, its name and the effect below; the
// effect itself is fixed per card name (the same name always
// yields the same item), picked from this catalog by a stable
// hash of the name — so the collection face, the battle tray
// and the cut-in all agree without any extra storage.
export type ItemEffectKind =
  | "gen"
  | "healAll"
  | "healPct"
  | "healOne"
  | "revive"
  | "atkUp"
  | "spdUp"
  | "defUp"
  | "cleanse"
  | "bomb"
  | "snipe"
  | "megaX"
  | "megaY"
  | "megaB"
  | "megaV"
  | "megaA"
  | "megaS"
  | "megaP"
  | "megaRX"
  | "megaRY"
  | "megaC"
  | "megaVB"
  | "megaAK"
  | "megaG"
  | "megaST"
  | "megaGY"
  | "megaAE"
  | "megaMX"
  | "megaMY"
  | "megaPN"
  | "megaMT"
  | "megaLA"
  | "megaLO"
  | "megaRQ"
  | "megaSR"
  | "megaLP"
  | "megaDN"
  | "megaHT"
  | "genshiOmega"
  | "genshiAlpha"
  | "ogerponMidori"
  | "ogerponIdo"
  | "ogerponKamado"
  | "ogerponIshizue" // nda-ogerpon-masks-v1
  | "emperorChip" // nda-all-20261219c
  | "megaGC"
  | "megaGCZ"
  | "megaLC"
  | "megaLCZ"
  | "megaYN"
  | "megaGL"
  | "megaYK"
  | "megaEB"
  | "megaDK"
  | "megaEX"
  | "megaSC"
  | "megaZK"
  | "megaEL"
  | "megaCN"
  | "megaGG"
  | "megaBR"
  | "megaDP"
  | "megaGR"
  | "megaPY"
  | "megaDG"
  | "megaZG"
  | "megaDC"
  | "megaKB"
  | "megaGS"
  | "megaDR"
  | "megaMA"
  | "megaZR"
  | "megaFL"
  | "megaSV"
  | "megaGM"
  | "megaTG"
  | "megaBX"
  | "megaGA"
  | "megaHW"
  | "megaBC"
  | "megaNK"
  | "megaFT"
  | "megaML"
  | "megaKH"
  | "megaYD"
  | "megaFR"
  | "megaAM"
  | "megaSX"
  | "megaSZ"
  | "megaHR"
  | "megaSK"
  | "megaHG"
  | "megaTT"
  | "megaSP"
  | "megaBZ"
  | "megaSW"
  | "megaGN"
  | "megaSB"
  | "megaMW"
  | "megaAG"
  | "megaMD"
  | "megaMN"
  | "megaSH"
  | "megaCM"
  | "megaAL"
  | "megaBN"
  | "megaCH"
  | "megaAB"
  | "megaABZ"
  | "megaSM"
  | "megaMG"
  | "legendPlate"
  | "eviolite"
  | "dna"
  | "focusSash"
  | "gimmickSeal"
  | "daiKinoko"
  | "precureRainbow"
  | "precurePerfume"
  | "precurePad"
  | "precurePrincess";

export interface ItemEffectDef {
  kind: ItemEffectKind;
  // Short effect name printed under the item's name.
  label: string;
  // The full effect text printed on the item card.
  desc: string;
  // The CPU's own item cards: a canonical item name and
  // epithet per effect, shown in its cut-in.
  cpuName: string;
  cpuEpithet: string;
  // nda-item-name-effects-v1: generated-item ops + category.
  gen?: GenItemOp[];
  category?: string;
}

export const ITEM_EFFECTS: ItemEffectDef[] = [
  { kind: "healAll", label: "全体回復", desc: "味方全体のHPを100回復する。", cpuName: "万能薬エリクサー", cpuEpithet: "伝説の秘薬" },
  { kind: "healPct", label: "命の大回復", desc: "味方全体のHPを最大HPの25%回復する。", cpuName: "命の泉の水", cpuEpithet: "奇跡の雫" },
  { kind: "healOne", label: "特効回復", desc: "HP割合が最も低い味方1体のHPを最大HPの60%回復する。", cpuName: "濃厚回復ポーション", cpuEpithet: "薬師の秘蔵" },
  { kind: "revive", label: "蘇生", desc: "倒れた味方1体をHP50%で生き返らせる。", cpuName: "蘇生の羽根", cpuEpithet: "不死鳥の羽根" },
  { kind: "atkUp", label: "こうげきアップ", desc: "味方全体のこうげき段階を1上げる。", cpuName: "力の香炉", cpuEpithet: "闘志の炎" },
  { kind: "spdUp", label: "すばやさアップ", desc: "味方全体のすばやさ段階を1上げる。", cpuName: "疾風の羽根", cpuEpithet: "風の加護" },
  { kind: "defUp", label: "まもりアップ", desc: "味方全体のぼうぎょ段階を1上げる。", cpuName: "鉄壁の結界石", cpuEpithet: "守護の結晶" },
  { kind: "cleanse", label: "状態回復", desc: "味方全体の状態異常をすべて治す。", cpuName: "清めの聖水", cpuEpithet: "浄化の雫" },
  { kind: "bomb", label: "全体攻撃", desc: "敵全体に100のダメージを与える。", cpuName: "爆裂玉", cpuEpithet: "轟く火薬" },
  { kind: "snipe", label: "狙撃", desc: "HPが最も高い敵1体に150のダメージを与える。", cpuName: "狙撃の宝珠", cpuEpithet: "必中の矢" },
  { kind: "gimmickSeal", label: "ギミック封じ", desc: "このバトル中、ペルソナ・パズドラ・モンストなどのギミックが発生しなくなる。", cpuName: "ギミック封じの札", cpuEpithet: "静寂の封印" },
];


// nda-item-name-effects-v1 (2026-12-19): generated item
// cards carry an effect that matches their NAME (a 回復
// ポーション heals; it never randomly raises speed), and
// the effect catalog grows by 200+ real variations. Every
// variation is a list of ops the battle actually applies
// (heal / revive / cleanse / stage / damage / status);
// the printed desc is generated from the same ops, so the
// text and the implementation cannot drift apart. Fixed
// items (mega stones, masks, ...) are matched before this
// catalog and never change. Owned generated items update
// automatically because the effect is derived from the
// name at display / battle time, with no stored copy.
export type GenItemTarget =
  | "allies"
  | "allyLowest"
  | "enemies"
  | "enemyHighest"
  | "enemyLowest";
export interface GenItemOp {
  op: "heal" | "healPct" | "revive" | "cleanse" | "stage" | "damage" | "damagePct" | "status";
  target: GenItemTarget;
  amount?: number;
  stat?: "atk" | "def" | "spd" | "all";
  delta?: number;
  status?: string;
  chance?: number;
}

const GEN_STATUS_LABEL: Record<string, string> = {
  poison: "毒", burn: "やけど", paralysis: "麻痺", freeze: "凍結",
  fear: "恐怖", illusion: "幻", confusion: "混乱", curse: "呪い",
  petrify: "石化", sukumi: "すくみ", excitement: "興奮", rage: "激怒",
  seal: "封印",
};
const GEN_STAT_LABEL: Record<string, string> = {
  atk: "こうげき", def: "ぼうぎょ", spd: "すばやさ", all: "こうげき・ぼうぎょ・すばやさ",
};
const GEN_TARGET_LABEL: Record<GenItemTarget, string> = {
  allies: "味方全体",
  allyLowest: "HP割合が最も低い味方1体",
  enemies: "敵全体",
  enemyHighest: "HPが最も高い敵1体",
  enemyLowest: "HPが最も低い敵1体",
};

function genOpDesc(o: GenItemOp): string {
  const t = GEN_TARGET_LABEL[o.target];
  switch (o.op) {
    case "heal": return `${t}のHPを${o.amount}回復する`;
    case "healPct": return `${t}のHPを最大HPの${o.amount}%回復する`;
    case "revive": return `倒れた味方1体をHP${o.amount}%で生き返らせる`;
    case "cleanse": return `${t}の状態異常をすべて治す`;
    case "stage": return `${t}の${GEN_STAT_LABEL[o.stat ?? "atk"]}段階を${Math.abs(o.delta ?? 1)}${(o.delta ?? 1) > 0 ? "上げる" : "下げる"}`;
    case "damage": return `${t}に${o.amount}のダメージを与える`;
    case "damagePct": return `${t}に最大HPの${o.amount}%のダメージを与える`;
    case "status": return `${t}を${o.chance}%の確率で${GEN_STATUS_LABEL[o.status ?? "poison"]}状態にする`;
  }
}

interface GenItemEntry { category: string; label: string; cpuName: string; cpuEpithet: string; ops: GenItemOp[] }
const GEN_ITEM_ENTRIES: GenItemEntry[] = [];
function genAdd(category: string, label: string, cpuName: string, cpuEpithet: string, ops: GenItemOp[]): void {
  GEN_ITEM_ENTRIES.push({ category, label, cpuName, cpuEpithet, ops });
}

// 回復 (flat / % / single)
for (const n of [40, 60, 80, 100, 120, 150, 180, 200]) {
  genAdd("heal", `全体回復${n}`, `回復の雫・${n}`, "薬師の調合", [{ op: "heal", target: "allies", amount: n }]);
}
for (const n of [10, 15, 20, 25, 30, 35, 40]) {
  genAdd("heal", `全体回復${n}%`, `命の泉の水・${n}`, "奇跡の雫", [{ op: "healPct", target: "allies", amount: n }]);
}
for (const n of [100, 150, 200, 250, 300, 400]) {
  genAdd("heal", `特効回復${n}`, `濃厚回復ポーション・${n}`, "薬師の秘蔵", [{ op: "heal", target: "allyLowest", amount: n }]);
}
for (const n of [30, 40, 50, 60, 70, 80, 100]) {
  genAdd("heal", `特効回復${n}%`, `万能回復薬・${n}`, "伝説の秘薬", [{ op: "healPct", target: "allyLowest", amount: n }]);
}
// 蘇生
for (const n of [25, 30, 40, 50, 60, 75, 100]) {
  genAdd("revive", `蘇生${n}%`, `蘇生の羽根・${n}`, "不死鳥の羽根", [{ op: "revive", target: "allyLowest", amount: n }]);
}
genAdd("revive", "蘇生＋全体回復", "命還しの聖杯", "還魂の器", [
  { op: "revive", target: "allyLowest", amount: 50 },
  { op: "heal", target: "allies", amount: 80 },
]);
genAdd("revive", "蘇生＋状態回復", "浄魂の鈴", "清らかな音色", [
  { op: "revive", target: "allyLowest", amount: 40 },
  { op: "cleanse", target: "allies" },
]);
// 状態回復
genAdd("cleanse", "状態回復", "清めの聖水", "浄化の雫", [{ op: "cleanse", target: "allies" }]);
for (const n of [50, 100, 150]) {
  genAdd("cleanse", `状態回復＋回復${n}`, `万能薬・${n}`, "百病に効く薬", [
    { op: "cleanse", target: "allies" },
    { op: "heal", target: "allies", amount: n },
  ]);
}
for (const n of [10, 20, 30]) {
  genAdd("cleanse", `状態回復＋回復${n}%`, `解毒の霊薬・${n}`, "毒消しの秘伝", [
    { op: "cleanse", target: "allies" },
    { op: "healPct", target: "allies", amount: n },
  ]);
}
// 能力アップ / ダウン
const GEN_STATS = ["atk", "def", "spd"] as const;
const GEN_STAT_CPU: Record<string, [string, string]> = {
  atk: ["力の香炉", "闘志の炎"], def: ["鉄壁の結界石", "守護の結晶"], spd: ["疾風の羽根", "風の加護"],
};
for (const stat of GEN_STATS) {
  for (const d of [1, 2]) {
    genAdd(`${stat}Up`, `${GEN_STAT_LABEL[stat]}アップ${d}`, `${GEN_STAT_CPU[stat]![0]}・${d}`, GEN_STAT_CPU[stat]![1], [
      { op: "stage", target: "allies", stat, delta: d },
    ]);
  }
  for (const d of [1, 2, 3]) {
    genAdd(`${stat}Up`, `${GEN_STAT_LABEL[stat]}集中アップ${d}`, `一点集中の証・${GEN_STAT_LABEL[stat]}${d}`, "研ぎ澄まされた力", [
      { op: "stage", target: "allyLowest", stat, delta: d },
    ]);
  }
  for (const d of [1, 2]) {
    genAdd(`${stat}Down`, `${GEN_STAT_LABEL[stat]}ダウン${d}`, `弱体の霧・${GEN_STAT_LABEL[stat]}${d}`, "力を奪う霧", [
      { op: "stage", target: "enemies", stat, delta: -d },
    ]);
  }
  for (const d of [1, 2, 3]) {
    genAdd(`${stat}Down`, `${GEN_STAT_LABEL[stat]}集中ダウン${d}`, `衰弱の針・${GEN_STAT_LABEL[stat]}${d}`, "急所を突く針", [
      { op: "stage", target: "enemyHighest", stat, delta: -d },
    ]);
  }
}
genAdd("allUp", "全能力アップ", "勇者の紋章", "英雄の証", [{ op: "stage", target: "allies", stat: "all", delta: 1 }]);
genAdd("allUp", "全能力集中アップ", "覚醒の宝玉", "眠れる力", [{ op: "stage", target: "allyLowest", stat: "all", delta: 1 }]);
genAdd("allUp", "全能力集中アップ2", "覚醒の宝玉・真", "解き放たれた力", [{ op: "stage", target: "allyLowest", stat: "all", delta: 2 }]);
genAdd("allDown", "全能力ダウン", "衰弱の呪符", "力を封じる札", [{ op: "stage", target: "enemies", stat: "all", delta: -1 }]);
genAdd("allDown", "全能力集中ダウン", "封魔の鎖", "魔力を縛る鎖", [{ op: "stage", target: "enemyHighest", stat: "all", delta: -1 }]);
genAdd("allDown", "全能力集中ダウン2", "封魔の鎖・真", "逃れられぬ束縛", [{ op: "stage", target: "enemyHighest", stat: "all", delta: -2 }]);
// ダメージ
for (const n of [40, 60, 80, 100, 120, 150]) {
  genAdd("bomb", `全体攻撃${n}`, `爆裂玉・${n}`, "轟く火薬", [{ op: "damage", target: "enemies", amount: n }]);
}
for (const n of [80, 100, 120, 150, 180, 200, 250, 300]) {
  genAdd("snipe", `狙撃${n}`, `狙撃の宝珠・${n}`, "必中の矢", [{ op: "damage", target: "enemyHighest", amount: n }]);
}
for (const n of [80, 100, 120, 150, 180, 200]) {
  genAdd("snipe", `追撃${n}`, `とどめの短剣・${n}`, "弱り目に祟り目", [{ op: "damage", target: "enemyLowest", amount: n }]);
}
for (const n of [10, 15, 20, 25, 30]) {
  genAdd("snipe", `割合ダメージ${n}%`, `命削りの鎌・${n}`, "寿命を刈る刃", [{ op: "damagePct", target: "enemyHighest", amount: n }]);
}
for (const n of [5, 10, 15]) {
  genAdd("bomb", `全体割合ダメージ${n}%`, `疫病の壺・${n}`, "広がる病魔", [{ op: "damagePct", target: "enemies", amount: n }]);
}
// 状態異常 (全体 / 単体 × 確率)
for (const status of Object.keys(GEN_STATUS_LABEL)) {
  const label = GEN_STATUS_LABEL[status]!;
  for (const chance of [30, 50, 70]) {
    genAdd(`status:${status}`, `全体${label}${chance}%`, `${label}の粉・${chance}`, `${label}をまき散らす粉`, [
      { op: "status", target: "enemies", status, chance },
    ]);
  }
  for (const chance of [50, 70, 100]) {
    genAdd(`status:${status}`, `${label}${chance}%`, `${label}の針・${chance}`, `${label}を仕込む針`, [
      { op: "status", target: "enemyHighest", status, chance },
    ]);
  }
}
// 吸収・複合
for (const n of [80, 120, 160, 200]) {
  genAdd("drain", `吸収${n}`, `吸血の牙・${n}`, "命を吸う牙", [
    { op: "damage", target: "enemyHighest", amount: n },
    { op: "heal", target: "allies", amount: Math.floor(n / 2) },
  ]);
}
for (const n of [60, 100, 140]) {
  genAdd("drain", `全体吸収${n}`, `魂喰らいの壺・${n}`, "魂を集める壺", [
    { op: "damage", target: "enemies", amount: n },
    { op: "heal", target: "allies", amount: Math.floor(n / 2) },
  ]);
}
for (const stat of GEN_STATS) {
  genAdd("combo", `回復＋${GEN_STAT_LABEL[stat]}アップ`, `戦いの霊薬・${GEN_STAT_LABEL[stat]}`, "戦士の常備薬", [
    { op: "heal", target: "allies", amount: 80 },
    { op: "stage", target: "allies", stat, delta: 1 },
  ]);
  genAdd("combo", `全体攻撃＋${GEN_STAT_LABEL[stat]}ダウン`, `破城の槌・${GEN_STAT_LABEL[stat]}`, "城門を砕く槌", [
    { op: "damage", target: "enemies", amount: 80 },
    { op: "stage", target: "enemies", stat, delta: -1 },
  ]);
}
for (const status of ["poison", "burn", "paralysis", "freeze", "fear", "curse"]) {
  genAdd("combo", `全体攻撃＋${GEN_STATUS_LABEL[status]}`, `${GEN_STATUS_LABEL[status]}爆弾`, `${GEN_STATUS_LABEL[status]}をまく爆弾`, [
    { op: "damage", target: "enemies", amount: 60 },
    { op: "status", target: "enemies", status, chance: 50 },
  ]);
  genAdd("combo", `狙撃＋${GEN_STATUS_LABEL[status]}`, `${GEN_STATUS_LABEL[status]}の矢`, `${GEN_STATUS_LABEL[status]}を仕込んだ矢`, [
    { op: "damage", target: "enemyHighest", amount: 120 },
    { op: "status", target: "enemyHighest", status, chance: 70 },
  ]);
}

export const GEN_ITEM_EFFECTS: ItemEffectDef[] = GEN_ITEM_ENTRIES.map((e) => ({
  kind: "gen",
  label: e.label,
  desc: e.ops.map(genOpDesc).join("。") + "。",
  cpuName: e.cpuName,
  cpuEpithet: e.cpuEpithet,
  gen: e.ops,
  category: e.category,
}));
ITEM_EFFECTS.push(...GEN_ITEM_EFFECTS);

const GEN_BY_CATEGORY = new Map<string, ItemEffectDef[]>();
for (const fx of GEN_ITEM_EFFECTS) {
  const list = GEN_BY_CATEGORY.get(fx.category ?? "") ?? [];
  list.push(fx);
  GEN_BY_CATEGORY.set(fx.category ?? "", list);
}

// Name -> effect category. Ordered: specific meanings
// first (解毒 before 毒, 蘇生の羽 before 羽), so the
// effect always matches what the name says.
const GEN_NAME_RULES: [RegExp, string][] = [
  [/解毒|毒消し|万能薬|状態回復|清め|浄化|聖水| antidote/i, "cleanse"],
  [/蘇生|復活|還魂|不死鳥|フェニックス|命の羽|生き返/, "revive"],
  [/回復|ポーション|薬草|傷薬|きずぐすり|エリクサー|秘薬|霊薬|ヒール|ケアル|まんたん|げんき|癒|治癒|手当|生命の|命の泉|泉の水|potion|heal/i, "heal"],
  [/毒|ベノム|poison/i, "status:poison"],
  [/石化|化石|石像/, "status:petrify"],
  [/凍|氷|雪|霜|フリーズ/, "status:freeze"],
  [/麻痺|痺|しびれ|雷|電気|電撃|サンダー/, "status:paralysis"],
  [/やけど|火傷|燃|炎|火炎|フレア|ファイア/, "status:burn"],
  [/呪い|呪符|呪文|カース/, "status:curse"],
  [/恐怖|ホラー|幽霊|悪夢|ナイトメア/, "status:fear"],
  [/混乱|幻惑|幻影|催眠|眠り|夢幻/, "status:confusion"],
  [/興奮|熱狂|フィーバー/, "status:excitement"],
  [/激怒|怒り|憤怒/, "status:rage"],
  [/封印|封じ|封魔/, "status:seal"],
  [/すくみ|怯|威圧/, "status:sukumi"],
  [/爆弾|爆裂|ダイナマイト|火薬|手榴弾|地雷|爆発|ボム/, "bomb"],
  [/弓|矢|銃|弾丸|狙撃|スナイパー|ライフル|ピストル|大砲|キャノン/, "snipe"],
  [/吸血|吸収|ドレイン|魂喰/, "drain"],
  [/剣|刀|斧|槍|矛|爪|牙|武器|棍棒|ハンマー|槌|鞭|格闘|拳|力の|怪力|筋肉|プロテイン/, "atkUp"],
  [/盾|鎧|防具|結界|バリア|守り|護符|お守り|アミュレット|鉄壁|防壁/, "defUp"],
  [/靴|ブーツ|羽|翼|疾風|風の|スピード|俊足|速さ|ランニング/, "spdUp"],
  [/弱体|衰弱|弱ら|デバフ/, "allDown"],
  [/本|書物|巻物|知識|知恵|賢者|紋章|宝玉|クリスタル|宝石|指輪|王冠|勇者|覚醒|秘宝|秘伝/, "allUp"],
  [/料理|食べ物|パン|肉|果物|きのみ|おにぎり|ケーキ|お菓子|飴|チョコ|ジュース|ミルク|飲み物|お茶|スープ|弁当|ごはん|食事/, "heal"],
  [/花|香水|香り|アロマ|ハーブ/, "cleanse"],
  [/歌|笛|太鼓|ラッパ|音楽|メロディ|鈴/, "spdUp"],
  [/光|太陽|聖なる|天使|祝福/, "heal"],
  [/闇|影|悪魔|死神|鎌/, "snipe"],
  [/薬|錠剤|カプセル|注射|ワクチン/, "heal"],
  [/石|岩|鉱石|金属|鉄|鋼|ダイヤ/, "defUp"],
  [/木|森|葉|草|種|実/, "heal"],
  [/水|海|波|雨|雫|しずく/, "heal"],
  [/金|コイン|財宝|宝箱|お金|マネー/, "allUp"],
];

function genHashName(name: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < name.length; i++) {
    h ^= name.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

// The generated-item effect for a name: category from the
// name's meaning, exact variation fixed by name hash.
export function genItemEffectFor(cardName: string): ItemEffectDef {
  for (const [re, category] of GEN_NAME_RULES) {
    if (re.test(cardName)) {
      const pool = GEN_BY_CATEGORY.get(category);
      if (pool && pool.length > 0) return pool[genHashName(cardName) % pool.length]!;
    }
  }
  return GEN_ITEM_EFFECTS[genHashName(cardName) % GEN_ITEM_EFFECTS.length]!;
}

// The two mega stones are fixed items: their effect is the
// mega evolution itself, never a hashed catalog effect.
export const MEGA_STONE_X: ItemEffectDef = {
  kind: "megaX",
  label: "メガシンカX",
  desc: "リザードンに使うと、メガリザードンXにメガシンカする。",
  cpuName: "リザードナイトX",
  cpuEpithet: "蒼い炎のメガストーン",
};
export const MEGA_STONE_Y: ItemEffectDef = {
  kind: "megaY",
  label: "メガシンカY",
  desc: "リザードンに使うと、メガリザードンYにメガシンカする。",
  cpuName: "リザードナイトY",
  cpuEpithet: "紅い炎のメガストーン",
};

export const MEGA_STONE_B: ItemEffectDef = {
  kind: "megaB",
  label: "メガシンカ",
  desc: "カメックスに使うと、メガカメックスにメガシンカする。",
  cpuName: "カメックスナイト",
  cpuEpithet: "波模様のメガストーン",
};

export const MEGA_STONE_V: ItemEffectDef = {
  kind: "megaV",
  label: "メガシンカ",
  desc: "フシギバナに使うと、メガフシギバナにメガシンカする。",
  cpuName: "フシギバナイト",
  cpuEpithet: "花模様のメガストーン",
};

export const MEGA_STONE_A: ItemEffectDef = {
  kind: "megaA",
  label: "メガシンカ",
  desc: "タブンネに使うと、メガタブンネにメガシンカする。",
  cpuName: "タブンネナイト",
  cpuEpithet: "癒しの波紋のメガストーン",
};

export const MEGA_STONE_S: ItemEffectDef = {
  kind: "megaS",
  label: "メガシンカ",
  desc: "スピアーに使うと、メガスピアーにメガシンカする。",
  cpuName: "スピアナイト",
  cpuEpithet: "黒と黄の波模様のメガストーン",
};

export const MEGA_STONE_P: ItemEffectDef = {
  kind: "megaP",
  label: "メガシンカ",
  desc: "ピジョットに使うと、メガピジョットにメガシンカする。",
  cpuName: "ピジョットナイト",
  cpuEpithet: "ピンクと黄の波模様のメガストーン",
};

export const MEGA_STONE_RX: ItemEffectDef = {
  kind: "megaRX",
  label: "メガシンカX",
  desc: "ライチュウに使うと、メガライチュウXにメガシンカする。",
  cpuName: "ライチュウナイトX",
  cpuEpithet: "黒と赤の波模様のメガストーン",
};

export const MEGA_STONE_RY: ItemEffectDef = {
  kind: "megaRY",
  label: "メガシンカY",
  desc: "ライチュウに使うと、メガライチュウYにメガシンカする。",
  cpuName: "ライチュウナイトY",
  cpuEpithet: "黒と黄の波模様のメガストーン",
};

export const MEGA_STONE_C: ItemEffectDef = {
  kind: "megaC",
  label: "メガシンカ",
  desc: "ピクシーに使うと、メガピクシーにメガシンカする。",
  cpuName: "ピクシナイト",
  cpuEpithet: "クリームとピンクの波模様のメガストーン",
};

export const MEGA_STONE_VB: ItemEffectDef = {
  kind: "megaVB",
  label: "メガシンカ",
  desc: "ウツボットに使うと、メガウツボットにメガシンカする。",
  cpuName: "ウツボットナイト",
  cpuEpithet: "緑とピンクの波模様のメガストーン",
};

export const MEGA_STONE_AK: ItemEffectDef = {
  kind: "megaAK",
  label: "メガシンカ",
  desc: "フーディンに使うと、メガフーディンにメガシンカする。",
  cpuName: "フーディナイト",
  cpuEpithet: "黄と紫の波模様のメガストーン",
};

export const MEGA_STONE_G: ItemEffectDef = {
  kind: "megaG",
  label: "メガシンカ",
  desc: "ゲンガーに使うと、メガゲンガーにメガシンカする。",
  cpuName: "ゲンガナイト",
  cpuEpithet: "赤と紺の波模様のメガストーン",
};

export const MEGA_STONE_ST: ItemEffectDef = {
  kind: "megaST",
  label: "メガシンカ",
  desc: "スターミーに使うと、メガスターミーにメガシンカする。",
  cpuName: "スターミナイト",
  cpuEpithet: "黄と赤の波模様のメガストーン",
};

export const MEGA_STONE_GY: ItemEffectDef = {
  kind: "megaGY",
  label: "メガシンカ",
  desc: "ギャラドスに使うと、メガギャラドスにメガシンカする。",
  cpuName: "ギャラドスナイト",
  cpuEpithet: "ピンクと青の波模様のメガストーン",
};

export const MEGA_STONE_AE: ItemEffectDef = {
  kind: "megaAE",
  label: "メガシンカ",
  desc: "プテラに使うと、メガプテラにメガシンカする。",
  cpuName: "プテラナイト",
  cpuEpithet: "紫と灰色の波模様のメガストーン",
};

export const MEGA_STONE_MX: ItemEffectDef = {
  kind: "megaMX",
  label: "メガシンカX",
  desc: "ミュウツーに使うと、メガミュウツーXにメガシンカする。",
  cpuName: "ミュウツナイトX",
  cpuEpithet: "紫と青の波模様のメガストーン",
};

export const MEGA_STONE_MY: ItemEffectDef = {
  kind: "megaMY",
  label: "メガシンカY",
  desc: "ミュウツーに使うと、メガミュウツーYにメガシンカする。",
  cpuName: "ミュウツナイトY",
  cpuEpithet: "薄紫と紫の波模様のメガストーン",
};

export const MEGA_STONE_PN: ItemEffectDef = {
  kind: "megaPN",
  label: "メガシンカ",
  desc: "カイロスに使うと、メガカイロスにメガシンカする。",
  cpuName: "カイロスナイト",
  cpuEpithet: "赤とオレンジの波模様のメガストーン",
};

export const MEGA_STONE_MG: ItemEffectDef = {
  kind: "megaMG",
  label: "メガシンカ",
  desc: "メガニウムに使うと、メガメガニウムにメガシンカする。",
  cpuName: "メガニウムナイト",
  cpuEpithet: "赤とピンクの波模様のメガストーン",
};

export const MEGA_STONE_FR: ItemEffectDef = {
  kind: "megaFR",
  label: "メガシンカ",
  desc: "オーダイルに使うと、メガオーダイルにメガシンカする。",
  cpuName: "オーダイルナイト",
  cpuEpithet: "赤とクリームの波模様のメガストーン",
};

export const MEGA_STONE_AM: ItemEffectDef = {
  kind: "megaAM",
  label: "メガシンカ",
  desc: "デンリュウに使うと、メガデンリュウにメガシンカする。",
  cpuName: "デンリュウナイト",
  cpuEpithet: "黄と赤の波模様のメガストーン",
};

export const MEGA_STONE_SX: ItemEffectDef = {
  kind: "megaSX",
  label: "メガシンカ",
  desc: "ハガネールに使うと、メガハガネールにメガシンカする。",
  cpuName: "ハガネールナイト",
  cpuEpithet: "紫の球に白と水色の波模様のメガストーン",
};

export const MEGA_STONE_SZ: ItemEffectDef = {
  kind: "megaSZ",
  label: "メガシンカ",
  desc: "ハッサムに使うと、メガハッサムにメガシンカする。",
  cpuName: "ハッサムナイト",
  cpuEpithet: "水色の球に赤と黒の炎模様のメガストーン",
};

export const MEGA_STONE_HR: ItemEffectDef = {
  kind: "megaHR",
  label: "メガシンカ",
  desc: "ヘラクロスに使うと、メガヘラクロスにメガシンカする。",
  cpuName: "ヘラクロスナイト",
  cpuEpithet: "黄色の球に青とピンクの波模様のメガストーン",
};

export const MEGA_STONE_SK: ItemEffectDef = {
  kind: "megaSK",
  label: "メガシンカ",
  desc: "エアームドに使うと、メガエアームドにメガシンカする。",
  cpuName: "エアームドナイト",
  cpuEpithet: "黄色の球に紺と赤の波模様のメガストーン",
};

export const MEGA_STONE_HG: ItemEffectDef = {
  kind: "megaHG",
  label: "メガシンカ",
  desc: "ヘルガーに使うと、メガヘルガーにメガシンカする。",
  cpuName: "ヘルガナイト",
  cpuEpithet: "紫の球に黒と赤の炎模様のメガストーン",
};

export const MEGA_STONE_TT: ItemEffectDef = {
  kind: "megaTT",
  label: "メガシンカ",
  desc: "バンギラスに使うと、メガバンギラスにメガシンカする。",
  cpuName: "バンギラスナイト",
  cpuEpithet: "黄緑の球に赤と黒の炎模様のメガストーン",
};

export const MEGA_STONE_SP: ItemEffectDef = {
  kind: "megaSP",
  label: "メガシンカ",
  desc: "ジュカインに使うと、メガジュカインにメガシンカする。",
  cpuName: "ジュカインナイト",
  cpuEpithet: "緑の球に赤と黒の炎模様のメガストーン",
};

export const MEGA_STONE_BZ: ItemEffectDef = {
  kind: "megaBZ",
  label: "メガシンカ",
  desc: "バシャーモに使うと、メガバシャーモにメガシンカする。",
  cpuName: "バシャーモナイト",
  cpuEpithet: "白の球に赤と黒の炎模様のメガストーン",
};

export const MEGA_STONE_SW: ItemEffectDef = {
  kind: "megaSW",
  label: "メガシンカ",
  desc: "ラグラージに使うと、メガラグラージにメガシンカする。",
  cpuName: "ラグラージナイト",
  cpuEpithet: "水色の球に赤と黒の炎模様のメガストーン",
};

export const MEGA_STONE_GN: ItemEffectDef = {
  kind: "megaGN",
  label: "メガシンカ",
  desc: "サーナイトに使うと、メガサーナイトにメガシンカする。",
  cpuName: "サーナイトナイト",
  cpuEpithet: "水色の球に緑とピンクの波模様のメガストーン",
};

export const MEGA_STONE_SB: ItemEffectDef = {
  kind: "megaSB",
  label: "メガシンカ",
  desc: "ヤミラミに使うと、メガヤミラミにメガシンカする。",
  cpuName: "ヤミラミナイト",
  cpuEpithet: "黄色の球にピンクと紫の炎模様のメガストーン",
};

export const MEGA_STONE_MW: ItemEffectDef = {
  kind: "megaMW",
  label: "メガシンカ",
  desc: "クチートに使うと、メガクチートにメガシンカする。",
  cpuName: "クチートナイト",
  cpuEpithet: "ピンクの球に黒と黄色の炎模様のメガストーン",
};

export const MEGA_STONE_AG: ItemEffectDef = {
  kind: "megaAG",
  label: "メガシンカ",
  desc: "ボスゴドラに使うと、メガボスゴドラにメガシンカする。",
  cpuName: "ボスゴドラナイト",
  cpuEpithet: "紫の球に白とグレーの波模様のメガストーン",
};

export const MEGA_STONE_MD: ItemEffectDef = {
  kind: "megaMD",
  label: "メガシンカ",
  desc: "チャーレムに使うと、メガチャーレムにメガシンカする。",
  cpuName: "チャーレムナイト",
  cpuEpithet: "水色の球にピンクと黄色の炎模様のメガストーン",
};

export const MEGA_STONE_MN: ItemEffectDef = {
  kind: "megaMN",
  label: "メガシンカ",
  desc: "ライボルトに使うと、メガライボルトにメガシンカする。",
  cpuName: "ライボルトナイト",
  cpuEpithet: "黄色の球に水色と赤の波模様のメガストーン",
};

export const MEGA_STONE_SH: ItemEffectDef = {
  kind: "megaSH",
  label: "メガシンカ",
  desc: "サメハダーに使うと、メガサメハダーにメガシンカする。",
  cpuName: "サメハダナイト",
  cpuEpithet: "紫の球に青と黄色の波模様のメガストーン",
};

export const MEGA_STONE_CM: ItemEffectDef = {
  kind: "megaCM",
  label: "メガシンカ",
  desc: "バクーダに使うと、メガバクーダにメガシンカする。",
  cpuName: "バクーダナイト",
  cpuEpithet: "ベージュの球に黒とオレンジの炎模様のメガストーン",
};

export const MEGA_STONE_AL: ItemEffectDef = {
  kind: "megaAL",
  label: "メガシンカ",
  desc: "チルタリスに使うと、メガチルタリスにメガシンカする。",
  cpuName: "チルタリスナイト",
  cpuEpithet: "ピンクの球に白と水色の波模様のメガストーン",
};

export const MEGA_STONE_BN: ItemEffectDef = {
  kind: "megaBN",
  label: "メガシンカ",
  desc: "ジュペッタに使うと、メガジュペッタにメガシンカする。",
  cpuName: "ジュペッタナイト",
  cpuEpithet: "ピンクの球に黒と黄色の炎模様のメガストーン",
};

export const MEGA_STONE_CH: ItemEffectDef = {
  kind: "megaCH",
  label: "メガシンカ",
  desc: "チリーンに使うと、メガチリーンにメガシンカする。",
  cpuName: "チリーンナイト",
  cpuEpithet: "黄色の球にピンクと水色の炎模様のメガストーン",
};

export const MEGA_STONE_AB: ItemEffectDef = {
  kind: "megaAB",
  label: "メガシンカ",
  desc: "アブソルに使うと、メガアブソルにメガシンカする。",
  cpuName: "アブソルナイト",
  cpuEpithet: "水色の球に紺と白の波模様のメガストーン",
};

export const MEGA_STONE_ABZ: ItemEffectDef = {
  kind: "megaABZ",
  label: "メガシンカ",
  desc: "アブソルに使うと、メガアブソルZにメガシンカする。",
  cpuName: "アブソルナイトZ",
  cpuEpithet: "紺の球にピンクとマゼンタの炎模様のメガストーン",
};

export const MEGA_STONE_SM: ItemEffectDef = {
  kind: "megaSM",
  label: "メガシンカ",
  desc: "ボーマンダに使うと、メガボーマンダにメガシンカする。",
  cpuName: "ボーマンダナイト",
  cpuEpithet: "グレーの球にピンクと水色の炎模様のメガストーン",
};

export const MEGA_STONE_MT: ItemEffectDef = {
  kind: "megaMT",
  label: "メガシンカ",
  desc: "メタグロスに使うと、メガメタグロスにメガシンカする。",
  cpuName: "メタグロスナイト",
  cpuEpithet: "水色の球にオレンジと白の波模様のメガストーン",
};

export const MEGA_STONE_LA: ItemEffectDef = {
  kind: "megaLA",
  label: "メガシンカ",
  desc: "ラティアスに使うと、メガラティアスにメガシンカする。",
  cpuName: "ラティアスナイト",
  cpuEpithet: "紫の球に赤とオレンジの波模様のメガストーン",
};

export const MEGA_STONE_LO: ItemEffectDef = {
  kind: "megaLO",
  label: "メガシンカ",
  desc: "ラティオスに使うと、メガラティオスにメガシンカする。",
  cpuName: "ラティオスナイト",
  cpuEpithet: "紫の球に青と紫の波模様のメガストーン",
};

export const METEORITE: ItemEffectDef = {
  kind: "megaRQ",
  label: "メガシンカ",
  desc: "レックウザに使うと、メガレックウザにメガシンカする。",
  cpuName: "いんせき",
  cpuEpithet: "ピンクと紫の岩のような隕石",
};

export const MEGA_STONE_SR: ItemEffectDef = {
  kind: "megaSR",
  label: "メガシンカ",
  desc: "ムクホークに使うと、メガムクホークにメガシンカする。",
  cpuName: "ムクホークナイト",
  cpuEpithet: "グレーの球にオレンジと黒の炎模様のメガストーン",
};

export const MEGA_STONE_LP: ItemEffectDef = {
  kind: "megaLP",
  label: "メガシンカ",
  desc: "ミミロップに使うと、メガミミロップにメガシンカする。",
  cpuName: "ミミロップナイト",
  cpuEpithet: "黄色の球に茶色とピンクの波模様のメガストーン",
};

export const MEGA_STONE_DN: ItemEffectDef = {
  kind: "megaDN",
  label: "メガシンカ",
  desc: "カイリューに使うと、メガカイリューにメガシンカする。",
  cpuName: "カイリュナイト",
  cpuEpithet: "オレンジの球にクリームと青緑とピンクの渦模様のメガストーン",
};

export const MEGA_STONE_HT: ItemEffectDef = {
  kind: "megaHT",
  label: "メガシンカ",
  desc: "ヒードランに使うと、メガヒードランにメガシンカする。",
  cpuName: "ヒードラナイト",
  cpuEpithet: "赤の球に銀と黄色の炎模様のメガストーン",
};

// べにいろのたま / あいいろのたま (player spec
// 2026-12-19): ゲンシカイキ items. Ω for グラードン,
// α for カイオーガ (αΩ UI in card.tsx).
export const BENIIRO_NO_TAMA: ItemEffectDef = {
  kind: "genshiOmega",
  label: "ゲンシカイキ",
  desc: "グラードンに使うと、ゲンシグラードンにゲンシカイキする。",
  cpuName: "べにいろのたま",
  cpuEpithet: "Ωの模様が浮かぶ紅色のたま",
};

export const AIIIRO_NO_TAMA: ItemEffectDef = {
  kind: "genshiAlpha",
  label: "ゲンシカイキ",
  desc: "カイオーガに使うと、ゲンシカイオーガにゲンシカイキする。",
  cpuName: "あいいろのたま",
  cpuEpithet: "αの模様が浮かぶ藍色のたま",
};

// オーガポンのめん4種 (nda-ogerpon-masks-v1,
// 2026-12-19): どの姿のオーガポンにも使えて、
// 対応する姿へ変身する。
export const MIDORI_NO_MEN: ItemEffectDef = {
  kind: "ogerponMidori",
  label: "めんチェンジ",
  desc: "オーガポンに使うと、みどりのめんの姿に変身する。",
  cpuName: "みどりのめん",
  cpuEpithet: "青緑の星飾りが輝く鬼の仮面",
};
export const IDO_NO_MEN: ItemEffectDef = {
  kind: "ogerponIdo",
  label: "めんチェンジ",
  desc: "オーガポンに使うと、いどのめんの姿に変身する。",
  cpuName: "いどのめん",
  cpuEpithet: "涙の宝石が光る青い水の仮面",
};
export const KAMADO_NO_MEN: ItemEffectDef = {
  kind: "ogerponKamado",
  label: "めんチェンジ",
  desc: "オーガポンに使うと、かまどのめんの姿に変身する。",
  cpuName: "かまどのめん",
  cpuEpithet: "炎のように燃える赤い鬼の仮面",
};
export const ISHIZUE_NO_MEN: ItemEffectDef = {
  kind: "ogerponIshizue",
  label: "めんチェンジ",
  desc: "オーガポンに使うと、いしずえのめんの姿に変身する。",
  cpuName: "いしずえのめん",
  cpuEpithet: "岩でできた重厚な灰色の仮面",
};
// エンペラーチップ (nda-all-20261219c): ベイダーモードの
// USAピョンに使うとエンペラーモードに変身する。
export const EMPEROR_CHIP: ItemEffectDef = {
  kind: "emperorChip",
  label: "エンペラーモード",
  desc: "ベイダーモードのUSAピョンに使うと、エンペラーモードに変身する。",
  cpuName: "エンペラーチップ",
  cpuEpithet: "妖怪ウォッチに差し込む虹色のチップ",
};

export const MEGA_STONE_GC: ItemEffectDef = {
  kind: "megaGC",
  label: "メガシンカ",
  desc: "ガブリアスに使うと、メガガブリアスにメガシンカする。",
  cpuName: "ガブリアスナイト",
  cpuEpithet: "紺の球に赤とオレンジの炎模様のメガストーン",
};

export const MEGA_STONE_GCZ: ItemEffectDef = {
  kind: "megaGCZ",
  label: "メガシンカ",
  desc: "ガブリアスに使うと、メガガブリアスZにメガシンカする。",
  cpuName: "ガブリアスナイトZ",
  cpuEpithet: "紺の球にオレンジと白の炎模様のメガストーン",
};

export const MEGA_STONE_LC: ItemEffectDef = {
  kind: "megaLC",
  label: "メガシンカ",
  desc: "ルカリオに使うと、メガルカリオにメガシンカする。",
  cpuName: "ルカリオナイト",
  cpuEpithet: "オレンジの球にマゼンタと青の波模様のメガストーン",
};

export const MEGA_STONE_LCZ: ItemEffectDef = {
  kind: "megaLCZ",
  label: "メガシンカ",
  desc: "ルカリオに使うと、メガルカリオZにメガシンカする。",
  cpuName: "ルカリオナイトZ",
  cpuEpithet: "黄色の球に青と白の波模様のメガストーン",
};

export const MEGA_STONE_YN: ItemEffectDef = {
  kind: "megaYN",
  label: "メガシンカ",
  desc: "ユキノオーに使うと、メガユキノオーにメガシンカする。",
  cpuName: "ユキノオナイト",
  cpuEpithet: "水色の球に青緑と白の波模様のメガストーン",
};

export const MEGA_STONE_GL: ItemEffectDef = {
  kind: "megaGL",
  label: "メガシンカ",
  desc: "エルレイドに使うと、メガエルレイドにメガシンカする。",
  cpuName: "エルレイドナイト",
  cpuEpithet: "グレーの球にピンクと青緑の波模様のメガストーン",
};

export const MEGA_STONE_YK: ItemEffectDef = {
  kind: "megaYK",
  label: "メガシンカ",
  desc: "ユキメノコに使うと、メガユキメノコにメガシンカする。",
  cpuName: "ユキメノコナイト",
  cpuEpithet: "水色の球に紫とオレンジの波模様のメガストーン",
};

export const MEGA_STONE_EB: ItemEffectDef = {
  kind: "megaEB",
  label: "メガシンカ",
  desc: "エンブオーに使うと、メガエンブオーにメガシンカする。",
  cpuName: "エンブオナイト",
  cpuEpithet: "赤の球に黒と黄色の炎模様のメガストーン",
};

export const MEGA_STONE_DK: ItemEffectDef = {
  kind: "megaDK",
  label: "メガシンカ",
  desc: "ダークライに使うと、メガダークライにメガシンカする。",
  cpuName: "ダークライナイト",
  cpuEpithet: "黒の球にマゼンタと白の波模様のメガストーン",
};

export const MEGA_STONE_EX: ItemEffectDef = {
  kind: "megaEX",
  label: "メガシンカ",
  desc: "ドリュウズに使うと、メガドリュウズにメガシンカする。",
  cpuName: "ドリュウズナイト",
  cpuEpithet: "グレーの球に赤と黒の波模様のメガストーン",
};

export const MEGA_STONE_SC: ItemEffectDef = {
  kind: "megaSC",
  label: "メガシンカ",
  desc: "ペンドラーに使うと、メガペンドラーにメガシンカする。",
  cpuName: "ペンドラナイト",
  cpuEpithet: "紫の球に青緑とマゼンタの波模様のメガストーン",
};

export const MEGA_STONE_ZK: ItemEffectDef = {
  kind: "megaZK",
  label: "メガシンカ",
  desc: "ズルズキンに使うと、メガズルズキンにメガシンカする。",
  cpuName: "ズルズキンナイト",
  cpuEpithet: "グレーの球にオレンジと黒の炎模様のメガストーン",
};

export const MEGA_STONE_EL: ItemEffectDef = {
  kind: "megaEL",
  label: "メガシンカ",
  desc: "シビルドンに使うと、メガシビルドンにメガシンカする。",
  cpuName: "シビルドナイト",
  cpuEpithet: "グレーの球に青とピンクと黄色の波模様のメガストーン",
};

export const MEGA_STONE_CN: ItemEffectDef = {
  kind: "megaCN",
  label: "メガシンカ",
  desc: "シャンデラに使うと、メガシャンデラにメガシンカする。",
  cpuName: "シャンデラナイト",
  cpuEpithet: "紫の球に黒と白とベージュの波模様のメガストーン",
};

export const MEGA_STONE_GG: ItemEffectDef = {
  kind: "megaGG",
  label: "メガシンカ",
  desc: "ゴルーグに使うと、メガゴルーグにメガシンカする。",
  cpuName: "ゴルーグナイト",
  cpuEpithet: "水色の球に黄色と紫の波模様のメガストーン",
};

export const MEGA_STONE_BR: ItemEffectDef = {
  kind: "megaBR",
  label: "メガシンカ",
  desc: "ブリガロンに使うと、メガブリガロンにメガシンカする。",
  cpuName: "ブリガロナイト",
  cpuEpithet: "白の球に緑と赤と黄色の波模様のメガストーン",
};

export const MEGA_STONE_DP: ItemEffectDef = {
  kind: "megaDP",
  label: "メガシンカ",
  desc: "マフォクシーに使うと、メガマフォクシーにメガシンカする。",
  cpuName: "マフォクシナイト",
  cpuEpithet: "紫の球に赤とオレンジと黄色の炎模様のメガストーン",
};

export const MEGA_STONE_GR: ItemEffectDef = {
  kind: "megaGR",
  label: "メガシンカ",
  desc: "ゲッコウガに使うと、メガゲッコウガにメガシンカする。",
  cpuName: "ゲッコウガナイト",
  cpuEpithet: "青の球にピンクとクリームと黒の波模様のメガストーン",
};

export const MEGA_STONE_PY: ItemEffectDef = {
  kind: "megaPY",
  label: "メガシンカ",
  desc: "カエンジシに使うと、メガカエンジシにメガシンカする。",
  cpuName: "カエンジシナイト",
  cpuEpithet: "赤の球に黄色と青の波模様のメガストーン",
};

export const MEGA_STONE_DG: ItemEffectDef = {
  kind: "megaDG",
  label: "メガシンカ",
  desc: "ドラミドロに使うと、メガドラミドロにメガシンカする。",
  cpuName: "ドラミドナイト",
  cpuEpithet: "紫の球にピンクと茶色と緑の波模様のメガストーン",
};

export const MEGA_STONE_ZG: ItemEffectDef = {
  kind: "megaZG",
  label: "メガシンカ",
  desc: "パーフェクトフォルムのジガルデに使うと、メガジガルデにメガシンカする。",
  cpuName: "ジガルデナイト",
  cpuEpithet: "黒の球に緑と赤と青の波模様のメガストーン",
};

export const MEGA_STONE_DC: ItemEffectDef = {
  kind: "megaDC",
  label: "メガシンカ",
  desc: "ディアンシーに使うと、メガディアンシーにメガシンカする。",
  cpuName: "ディアンシナイト",
  cpuEpithet: "白の球にピンクと黄色の波模様のメガストーン",
};

// フェニックスの尾: a fixed item — revives one fallen
// ally at 50% HP (the catalog's 蘇生 effect, under its
// own name and art).
export const PHOENIX_DOWN: ItemEffectDef = {
  kind: "revive",
  label: "蘇生",
  desc: "倒れた味方1体をHP50%で生き返らせる。",
  cpuName: "フェニックスの尾",
  cpuEpithet: "不死鳥の尾羽",
};

export const MEGA_STONE_KB: ItemEffectDef = {
  kind: "megaKB",
  label: "メガシンカ",
  desc: "ケケンカニに使うと、メガケケンカニにメガシンカする。",
  cpuName: "ケケンカニナイト",
  cpuEpithet: "白の球に水色と黄色と黒の波模様のメガストーン",
};

export const MEGA_STONE_GS: ItemEffectDef = {
  kind: "megaGS",
  label: "メガシンカ",
  desc: "グソクムシャに使うと、メガグソクムシャにメガシンカする。",
  cpuName: "グソクムシャナイト",
  cpuEpithet: "グレーの球に紫と黒とクリームの波模様のメガストーン",
};

export const MEGA_STONE_DR: ItemEffectDef = {
  kind: "megaDR",
  label: "メガシンカ",
  desc: "ジジーロンに使うと、メガジジーロンにメガシンカする。",
  cpuName: "ジジーロナイト",
  cpuEpithet: "グレーの球に緑と白と黒の波模様のメガストーン",
};

export const MEGA_STONE_MA: ItemEffectDef = {
  kind: "megaMA",
  label: "メガシンカ",
  desc: "マギアナに使うと、メガマギアナにメガシンカする。",
  cpuName: "マギアナイト",
  cpuEpithet: "赤茶の球にピンクと白の波模様のメガストーン",
};

export const MEGA_STONE_ZR: ItemEffectDef = {
  kind: "megaZR",
  label: "メガシンカ",
  desc: "ゼラオラに使うと、メガゼラオラにメガシンカする。",
  cpuName: "ゼラオラナイト",
  cpuEpithet: "黒の球に黄色と水色の波模様のメガストーン",
};

export const MEGA_STONE_FL: ItemEffectDef = {
  kind: "megaFL",
  label: "メガシンカ",
  desc: "タイレーツに使うと、メガタイレーツにメガシンカする。",
  cpuName: "タイレーツナイト",
  cpuEpithet: "黄色の球に赤と青と黒の波模様のメガストーン",
};

export const MEGA_STONE_SV: ItemEffectDef = {
  kind: "megaSV",
  label: "メガシンカ",
  desc: "スコヴィランに使うと、メガスコヴィランにメガシンカする。",
  cpuName: "スコヴィラナイト",
  cpuEpithet: "緑の球に赤と黒の波模様のメガストーン",
};

export const MEGA_STONE_GM: ItemEffectDef = {
  kind: "megaGM",
  label: "メガシンカ",
  desc: "キラフロルに使うと、メガキラフロルにメガシンカする。",
  cpuName: "キラフロルナイト",
  cpuEpithet: "青の球に水色と紺の波模様のメガストーン",
};

export const MEGA_STONE_TG: ItemEffectDef = {
  kind: "megaTG",
  label: "メガシンカ",
  desc: "シャリタツに使うと、メガシャリタツにメガシンカする。",
  cpuName: "シャリタツナイト",
  cpuEpithet: "緑の球にピンクと黄色の炎模様のメガストーン",
};

export const MEGA_STONE_BX: ItemEffectDef = {
  kind: "megaBX",
  label: "メガシンカ",
  desc: "セグレイブに使うと、メガセグレイブにメガシンカする。",
  cpuName: "セグレイブナイト",
  cpuEpithet: "水色の球に紫と赤と紺の波模様のメガストーン",
};

export const MEGA_STONE_GA: ItemEffectDef = {
  kind: "megaGA",
  label: "メガシンカ",
  desc: "オニゴーリに使うと、メガオニゴーリにメガシンカする。",
  cpuName: "オニゴーリナイト",
  cpuEpithet: "薄紫の球に水色と黒の波模様のメガストーン",
};

export const MEGA_STONE_HW: ItemEffectDef = {
  kind: "megaHW",
  label: "メガシンカ",
  desc: "ルチャブルに使うと、メガルチャブルにメガシンカする。",
  cpuName: "ルチャブルナイト",
  cpuEpithet: "赤い球に緑と黄色と黒の波模様のメガストーン",
};

export const MEGA_STONE_BC: ItemEffectDef = {
  kind: "megaBC",
  label: "メガシンカ",
  desc: "ガメノデスに使うと、メガガメノデスにメガシンカする。",
  cpuName: "ガメノデスナイト",
  cpuEpithet: "黒い球にオレンジと白の波模様のメガストーン",
};

export const MEGA_STONE_NK: ItemEffectDef = {
  kind: "megaNK",
  label: "メガシンカ",
  desc: "ニャオニクスに使うと、メガニャオニクスにメガシンカする。",
  cpuName: "ニャオニクスナイト",
  cpuEpithet: "青い球に黄色と白の波模様のメガストーン",
};

export const MEGA_STONE_FT: ItemEffectDef = {
  kind: "megaFT",
  label: "メガシンカ",
  desc: "AZのフラエッテに使うと、メガフラエッテにメガシンカする。",
  cpuName: "フラエッテナイト",
  cpuEpithet: "黒い球にピンクと青と白の波模様のメガストーン",
};

export const MEGA_STONE_ML: ItemEffectDef = {
  kind: "megaML",
  label: "メガシンカ",
  desc: "カラマネロに使うと、メガカラマネロにメガシンカする。",
  cpuName: "カラマネナイト",
  cpuEpithet: "薄紫の球にピンクと水色と黄色の波模様のメガストーン",
};

export const MEGA_STONE_KH: ItemEffectDef = {
  kind: "megaKH",
  label: "メガシンカ",
  desc: "ガルーラに使うと、メガガルーラにメガシンカする。",
  cpuName: "ガルーラナイト",
  cpuEpithet: "黄色の球に紫とグレーの波模様のメガストーン",
};

export const MEGA_STONE_YD: ItemEffectDef = {
  kind: "megaYD",
  label: "メガシンカ",
  desc: "ヤドランに使うと、メガヤドランにメガシンカする。",
  cpuName: "ヤドランナイト",
  cpuEpithet: "薄緑の球にピンクと黄色の波模様のメガストーン",
};

export const DAI_KINOKO: ItemEffectDef = {
  kind: "daiKinoko",
  label: "ムゲンダイマックス",
  desc: "対応するポケモンに使うと、キョダイマックス（ムゲンダイナはムゲンダイマックス）に変身する。",
  cpuName: "ダイキノコ",
  cpuEpithet: "ダイマックスのキノコ",
};

export const LEGEND_PLATE: ItemEffectDef = {
  kind: "legendPlate",
  label: "万能の抜群",
  desc: "アルセウスに使うと、その攻撃はタイプに関係なく必ず効果ばつぐんになる。代わりにぼうぎょが下がって受けるダメージが2倍になる。",
  cpuName: "レジェンドプレート",
  cpuEpithet: "星の刻印の石板",
};

export const EVIOLITE: ItemEffectDef = {
  kind: "eviolite",
  label: "ダメージ30%軽減",
  desc: "まだ進化できるポケモンに使うと、そのポケモンがぼうぎょが上がって受けるダメージが30%少なくなる。メガシンカしかできないポケモンには使えない。",
  cpuName: "しんかのきせき",
  cpuEpithet: "進化の雫石",
};

export const FOCUS_SASH: ItemEffectDef = {
  kind: "focusSash",
  label: "HP1で耐える",
  desc: "選んだモンスターに使うと、そのモンスターは1度だけ、倒れるほどのダメージを受けてもHP1で耐える。",
  cpuName: "きあいのタスキ",
  cpuEpithet: "気合の赤帯",
};

// いでんしのくさび (DNA Splicers): the key item of
// キュレム's fusion — a fixed item like the mega stones,
// never a hashed catalog effect. Used on キュレム in
// battle, it fuses him with a standing ゼクロム or
// レシラム on the same side.
export const DNA_SPLICERS: ItemEffectDef = {
  kind: "dna",
  label: "合体",
  desc: "ゼクロムかレシラムが味方で生存している状態でキュレムに使うと、2枚が合体してブラックキュレム／ホワイトキュレムになる。",
  cpuName: "いでんしのくさび",
  cpuEpithet: "合体の鍵",
};

// 進化の秘宝 (player spec 2026-12-18): ピサロに使うと
// デスピサロ、エビルプリーストに使うと究極エビル
// プリーストに進化する固定アイテム。旧表記
// 「進化の秘法」も当たる。HPは変身前の残りを引き継ぐ
// (battle.tsx applyItemEffect)。
export const SHINKA_NO_HIHOU: ItemEffectDef = {
  kind: "shinkaNoHihou",
  label: "進化",
  desc: "ピサロに使うとデスピサロ、エビルプリーストに使うと究極エビルプリーストに進化する。HPは変身前の残りを引き継ぐ。",
  cpuName: "進化の秘宝",
  cpuEpithet: "進化を促す秘宝",
};


// プリキュア変身アイテム (2026-12-19): 対応するプリキュアに
// 使うと変身フォームになる。HPは変身前の残りを引き継ぐ。
export const PRECURE_RAINBOW: ItemEffectDef = { kind: "precureRainbow", label: "変身", desc: "キュアブラックに使うとスーパーキュアブラック、キュアホワイトに使うとスーパーキュアホワイトに変身する。HPは変身前の残りを引き継ぐ。", cpuName: "プリキュア・レインボージュエル", cpuEpithet: "虹の宝石" };
export const PRECURE_PERFUME: ItemEffectDef = { kind: "precurePerfume", label: "変身", desc: "キュアブロッサムに使うとスーパーシルエットに変身する。HPは変身前の残りを引き継ぐ。", cpuName: "ハートキャッチパフューム", cpuEpithet: "心の香水" };
export const PRECURE_PAD: ItemEffectDef = { kind: "precurePad", label: "変身", desc: "キュアハートに使うとパルテノンモードに変身する。HPは変身前の残りを引き継ぐ。", cpuName: "マジカルラブリーパッド", cpuEpithet: "愛のパッド" };
export const PRECURE_PRINCESS: ItemEffectDef = { kind: "precurePrincess", label: "変身", desc: "キュアフローラに使うとグランプリンセスに変身する。HPは変身前の残りを引き継ぐ。", cpuName: "プリンセスパフューム", cpuEpithet: "姫の香水" };

// Pokémon that can still evolve (mega evolution does not
// count): the only legal targets for しんかのきせき.
export const EVIOLITE_SPECIES: ReadonlySet<string> = new Set(
  (
    "bulbasaur ivysaur charmander charmeleon squirtle wartortle caterpie metapod weedle kakuna pidgey pidgeotto rattata spearow ekans pikachu sandshrew nidoranf nidoranm clefairy vulpix jigglypuff zubat oddish gloom paras venonat diglett meowth psyduck mankey growlithe poliwag poliwhirl abra kadabra machop machoke bellsprout weepinbell tentacool geodude graveler ponyta slowpoke magnemite doduo seel grimer shellder gastly haunter drowzee krabby voltorb exeggcute cubone koffing rhyhorn chansey tangela horsea goldeen staryu magikarp eevee porygon omanyte kabuto dratini dragonair pichu cleffa igglybuff togepi tyrogue smoochum elekid magby azurill wynaut budew chingling bonsly mimejr happiny munchlax riolu mantyke asandshrew adiglett ameowth ageodude agraveler agrimer " +
    "chikorita bayleef cyndaquil quilava totodile croconaw sentret hoothoot ledyba spinarak chinchou marill hoppip skiploom aipom sunkern yanma wooper murkrow misdreavus pineco gligar snubbull qwilfish teddiursa slugma swinub remoraid phanpy porygon2 stantler larvitar pupitar " +
    "treecko grovyle torchic combusken mudkip marshtomp poochyena zigzagoon wurmple silcoon cascoon lotad lombre seedot nuzleaf taillow ralts kirlia surskit shroomish slakoth vigoroth nincada whismur loudred makuhita nosepass skitty aron lairon meditite electrike gulpin carvanha wailmer numel spoink trapinch vibrava cacnea swablu barboach corphish baltoy feebas shuppet duskull snorunt spheal sealeo clamperl bagon shelgon beldum metang " +
    "turtwig grotle chimchar monferno piplup prinplup starly staravia bidoof kricketot shinx luxio cranidos shieldon burmy buizel cherubi shellos drifloon buneary glameow stunky bronzor gible gabite hippopotas skorupi croagunk finneon snover " +
    "snivy servine tepig pignite oshawott dewott patrat lillipup herdier purrloin munna pidove tranquill blitzle roggenrola boldore woobat drillbur tympole palpitoad sewaddle swadloon venipede whirlipede cottonee petilil sandile krokorok darumaka dwebble scraggy yamask tirtouga archen trubbish zorua minccino gothita gothorita solosis duosion ducklett vanillite vanillish deerling karrablast foongus frillish joltik ferroseed klink klang tynamo elgyem litwick lampent axew fraxure cubchoo shelmet mienfoo pawniard rufflet vullaby deino zweilous larvesta bisharp dunsparce " +
    "chespin quilladin fennekin braixen froakie frogadier bunnelby fletchling fletchinder scatterbug spewpa litleo flabebe floette skiddo pancham espurr inkay binacle skrelp clauncher helioptile tyrunt amaura goomy sliggoo phantump pumpkaboo bergmite noibat " +
    "rowlet dartrix popplio brionne pikipek trumbeak yungoos grubbin charjabug crabrawler cutiefly rockruff mareanie mudbray dewpider fomantis morelull salandit stufful bounsweet steenee wimpod sandygast jangmoo hakamoo " +
    "grookey thwackey scorbunny raboot sobble drizzile rookidee corvisquire blipbug dottler nickit gossifleur wooloo chewtle yamper applin rolycoly carkol arrokuda toxel milcery sinistea hatenna hattrem impidimp morgrem sizzlipede snom cufant dreepy drakloak " +
    "sprigatito floragato fuecoco crocalor quaxly quaxwell lechonk tarountula nymble pawmi pawmo fidough smoliv dolliv rellor flittle tinkatink tinkatuff wiglett toedscool tadbulb maschiff nacli naclstack shroodle bramblin capsakid varoom cetoddle frigibax arctibax gimmighoul poltchageist"
  ).split(" "),
);

export function isEvioliteTarget(species: string | undefined): boolean {
  return species != null && EVIOLITE_SPECIES.has(species);
}

// The effect an item card carries, fixed by its name.
export function itemEffectFor(cardName: string): ItemEffectDef {
  if (cardName.includes("フェニックスの尾")) return PHOENIX_DOWN;
  if (cardName.includes("リザードナイトX") || cardName.includes("リザードナイトＸ")) return MEGA_STONE_X;
  if (cardName.includes("リザードナイトY") || cardName.includes("リザードナイトＹ")) return MEGA_STONE_Y;
  if (cardName.includes("カメックスナイト")) return MEGA_STONE_B;
  if (cardName.includes("フシギバナイト")) return MEGA_STONE_V;
  if (cardName.includes("タブンネナイト")) return MEGA_STONE_A;
  if (cardName.includes("スピアナイト")) return MEGA_STONE_S;
  if (cardName.includes("ピジョットナイト")) return MEGA_STONE_P;
  if (cardName.includes("ライチュウナイトX") || cardName.includes("ライチュウナイトＸ")) return MEGA_STONE_RX;
  if (cardName.includes("ライチュウナイトY") || cardName.includes("ライチュウナイトＹ")) return MEGA_STONE_RY;
  if (cardName.includes("ピクシナイト")) return MEGA_STONE_C;
  if (cardName.includes("ウツボットナイト")) return MEGA_STONE_VB;
  if (cardName.includes("フーディナイト")) return MEGA_STONE_AK;
  if (cardName.includes("ゲンガナイト")) return MEGA_STONE_G;
  if (cardName.includes("スターミナイト")) return MEGA_STONE_ST;
  if (cardName.includes("ギャラドスナイト")) return MEGA_STONE_GY;
  if (cardName.includes("プテラナイト")) return MEGA_STONE_AE;
  if (cardName.includes("ミュウツナイトX") || cardName.includes("ミュウツナイトＸ")) return MEGA_STONE_MX;
  if (cardName.includes("ミュウツナイトY") || cardName.includes("ミュウツナイトＹ")) return MEGA_STONE_MY;
  if (cardName.includes("カイロスナイト")) return MEGA_STONE_PN;
  if (cardName.includes("メガニウムナイト")) return MEGA_STONE_MG;
  if (cardName.includes("オーダイルナイト")) return MEGA_STONE_FR;
  if (cardName.includes("デンリュウナイト")) return MEGA_STONE_AM;
  if (cardName.includes("ハガネールナイト")) return MEGA_STONE_SX;
  if (cardName.includes("ハッサムナイト")) return MEGA_STONE_SZ;
  if (cardName.includes("ヘラクロスナイト")) return MEGA_STONE_HR;
  if (cardName.includes("エアームドナイト")) return MEGA_STONE_SK;
  if (cardName.includes("ヘルガナイト")) return MEGA_STONE_HG;
  if (cardName.includes("バンギラスナイト")) return MEGA_STONE_TT;
  if (cardName.includes("ジュカインナイト")) return MEGA_STONE_SP;
  if (cardName.includes("バシャーモナイト")) return MEGA_STONE_BZ;
  if (cardName.includes("ラグラージナイト")) return MEGA_STONE_SW;
  if (cardName.includes("サーナイトナイト")) return MEGA_STONE_GN;
  if (cardName.includes("ヤミラミナイト")) return MEGA_STONE_SB;
  if (cardName.includes("クチートナイト")) return MEGA_STONE_MW;
  if (cardName.includes("ボスゴドラナイト")) return MEGA_STONE_AG;
  if (cardName.includes("チャーレムナイト")) return MEGA_STONE_MD;
  if (cardName.includes("ライボルトナイト")) return MEGA_STONE_MN;
  if (cardName.includes("サメハダナイト")) return MEGA_STONE_SH;
  if (cardName.includes("バクーダナイト")) return MEGA_STONE_CM;
  if (cardName.includes("チルタリスナイト")) return MEGA_STONE_AL;
  if (cardName.includes("ジュペッタナイト")) return MEGA_STONE_BN;
  if (cardName.includes("チリーンナイト")) return MEGA_STONE_CH;
  if (cardName.includes("アブソルナイトZ")) return MEGA_STONE_ABZ;
  if (cardName.includes("アブソルナイト")) return MEGA_STONE_AB;
  if (cardName.includes("ボーマンダナイト")) return MEGA_STONE_SM;
  if (cardName.includes("メタグロスナイト")) return MEGA_STONE_MT;
  if (cardName.includes("ラティアスナイト")) return MEGA_STONE_LA;
  if (cardName.includes("ラティオスナイト")) return MEGA_STONE_LO;
  if (cardName.includes("いんせき")) return METEORITE;
  if (cardName.includes("ムクホークナイト")) return MEGA_STONE_SR;
  if (cardName.includes("ミミロップナイト")) return MEGA_STONE_LP;
  if (cardName.includes("カイリュナイト")) return MEGA_STONE_DN;
  if (cardName.includes("ヒードラナイト")) return MEGA_STONE_HT;
  if (cardName.includes("べにいろのたま")) return BENIIRO_NO_TAMA;
  if (cardName.includes("あいいろのたま")) return AIIIRO_NO_TAMA;
  if (cardName.includes("みどりのめん")) return MIDORI_NO_MEN; // nda-ogerpon-masks-v1
  if (cardName.includes("いどのめん")) return IDO_NO_MEN;
  if (cardName.includes("かまどのめん")) return KAMADO_NO_MEN;
  if (cardName.includes("いしずえのめん")) return ISHIZUE_NO_MEN;
  if (cardName.includes("エンペラーチップ")) return EMPEROR_CHIP; // nda-all-20261219c
  if (cardName.includes("ガブリアスナイトZ")) return MEGA_STONE_GCZ;
  if (cardName.includes("ガブリアスナイト")) return MEGA_STONE_GC;
  if (cardName.includes("ルカリオナイトZ")) return MEGA_STONE_LCZ;
  if (cardName.includes("ルカリオナイト")) return MEGA_STONE_LC;
  if (cardName.includes("ユキノオナイト")) return MEGA_STONE_YN;
  if (cardName.includes("エルレイドナイト")) return MEGA_STONE_GL;
  if (cardName.includes("ユキメノコナイト")) return MEGA_STONE_YK;
  if (cardName.includes("エンブオナイト")) return MEGA_STONE_EB;
  if (cardName.includes("ダークライナイト")) return MEGA_STONE_DK;
  if (cardName.includes("ドリュウズナイト")) return MEGA_STONE_EX;
  if (cardName.includes("ペンドラナイト")) return MEGA_STONE_SC;
  if (cardName.includes("ズルズキンナイト")) return MEGA_STONE_ZK;
  if (cardName.includes("シビルドナイト")) return MEGA_STONE_EL;
  if (cardName.includes("シャンデラナイト")) return MEGA_STONE_CN;
  if (cardName.includes("ゴルーグナイト")) return MEGA_STONE_GG;
  if (cardName.includes("ブリガロナイト")) return MEGA_STONE_BR;
  if (cardName.includes("マフォクシナイト")) return MEGA_STONE_DP;
  if (cardName.includes("ゲッコウガナイト")) return MEGA_STONE_GR;
  if (cardName.includes("カエンジシナイト")) return MEGA_STONE_PY;
  if (cardName.includes("ドラミドナイト")) return MEGA_STONE_DG;
  if (cardName.includes("ジガルデナイト")) return MEGA_STONE_ZG;
  if (cardName.includes("ディアンシナイト")) return MEGA_STONE_DC;
  if (cardName.includes("ケケンカニナイト")) return MEGA_STONE_KB;
  if (cardName.includes("グソクムシャナイト")) return MEGA_STONE_GS;
  if (cardName.includes("ジジーロナイト")) return MEGA_STONE_DR;
  if (cardName.includes("マギアナイト")) return MEGA_STONE_MA;
  if (cardName.includes("ゼラオラナイト")) return MEGA_STONE_ZR;
  if (cardName.includes("タイレーツナイト")) return MEGA_STONE_FL;
  if (cardName.includes("スコヴィラナイト")) return MEGA_STONE_SV;
  if (cardName.includes("キラフロルナイト")) return MEGA_STONE_GM;
  if (cardName.includes("シャリタツナイト")) return MEGA_STONE_TG;
  if (cardName.includes("セグレイブナイト")) return MEGA_STONE_BX;
  if (cardName.includes("オニゴーリナイト")) return MEGA_STONE_GA;
  if (cardName.includes("ルチャブルナイト")) return MEGA_STONE_HW;
  if (cardName.includes("ガメノデスナイト")) return MEGA_STONE_BC;
  if (cardName.includes("ニャオニクスナイト")) return MEGA_STONE_NK;
  if (cardName.includes("フラエッテナイト")) return MEGA_STONE_FT;
  if (cardName.includes("カラマネナイト")) return MEGA_STONE_ML;
  if (cardName.includes("ガルーラナイト")) return MEGA_STONE_KH;
  if (cardName.includes("ヤドランナイト")) return MEGA_STONE_YD;
  if (cardName.includes("ダイキノコ")) return DAI_KINOKO;
  if (cardName.includes("レジェンドプレート")) return LEGEND_PLATE;
  if (cardName.includes("いでんしのくさび")) return DNA_SPLICERS;
  if (cardName.includes("進化の秘宝") || cardName.includes("進化の秘法")) return SHINKA_NO_HIHOU;
  if (cardName.includes("レインボージュエル")) return PRECURE_RAINBOW;
  if (cardName.includes("ハートキャッチパフューム")) return PRECURE_PERFUME;
  if (cardName.includes("マジカルラブリーパッド")) return PRECURE_PAD;
  if (cardName.includes("プリンセスパフューム")) return PRECURE_PRINCESS;
  if (cardName.includes("しんかのきせき")) return EVIOLITE;
  if (cardName.includes("きあいのタスキ")) return FOCUS_SASH;
  // nda-item-name-effects-v1: generated items get the
  // effect their name means, never a random catalog pick.
  return genItemEffectFor(cardName);
}

// ---- メガシンカ (mega evolution) ----
// Every mega form's species id, kept in one set so the card
// face's メガシンカの印 (mega mark) and any other mega-only
// treatment cover ALL mega forms — the mark used to be gated
// on a hand-written list of 26 species and silently missed
// the other 63 forms.
export const MEGA_FORM_SPECIES: ReadonlySet<string> = new Set([
  "megaabomasnow", "megaabsol", "megaabsolz", "megaaerodactyl", "megaaggron",
  "megaalakazam", "megaaltaria", "megaampharos", "megaaudino", "megabanette",
  "megabarbaracle", "megabaxcalibur", "megabeedrill", "megablastoise", "megablaziken",
  "megacamerupt", "megachandelure", "megacharizardx", "megacharizardy", "megachesnaught",
  "megachimecho", "megaclefable", "megacrabrawler", "megadarkrai", "megadelphox",
  "megadiancie", "megadragalge", "megadrampa", "megaeelektross", "megaemboar",
  "megaexcadrill", "megafalinks", "megaferaligatr", "megafloette", "megafroslass",
  "megagallade", "megagarchomp", "megagarchompz", "megagardevoir", "megagengar",
  "megaglalie", "megaglimmora", "megagolisopod", "megagolurk", "megagreninja",
  "megagyarados", "megahawlucha", "megaheracross", "megahoundoom", "megalatias",
  "megalatios", "megalopunny", "megadragonite", "megaheatran", "megalucario", "megalucarioz", "megamagearna",
  "megamalamar", "megamanectric", "megamawile", "megamedicham", "megameganium",
  "megameowstic", "megametagross", "megamewtwox", "megamewtwoy", "megapidgeot",
  "megapinsir", "megapyroar", "megaraichux", "megaraichuy", "megarayquaza",
  "megasableye", "megasalamence", "megasceptile", "megascizor", "megascolipede",
  "megascovillain", "megascrafty", "megasharpedo", "megaskarmory", "megastaraptor",
  "megastarmie", "megasteelix", "megaswampert", "megatatsugiri", "megatyranitar",
  "megavenusaur", "megavictreebel", "megazeraora", "megazygarde", "megakangaskhan",
  "megaslowbro",
]);

// ニャース（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SR】 item ダイキノコ transforms
// ニャース once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. ばけねこポケモン, ノーン・ラブリー,
// こうげき34, すばやさ42. Ability ものひろい:
// round end, 30% heals 5% max HP. キョダイコバン
// （遠・単・ノーン, 230, こうげき-1 30%);
// ダイアタック（近・全体・ノーン, 120, CT1, 興奮30%).
// Art embedded-art/meowth-gigantamax-art.webp.
export function meowthGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ニャース（キョダイマックス）",
    epithet: "ばけねこポケモン",
    elementId: "normal",
    subElementId: "lovely",
    hp: 1210,
    atk: 34,
    spd: 42,
    skill1Name: "キョダイコバン",
    skill1Power: 230,
    skill1Desc: "巨大な小判を遠距離から相手1体へ投げつける。命中した相手のこうげきを30%の確率で1段階低下させる。",
    skill1Element: "normal",
    skill2Name: "ダイアタック",
    skill2Power: 120,
    skill2Desc: "伸びた体で近距離の敵全体へ体当たりする。命中した相手を30%の確率で興奮状態にする。使った後は1ターン使えない。",
    skill2Element: "normal",
    abilityName: "ものひろい",
    abilityDesc: "ターン終了時、30%の確率で最大HPの5%回復する。",
    appearance: { ...f.appearance, species: "meowth-gigantamax" },
  };
}

// ゲンガー（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// ゲンガー once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. シャドーポケモン, ホラー・クリーピー,
// こうげき44, すばやさ46. Ability のろわれボディ:
// when hit, 20% seals the attacker. キョダイゲンエイ
// （遠・単・ホラー, 270, 恐怖30%); ダイホロウ
// （遠・全体・ホラー, 140, CT2, こうげき-1 30%).
// Art embedded-art/gengar-gigantamax-art.webp.
export function gengarGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ゲンガー（キョダイマックス）",
    epithet: "シャドーポケモン",
    elementId: "horror",
    subElementId: "creepy",
    hp: 1280,
    atk: 44,
    spd: 46,
    skill1Name: "キョダイゲンエイ",
    skill1Power: 270,
    skill1Desc: "巨大な口から幻影を遠距離から相手1体へ放つ。命中した相手に30%の確率で恐怖状態にする。",
    skill1Element: "horror",
    skill2Name: "ダイホロウ",
    skill2Power: 140,
    skill2Desc: "闇の波動を遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "horror",
    abilityName: "のろわれボディ",
    abilityDesc: "攻撃を受けた時、20%の確率で攻撃した相手を封印状態にする。",
    appearance: { ...f.appearance, species: "gengar-gigantamax" },
  };
}

// ラプラス（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// ラプラス once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. のりものポケモン, ウォータ・アイス,
// こうげき38, すばやさ30. Ability ちょすい:
// ウォータ hits absorbed, heal 10% max HP.
// キョダイセンリツ（遠・単・ウォータ, 250, 場を
// 3ターン天界）; ダイアイス（遠・全体・アイス,
// 140, CT2, 凍結30%).
// Art embedded-art/lapras-gigantamax-art.webp.
export function laprasGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ラプラス（キョダイマックス）",
    epithet: "のりものポケモン",
    elementId: "water",
    subElementId: "ice",
    hp: 1400,
    atk: 38,
    spd: 30,
    skill1Name: "キョダイセンリツ",
    skill1Power: 250,
    skill1Desc: "美しい旋律と水流を遠距離から相手1体へ放つ。3ターンの間、場を天界にする。",
    skill1Element: "water",
    skill2Name: "ダイアイス",
    skill2Power: 140,
    skill2Desc: "巨大な氷塊を遠距離から敵全体へ落とす。命中した相手に30%の確率で凍結状態にする。使った後は2ターン使えない。",
    skill2Element: "ice",
    abilityName: "ちょすい",
    abilityDesc: "ウォータの攻撃を無効化し、最大HPの10%回復する。",
    appearance: { ...f.appearance, species: "lapras-gigantamax" },
  };
}

// イーブイ（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SR】 item ダイキノコ transforms
// イーブイ once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. しんかポケモン, ノーン・ラブリー,
// こうげき35, すばやさ40. Ability てきおうりょく:
// own-type skills +15%. キョダイホーヨー
// （近・単・ラブリー, 240, 興奮30%); ダイアタック
// （近・全体・ノーン, 120, CT1, すばやさ-1 30%).
// Art embedded-art/eevee-gigantamax-art.webp.
export function eeveeGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "イーブイ（キョダイマックス）",
    epithet: "しんかポケモン",
    elementId: "normal",
    subElementId: "lovely",
    hp: 1240,
    atk: 35,
    spd: 40,
    skill1Name: "キョダイホーヨー",
    skill1Power: 240,
    skill1Desc: "もふもふの毛で近距離の相手1体を包み込む。命中した相手に30%の確率で興奮状態にする。",
    skill1Element: "lovely",
    skill2Name: "ダイアタック",
    skill2Power: 120,
    skill2Desc: "巨大な体で近距離の敵全体へ体当たりする。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    skill2Element: "normal",
    abilityName: "てきおうりょく",
    abilityDesc: "自身と同じ属性のわざの与ダメが15%アップする。",
    appearance: { ...f.appearance, species: "eevee-gigantamax" },
  };
}

// カビゴン（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// カビゴン once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. いねむりポケモン, ノーン・リーフ,
// こうげき42, すばやさ18. Ability あついしぼう:
// ファイア・アイスぼうぎょが上がって受けるダメージ30%減.
// キョダイサイセイ（近・単・リーフ, 260, 命中時
// 最大HP10%回復）; ダイアタック（近・全体・ノーン,
// 140, CT2, ねむけ30%).
// Art embedded-art/snorlax-gigantamax-art.webp.
export function snorlaxGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "カビゴン（キョダイマックス）",
    epithet: "いねむりポケモン",
    elementId: "normal",
    subElementId: "leaf",
    hp: 1400,
    atk: 42,
    spd: 18,
    skill1Name: "キョダイサイセイ",
    skill1Power: 260,
    skill1Desc: "背中の大木の力で近距離の相手1体を攻撃する。命中した時、最大HPの10%回復する。",
    skill1Element: "leaf",
    skill2Name: "ダイアタック",
    skill2Power: 140,
    skill2Desc: "巨大な体で近距離の敵全体へ体当たりする。命中した相手に30%の確率でねむけ状態にする。使った後は2ターン使えない。",
    skill2Element: "normal",
    abilityName: "あついしぼう",
    abilityDesc: "ファイア・アイスの攻撃のぼうぎょが上がって受けるダメージが30%減る。",
    appearance: { ...f.appearance, species: "snorlax-gigantamax" },
  };
}

// ダストダス（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SR】 item ダイキノコ transforms
// ダストダス once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. ゴミすてポケモン, クリーピー・グラウンド,
// こうげき38, すばやさ32. Ability くだけるよろい:
// when hit, すばやさ+1段階, damage taken +3%
// cumulative. キョダイシュウキ（遠・単・クリーピー,
// 250, 毒30%); ダイアシッド（遠・全体・クリーピー,
// 130, CT2, こうげき-1 30%).
// Art embedded-art/garbodor-gigantamax-art.webp.
export function garbodorGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ダストダス（キョダイマックス）",
    epithet: "ゴミすてポケモン",
    elementId: "creepy",
    subElementId: "earth",
    hp: 1330,
    atk: 38,
    spd: 32,
    skill1Name: "キョダイシュウキ",
    skill1Power: 250,
    skill1Desc: "悪臭を遠距離から相手1体へ放つ。命中した相手に30%の確率で毒状態にする。",
    skill1Element: "creepy",
    skill2Name: "ダイアシッド",
    skill2Power: 130,
    skill2Desc: "酸の雨を遠距離から敵全体へ降らせる。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "creepy",
    abilityName: "くだけるよろい",
    abilityDesc: "攻撃を受けるたび、すばやさが1段階上昇し、ぼうぎょが下がって受けるダメージが3%ずつ増えていく。",
    appearance: { ...f.appearance, species: "garbodor-gigantamax" },
  };
}

// メルメタル（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// メルメタル once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. ナットポケモン, メタル, こうげき45,
// すばやさ22. Ability てつのこぶし: close-range
// skills +15%. キョダイユウゲキ（近・単・メタル,
// 270, すくみ20%); ダイスチール（近・全体・メタル,
// 140, CT2, こうげき-1 30%).
// Art embedded-art/melmetal-gigantamax-art.webp.
export function melmetalGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "メルメタル（キョダイマックス）",
    epithet: "ナットポケモン",
    elementId: "metal",
    subElementId: null,
    hp: 1220,
    atk: 45,
    spd: 22,
    skill1Name: "キョダイユウゲキ",
    skill1Power: 270,
    skill1Desc: "巨大な拳で近距離の相手1体を叩きつける。命中した相手に20%の確率ですくみ状態にする。",
    skill1Element: "metal",
    skill2Name: "ダイスチール",
    skill2Power: 140,
    skill2Desc: "鋼の体で近距離の敵全体を薙ぎ払う。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "metal",
    abilityName: "てつのこぶし",
    abilityDesc: "近距離のわざの与ダメが15%アップする。",
    appearance: { ...f.appearance, species: "melmetal-gigantamax" },
  };
}

// ゴリランダー（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// ゴリランダー once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. ドラムポケモン, リーフ・バトル, こうげき43,
// すばやさ36. Ability グラスメイカー: round end,
// ally side heals 3% max HP. キョダイコランダ
// （遠・単・リーフ, 260, 拘束30%); ダイソウゲン
// （遠・全体・リーフ, 140, CT2, すばやさ-1 30%).
// Art embedded-art/rillaboom-gigantamax-art.webp.
export function rillaboomGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ゴリランダー（キョダイマックス）",
    epithet: "ドラムポケモン",
    elementId: "leaf",
    subElementId: "brave",
    hp: 1340,
    atk: 43,
    spd: 36,
    skill1Name: "キョダイコランダ",
    skill1Power: 260,
    skill1Desc: "ドラムの音波と根を遠距離から相手1体へ放つ。命中した相手に30%の確率で拘束状態にする。",
    skill1Element: "leaf",
    skill2Name: "ダイソウゲン",
    skill2Power: 140,
    skill2Desc: "草原の力を遠距離から敵全体へ放つ。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "leaf",
    abilityName: "グラスメイカー",
    abilityDesc: "ターン終了時、味方全体が最大HPの3%回復する。",
    appearance: { ...f.appearance, species: "rillaboom-gigantamax" },
  };
}

// エースバーン（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// エースバーン once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. ストライカーポケモン, ファイア・バトル,
// こうげき44, すばやさ48. Ability リベロ: on attack
// own element becomes the skill's, same-type +15%.
// キョダイカキュウ（遠・単・ファイア, 270,
// やけど30%); ダイバーン（遠・全体・ファイア, 140,
// CT2, こうげき-1 30%).
// Art embedded-art/cinderace-gigantamax-art.webp.
export function cinderaceGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "エースバーン（キョダイマックス）",
    epithet: "ストライカーポケモン",
    elementId: "flame",
    subElementId: "brave",
    hp: 1310,
    atk: 44,
    spd: 48,
    skill1Name: "キョダイカキュウ",
    skill1Power: 270,
    skill1Desc: "巨大な炎のボールを遠距離から相手1体へ蹴り込む。命中した相手に30%の確率でやけど状態にする。",
    skill1Element: "flame",
    skill2Name: "ダイバーン",
    skill2Power: 140,
    skill2Desc: "炎の波を遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "flame",
    abilityName: "リベロ",
    abilityDesc: "攻撃する時、自身の属性がそのわざの属性に変わる。同じ属性のわざの与ダメが15%アップする。",
    appearance: { ...f.appearance, species: "cinderace-gigantamax" },
  };
}

// インテレオン（キョダイマックス） (fixed form, player
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// インテレオン once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. シークレットエージェントポケモン,
// ウォータ・フェイカー, こうげき44, すばやさ50.
// Ability スナイパー: 30% critical. キョダイソゲキ
// （遠・単・ウォータ, 250, 能力上昇解除30%);
// ダイストリーム（遠・全体・ウォータ, 120, CT2,
// すばやさ-1 30%).
// Art embedded-art/inteleon-gigantamax-art.webp.
export function inteleonGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "インテレオン（キョダイマックス）",
    epithet: "シークレットエージェントポケモン",
    elementId: "water",
    subElementId: "faker",
    hp: 1290,
    atk: 44,
    spd: 50,
    skill1Name: "キョダイソゲキ",
    skill1Power: 250,
    skill1Desc: "水の弾丸を遠距離から相手1体へ撃ち抜く。命中した相手の能力上昇を30%の確率で解除する。",
    skill1Element: "water",
    skill2Name: "ダイストリーム",
    skill2Power: 120,
    skill2Desc: "水流を遠距離から敵全体へ放つ。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "water",
    abilityName: "スナイパー",
    abilityDesc: "クリティカル率が20%になる（基本5%込み）。",
    appearance: { ...f.appearance, species: "inteleon-gigantamax" },
  };
}

// アーマーガア（キョダイマックス） (fixed form, spec
// spec 2026-12-17): 【SSR】 item ダイキノコ transforms
// アーマーガア once per battle (battle.tsx
// applyItemEffect); remaining HP carries over, cannot
// revert. カラスポケモン, メタル・ウィンド, こうげき41,
// すばやさ36. Ability ミラーアーマー: 能力低下を跳ね返す.
// キョダイフウゲキ（遠・単・ウィンド, 260, 能力上昇解除);
// ダイジェット（遠・全体・ウィンド, 140, CT2,
// すばやさ-1 30%).
// Art embedded-art/corviknight-gigantamax-art.webp.
export function corviknightGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "アーマーガア（キョダイマックス）",
    epithet: "カラスポケモン",
    elementId: "metal",
    subElementId: "wind",
    hp: 1350,
    atk: 41,
    spd: 36,
    skill1Name: "キョダイフウゲキ",
    skill1Power: 260,
    skill1Desc: "巨大な翼から遠距離で相手1体へ暴風を放つ。命中した相手の能力上昇を解除する。",
    skill1Element: "wind",
    skill2Name: "ダイジェット",
    skill2Power: 140,
    skill2Desc: "旋風を遠距離から敵全体へ放つ。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "wind",
    abilityName: "ミラーアーマー",
    abilityDesc: "能力低下効果を相手に跳ね返す。",
    appearance: { ...f.appearance, species: "corviknight-gigantamax" },
  };
}

// イオルブ（キョダイマックス） (fixed form, player spec
// 2026-12-17): 【SR】 item ダイキノコ transforms イオルブ
// once per battle (battle.tsx applyItemEffect); remaining
// HP carries over, cannot revert. ななつぼしポケモン,
// サイコ・リーフ, こうげき37, すばやさ38. Ability
// テレパシー: 味方攻撃を受けない、サイコぼうぎょが上がって受けるダメージ30%減.
// キョダイテンドウ（遠・単・サイコ, 250, 幻30%);
// ダイサイコ（遠・全体・サイコ, 130, CT2, こうげき-1
// 30%).
// Art embedded-art/orbeetle-gigantamax-art.webp.
export function orbeetleGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "イオルブ（キョダイマックス）",
    epithet: "ななつぼしポケモン",
    elementId: "psycho",
    subElementId: "leaf",
    hp: 1270,
    atk: 37,
    spd: 38,
    skill1Name: "キョダイテンドウ",
    skill1Power: 250,
    skill1Desc: "巨大な円盤から遠距離で相手1体へ念力を放つ。命中した相手に30%の確率で幻状態にする。",
    skill1Element: "psycho",
    skill2Name: "ダイサイコ",
    skill2Power: 130,
    skill2Desc: "サイコエネルギーを遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "psycho",
    abilityName: "テレパシー",
    abilityDesc: "味方の攻撃を受けない。サイコの攻撃を受けた時、ぼうぎょが上がって受けるダメージを30%減らす。",
    appearance: { ...f.appearance, species: "orbeetle-gigantamax" },
  };
}

// カジリガメ（キョダイマックス） (fixed form, player spec 2026-12-17): SR,
// item ダイキノコ transforms カジリガメ once per battle
// (battle.tsx applyItemEffect); remaining HP carries
// over, cannot revert. かみつきポケモン, こうげき40, すばやさ28.
// Art embedded-art/drednaw-gigantamax-art.webp.
export function drednawGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "カジリガメ（キョダイマックス）",
    epithet: "かみつきポケモン",
    elementId: "water",
    subElementId: "earth",
    hp: 1340,
    atk: 40,
    spd: 28,
    skill1Name: "キョダイガンジン",
    skill1Power: 260,
    skill1Desc: "山のような甲羅で近距離から相手1体を押し潰す。命中した相手に25%の確率ですくみ状態にする。",
    skill1Element: "earth",
    skill2Name: "ダイロック",
    skill2Power: 130,
    skill2Desc: "岩を遠距離から敵全体へ降らせる。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "earth",
    abilityName: "がんじょう",
    abilityDesc: "HPが満タンの時に倒される攻撃を受けた場合、1試合に1回、HP1で耐える。",
    appearance: { ...f.appearance, species: "drednaw-gigantamax" },
  };
}

// セキタンザン（キョダイマックス） (fixed form, player spec 2026-12-17): SR,
// item ダイキノコ transforms セキタンザン once per battle
// (battle.tsx applyItemEffect); remaining HP carries
// over, cannot revert. せきたんポケモン, こうげき39, すばやさ24.
// Art embedded-art/coalossal-gigantamax-art.webp.
export function coalossalGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "セキタンザン（キョダイマックス）",
    epithet: "せきたんポケモン",
    elementId: "earth",
    subElementId: "flame",
    hp: 1370,
    atk: 39,
    spd: 24,
    skill1Name: "キョダイフンセキ",
    skill1Power: 250,
    skill1Desc: "巨大な石炭の山から遠距離で相手1体へ噴石を飛ばす。命中した相手に30%の確率でやけど状態にする。",
    skill1Element: "flame",
    skill2Name: "ダイバーン",
    skill2Power: 130,
    skill2Desc: "巨大な炎の渦を遠距離から敵全体へ巻き起こす。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "flame",
    abilityName: "じょうききかん",
    abilityDesc: "ウォータ・ファイアの攻撃を受けた時、すばやさが1段階上昇する。",
    appearance: { ...f.appearance, species: "coalossal-gigantamax" },
  };
}

// アップリュー（キョダイマックス） (fixed form, player spec 2026-12-17): SR,
// item ダイキノコ transforms アップリュー once per battle
// (battle.tsx applyItemEffect); remaining HP carries
// over, cannot revert. りんごばねポケモン, こうげき39, すばやさ42.
// Art embedded-art/flapple-gigantamax-art.webp.
export function flappleGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "アップリュー（キョダイマックス）",
    epithet: "りんごばねポケモン",
    elementId: "leaf",
    subElementId: "dragon",
    hp: 1260,
    atk: 39,
    spd: 42,
    skill1Name: "キョダイサンゲキ",
    skill1Power: 250,
    skill1Desc: "巨大なリンゴから遠距離で相手1体へ酸を浴びせる。命中した相手のこうげきを30%の確率で1段階低下させる。",
    skill1Element: "leaf",
    skill2Name: "ダイドラグーン",
    skill2Power: 130,
    skill2Desc: "ドラゴンのエネルギーを遠距離から敵全体へ放つ。命中した相手に30%の確率で恐怖状態にする。使った後は2ターン使えない。",
    skill2Element: "dragon",
    abilityName: "じゅくせい",
    abilityDesc: "受ける回復量が1.5倍になる。",
    appearance: { ...f.appearance, species: "flapple-gigantamax" },
  };
}

// タルップル（キョダイマックス） (fixed form, player spec
// 2026-12-17): SR, item ダイキノコ transforms タルップル
// once per battle; remaining HP carries over.
// りんごあめポケモン, リーフ・ドラゴン, こうげき37, すばやさ26.
// Art embedded-art/appletun-gigantamax-art.webp.
export function appletunGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "タルップル（キョダイマックス）",
    epithet: "りんごあめポケモン",
    elementId: "leaf",
    subElementId: "dragon",
    hp: 1330,
    atk: 37,
    spd: 26,
    skill1Name: "キョダイカンロ",
    skill1Power: 250,
    skill1Desc: "巨大なリンゴから遠距離で相手1体へ甘い蜜を浴びせる。命中した時、自身のHPを最大HPの10%回復する。",
    skill1Element: "leaf",
    skill2Name: "ダイドラグーン",
    skill2Power: 130,
    skill2Desc: "ドラゴンのエネルギーを遠距離から敵全体へ放つ。命中した相手に30%の確率でねむけ状態にする。使った後は2ターン使えない。",
    skill2Element: "dragon",
    abilityName: "あまい蜜",
    abilityDesc: "攻撃を受けた時、30%の確率で相手のすばやさを1段階低下させる。",
    appearance: { ...f.appearance, species: "appletun-gigantamax" },
  };
}

// サダイジャ（キョダイマックス） (fixed form, player spec
// 2026-12-17): SR, item ダイキノコ transforms サダイジャ
// once per battle; remaining HP carries over.
// すなへびポケモン, グラウンド, こうげき38, すばやさ28.
// Art embedded-art/sandaconda-gigantamax-art.webp.
export function sandacondaGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "サダイジャ（キョダイマックス）",
    epithet: "すなへびポケモン",
    elementId: "earth",
    subElementId: null,
    hp: 1320,
    atk: 38,
    spd: 28,
    skill1Name: "キョダイサジン",
    skill1Power: 250,
    skill1Desc: "巨大な砂の渦を遠距離から相手1体へ巻き起こす。命中した相手に30%の確率で拘束状態にする。",
    skill1Element: "earth",
    skill2Name: "ダイアース",
    skill2Power: 130,
    skill2Desc: "大地の力を遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "earth",
    abilityName: "すなはき",
    abilityDesc: "攻撃を受けた時、30%の確率で相手のすばやさを1段階低下させる。",
    appearance: { ...f.appearance, species: "sandaconda-gigantamax" },
  };
}

// ストリンダー（キョダイマックス） (fixed form, player spec
// 2026-12-17): SR, item ダイキノコ transforms ストリンダー
// once per battle; remaining HP carries over.
// パンクポケモン, エレキ・クリーピー, こうげき40, すばやさ44.
// Art embedded-art/toxtricity-gigantamax-art.webp.
export function toxtricityGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ストリンダー（キョダイマックス）",
    epithet: "パンクポケモン",
    elementId: "thunder",
    subElementId: "creepy",
    hp: 1280,
    atk: 40,
    spd: 44,
    skill1Name: "キョダイカンデン",
    skill1Power: 250,
    skill1Desc: "巨大な体から遠距離で相手1体へ電撃を放つ。命中した相手に30%の確率で麻痺状態にする。",
    skill1Element: "thunder",
    skill2Name: "ダイサンダー",
    skill2Power: 130,
    skill2Desc: "巨大な雷を遠距離から敵全体へ落とす。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "thunder",
    abilityName: "パンクロック",
    abilityDesc: "音のわざの与ダメが20%アップする。音の攻撃を受けた時、ぼうぎょが上がって受けるダメージを30%減らす。",
    appearance: { ...f.appearance, species: "toxtricity-gigantamax" },
  };
}

// マルヤクデ（キョダイマックス） (fixed form, player spec
// 2026-12-17): SR, item ダイキノコ transforms マルヤクデ
// once per battle; remaining HP carries over.
// はつねつポケモン, ファイア・リーフ, こうげき40, すばやさ36.
// Art embedded-art/centiskorch-gigantamax-art.webp.
export function centiskorchGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "マルヤクデ（キョダイマックス）",
    epithet: "はつねつポケモン",
    elementId: "flame",
    subElementId: "leaf",
    hp: 1310,
    atk: 40,
    spd: 36,
    skill1Name: "キョダイヒャッカ",
    skill1Power: 250,
    skill1Desc: "巨大な体で近距離から相手1体を燃え上がらせる。命中した相手に30%の確率でやけど状態にする。",
    skill1Element: "flame",
    skill2Name: "ダイバーン",
    skill2Power: 130,
    skill2Desc: "巨大な炎の渦を遠距離から敵全体へ巻き起こす。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "flame",
    abilityName: "もらいび",
    abilityDesc: "ファイアの攻撃を受けると無効化し、こうげきが1段階上昇する。",
    appearance: { ...f.appearance, species: "centiskorch-gigantamax" },
  };
}

// ブリムオン（キョダイマックス） (fixed form, player spec
// 2026-12-17): SR, item ダイキノコ transforms ブリムオン
// once per battle; remaining HP carries over.
// ものしずかポケモン, サイコ・ラブリー, こうげき41, すばやさ24.
// Art embedded-art/hatterene-gigantamax-art.webp.
export function hattereneGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ブリムオン（キョダイマックス）",
    epithet: "ものしずかポケモン",
    elementId: "psycho",
    subElementId: "lovely",
    hp: 1290,
    atk: 41,
    spd: 24,
    skill1Name: "キョダイテンバツ",
    skill1Power: 260,
    skill1Desc: "巨大な触手から遠距離で相手1体へ天罰を下す。命中した相手に30%の確率で幻状態にする。",
    skill1Element: "psycho",
    skill2Name: "ダイサイコ",
    skill2Power: 130,
    skill2Desc: "サイコエネルギーを遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "psycho",
    abilityName: "いやしのこころ",
    abilityDesc: "ターン終了時、味方全体の状態異常を30%の確率で解除する。",
    appearance: { ...f.appearance, species: "hatterene-gigantamax" },
  };
}

// オーロンゲ（キョダイマックス） (fixed form, player spec
// 2026-12-17): SR, item ダイキノコ transforms オーロンゲ
// once per battle; remaining HP carries over.
// バルクポケモン, ダークネス・ラブリー, こうげき42, すばやさ30.
// Art embedded-art/grimmsnarl-gigantamax-art.webp.
export function grimmsnarlGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "オーロンゲ（キョダイマックス）",
    epithet: "バルクポケモン",
    elementId: "dark",
    subElementId: "lovely",
    hp: 1300,
    atk: 42,
    spd: 30,
    skill1Name: "キョダイスイマ",
    skill1Power: 260,
    skill1Desc: "巨大な体で近距離から相手1体を締め上げる。命中した相手に30%の確率でねむけ状態にする。",
    skill1Element: "dark",
    skill2Name: "ダイアーク",
    skill2Power: 130,
    skill2Desc: "闇のエネルギーを遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "dark",
    abilityName: "いたずらごころ",
    abilityDesc: "威力のないわざを使う時は必ず先制する。",
    appearance: { ...f.appearance, species: "grimmsnarl-gigantamax" },
  };
}

// マホイップ（キョダイマックス） (fixed form, player spec
// 2026-12-17): SR, item ダイキノコ transforms マホイップ
// once per battle; remaining HP carries over.
// クリームポケモン, ラブリー, こうげき36, すばやさ34.
// Art embedded-art/alcremie-gigantamax-art.webp.
export function alcremieGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "マホイップ（キョダイマックス）",
    epithet: "クリームポケモン",
    elementId: "lovely",
    subElementId: null,
    hp: 1260,
    atk: 36,
    spd: 34,
    skill1Name: "キョダイダンエン",
    skill1Power: 240,
    skill1Desc: "巨大なケーキの甘い香りで遠距離から相手1体を攻撃する。命中した相手に30%の確率で興奮状態にし、味方全体のHPを最大HPの5%回復する。",
    skill1Element: "lovely",
    skill2Name: "ダイフェアリー",
    skill2Power: 120,
    skill2Desc: "妖精の力を遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    skill2Element: "lovely",
    abilityName: "アロマベール",
    abilityDesc: "味方全体が受ける状態異常を30%の確率で無効化する。",
    appearance: { ...f.appearance, species: "alcremie-gigantamax" },
  };
}

// ダイオウドウ（キョダイマックス） (fixed form, player spec
// 2026-12-17): SR, item ダイキノコ transforms ダイオウドウ
// once per battle; remaining HP carries over.
// どうぞうポケモン, メタル・グラウンド, こうげき42, すばやさ20.
// Art embedded-art/copperajah-gigantamax-art.webp.
export function copperajahGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ダイオウドウ（キョダイマックス）",
    epithet: "どうぞうポケモン",
    elementId: "metal",
    subElementId: "earth",
    hp: 1380,
    atk: 42,
    spd: 20,
    skill1Name: "キョダイコウジン",
    skill1Power: 260,
    skill1Desc: "巨大な鼻で近距離から相手1体を叩きつける。命中した相手の能力上昇を解除する。",
    skill1Element: "metal",
    skill2Name: "ダイスチール",
    skill2Power: 140,
    skill2Desc: "鋼の体で近距離から敵全体を薙ぎ払う。命中した相手に30%の確率ですくみ状態にする。使った後は2ターン使えない。",
    skill2Element: "metal",
    abilityName: "ちからずく",
    abilityDesc: "追加効果はないが、与えるダメージが20%アップする。",
    appearance: { ...f.appearance, species: "copperajah-gigantamax" },
  };
}


// ウーラオス（れんげきのかた・キョダイマックス） (fixed form,
// player spec 2026-12-17): SSR, item ダイキノコ transforms
// ウーラオス（れんげき） once per battle; remaining HP carries over.
// けんぽうポケモン, ウォータ・バトル, こうげき45, すばやさ46.
// Art embedded-art/urshifu-rapid-gigantamax-art.webp.
export function urshifuRapidGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ウーラオス（れんげきのかた・キョダイマックス）",
    epithet: "けんぽうポケモン",
    elementId: "water",
    subElementId: "brave",
    hp: 1330,
    atk: 45,
    spd: 46,
    skill1Name: "キョダイレンゲキ",
    skill1Power: 90,
    skill1Desc: "水流の拳で近距離から相手1体を3回打つ。命中した相手に10%の確率ですくみ状態にする。",
    skill1Element: "water",
    skill2Name: "ダイストリーム",
    skill2Power: 140,
    skill2Desc: "巨大な水流で遠距離から敵全体を押し流す。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "water",
    abilityName: "ふかしのこぶし",
    abilityDesc: "相手のぼうぎょを無視して攻撃する。",
    appearance: { ...f.appearance, species: "urshifu-rapid-gigantamax" },
  };
}

// ウーラオス（いちげきのかた・キョダイマックス） (fixed form,
// player spec 2026-12-17): SSR, item ダイキノコ transforms
// ウーラオス（いちげき） once per battle; remaining HP carries over.
// けんぽうポケモン, ダークネス・バトル, こうげき46, すばやさ40.
// Art embedded-art/urshifu-single-gigantamax-art.webp.
export function urshifuSingleGigantamaxForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ウーラオス（いちげきのかた・キョダイマックス）",
    epithet: "けんぽうポケモン",
    elementId: "dark",
    subElementId: "brave",
    hp: 1340,
    atk: 46,
    spd: 40,
    skill1Name: "キョダイイチゲキ",
    skill1Power: 280,
    skill1Desc: "闇の拳で近距離から相手1体を打つ。命中した相手の能力上昇を解除する。使った後は1ターン使えない。",
    skill1Element: "dark",
    skill2Name: "ダイアーク",
    skill2Power: 140,
    skill2Desc: "悪のエネルギーを遠距離から敵全体へ放つ。命中した相手に30%の確率で恐怖状態にする。使った後は2ターン使えない。",
    skill2Element: "dark",
    abilityName: "ふかしのこぶし",
    abilityDesc: "相手のぼうぎょを無視して攻撃する。",
    appearance: { ...f.appearance, species: "urshifu-single-gigantamax" },
  };
}

// キョダイマックス / ムゲンダイマックス forms: the
// dynamax X mark rides bottom-left on their cards,
// like the mega mark (player spec 2026-12-17). Add
// future キョダイマックス species here.
export const GIGANTAMAX_FORM_SPECIES: ReadonlySet<string> = new Set([
  "eternatus-gigantamax",
  "machamp-gigantamax",
  "butterfree-gigantamax",
  "charizard-gigantamax",
  "blastoise-gigantamax",
  "venusaur-gigantamax",
  "kingler-gigantamax",
  "pikachu-gigantamax",
  "meowth-gigantamax",
  "gengar-gigantamax",
  "lapras-gigantamax",
  "eevee-gigantamax",
  "snorlax-gigantamax",
  "garbodor-gigantamax",
  "melmetal-gigantamax",
  "rillaboom-gigantamax",
  "cinderace-gigantamax",
  "inteleon-gigantamax",
  "corviknight-gigantamax",
  "orbeetle-gigantamax",
  "drednaw-gigantamax",
  "coalossal-gigantamax",
  "flapple-gigantamax",
  "appletun-gigantamax",
  "sandaconda-gigantamax",
  "toxtricity-gigantamax",
  "centiskorch-gigantamax",
  "hatterene-gigantamax",
  "grimmsnarl-gigantamax",
  "alcremie-gigantamax",
  "copperajah-gigantamax",
  "urshifu-rapid-gigantamax",
  "urshifu-single-gigantamax",
]);
export function isGigantamaxFormSpecies(species: string | undefined): boolean {
  return species != null && GIGANTAMAX_FORM_SPECIES.has(species);
}

export function isMegaFormSpecies(species: string | undefined): boolean {
  return species != null && MEGA_FORM_SPECIES.has(species);
}

// リザードン mega-evolves when its trainer uses the matching
// mega stone item in battle (or previews the form on its card).
// The mega form is a fighter built from the base リザードン：
// bigger HP / stats, its own skills and an ability whose lift
// the battle engine applies (see battle.tsx).
export function megaCharizardFighter(base: Fighter, form: "x" | "y"): Fighter {
  if (form === "x") {
    return {
      ...base,
      name: "メガリザードンX",
      epithet: "蒼炎の黒竜",
      elementId: "flame",
      subElementId: "dragon",
      hp: 1055,
      atk: 47,
      spd: 40,
      skill1Name: "ドラゴンクロー",
      skill1Power: 200,
      skill1Desc: "蒼い炎をまとった爪で敵1体を切り裂く近距離攻撃。",
      skill1Element: "dragon",
      skill2Name: "ブラストバーン",
      skill2Power: 280,
      skill2Desc: "すべてを焼き尽くす爆炎で敵1体を攻撃する遠距離攻撃。",
      skill2Element: "flame",
      abilityName: "かたいツメ",
      abilityDesc: "近距離の技の威力が1.3倍になる。",
      appearance: { ...base.appearance, species: "megacharizardx", form: "dragon" },
    };
  }
  return {
    ...base,
    name: "メガリザードンY",
    epithet: "灼熱の翼竜",
    elementId: "flame",
    subElementId: "wind",
    hp: 1010,
    atk: 43,
    spd: 40,
    skill1Name: "ねっぷう",
    skill1Power: 120,
    skill1Desc: "灼けた熱風で敵全体を焼き払う遠距離攻撃。",
    skill1Element: "flame",
    skill2Name: "オーバーヒート",
    skill2Power: 270,
    skill2Desc: "全開の炎で敵1体を焼き尽くす遠距離攻撃。使ったあと自分のこうげきが1段階下がる。",
    skill2Element: "flame",
    abilityName: "ひでり",
    abilityDesc: "場に出たとき、3ターンの間ひでり状態になる。全員の炎の技の威力が1.5倍になり、水の技の威力が0.5倍になる。",
    appearance: { ...base.appearance, species: "megacharizardy", form: "dragon" },
  };
}

// メガカメックス (battle-only form): built from the base
// カメックス when its trainer spends the カメックスナイト.
// HP lost before mega evolving carries over (see battle.tsx).
export function megaBlastoiseFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガカメックス",
    epithet: "大砲を背負いし巨亀",
    elementId: "water",
    subElementId: null,
    hp: 1100,
    atk: 40,
    spd: 30,
    skill1Name: "ハイドロカノン",
    skill1Power: 260,
    skill1Desc: "背中の大砲から超高圧の水流を撃ち出す遠距離攻撃。",
    skill1Element: "water",
    skill2Name: "はどうだん",
    skill2Power: 180,
    skill2Desc: "波動を球にして撃ち出す遠距離攻撃。必ず命中する。",
    skill2Element: "brave",
    abilityName: "メガランチャー",
    abilityDesc: "遠距離の技の威力が1.3倍になる。",
    appearance: { ...base.appearance, species: "megablastoise", form: "beast" },
  };
}

// メガフシギバナ (battle-only form): built from the base
// フシギバナ when its trainer spends the フシギバナイト.
// HP lost before mega evolving carries over (see battle.tsx).
export function megaVenusaurFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガフシギバナ",
    epithet: "ジャングルモンスター",
    elementId: "leaf",
    subElementId: "creepy",
    hp: 1100,
    atk: 40,
    spd: 25,
    skill1Name: "ギガドレイン",
    skill1Power: 180,
    skill1Desc: "相手から養分を吸い取る遠距離攻撃。与えたダメージの半分だけ自分のHPが回復する。",
    skill1Element: "leaf",
    skill2Name: "ヘドロばくだん",
    skill2Power: 200,
    skill2Desc: "ヘドロの爆弾を撃ち込む遠距離攻撃。30%の確率で相手を毒状態にする。",
    skill2Element: "creepy",
    abilityName: "あついしぼう",
    abilityDesc: "ファイアとアイスの技からぼうぎょが上がって受けるダメージが20%少なくなる。",
    appearance: { ...base.appearance, species: "megavenusaur", form: "beast" },
  };
}

export function megaAudinoFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガタブンネ",
    epithet: "ヒヤリングポケモン",
    elementId: "brave",
    subElementId: "lovely",
    hp: 1100,
    atk: 30,
    spd: 20,
    skill1Name: "ハイパーボイス",
    skill1Power: 120,
    skill1Desc: "透き通る大声で敵全体を震わせる遠距離攻撃。",
    skill1Element: "brave",
    skill2Name: "ねがいごと",
    skill2Power: 200,
    skill2Desc: "味方1体へのねがいを込める。次のターンの開始時に、その味方のHPが回復する。",
    skill2Element: "lovely",
    abilityName: "いやしのこころ",
    abilityDesc: "ターン終了時、30%の確率で味方の状態異常を1つ回復する。",
    appearance: { ...base.appearance, species: "megaaudino", form: "beast" },
  };
}

// メガスピアー (battle-only form): built from the base
// スピアー when its trainer spends the スピアナイト.
// HP lost before mega evolving carries over (see battle.tsx).
export function megaBeedrillFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガスピアー",
    epithet: "キラービー",
    elementId: "creepy",
    subElementId: null,
    hp: 845,
    atk: 50,
    spd: 50,
    skill1Name: "ダブルニードル",
    skill1Power: 120,
    skill1Desc: "両腕の巨大な針で2回連続で突く近距離攻撃。30%の確率で相手を毒状態にする。",
    skill1Element: "creepy",
    skill2Name: "ドリルライナー",
    skill2Power: 220,
    skill2Desc: "巨大な針をドリルのように回転させて突き進む近距離攻撃。",
    skill2Element: "earth",
    abilityName: "てきおうりょく",
    abilityDesc: "自分のタイプと同じクリーピーの技の威力が1.3倍になる。",
    appearance: { ...base.appearance, species: "megabeedrill", form: "bird" },
  };
}

// メガピジョット (battle-only form): built from the base
// ピジョット when its trainer spends the ピジョットナイト.
// HP lost before mega evolving carries over (see battle.tsx).
export function megaPidgeotFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガピジョット",
    epithet: "大空の王者",
    elementId: "brave",
    subElementId: "wind",
    hp: 950,
    atk: 35,
    spd: 45,
    skill1Name: "ぼうふう",
    skill1Power: 125,
    skill1Desc: "猛烈な暴風で敵全体を巻き上げる遠距離攻撃。25%の確率で相手を混乱状態にする。クールタイム3。",
    skill1Element: "wind",
    skill2Name: "ブレイブバード",
    skill2Power: 250,
    skill2Desc: "全身を翼で包んで突撃する近距離攻撃。使用後、反動で自分のHPが最大HPの1/8減る。",
    skill2Element: "wind",
    abilityName: "ノーガード",
    abilityDesc: "自分が使うわざも、自分が受けるわざも、必ず命中する。",
    appearance: { ...base.appearance, species: "megapidgeot", form: "bird" },
  };
}

// メガライチュウX (battle-only form): built from the base
// ライチュウ when its trainer spends the ライチュウナイトX.
export function megaRaichuXFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガライチュウX",
    epithet: "雷電のねずみ",
    elementId: "thunder",
    subElementId: null,
    hp: 905,
    atk: 45,
    spd: 45,
    skill1Name: "ボルテッカー",
    skill1Power: 250,
    skill1Desc: "電気をまとって突撃する近距離攻撃。使用後、反動で自分のHPが最大HPの1/8減る。",
    skill1Element: "thunder",
    skill2Name: "ドレインパンチ",
    skill2Power: 150,
    skill2Desc: "拳で殴りつける近距離攻撃。与えたダメージの半分だけ自分のHPが回復する。",
    skill2Element: "brave",
    abilityName: "せいでんき",
    abilityDesc: "近距離のわざを受けるたびに、30%の確率で相手を麻痺状態にする。",
    appearance: { ...base.appearance, species: "megaraichux", form: "beast" },
  };
}

// メガライチュウY (battle-only form): built from the base
// ライチュウ when its trainer spends the ライチュウナイトY.
export function megaRaichuYFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガライチュウY",
    epithet: "疾風の雷鼠",
    elementId: "thunder",
    subElementId: null,
    hp: 800,
    atk: 35,
    spd: 50,
    skill1Name: "10まんボルト",
    skill1Power: 250,
    skill1Desc: "強烈な電撃で敵1体を撃つ遠距離攻撃。30%の確率で相手を麻痺状態にする。",
    skill1Element: "thunder",
    skill2Name: "ほうでん",
    skill2Power: 120,
    skill2Desc: "体から電気を放って敵全体を撃つ遠距離攻撃。25%の確率で相手を麻痺状態にする。",
    skill2Element: "thunder",
    abilityName: "ひらいしん",
    abilityDesc: "エレキのわざを受けたとき、そのダメージを無効にして、自分のこうげきが1段階上がる。",
    appearance: { ...base.appearance, species: "megaraichuy", form: "beast" },
  };
}

// メガピクシー (battle-only form): built from the base
// ピクシー when its trainer spends the ピクシナイト.
export function megaClefableFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガピクシー",
    epithet: "天空の妖精",
    elementId: "lovely",
    subElementId: "wind",
    hp: 950,
    atk: 35,
    spd: 35,
    skill1Name: "ムーンフォース",
    skill1Power: 220,
    skill1Desc: "月の力で敵1体を撃つ遠距離攻撃。20%の確率で相手のこうげき段階を1下げる。",
    skill1Element: "lovely",
    skill2Name: "エアスラッシュ",
    skill2Power: 180,
    skill2Desc: "空気の刃で敵1体を切り裂く遠距離攻撃。20%の確率で相手をすくみ状態にする。",
    skill2Element: "wind",
    abilityName: "てんのめぐみ",
    abilityDesc: "自分のわざの追加効果の確率が2倍になる。",
    appearance: { ...base.appearance, species: "megaclefable", form: "beast" },
  };
}

// メガウツボット (battle-only form): built from the base
// ウツボット when its trainer spends the ウツボットナイト.
export function megaVictreebelFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガウツボット",
    epithet: "ハエとりポケモン",
    elementId: "leaf",
    subElementId: "creepy",
    hp: 950,
    atk: 50,
    spd: 35,
    skill1Name: "パワーウィップ",
    skill1Power: 240,
    skill1Desc: "太いつるを叩きつける近距離攻撃。",
    skill1Element: "leaf",
    skill2Name: "ヘドロウェーブ",
    skill2Power: 120,
    skill2Desc: "ヘドロの波で敵全体を襲う遠距離攻撃。30%の確率で相手を毒状態にする。",
    skill2Element: "creepy",
    abilityName: "ようりょくそ",
    abilityDesc: "ひでり状態のとき、すばやさが1段階上がる。",
    appearance: { ...base.appearance, species: "megavictreebel", form: "plant" },
  };
}

// メガフーディン (battle-only form): built from the base
// フーディン when its trainer spends the フーディナイト.
// トレース fires in the item branch in battle.tsx: the
// mega form copies a foe's ability as it evolves.
export function megaAlakazamFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガフーディン",
    epithet: "念動力ポケモン",
    elementId: "faker",
    subElementId: null,
    hp: 800,
    atk: 50,
    spd: 50,
    skill1Name: "サイコキネシス",
    skill1Power: 240,
    skill1Desc: "強い念動力で敵1体を撃つ遠距離攻撃。30%の確率で相手のこうげき段階を1下げる。",
    skill1Element: "faker",
    skill2Name: "きあいだま",
    skill2Power: 220,
    skill2Desc: "気合いの弾で敵1体を撃つ遠距離攻撃。30%の確率で相手のこうげき段階を1下げる。",
    skill2Element: "brave",
    abilityName: "トレース",
    abilityDesc: "メガシンカしたとき、相手1体のアビリティをコピーして自分のアビリティとして使う。",
    appearance: { ...base.appearance, species: "megaalakazam", form: "humanoid" },
  };
}

// メガゲンガー (battle-only form): built from the base
// ゲンガー when its trainer spends the ゲンガナイト.
export function megaGengarFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガゲンガー",
    epithet: "シャドーポケモン",
    elementId: "horror",
    subElementId: "creepy",
    hp: 800,
    atk: 50,
    spd: 45,
    skill1Name: "シャドーボール",
    skill1Power: 240,
    skill1Desc: "影の塊で敵1体を撃つ遠距離攻撃。30%の確率で相手のこうげき段階を1下げる。",
    skill1Element: "horror",
    skill2Name: "ヘドロばくだん",
    skill2Power: 200,
    skill2Desc: "ヘドロの爆弾で敵1体を撃つ遠距離攻撃。30%の確率で相手を毒状態にする。",
    skill2Element: "creepy",
    abilityName: "かげふみ",
    abilityDesc: "相手モンスターは回避ができなくなる。",
    appearance: { ...base.appearance, species: "megagengar", form: "beast" },
  };
}

// メガスターミー (battle-only form): built from the base
// スターミー when its trainer spends the スターミナイト.
export function megaStarmieFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガスターミー",
    epithet: "ふしぎポケモン",
    elementId: "water",
    subElementId: "faker",
    hp: 845,
    atk: 50,
    spd: 45,
    skill1Name: "しねんのずつき",
    skill1Power: 200,
    skill1Desc: "念動力をこめた頭突きで敵1体を撃つ近距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill1Element: "faker",
    skill2Name: "ハイドロポンプ",
    skill2Power: 240,
    skill2Desc: "高圧の水を敵1体に叩きつける遠距離攻撃。",
    skill2Element: "water",
    abilityName: "ちからもち",
    abilityDesc: "近距離のわざの威力が1.5倍になる。",
    appearance: { ...base.appearance, species: "megastarmie", form: "beast" },
  };
}

// メガギャラドス (battle-only form): built from the base
// ギャラドス when its trainer spends the ギャラドスナイト.
export function megaGyaradosFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガギャラドス",
    epithet: "凶悪ポケモン",
    elementId: "water",
    subElementId: "dark",
    hp: 1055,
    atk: 50,
    spd: 35,
    skill1Name: "たきのぼり",
    skill1Power: 220,
    skill1Desc: "滝をのぼる勢いで敵1体に突進する近距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill1Element: "water",
    skill2Name: "かみくだく",
    skill2Power: 200,
    skill2Desc: "鋭い牙で敵1体を噛み砕く近距離攻撃。30%の確率で相手のこうげき段階を1下げる。",
    skill2Element: "dark",
    abilityName: "かたやぶり",
    abilityDesc: "相手のアビリティの効果を無視して、わざを当てる。",
    appearance: { ...base.appearance, species: "megagyarados", form: "beast" },
  };
}

// メガプテラ (battle-only form): built from the base
// プテラ when its trainer spends the プテラナイト.
export function megaAerodactylFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガプテラ",
    epithet: "化石ポケモン",
    elementId: "earth",
    subElementId: "wind",
    hp: 845,
    atk: 45,
    spd: 50,
    skill1Name: "ストーンエッジ",
    skill1Power: 230,
    skill1Desc: "鋭い岩の刃で敵1体を切り裂く近距離攻撃。急所に当たりやすく、30%の確率で威力が1.5倍になる。",
    skill1Element: "earth",
    skill2Name: "アイアンヘッド",
    skill2Power: 180,
    skill2Desc: "鉄の頭で敵1体に頭突きする近距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill2Element: "metal",
    abilityName: "かたいツメ",
    abilityDesc: "近距離のわざの威力が1.3倍になる。",
    appearance: { ...base.appearance, species: "megaaerodactyl", form: "beast" },
  };
}

// メガミュウツーX (battle-only form): built from the
// base ミュウツー when its trainer spends the
// ミュウツナイトX.
export function megaMewtwoXFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガミュウツーX",
    epithet: "遺伝子ポケモン",
    elementId: "faker",
    subElementId: "brave",
    hp: 995,
    atk: 50,
    spd: 45,
    skill1Name: "インファイト",
    skill1Power: 260,
    skill1Desc: "敵1体に猛然と打ちかかる近距離攻撃。使用後、自分のすばやさ段階が1下がる。",
    skill1Element: "brave",
    skill2Name: "サイコブレイク",
    skill2Power: 240,
    skill2Desc: "念動力の塊で敵1体を撃つ遠距離攻撃。30%の確率で相手のこうげき段階を1下げる。",
    skill2Element: "faker",
    abilityName: "ふくつのこころ",
    abilityDesc: "「すくみ」状態になるたびに、すばやさが1段階アップする。",
    appearance: { ...base.appearance, species: "megamewtwox", form: "beast" },
  };
}

// メガミュウツーY (battle-only form): built from the
// base ミュウツー when its trainer spends the
// ミュウツナイトY.
export function megaMewtwoYFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガミュウツーY",
    epithet: "神速の",
    elementId: "faker",
    subElementId: null,
    hp: 950,
    atk: 45,
    spd: 50,
    skill1Name: "サイコキネシス",
    skill1Power: 260,
    skill1Desc: "念動力で敵1体を撃つ遠距離攻撃。30%の確率で相手のこうげき段階を1下げる。",
    skill1Element: "faker",
    skill2Name: "シャドーボール",
    skill2Power: 220,
    skill2Desc: "影の塊で敵1体を撃つ遠距離攻撃。30%の確率で相手のこうげき段階を1下げる。",
    skill2Element: "horror",
    abilityName: "ふみん",
    abilityDesc: "「ねむけ」と「眠り」状態にならない。",
    appearance: { ...base.appearance, species: "megamewtwoy", form: "beast" },
  };
}

// メガカイロス (battle-only form): built from the base
// カイロス when its trainer spends the カイロスナイト.
// スカイスキン turns his ノーン skills into ウィンド
// skills at 1.2x power in battle.tsx, and とっしん
// carries the 1/8-of-max-HP recoil there too.
export function megaPinsirFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガカイロス",
    epithet: "クワガタポケモン",
    elementId: "creepy",
    subElementId: "wind",
    hp: 905,
    atk: 50,
    spd: 40,
    skill1Name: "ハイパーボイス",
    skill1Power: 120,
    skill1Desc: "透き通る大声で敵全体を震わせる遠距離攻撃。",
    skill1Element: "normal",
    skill2Name: "とっしん",
    skill2Power: 220,
    skill2Desc: "敵1体に突進する近距離攻撃。使用後、反動で自分のHPが最大HPの1/8減る。",
    skill2Element: "normal",
    abilityName: "スカイスキン",
    abilityDesc: "ノーンタイプのわざがウィンドタイプになる。さらに、そのわざの威力が1.2倍になる。",
    appearance: { ...base.appearance, species: "megapinsir", form: "beast" },
  };
}

// メガメガニウム (battle-only form): built from the base
// メガニウム when its trainer spends the メガニウムナイト.
// メガソーラー means its own skills always fight as if
// the field were under ひでり: ソーラービーム never
// cools down and こうごうせい mends at 1.5x (see
// battle.tsx's drought blocks and useSuture).
export function megaMeganiumFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガメガニウム",
    epithet: "太陽のポケモン",
    elementId: "leaf",
    subElementId: "lovely",
    hp: 1055,
    atk: 35,
    spd: 35,
    skill1Name: "ソーラービーム",
    skill1Power: 270,
    skill1Desc: "太陽の光を集めた熱線で敵1体を撃つ遠距離攻撃。ひでり状態のとき、クールタイムがなくなる。",
    skill1Element: "leaf",
    skill2Name: "こうごうせい",
    skill2Power: 200,
    skill2Desc: "光合成でHPを回復する単体回復。ひでり状態のとき、威力が1.5倍になる。",
    skill2Element: "wind",
    abilityName: "メガソーラー",
    abilityDesc: "自分のわざは、常に「ひでり」状態として使える。",
    appearance: { ...base.appearance, species: "megameganium", form: "beast" },
  };
}

// メガオーダイル (battle-only form): built from the base
// オーダイル when its trainer spends the オーダイルナイト.
// ドラゴンスキン turns his ノーン skills into ドラゴン
// skills at 1.2x power in battle.tsx, アクアジェット
// strikes with priority, and とっしん carries the
// 1/8-of-max-HP recoil there too.
export function megaChesnaughtFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガブリガロン",
    epithet: "よろいポケモン",
    elementId: "wind",
    subElementId: "brave",
    hp: 1100,
    atk: 50,
    spd: 10,
    skill1Name: "ウッドハンマー",
    skill1Power: 250,
    skill1Desc: "巨大な木のハンマーで敵1体を叩き潰す近距離攻撃。使用後、自分のHPが最大HPの1/8減る。",
    skill1Element: "wind",
    skill2Name: "ドレインパンチ",
    skill2Power: 150,
    skill2Desc: "相手の体力を吸い取る近距離パンチ。与えたダメージの1/2だけ、自分のHPが回復する。",
    skill2Element: "brave",
    abilityName: "ぼうだん",
    abilityDesc: "遠距離のわざでぼうぎょが上がって受けるダメージを35%減らす。",
    appearance: { ...base.appearance, species: "megachesnaught", form: "beast" },
  };
}

export function megaDelphoxFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガマフォクシー",
    epithet: "きつねポケモン",
    elementId: "flame",
    subElementId: "faker",
    hp: 845,
    atk: 40,
    spd: 50,
    skill1Name: "だいもんじ",
    skill1Power: 250,
    skill1Desc: "大の字の炎で敵1体を焼く遠距離攻撃。30%で相手を「火傷」状態にする。",
    skill1Element: "flame",
    skill2Name: "サイコキネシス",
    skill2Power: 220,
    skill2Desc: "強い念力で敵1体を攻撃する遠距離攻撃。30%で相手のこうげきが1段階低下する。",
    skill2Element: "faker",
    abilityName: "ふゆう",
    abilityDesc: "グラウンドタイプのわざを受けない。",
    appearance: { ...base.appearance, species: "megadelphox", form: "beast" },
  };
}

export function megaGreninjaFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガゲッコウガ",
    epithet: "ニンジャポケモン",
    elementId: "water",
    subElementId: "dark",
    hp: 845,
    atk: 45,
    spd: 50,
    skill1Name: "れいとうビーム",
    skill1Power: 220,
    skill1Desc: "冷たいビームで敵1体を攻撃する遠距離攻撃。30%で相手を「凍結」状態にする。",
    skill1Element: "ice",
    skill2Name: "あくのはどう",
    skill2Power: 200,
    skill2Desc: "悪の波動で敵1体を攻撃する遠距離攻撃。30%で相手を「すくみ」状態にする。",
    skill2Element: "dark",
    abilityName: "へんげんじざい",
    abilityDesc: "戦闘中、最初にわざを使うとき、1回だけ、自分のタイプがそのわざのタイプに変わる。",
    appearance: { ...base.appearance, species: "megagreninja", form: "beast" },
  };
}

export function megaPyroarFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガカエンジシ",
    epithet: "おうじゃポケモン",
    elementId: "flame",
    subElementId: "brave",
    hp: 905,
    atk: 40,
    spd: 50,
    skill1Name: "かえんほうしゃ",
    skill1Power: 170,
    skill1Desc: "炎を吐いて敵1体を攻撃する遠距離攻撃。30%で相手を「火傷」状態にする。",
    skill1Element: "flame",
    skill2Name: "ハイパーボイス",
    skill2Power: 120,
    skill2Desc: "大声で敵全体を攻撃する遠距離攻撃。相手の「結界」を無視して当たる。",
    skill2Element: "brave",
    abilityName: "ほのおのたてがみ",
    abilityDesc: "ファイアタイプのわざの威力が×1.5になる。",
    appearance: { ...base.appearance, species: "megapyroar", form: "beast" },
  };
}

export function megaDragalgeFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガドラミドロ",
    epithet: "ぎたいポケモン",
    elementId: "creepy",
    subElementId: "dragon",
    hp: 950,
    atk: 40,
    spd: 15,
    skill1Name: "りゅうせいぐん",
    skill1Power: 250,
    skill1Desc: "隕石を落として敵1体を攻撃する遠距離攻撃。使うと自分のこうげきが2段階下がる。",
    skill1Element: "dragon",
    skill2Name: "ヘドロばくだん",
    skill2Power: 180,
    skill2Desc: "ヘドロの塊を投げつけて敵1体を攻撃する遠距離攻撃。30%で相手を「毒」状態にする。",
    skill2Element: "creepy",
    abilityName: "さいせいりょく",
    abilityDesc: "攻撃を受けなかったターンの終わりに、最大HPの1/4を回復する。",
    appearance: { ...base.appearance, species: "megadragalge", form: "serpent" },
  };
}

export function megaDiancieFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガディアンシー",
    epithet: "ほうせきポケモン",
    elementId: "earth",
    subElementId: "lovely",
    hp: 845,
    atk: 50,
    spd: 35,
    skill1Name: "パワージェム",
    skill1Power: 170,
    skill1Desc: "宝石の輝きで敵1体を攻撃する遠距離攻撃。",
    skill1Element: "earth",
    skill2Name: "じゃれつく",
    skill2Power: 190,
    skill2Desc: "じゃれついて敵1体に体当たりする近距離攻撃。30%で相手のこうげきが1段階下がる。",
    skill2Element: "lovely",
    abilityName: "マジックミラー",
    abilityDesc: "相手のわざによる状態異常と能力低下の効果を受けず、相手に跳ね返す。",
    appearance: { ...base.appearance, species: "megadiancie", form: "humanoid" },
  };
}

export function megaCrabrawlerFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガケケンカニ",
    epithet: "ボクシングポケモン",
    elementId: "brave",
    subElementId: "ice",
    hp: 995,
    atk: 50,
    spd: 10,
    skill1Name: "アイスハンマー",
    skill1Power: 170,
    skill1Desc: "氷の拳で敵1体を殴る近距離攻撃。使うと自分のすばやさが1段階下がる。",
    skill1Element: "ice",
    skill2Name: "ばくれつパンチ",
    skill2Power: 130,
    skill2Desc: "爆裂する拳で敵1体を殴る近距離攻撃。相手を「混乱」状態にする。",
    skill2Element: "brave",
    abilityName: "てつのこぶし",
    abilityDesc: "パンチのわざ（アイスハンマー、ばくれつパンチ）の威力が×1.2になる。",
    appearance: { ...base.appearance, species: "megacrabrawler", form: "beast" },
  };
}

export function megaDrampaFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガジジーロン",
    epithet: "おだやかポケモン",
    elementId: "brave",
    subElementId: "dragon",
    hp: 950,
    atk: 50,
    spd: 10,
    skill1Name: "だいもんじ",
    skill1Power: 190,
    skill1Desc: "大きな炎の文字で敵1体を攻撃する遠距離攻撃。30%で相手を「火傷」状態にする。",
    skill1Element: "flame",
    skill2Name: "エナジーボール",
    skill2Power: 170,
    skill2Desc: "自然の力を集めた球で敵1体を攻撃する遠距離攻撃。30%で相手のこうげきが1段階下がる。",
    skill2Element: "wind",
    abilityName: "エアロック",
    abilityDesc: "場の天気（ひでり、すなあらし、雪など）の効果がなくなる。",
    appearance: { ...base.appearance, species: "megadrampa", form: "beast" },
  };
}

export function megaGolisopodFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガグソクムシャ",
    epithet: "よろいむしゃポケモン",
    elementId: "creepy",
    subElementId: "metal",
    hp: 950,
    atk: 45,
    spd: 15,
    skill1Name: "アイアンヘッド",
    skill1Power: 170,
    skill1Desc: "硬い頭で敵1体に頭突きする近距離攻撃。30%で相手を「すくみ」状態にする。",
    skill1Element: "metal",
    skill2Name: "きゅうけつ",
    skill2Power: 150,
    skill2Desc: "敵1体に噛みつく近距離攻撃。与えたダメージの1/2だけHPを回復する。",
    skill2Element: "creepy",
    abilityName: "かたいこうら",
    abilityDesc: "ぼうぎょが上がって受けるダメージを20%減らす。",
    appearance: { ...base.appearance, species: "megagolisopod", form: "beast" },
  };
}

// メガマギアナ (battle-only form): built from the base
// マギアナ when its trainer spends the マギアナイト.
export function megaMagearnaFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガマギアナ",
    epithet: "じんこうポケモン",
    elementId: "metal",
    subElementId: "lovely",
    hp: 950,
    atk: 45,
    spd: 25,
    skill1Name: "フルールカノン",
    skill1Power: 250,
    skill1Desc: "花束の大砲で敵1体を撃つ遠距離攻撃。使うと自分のこうげきが2段階下がる。",
    skill1Element: "lovely",
    skill2Name: "でんじほう",
    skill2Power: 140,
    skill2Desc: "電撃の砲弾で敵1体を撃つ遠距離攻撃。相手を必ず「麻痺」状態にする。",
    skill2Element: "thunder",
    abilityName: "ソウルハート",
    abilityDesc: "場のカードが1枚たおれるたびに、自分のこうげきが1段階上がる。",
    appearance: { ...base.appearance, species: "megamagearna", form: "humanoid" },
  };
}

// メガゼラオラ (battle-only form): built from the base
// ゼラオラ when its trainer spends the ゼラオラナイト.
export function megaZeraoraFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガゼラオラ",
    epithet: "じんらいポケモン",
    elementId: "thunder",
    subElementId: null,
    hp: 950,
    atk: 50,
    spd: 50,
    skill1Name: "ワイルドボルト",
    skill1Power: 220,
    skill1Desc: "電気をまとって敵1体に突撃する近距離攻撃。使うと自分が最大HPの1/8のダメージを受ける。",
    skill1Element: "thunder",
    skill2Name: "ばくれつパンチ",
    skill2Power: 160,
    skill2Desc: "爆裂する拳で敵1体を殴る近距離攻撃。相手を「混乱」状態にする。",
    skill2Element: "brave",
    abilityName: "ちくでん",
    abilityDesc: "エレキのわざを受けるとダメージを受けず、最大HPの1/4を回復する。",
    appearance: { ...base.appearance, species: "megazeraora", form: "beast" },
  };
}

// メガタイレーツ (battle-only form): built from the
// base タイレーツ when its trainer spends the
// タイレーツナイト.
export function megaFalinksFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガタイレーツ",
    epithet: "たいれつポケモン",
    elementId: "brave",
    subElementId: null,
    hp: 905,
    atk: 45,
    spd: 35,
    skill1Name: "インファイト",
    skill1Power: 200,
    skill1Desc: "捨て身で敵1体に乱打する近距離攻撃。使うと自分のすばやさが1段階下がる。",
    skill1Element: "brave",
    skill2Name: "メガホーン",
    skill2Power: 200,
    skill2Desc: "巨大な角で敵1体を突き上げる近距離攻撃。",
    skill2Element: "creepy",
    abilityName: "まけんき",
    abilityDesc: "相手に能力を下げられると、自分のこうげきが2段階上がる。",
    appearance: { ...base.appearance, species: "megafalinks", form: "beast" },
  };
}

// メガスコヴィラン (battle-only form): built from the
// base スコヴィラン when its trainer spends the
// スコヴィラナイト.
export function megaScovillainFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガスコヴィラン",
    epithet: "とうがらしポケモン",
    elementId: "wind",
    subElementId: "fire",
    hp: 905,
    atk: 42,
    spd: 30,
    skill1Name: "オーバーヒート",
    skill1Power: 230,
    skill1Desc: "灼熱の炎で敵1体を焼く遠距離攻撃。使うと自分のこうげきが2段階下がる。",
    skill1Element: "fire",
    skill2Name: "タネばくだん",
    skill2Power: 170,
    skill2Desc: "硬いタネの爆弾で敵1体を攻撃する遠距離攻撃。",
    skill2Element: "wind",
    abilityName: "とびだすハバネロ",
    abilityDesc: "技のダメージを受けると、相手を「火傷」状態にする。",
    appearance: { ...base.appearance, species: "megascovillain", form: "plant" },
  };
}

// メガキラフロル (battle-only form): built from the
// base キラフロル when its trainer spends the
// キラフロルナイト.
export function megaGlimmoraFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガキラフロル",
    epithet: "こうせきポケモン",
    elementId: "earth",
    subElementId: "creepy",
    hp: 950,
    atk: 42,
    spd: 35,
    skill1Name: "パワージェム",
    skill1Power: 180,
    skill1Desc: "宝石の輝きで敵1体を攻撃する遠距離攻撃。",
    skill1Element: "earth",
    skill2Name: "ヘドロばくだん",
    skill2Power: 180,
    skill2Desc: "ヘドロの塊を投げつけて敵1体を攻撃する遠距離攻撃。30%で相手を「毒」状態にする。",
    skill2Element: "creepy",
    abilityName: "てきおうりょく",
    abilityDesc: "自分のタイプと同じタイプのわざの威力が×1.3になる。",
    appearance: { ...base.appearance, species: "megaglimmora", form: "plant" },
  };
}

// メガシャリタツ (battle-only form): built from the
// base シャリタツ when its trainer spends the
// シャリタツナイト.
export function megaTatsugiriFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガシャリタツ",
    epithet: "ものまねポケモン",
    elementId: "dragon",
    subElementId: "water",
    hp: 845,
    atk: 45,
    spd: 30,
    skill1Name: "ハイドロポンプ",
    skill1Power: 200,
    skill1Desc: "大量の水を噴射して敵1体を攻撃する遠距離攻撃。",
    skill1Element: "water",
    skill2Name: "りゅうせいぐん",
    skill2Power: 220,
    skill2Desc: "隕石を落として敵1体を攻撃する遠距離攻撃。使うと自分のこうげきが2段階下がる。",
    skill2Element: "dragon",
    abilityName: "とくじょう",
    abilityDesc: "メガシンカしたとき、自分のこうげきが1段階上がる。",
    appearance: { ...base.appearance, species: "megatatsugiri", form: "serpent" },
  };
}

// メガセグレイブ (battle-only form): built from the
// base セグレイブ when its trainer spends the
// セグレイブナイト.
export function megaBaxcaliburFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガセグレイブ",
    epithet: "こおりドラゴンポケモン",
    elementId: "dragon",
    subElementId: "ice",
    hp: 1100,
    atk: 50,
    spd: 30,
    skill1Name: "つららおとし",
    skill1Power: 190,
    skill1Desc: "巨大なつららを落として敵1体を攻撃する遠距離攻撃。30%で相手を「すくみ」状態にする。",
    skill1Element: "ice",
    skill2Name: "きょけんとつげき",
    skill2Power: 250,
    skill2Desc: "巨剣で敵1体に突撃する近距離攻撃（CT1）。使用後、自分の次の行動まで相手の攻撃が必ず命中し、ダメージが1.5倍になる。",
    skill2Element: "dragon",
    abilityName: "ねつこうかん",
    abilityDesc: "ファイアのわざを受けると、自分のこうげきが1段階上がる。火傷にならない。",
    appearance: { ...base.appearance, species: "megabaxcalibur", form: "beast" },
  };
}

// メガオニゴーリ (battle-only form, user spec
// 2026-12-08): built from the base オニゴーリ when its
// trainer spends the オニゴーリナイト. フリーズスキン
// turns his ノーン skills into アイス skills at 1.2x
// (the conversion and lift live in battle.tsx, beside
// the other skins); ギガインパクト's 1/8 recoil rides
// megaRecoilOnHit there too.
export function megaGlalieFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガオニゴーリ",
    epithet: "がんめんポケモン",
    elementId: "ice",
    subElementId: null,
    hp: 950,
    atk: 45,
    spd: 35,
    skill1Name: "ふぶき",
    skill1Power: 110,
    skill1Desc: "凍てつく風を吹きつけて敵全体を攻撃する遠距離攻撃。25%で相手を凍結状態にする。",
    skill1Element: "ice",
    skill2Name: "ギガインパクト",
    skill2Power: 200,
    skill2Desc: "全身で激しくぶつかる近距離攻撃。使うと自分が最大HPの1/8のダメージを受ける。",
    skill2Element: "normal",
    abilityName: "フリーズスキン",
    abilityDesc: "ノーンのわざがアイスタイプになり、威力が×1.2になる。",
    appearance: { ...base.appearance, species: "megaglalie", form: "golem" },
  };
}

// メガルチャブル (battle-only form, user spec
// 2026-12-08): built from the base ルチャブル when its
// trainer spends the ルチャブルナイト. かたやぶり lets
// his skills ignore the foe's ability effects (wired in
// battle.tsx); フライングプレス's 1/8 recoil rides
// megaRecoilOnHit and つばめがえし never misses.
export function megaHawluchaFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガルチャブル",
    epithet: "レスラーポケモン",
    elementId: "brave",
    subElementId: "wind",
    hp: 950,
    atk: 45,
    spd: 40,
    skill1Name: "フライングプレス",
    skill1Power: 210,
    skill1Desc: "リングの上から全体重を乗せて押しつぶす近距離攻撃。使うと自分が最大HPの1/8のダメージを受ける。",
    skill1Element: "brave",
    skill2Name: "つばめがえし",
    skill2Power: 170,
    skill2Desc: "空中で身をひるがえして切りつける近距離攻撃。必ず命中し、相手のよける効果を受けない。",
    skill2Element: "wind",
    abilityName: "かたやぶり",
    abilityDesc: "相手のアビリティの効果を無視してわざを出せる。",
    appearance: { ...base.appearance, species: "megahawlucha", form: "bird" },
  };
}

// メガガメノデス (battle-only form, user spec
// 2026-12-08): built from the base ガメノデス when its
// trainer spends the ガメノデスナイト. かたいツメ lifts
// his close-range skills x1.3 (battle.tsx); クロス
// チョップ crits at 30% for x1.5 and もろはのずつき's
// 1/8 recoil rides megaRecoilOnHit there.
export function megaBarbaracleFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガガメノデス",
    epithet: "とげだまポケモン",
    elementId: "earth",
    subElementId: "brave",
    hp: 995,
    atk: 45,
    spd: 30,
    skill1Name: "もろはのずつき",
    skill1Power: 210,
    skill1Desc: "岩の頭で全力でぶつかる近距離攻撃。使うと自分が最大HPの1/8のダメージを受ける。",
    skill1Element: "earth",
    skill2Name: "クロスチョップ",
    skill2Power: 170,
    skill2Desc: "両腕のツメを交差させて切り裂く近距離攻撃。30%で威力が×1.5になる。",
    skill2Element: "brave",
    abilityName: "かたいツメ",
    abilityDesc: "近距離わざの威力が×1.3になる。",
    appearance: { ...base.appearance, species: "megabarbaracle", form: "golem" },
  };
}

// メガニャオニクス (battle-only form, user spec
// 2026-12-08): built from the base ニャオニクス when
// its trainer spends the ニャオニクスナイト. トレース
// copies a random standing foe's ability when she mega
// evolves (battle.tsx applyItemEffect); みわくのボイス
// hits the whole foe party at 30% confusion.
export function megaMeowsticFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガニャオニクス",
    epithet: "よくせいポケモン",
    elementId: "faker",
    subElementId: null,
    hp: 950,
    atk: 40,
    spd: 40,
    skill1Name: "サイコキネシス",
    skill1Power: 170,
    skill1Desc: "強い念力をぶつける遠距離攻撃。30%で相手のこうげきが1段階下がる。",
    skill1Element: "faker",
    skill2Name: "みわくのボイス",
    skill2Power: 100,
    skill2Desc: "魅惑の歌声で敵全体を攻撃する遠距離攻撃。30%で相手を混乱状態にする。",
    skill2Element: "lovely",
    abilityName: "トレース",
    abilityDesc: "場に出たとき、相手のカード1枚のアビリティをコピーする。",
    appearance: { ...base.appearance, species: "megameowstic", form: "beast" },
  };
}

// メガフラエッテ (battle-only form; the user left this
// spec open on 2026-12-08, so it is built as a balanced
// step up from AZのフラエッテ): usable only on AZの
// フラエッテ via the フラエッテナイト. Keeps フラワー
// ベール, strengthens ムーンフォース and gives マジカル
// シャイン a confusion rider.
export function megaFloetteFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガフラエッテ",
    epithet: "えいえんのはな",
    elementId: "lovely",
    subElementId: null,
    hp: 995,
    atk: 42,
    spd: 45,
    skill1Name: "ムーンフォース",
    skill1Power: 240,
    skill1Desc: "満開の永遠の花に満ちる月の力を撃ち出す遠距離攻撃。30%で相手のこうげきが1段階下がる。",
    skill1Element: "lovely",
    skill2Name: "マジカルシャイン",
    skill2Power: 110,
    skill2Desc: "まばゆい花の光で敵全体を攻撃する遠距離攻撃。30%で相手を混乱状態にする。",
    skill2Element: "lovely",
    abilityName: "フラワーベール",
    abilityDesc: "味方のウィンドタイプのカードは、能力が下がらず、状態異常にならない。",
    appearance: { ...base.appearance, species: "megafloette", form: "fairy" },
  };
}

// メガカラマネロ (battle-only form, user spec
// 2026-12-08): built from the base カラマネロ when its
// trainer spends the カラマネナイト. あまのじゃく flips
// every stage change that lands on him (changeStage in
// battle.tsx), so ばかぢから's self-drop becomes a rise;
// つじぎり crits at 30% for 1.5x (megaMalamarPowerLift).
export function megaMalamarFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガカラマネロ",
    epithet: "ぎゃくてんポケモン",
    elementId: "dark",
    subElementId: "faker",
    hp: 1055,
    atk: 40,
    spd: 30,
    skill1Name: "つじぎり",
    skill1Power: 170,
    skill1Desc: "闇に紛れて一閃する近距離攻撃。30%で急所に当たり、威力が×1.5になる。",
    skill1Element: "dark",
    skill2Name: "ばかぢから",
    skill2Power: 200,
    skill2Desc: "怪力で叩きつぶす近距離攻撃。使うと自分のこうげきが1段階下がる。",
    skill2Element: "brave",
    abilityName: "あまのじゃく",
    abilityDesc: "自分の能力のアップと低下の効果が逆になる。",
    appearance: { ...base.appearance, species: "megamalamar", form: "beast" },
  };
}

// ジガルデ (パーフェクトフォルム): the form スワーム
// チェンジ raises him into at half HP — bigger HP /
// stats, its own ability and the LR third skill
// コアパニッシャー at 140 (see battle.tsx thirdSkillOf).
export function perfectZygardeFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "ジガルデ（パーフェクトフォルム）",
    epithet: "秩序の番人",
    elementId: "dragon",
    subElementId: "earth",
    // HP依存 (player spec 2026-12-10): the perfect form's
    // max HP is the base ジガルデ's own HP (1500), never a
    // fixed separate value.
    hp: base.hp,
    atk: 45,
    spd: 30,
    skill1Name: "サウザンドアロー",
    skill1Power: 240,
    skill1Desc: "無数の矢を放ち敵1体を攻撃する遠距離攻撃。ウィンドのカードにも当たる。",
    skill1Element: "earth",
    skill2Name: "サウザンドウェーブ",
    skill2Power: 120,
    skill2Desc: "大地の波動で敵全体を攻撃する近距離攻撃。30%で相手のすばやさが1段階下がる。",
    skill2Element: "earth",
    abilityName: "オーラブレイク",
    abilityDesc: "ラブリーとダークネスのわざの威力が×0.8になる。",
    appearance: { ...base.appearance, species: "zygardeperfect", form: "humanoid" },
  };
}

// 源義経（究極体） (user spec, 2026-12-10): the form
// 最凶の鬼武者 raises 源義経（鬼武者） into at half
// HP, at full HP — バトル/ホラー, HP 550, こうげき
// 50, すばやさ 45. His ability keeps ignoring foe
// abilities and also cuts the damage he takes by
// 20% (battle.tsx dqDamageTaken). 八艘飛び (ホラー,
// melee, all foes, 140) can leave foes flinching at
// 30%, 赤だ。 (バトル, melee, single, 260) is a
// plain heavy cut, and his LR-only third skill
// 伝説の弓射 (バトル, ranged, random targets,
// 50 x5 hits, per-hit 30% すばやさ drop, CT2) lives
// in battle.tsx's thirdSkillOf / bow resolver.
export function yoshitsuneUltimateFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "源義経（究極体）",
    epithet: "かつての英雄",
    elementId: "brave",
    subElementId: "horror",
    hp: base.hp,
    atk: 50,
    spd: 45,
    skill1Name: "八艘飛び",
    skill1Power: 140,
    skill1Desc: "八艘飛びで相手全体を近距離から斬る。30%の確率で相手をすくみ状態にする。",
    skill1Element: "horror",
    skill2Name: "赤だ。",
    skill2Power: 260,
    skill2Desc: "赤だ。の一撃で敵1体を近距離から斬る。",
    skill2Element: "brave",
    abilityName: "最凶の鬼武者",
    abilityDesc: "自分のわざは、相手のアビリティの効果を無視する。ぼうぎょが上がって受けるダメージを20%減らす。第3の技「伝説の弓射」も持つ。",
    appearance: { ...base.appearance, species: "yoshitsune-ultimate", form: "humanoid" },
  };
}

// メガジガルデ: only a パーフェクトフォルム ジガルデ
// holding ジガルデナイト can reach this form — the
// perfect form's skills at x1.2 power (288 / 144, and
// コアパニッシャー at 168 via thirdSkillOf).
export function megaZygardeFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガジガルデ",
    epithet: "秩序の番人",
    elementId: "dragon",
    subElementId: "earth",
    // HP依存 (player spec 2026-12-10): メガジガルデ's max
    // HP is likewise the base ジガルデ's HP, inherited
    // through the perfect form it is built from.
    hp: base.hp,
    atk: 50,
    spd: 35,
    skill1Name: "サウザンドアロー",
    skill1Power: 288,
    skill1Desc: "無数の矢を放ち敵1体を攻撃する遠距離攻撃。ウィンドのカードにも当たる。",
    skill1Element: "earth",
    skill2Name: "サウザンドウェーブ",
    skill2Power: 144,
    skill2Desc: "大地の波動で敵全体を攻撃する近距離攻撃。30%で相手のすばやさが1段階下がる。",
    skill2Element: "earth",
    abilityName: "かんぜんたいせい",
    abilityDesc: "ぼうぎょが上がって受けるダメージが20%少なくなる。",
    appearance: { ...base.appearance, species: "megazygarde", form: "serpent" },
  };
}

// メガガルーラ (battle-only form, player spec 2026-12-10):
// built from the base ガルーラ when its trainer spends the
// ガルーラナイト. バトル, HP 500, こうげき 45, すばやさ 35.
// おやこあい strikes a second time with every close-range
// skill at half power (see battle.tsx's second-hit helper);
// ドレインパンチ drains half the damage dealt through the
// shared DRAIN_ON_HIT table, and グロウパンチ can raise his
// own こうげき (battle.tsx).
export function megaKangaskhanFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガガルーラ",
    epithet: "おやこポケモン",
    elementId: "brave",
    subElementId: null,
    hp: 950,
    atk: 45,
    spd: 35,
    skill1Name: "ドレインパンチ",
    skill1Power: 150,
    skill1Desc: "子供と一緒に殴りつける近距離攻撃。与えたダメージの1/2だけHPを回復する。",
    skill1Element: "brave",
    skill2Name: "グロウパンチ",
    skill2Power: 150,
    skill2Desc: "力を溜めて殴る近距離攻撃。20%の確率で自分のこうげきが1段階上がる。",
    skill2Element: "brave",
    abilityName: "おやこあい",
    abilityDesc: "自分の近距離わざは、1回のターンに2回攻撃する。2回目の威力は×0.5になる。",
    appearance: { ...base.appearance, species: "megakangaskhan", form: "beast" },
  };
}

// メガヤドラン (battle-only form, player spec 2026-12-10):
// built from the base ヤドラン when its trainer spends the
// ヤドランナイト. ウォータ/サイコ, HP 500, こうげき 36,
// すばやさ 15. シェルアーマー sheds 20% of the damage he
// takes (battle.tsx's damage-taken chain); ねっとう burns
// and サイコキネシス confuses at 30% (megaStatusOnHit).
export function megaSlowbroFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガヤドラン",
    epithet: "やどかりポケモン",
    elementId: "water",
    subElementId: "psycho",
    hp: 950,
    atk: 36,
    spd: 15,
    skill1Name: "ねっとう",
    skill1Power: 180,
    skill1Desc: "熱い水を遠距離から浴びせる。30%の確率で相手をやけど状態にする。",
    skill1Element: "water",
    skill2Name: "サイコキネシス",
    skill2Power: 190,
    skill2Desc: "不思議な念力で遠距離から攻撃する。30%の確率で相手を混乱状態にする。",
    skill2Element: "psycho",
    abilityName: "シェルアーマー",
    abilityDesc: "ぼうぎょが上がって受けるダメージを20%減らす。",
    appearance: { ...base.appearance, species: "megaslowbro", form: "beast" },
  };
}

export function megaFeraligatrFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガオーダイル",
    epithet: "あごポケモン",
    elementId: "water",
    subElementId: "dragon",
    hp: 1055,
    atk: 50,
    spd: 40,
    skill1Name: "アクアジェット",
    skill1Power: 150,
    skill1Desc: "水をまとって敵1体に突進する近距離攻撃。先制で使える。",
    skill1Element: "water",
    skill2Name: "とっしん",
    skill2Power: 220,
    skill2Desc: "敵1体に突進する近距離攻撃。使用後、反動で自分のHPが最大HPの1/8減る。",
    skill2Element: "brave",
    abilityName: "ドラゴンスキン",
    abilityDesc: "ノーンタイプのわざがドラゴンタイプになる。さらに、そのわざの威力が1.2倍になる。",
    appearance: { ...base.appearance, species: "megaferaligatr", form: "beast" },
  };
}

// メガデンリュウ (battle-only form): built from the base
// デンリュウ when its trainer spends the デンリュウナイト.
// かたやぶり lets his strikes ignore the foe's ability
// effects in battle.tsx (shared with メガギャラドス), and
// his 10まんボルト can paralyze at 30% there too.
export function megaAmpharosFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガデンリュウ",
    epithet: "ライトポケモン",
    elementId: "thunder",
    subElementId: "dragon",
    hp: 950,
    atk: 35,
    spd: 20,
    skill1Name: "りゅうのはどう",
    skill1Power: 240,
    skill1Desc: "龍の波動で敵1体を撃つ遠距離攻撃。",
    skill1Element: "dragon",
    skill2Name: "10まんボルト",
    skill2Power: 220,
    skill2Desc: "強烈な電撃で敵1体を撃つ遠距離攻撃。30%の確率で相手を麻痺状態にする。",
    skill2Element: "thunder",
    abilityName: "かたやぶり",
    abilityDesc: "相手のアビリティの効果を無視して、わざを当てる。",
    appearance: { ...base.appearance, species: "megaampharos", form: "beast" },
  };
}

// メガハガネール (battle-only form): built from the base
// ハガネール when its trainer spends the ハガネールナイト.
// すなのちから runs his メタル / グラウンド skills at
// 1.3x, and ヘビーボンバー swells to 270 when he acts
// last in the round (see battle.tsx).
export function megaSteelixFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガハガネール",
    epithet: "てつへびポケモン",
    elementId: "metal",
    subElementId: "earth",
    hp: 1055,
    atk: 45,
    spd: 10,
    skill1Name: "ヘビーボンバー",
    skill1Power: 240,
    skill1Desc: "鋼の巨体で敵1体を叩き潰す近距離攻撃。最後に行動すると威力が270になる。",
    skill1Element: "metal",
    skill2Name: "じしん",
    skill2Power: 130,
    skill2Desc: "地面を揺らして敵全体を攻撃する近距離攻撃。",
    skill2Element: "earth",
    abilityName: "すなのちから",
    abilityDesc: "メタルタイプとグラウンドタイプのわざの威力が1.3倍になる。",
    appearance: { ...base.appearance, species: "megasteelix", form: "serpent" },
  };
}

// メガハッサム (battle-only form): built from the base
// ハッサム when its trainer spends the ハッサムナイト.
// テクニシャン runs his skills of power 150 or less at
// 1.5x, and バレットパンチ strikes with priority (see
// battle.tsx).
export function megaScizorFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガハッサム",
    epithet: "はさみポケモン",
    elementId: "creepy",
    subElementId: "metal",
    hp: 845,
    atk: 42,
    spd: 40,
    skill1Name: "バレットパンチ",
    skill1Power: 120,
    skill1Desc: "弾丸のような速さで敵1体を殴る近距離攻撃。先制で使える。",
    skill1Element: "metal",
    skill2Name: "とんぼがえり",
    skill2Power: 150,
    skill2Desc: "敵1体を打ちつけて跳ね返る近距離攻撃。",
    skill2Element: "creepy",
    abilityName: "テクニシャン",
    abilityDesc: "威力150以下のわざの威力が1.5倍になる。",
    appearance: { ...base.appearance, species: "megascizor", form: "beast" },
  };
}

// メガヘラクロス (battle-only form): built from the base
// ヘラクロス when its trainer spends the ヘラクロスナイト.
// スキルリンク makes his multi-hit skills always land
// their maximum five hits (see battle.tsx).
export function megaHeracrossFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガヘラクロス",
    epithet: "いっかくポケモン",
    elementId: "creepy",
    subElementId: "brave",
    hp: 950,
    atk: 50,
    spd: 40,
    skill1Name: "ミサイルばり",
    skill1Power: 55,
    skill1Desc: "針を5回連続で放つ近距離攻撃。スキルリンクで必ず5回当たる（威力55×5）。",
    skill1Element: "creepy",
    skill2Name: "ロックブラスト",
    skill2Power: 55,
    skill2Desc: "岩を5回連続で放つ遠距離攻撃。スキルリンクで必ず5回当たる（威力55×5）。",
    skill2Element: "earth",
    abilityName: "スキルリンク",
    abilityDesc: "連続で攻撃するわざが、必ず最大の回数で当たる。",
    appearance: { ...base.appearance, species: "megaheracross", form: "beast" },
  };
}

// メガエアームド (battle-only form): built from the base
// エアームド when its trainer spends the エアームドナイト.
// すじがねいり lets his strikes ignore the foe's ability
// effects in battle.tsx (shared with かたやぶり), ブレイブ
// バード carries the 1/8-of-max-HP recoil there, and
// はがねのつばさ can raise his own こうげき at 30%.
export function megaSkarmoryFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガエアームド",
    epithet: "よろいどりポケモン",
    elementId: "metal",
    subElementId: "wind",
    hp: 845,
    atk: 50,
    spd: 45,
    skill1Name: "ブレイブバード",
    skill1Power: 220,
    skill1Desc: "敵1体に突っ込む近距離攻撃。使用後、反動で自分のHPが最大HPの1/8減る。",
    skill1Element: "wind",
    skill2Name: "はがねのつばさ",
    skill2Power: 200,
    skill2Desc: "鋼の翼で敵1体を切り裂く近距離攻撃。30%の確率で自分のこうげきが1段階アップする。",
    skill2Element: "metal",
    abilityName: "すじがねいり",
    abilityDesc: "自分のわざは、相手のアビリティの効果を無視して当たる。",
    appearance: { ...base.appearance, species: "megaskarmory", form: "beast" },
  };
}

// メガヘルガー (battle-only form): built from the base
// ヘルガー when its trainer spends the ヘルガナイト.
// ソーラーパワー runs his attacks one こうげき stage
// higher (x1.2) while the field is under ひでり, at the
// cost of 1/8 of his max HP at the end of each such turn
// (see battle.tsx). かえんほうしゃ can burn at 30% and
// あくのはどう can leave the foe すくみ at 30% there.
export function megaHoundoomFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガヘルガー",
    epithet: "ダークポケモン",
    elementId: "dark",
    subElementId: "flame",
    hp: 905,
    atk: 45,
    spd: 45,
    skill1Name: "かえんほうしゃ",
    skill1Power: 230,
    skill1Desc: "炎を吹きかけて敵1体を焼く遠距離攻撃。30%の確率で相手をやけど状態にする。",
    skill1Element: "flame",
    skill2Name: "あくのはどう",
    skill2Power: 200,
    skill2Desc: "悪の波動で敵1体を撃つ遠距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill2Element: "dark",
    abilityName: "ソーラーパワー",
    abilityDesc: "「ひでり」状態のとき、こうげきが1段階アップする。ただし、ターン終了時に自分のHPが最大HPの1/8減る。",
    appearance: { ...base.appearance, species: "megahoundoom", form: "beast" },
  };
}

// メガバンギラス (battle-only form): built from the base
// バンギラス when its trainer spends the バンギラスナイト.
// すなおこし keeps the field under a sandstorm for as
// long as he stands: at the end of each turn every card
// that is neither グラウンド nor メタル takes 1/16 of
// its max HP (see battle.tsx). ストーンエッジ swells to
// x1.5 power at 30%, and かみくだく can drop the foe's
// こうげき a stage at 30% there.
export function megaTyranitarFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガバンギラス",
    epithet: "よろいポケモン",
    elementId: "earth",
    subElementId: "dark",
    hp: 1100,
    atk: 50,
    spd: 30,
    skill1Name: "ストーンエッジ",
    skill1Power: 230,
    skill1Desc: "鋭い岩で敵1体を切り裂く近距離攻撃。30%の確率で威力が1.5倍になる。",
    skill1Element: "earth",
    skill2Name: "かみくだく",
    skill2Power: 200,
    skill2Desc: "牙で敵1体を噛み砕く近距離攻撃。30%の確率で相手のこうげきが1段階低下する。",
    skill2Element: "dark",
    abilityName: "すなおこし",
    abilityDesc: "メガシンカした時から、場にいる間ずっと「すなあらし」状態になる。すなあらし中は、グラウンドタイプ・メタルタイプ以外のカードが、ターン終了時に最大HPの1/16のダメージを受ける。",
    appearance: { ...base.appearance, species: "megatyranitar", form: "beast" },
  };
}

// メガジュカイン (battle-only form): built from the base
// ジュカイン when its trainer spends the ジュカインナイト.
// ひらいしん swallows electric hits and feeds his
// こうげき (shared with メガライチュウY in battle.tsx),
// and リーフストーム drops his own こうげき a stage
// after use there.
export function megaSceptileFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガジュカイン",
    epithet: "みつりんポケモン",
    elementId: "leaf",
    subElementId: "dragon",
    hp: 845,
    atk: 45,
    spd: 50,
    skill1Name: "リーフストーム",
    skill1Power: 270,
    skill1Desc: "葉の嵐で敵1体を撃つ遠距離攻撃。使用後、自分のこうげきが1段階低下する。",
    skill1Element: "leaf",
    skill2Name: "りゅうのはどう",
    skill2Power: 200,
    skill2Desc: "龍の波動で敵1体を撃つ遠距離攻撃。",
    skill2Element: "dragon",
    abilityName: "ひらいしん",
    abilityDesc: "エレキタイプのわざを受けたとき、そのダメージを無効にして、こうげきが1段階アップする。",
    appearance: { ...base.appearance, species: "megasceptile", form: "beast" },
  };
}

// メガバシャーモ (battle-only form): built from the base
// バシャーモ when its trainer spends the バシャーモナイト.
// かそく raises his すばやさ a stage at the end of each
// turn, フレアドライブ recoils for 1/8 of his max HP and
// can burn at 30%, and とびひざげり crashes for 1/4 of
// his max HP when it misses (see battle.tsx).
export function megaBlazikenFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガバシャーモ",
    epithet: "バーンポケモン",
    elementId: "flame",
    subElementId: "brave",
    hp: 950,
    atk: 50,
    spd: 40,
    skill1Name: "フレアドライブ",
    skill1Power: 260,
    skill1Desc: "炎をまとって敵1体に突進する近距離攻撃。使用後、自分のHPが最大HPの1/8減る。30%の確率で相手をやけど状態にする。",
    skill1Element: "flame",
    skill2Name: "とびひざげり",
    skill2Power: 240,
    skill2Desc: "跳び膝蹴りで敵1体を蹴る近距離攻撃。外すと、自分のHPが最大HPの1/4減る。",
    skill2Element: "brave",
    abilityName: "かそく",
    abilityDesc: "ターン終了時に、自分のすばやさが1段階アップする。",
    appearance: { ...base.appearance, species: "megablaziken", form: "beast" },
  };
}

// メガラグラージ (battle-only form): built from the base
// ラグラージ when its trainer spends the ラグラージナイト.
// すいすい lifts his すばやさ a stage while a foe on the
// field is ずぶ濡れ, and たきのぼり can leave the foe
// すくみ at 30% (see battle.tsx).
export function megaSwampertFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガラグラージ",
    epithet: "ぬまうおポケモン",
    elementId: "water",
    subElementId: "earth",
    hp: 1100,
    atk: 50,
    spd: 30,
    skill1Name: "たきのぼり",
    skill1Power: 220,
    skill1Desc: "激流に乗って敵1体に体当たりする近距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill1Element: "water",
    skill2Name: "じしん",
    skill2Power: 130,
    skill2Desc: "地面を揺らして敵全体を攻撃する近距離攻撃。",
    skill2Element: "earth",
    abilityName: "すいすい",
    abilityDesc: "場に「ずぶ濡れ」状態の相手がいるとき、自分のすばやさが1段階アップする。",
    appearance: { ...base.appearance, species: "megaswampert", form: "beast" },
  };
}

// メガサーナイト (battle-only form): built from the base
// サーナイト when its trainer spends the サーナイトナイト.
// フェアリースキン turns her ノーン skills into
// ラブリー at 1.2x power, and サイコキネシス can drop
// the foe's こうげき a stage at 30% (see battle.tsx).
export function megaGardevoirFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガサーナイト",
    epithet: "ほうようポケモン",
    elementId: "faker",
    subElementId: "lovely",
    hp: 845,
    atk: 45,
    spd: 35,
    skill1Name: "ハイパーボイス",
    skill1Power: 120,
    skill1Desc: "大音声で敵全体を撃つ遠距離攻撃。フェアリースキンでラブリータイプになる。",
    skill1Element: "normal",
    skill2Name: "サイコキネシス",
    skill2Power: 240,
    skill2Desc: "超能力で敵1体を撃つ遠距離攻撃。30%の確率で相手のこうげきが1段階低下する。",
    skill2Element: "faker",
    abilityName: "フェアリースキン",
    abilityDesc: "ノーンタイプのわざが、ラブリータイプになる。さらに、そのわざの威力が×1.2になる。",
    appearance: { ...base.appearance, species: "megagardevoir", form: "human" },
  };
}

// メガヤミラミ (battle-only form): built from the base
// ヤミラミ when its trainer spends the ヤミラミナイト.
// マジックミラー bounces status riders back at the
// attacker, イカサマ swells to x1.3 against a foe whose
// こうげき beats his, and シャドークロー swells to
// x1.5 at 30% (see battle.tsx).
export function megaSableyeFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガヤミラミ",
    epithet: "あんこくポケモン",
    elementId: "dark",
    subElementId: "horror",
    hp: 1055,
    atk: 35,
    spd: 10,
    skill1Name: "イカサマ",
    skill1Power: 200,
    skill1Desc: "相手の力を利用して敵1体を叩く近距離攻撃。相手のこうげきが自分より高いとき、威力が×1.3になる。",
    skill1Element: "dark",
    skill2Name: "シャドークロー",
    skill2Power: 180,
    skill2Desc: "影の爪で敵1体を切り裂く近距離攻撃。30%の確率で威力が×1.5になる。",
    skill2Element: "horror",
    abilityName: "マジックミラー",
    abilityDesc: "相手が自分に使う、状態異常を与えるわざの追加効果を、そのまま相手に跳ね返す。",
    appearance: { ...base.appearance, species: "megasableye", form: "beast" },
  };
}

// メガクチート (battle-only form): built from the base
// クチート when its trainer spends the クチートナイト.
// ちからもち runs his close-range skills at 1.5x power
// (shared with メガスターミー in battle.tsx),
// じゃれつく can drop the foe's こうげき a stage at
// 30%, and アイアンヘッド can leave it すくみ at 30%.
export function megaMawileFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガクチート",
    epithet: "あざむきポケモン",
    elementId: "metal",
    subElementId: "lovely",
    hp: 905,
    atk: 50,
    spd: 25,
    skill1Name: "じゃれつく",
    skill1Power: 200,
    skill1Desc: "じゃれついて敵1体を叩く近距離攻撃。30%の確率で相手のこうげきが1段階低下する。",
    skill1Element: "lovely",
    skill2Name: "アイアンヘッド",
    skill2Power: 180,
    skill2Desc: "鉄の頭で敵1体に頭突きする近距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill2Element: "metal",
    abilityName: "ちからもち",
    abilityDesc: "近距離のわざの威力が×1.5になる。",
    appearance: { ...base.appearance, species: "megamawile", form: "human" },
  };
}

// メガボスゴドラ (battle-only form): built from the base
// ボスゴドラ when its trainer spends the ボスゴドラナイト.
// フィルター shaves 20% off any damage that hits his
// weakness, and アイアンヘッド can leave the foe
// すくみ at 30% (see battle.tsx).
export function megaAggronFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガボスゴドラ",
    epithet: "てっこうポケモン",
    elementId: "metal",
    subElementId: null,
    hp: 1100,
    atk: 45,
    spd: 10,
    skill1Name: "アイアンヘッド",
    skill1Power: 200,
    skill1Desc: "鉄の頭で敵1体に頭突きする近距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill1Element: "metal",
    skill2Name: "じしん",
    skill2Power: 130,
    skill2Desc: "地面を揺らして敵全体を攻撃する近距離攻撃。",
    skill2Element: "earth",
    abilityName: "フィルター",
    abilityDesc: "弱点タイプのわざから受けるダメージを、20%軽減する。",
    appearance: { ...base.appearance, species: "megaaggron", form: "beast" },
  };
}

// メガチャーレム (battle-only form): built from the base
// チャーレム when its trainer spends the チャーレムナイト.
// ヨガパワー runs his close-range skills at 1.5x power
// (shared ちからもち lift in battle.tsx), とびひざげり
// crashes for 1/4 of his max HP on a whiff (shared with
// メガバシャーモ there), and しねんのずつき can leave
// the foe すくみ at 30% (shared with メガスターミー).
export function megaMedichamFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガチャーレム",
    epithet: "めいそうポケモン",
    elementId: "brave",
    subElementId: "faker",
    hp: 845,
    atk: 45,
    spd: 40,
    skill1Name: "とびひざげり",
    skill1Power: 240,
    skill1Desc: "跳び膝蹴りで敵1体を蹴る近距離攻撃。外すと、自分のHPが最大HPの1/4減る。",
    skill1Element: "brave",
    skill2Name: "しねんのずつき",
    skill2Power: 200,
    skill2Desc: "念力をこめた頭突きで敵1体を撃つ近距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill2Element: "faker",
    abilityName: "ヨガパワー",
    abilityDesc: "近距離のわざの威力が×1.5になる。",
    appearance: { ...base.appearance, species: "megamedicham", form: "human" },
  };
}

// メガライボルト (battle-only form): built from the base
// ライボルト when its trainer spends the ライボルトナイト.
// いかく drops every foe's こうげき a stage the moment
// he mega evolves, 10まんボルト can paralyse at 30%,
// and オーバーヒート drops his own こうげき a stage
// after use (see battle.tsx).
export function megaManectricFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガライボルト",
    epithet: "ほうでんポケモン",
    elementId: "thunder",
    subElementId: null,
    hp: 845,
    atk: 45,
    spd: 45,
    skill1Name: "10まんボルト",
    skill1Power: 240,
    skill1Desc: "雷で敵1体を撃つ遠距離攻撃。30%の確率で相手を麻痺状態にする。",
    skill1Element: "thunder",
    skill2Name: "オーバーヒート",
    skill2Power: 260,
    skill2Desc: "灼熱の炎で敵1体を焼く遠距離攻撃。使用後、自分のこうげきが1段階低下する。",
    skill2Element: "flame",
    abilityName: "いかく",
    abilityDesc: "メガシンカ時、相手全員のこうげきが1段階低下する。",
    appearance: { ...base.appearance, species: "megamanectric", form: "beast" },
  };
}

// メガサメハダー (battle-only form): built from the base
// サメハダー when its trainer spends the サメハダナイト.
// がんじょうあご runs his biting skills at 1.5x power,
// かみくだく can drop the foe's こうげき a stage at
// 30%, and たきのぼり can leave it すくみ at 30%
// (see battle.tsx).
export function megaSharpedoFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガサメハダー",
    epithet: "らんぼうポケモン",
    elementId: "water",
    subElementId: "dark",
    hp: 845,
    atk: 50,
    spd: 45,
    skill1Name: "かみくだく",
    skill1Power: 170,
    skill1Desc: "牙で敵1体を噛み砕く近距離攻撃。30%の確率で相手のこうげきが1段階低下する。",
    skill1Element: "dark",
    skill2Name: "たきのぼり",
    skill2Power: 220,
    skill2Desc: "激流に乗って敵1体に体当たりする近距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill2Element: "water",
    abilityName: "がんじょうあご",
    abilityDesc: "「かみくだく」のような、かみつく系のわざの威力が×1.5になる。",
    appearance: { ...base.appearance, species: "megasharpedo", form: "beast" },
  };
}

// メガバクーダ (battle-only form): built from the base
// バクーダ when its trainer spends the バクーダナイト.
// ちからずく trades だいちのちから's speed drop for
// 1.3x power, and ふんか weakens to 100 once his HP is
// at half or below (see battle.tsx).
export function megaCameruptFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガバクーダ",
    epithet: "ふんかポケモン",
    elementId: "flame",
    subElementId: "earth",
    hp: 950,
    atk: 45,
    spd: 10,
    skill1Name: "ふんか",
    skill1Power: 150,
    skill1Desc: "噴火の力で敵全体を焼く遠距離攻撃。自分のHPが最大HPの1/2以下のとき、威力が100になる。",
    skill1Element: "flame",
    skill2Name: "だいちのちから",
    skill2Power: 220,
    skill2Desc: "大地の力で敵1体を撃つ遠距離攻撃。ちからずくで追加効果がなくなる代わりに、威力が×1.3になる。",
    skill2Element: "earth",
    abilityName: "ちからずく",
    abilityDesc: "追加効果のあるわざの追加効果がなくなる代わりに、威力が×1.3になる。",
    appearance: { ...base.appearance, species: "megacamerupt", form: "beast" },
  };
}

// メガチルタリス (battle-only form): built from the base
// チルタリス when its trainer spends the チルタリスナイト.
// フェアリースキン is shared with メガサーナイト in
// battle.tsx, and ドラゴンダイブ can leave the foe
// すくみ at 30% there.
export function megaAltariaFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガチルタリス",
    epithet: "ハミングポケモン",
    elementId: "dragon",
    subElementId: "lovely",
    hp: 920,
    atk: 40,
    spd: 35,
    skill1Name: "ハイパーボイス",
    skill1Power: 120,
    skill1Desc: "大音声で敵全体を撃つ遠距離攻撃。フェアリースキンでラブリータイプになる。",
    skill1Element: "normal",
    skill2Name: "ドラゴンダイブ",
    skill2Power: 220,
    skill2Desc: "龍の力で敵1体に突進する近距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill2Element: "dragon",
    abilityName: "フェアリースキン",
    abilityDesc: "ノーンタイプのわざが、ラブリータイプになる。さらに、そのわざの威力が×1.2になる。",
    appearance: { ...base.appearance, species: "megaaltaria", form: "beast" },
  };
}

// メガジュペッタ (battle-only form): built from the base
// ジュペッタ when its trainer spends the ジュペッタナイト.
// いたずらごころ lets his status-rider skills strike
// first, シャドークロー swells to x1.5 at 30% (shared
// with メガヤミラミ in battle.tsx), and かみなりパンチ
// can paralyse at 30% there.
export function megaBanetteFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガジュペッタ",
    epithet: "ぬいぐるみポケモン",
    elementId: "horror",
    subElementId: null,
    hp: 845,
    atk: 50,
    spd: 30,
    skill1Name: "シャドークロー",
    skill1Power: 200,
    skill1Desc: "影の爪で敵1体を切り裂く近距離攻撃。30%の確率で威力が×1.5になる。",
    skill1Element: "horror",
    skill2Name: "かみなりパンチ",
    skill2Power: 180,
    skill2Desc: "電気の拳で敵1体を殴る近距離攻撃。30%の確率で相手を麻痺状態にする。",
    skill2Element: "thunder",
    abilityName: "いたずらごころ",
    abilityDesc: "状態異常を与える効果があるわざを、先制で使える。",
    appearance: { ...base.appearance, species: "megabanette", form: "human" },
  };
}

// メガチリーン (battle-only form): built from the base
// チリーン when its trainer spends the チリーンナイト.
// ふゆう nullifies グラウンド damage in battle.tsx, and
// サイコノイズ seals the foe's healing for 2 turns
// there. ばくおんぱ is a ノーン skill.
export function megaChimechoFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガチリーン",
    epithet: "ふうりんポケモン",
    elementId: "faker",
    subElementId: "metal",
    hp: 950,
    atk: 35,
    spd: 30,
    skill1Name: "サイコノイズ",
    skill1Power: 200,
    skill1Desc: "不快な音波で敵1体を撃つ遠距離攻撃。当たった相手は2ターンの間、回復効果を受けられなくなる。",
    skill1Element: "faker",
    skill2Name: "ばくおんぱ",
    skill2Power: 130,
    skill2Desc: "大音響で敵全体を撃つ遠距離攻撃。",
    skill2Element: "normal",
    abilityName: "ふゆう",
    abilityDesc: "グラウンドタイプのわざを受けない。",
    appearance: { ...base.appearance, species: "megachimecho", form: "beast" },
  };
}

// メガアブソル (battle-only form): built from the base
// アブソル when its trainer spends the アブソルナイト.
// マジックミラー is shared with メガヤミラミ in
// battle.tsx, ふいうち strikes first but only lands
// while a foe is attacking that round, and つじぎり
// swells to x1.5 at 30% there.
export function megaAbsolFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガアブソル",
    epithet: "わざわいポケモン",
    elementId: "dark",
    subElementId: null,
    hp: 800,
    atk: 50,
    spd: 45,
    skill1Name: "ふいうち",
    skill1Power: 220,
    skill1Desc: "不意を突いて敵1体を斬る近距離攻撃。先制で使える。ただし、相手がそのターンに攻撃わざを使うときだけ成功する。",
    skill1Element: "dark",
    skill2Name: "つじぎり",
    skill2Power: 200,
    skill2Desc: "辻斬りの剣で敵1体を斬る近距離攻撃。30%の確率で威力が×1.5になる。",
    skill2Element: "dark",
    abilityName: "マジックミラー",
    abilityDesc: "相手が自分に使う、状態異常を与えるわざの追加効果を、そのまま相手に跳ね返す。",
    appearance: { ...base.appearance, species: "megaabsol", form: "beast" },
  };
}

// メガアブソルZ (battle-only form): built from the base
// アブソル when its trainer spends the アブソルナイトZ.
// きれあじ runs his cutting skills at 1.5x in
// battle.tsx, シャドークロー can swell a further 1.5x
// at 30% there, and his ふいうち shares Mega Absol's
// ambush rule.
export function megaAbsolZFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガアブソルZ",
    epithet: "わざわいポケモン",
    elementId: "dark",
    subElementId: "horror",
    hp: 800,
    atk: 50,
    spd: 50,
    skill1Name: "シャドークロー",
    skill1Power: 150,
    skill1Desc: "影の爪で敵1体を切り裂く近距離攻撃。きれあじで威力が×1.5になる。さらに30%の確率で威力が×1.5になる。",
    skill1Element: "horror",
    skill2Name: "ふいうち",
    skill2Power: 180,
    skill2Desc: "不意を突いて敵1体を斬る近距離攻撃。先制で使える。ただし、相手がそのターンに攻撃わざを使うときだけ成功する。",
    skill2Element: "dark",
    abilityName: "きれあじ",
    abilityDesc: "爪や刃で切るわざの威力が、×1.5になる。",
    appearance: { ...base.appearance, species: "megaabsolz", form: "beast" },
  };
}

// メガボーマンダ (battle-only form): built from the
// base ボーマンダ when its trainer spends the
// ボーマンダナイト. スカイスキン is shared with
// メガカイロス in battle.tsx, and すてみタックル's
// recoil is charged there.
export function megaSalamenceFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガボーマンダ",
    epithet: "ドラゴンポケモン",
    elementId: "dragon",
    subElementId: "wind",
    hp: 995,
    atk: 50,
    spd: 35,
    skill1Name: "ハイパーボイス",
    skill1Power: 120,
    skill1Desc: "大音声で敵全体を撃つ遠距離攻撃。スカイスキンでウィンドタイプになる。",
    skill1Element: "normal",
    skill2Name: "すてみタックル",
    skill2Power: 220,
    skill2Desc: "捨て身で敵1体に突進する近距離攻撃。スカイスキンでウィンドタイプになる。使用後、自分のHPが最大HPの1/8減る。",
    skill2Element: "normal",
    abilityName: "スカイスキン",
    abilityDesc: "ノーンタイプのわざが、ウィンドタイプになる。さらに、そのわざの威力が×1.2になる。",
    appearance: { ...base.appearance, species: "megasalamence", form: "beast" },
  };
}

// メガメタグロス (battle-only form): built from the
// base メタグロス when its trainer spends the
// メタグロスナイト. かたいツメ runs his close-range
// skills at 1.3x in battle.tsx, コメットパンチ can
// raise his こうげき at 30% there, and
// しねんのずつき can leave the foe すくみ at 30%.
export function megaMetagrossFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガメタグロス",
    epithet: "てつあしポケモン",
    elementId: "metal",
    subElementId: "faker",
    hp: 1055,
    atk: 50,
    spd: 40,
    skill1Name: "コメットパンチ",
    skill1Power: 220,
    skill1Desc: "彗星のような拳で敵1体を殴る近距離攻撃。30%の確率で自分のこうげきが1段階アップする。",
    skill1Element: "metal",
    skill2Name: "しねんのずつき",
    skill2Power: 200,
    skill2Desc: "思念の力で敵1体に頭突きする近距離攻撃。30%の確率で相手をすくみ状態にする。",
    skill2Element: "faker",
    abilityName: "かたいツメ",
    abilityDesc: "近距離のわざの威力が×1.3になる。",
    appearance: { ...base.appearance, species: "megametagross", form: "beast" },
  };
}

// メガラティアス (battle-only form): built from the
// base ラティアス when its trainer spends the
// ラティアスナイト. ふゆう is shared with メガチリーン
// in battle.tsx, りゅうせいぐん drops her own
// こうげき after use there, and サイコキネシス can
// lower the foe's こうげき at 30%.
export function megaLatiasFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガラティアス",
    epithet: "空を舞う守護竜",
    elementId: "dragon",
    subElementId: "faker",
    hp: 950,
    atk: 40,
    spd: 45,
    skill1Name: "りゅうせいぐん",
    skill1Power: 270,
    skill1Desc: "流星群で敵1体を撃つ遠距離攻撃。使用後、自分のこうげきが1段階低下する。",
    skill1Element: "dragon",
    skill2Name: "サイコキネシス",
    skill2Power: 220,
    skill2Desc: "念力で敵1体を撃つ遠距離攻撃。30%の確率で相手のこうげきが1段階低下する。",
    skill2Element: "faker",
    abilityName: "ふゆう",
    abilityDesc: "グラウンドタイプのわざを受けない。",
    appearance: { ...base.appearance, species: "megalatias", form: "beast" },
  };
}

// メガラティオス (battle-only form): built from the
// base ラティオス when its trainer spends the
// ラティオスナイト. He shares メガラティアス's kit in
// battle.tsx: ふゆう, りゅうせいぐん's self drop and
// サイコキネシス's こうげき drop.
export function megaLatiosFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガラティオス",
    epithet: "あおいろの竜",
    elementId: "dragon",
    subElementId: "faker",
    hp: 905,
    atk: 45,
    spd: 50,
    skill1Name: "りゅうせいぐん",
    skill1Power: 270,
    skill1Desc: "流星群で敵1体を撃つ遠距離攻撃。使用後、自分のこうげきが1段階低下する。",
    skill1Element: "dragon",
    skill2Name: "サイコキネシス",
    skill2Power: 220,
    skill2Desc: "念力で敵1体を撃つ遠距離攻撃。30%の確率で相手のこうげきが1段階低下する。",
    skill2Element: "faker",
    abilityName: "ふゆう",
    abilityDesc: "グラウンドタイプのわざを受けない。",
    appearance: { ...base.appearance, species: "megalatios", form: "beast" },
  };
}

// メガレックウザ (battle-only form): built from the
// base レックウザ when its trainer spends the いんせき.
// デルタストリーム keeps the field in 乱気流 while he
// stands (battle.tsx), and ガリョウテンセイ drops his
// own こうげき after use and cools down for 3 turns
// there.
export function megaRayquazaFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガレックウザ",
    epithet: "てんくうポケモン",
    elementId: "dragon",
    subElementId: "wind",
    hp: 1055,
    atk: 50,
    spd: 40,
    skill1Name: "ガリョウテンセイ",
    skill1Power: 300,
    skill1Desc: "天空の画竜点睛で敵1体を撃つ近距離攻撃。使用後、自分のこうげきが1段階低下する。クールタイム3。",
    skill1Element: "wind",
    skill2Name: "ドラゴンクロー",
    skill2Power: 200,
    skill2Desc: "鋭い爪で敵1体を切り裂く近距離攻撃。",
    skill2Element: "dragon",
    abilityName: "デルタストリーム",
    abilityDesc: "メガシンカした時から、場にいる間ずっと「乱気流」状態になる。乱気流の間は、ウィンドタイプのカードが、弱点のわざから受けるダメージが等倍になる。",
    appearance: { ...base.appearance, species: "megarayquaza", form: "beast" },
  };
}

// メガムクホーク (battle-only mega): バトル / ウィンド.
// あまのじゃく flips every stage change that lands on
// him (battle.tsx's changeStage), so インファイト's
// self すばやさ drop becomes a rise; ブレイブバード
// recoils for 1/8 of his max HP there.
export function megaStaraptorFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガムクホーク",
    epithet: "ムクドリポケモン",
    elementId: "brave",
    subElementId: "wind",
    hp: 950,
    atk: 50,
    spd: 45,
    skill1Name: "インファイト",
    skill1Power: 260,
    skill1Desc: "至近距離で敵1体を滅多打ちにする近距離攻撃。使用後、自分のすばやさが1段階低下する（あまのじゃくでアップになる）。",
    skill1Element: "brave",
    skill2Name: "ブレイブバード",
    skill2Power: 220,
    skill2Desc: "身を挺して敵1体に突進する近距離攻撃。使用後、自分のHPが最大HPの1/8減る。",
    skill2Element: "wind",
    abilityName: "あまのじゃく",
    abilityDesc: "能力の段階変化が、逆になる。アップは低下に、低下はアップになる。",
    appearance: { ...base.appearance, species: "megastaraptor", form: "beast" },
  };
}

// メガミミロップ (battle-only mega): バトル. きもったま
// lets her バトル skills bite into ホラー cards at
// neutral damage and shrugs off いかく (battle.tsx);
// とびひざげり crashes on a miss there, and ふいうち
// shares メガアブソル's ambush rule.
export function megaLopunnyFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガミミロップ",
    epithet: "うさぎポケモン",
    elementId: "brave",
    subElementId: null,
    hp: 845,
    atk: 50,
    spd: 50,
    skill1Name: "とびひざげり",
    skill1Power: 240,
    skill1Desc: "跳び上がって膝で敵1体を蹴る近距離攻撃。外すと、自分のHPが最大HPの1/4減る。",
    skill1Element: "brave",
    skill2Name: "ふいうち",
    skill2Power: 170,
    skill2Desc: "先制で使える近距離攻撃。ただし、相手がそのターンに攻撃わざを使うときだけ成功する。",
    skill2Element: "dark",
    abilityName: "きもったま",
    abilityDesc: "バトルタイプのわざが、ホラータイプのカードにも当たる。「いかく」の効果を受けない。",
    appearance: { ...base.appearance, species: "megalopunny", form: "beast" },
  };
}

// メガカイリュー (battle-only mega, player spec
// 2026-12-18): 【UR】ドラゴン・ウィンド、HP1060・
// こうげき47・すばやさ42。マルチスケイルは
// battle.tsx の同名アビリティ処理 (HP満タン時
// 被ダメ30%軽減)。りゅうせいぐん280遠単、命中後
// こうげき1段階低下CT1 (battle.tsx rider)。
// ぼうふう140遠全30%幻CT2。
export function megaDragoniteFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガカイリュー",
    epithet: "ドラゴンポケモン",
    elementId: "dragon",
    subElementId: "wind",
    hp: 1060,
    atk: 47,
    spd: 42,
    skill1Name: "りゅうせいぐん",
    skill1Power: 280,
    skill1Desc: "隕石を降らせて遠距離から相手1体を攻撃する。命中した後、自身のこうげきが1段階低下する。使った後は1ターン使えない。",
    skill1Element: "dragon",
    skill2Name: "ぼうふう",
    skill2Power: 140,
    skill2Desc: "激しい風で遠距離から相手全員を攻撃する。命中した相手に30%の確率で幻を付与する。使った後は2ターン使えない。",
    skill2Element: "wind",
    abilityName: "マルチスケイル",
    abilityDesc: "HPが満タンの時、受けるダメージが30%軽減される。",
    appearance: { ...base.appearance, species: "megadragonite", form: "dragon" },
  };
}

// メガヒードラン (battle-only mega, ヒードラナイト
// 追加 2026-12-18): 【UR暫定】ファイア・メタル、
// HP1070・こうげき48・すばやさ30。みずがためは
// battle.tsx (ウォータ被弾でぼうぎょ+1)。
// マグマストーム280遠単30%やけどCT1、ねっぷう
// 140遠全30%やけどCT2。
export function megaHeatranFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガヒードラン",
    epithet: "熔岩ポケモン",
    elementId: "flame",
    subElementId: "metal",
    hp: 1070,
    atk: 48,
    spd: 30,
    skill1Name: "マグマストーム",
    skill1Power: 280,
    skill1Desc: "熔岩の渦で遠距離から相手1体を攻撃する。命中した相手に30%の確率でやけどを付与する。使った後は1ターン使えない。",
    skill1Element: "flame",
    skill2Name: "ねっぷう",
    skill2Power: 140,
    skill2Desc: "熱い風で遠距離から相手全員を攻撃する。命中した相手に30%の確率でやけどを付与する。使った後は2ターン使えない。",
    skill2Element: "flame",
    abilityName: "みずがため",
    abilityDesc: "ウォータの攻撃を受けた時、ぼうぎょが1段階上昇する。",
    appearance: { ...base.appearance, species: "megaheatran", form: "beast" },
  };
}

// ゲンシグラードン (battle form, べにいろのたま
// 2026-12-19): UR たいりくポケモン グラウンド・
// ファイア HP1080・こうげき50・すばやさ34。
// おわりのだいち / ほのおのパンチ280近単30%やけど
// CT1 / だんがいのつるぎ150近全30%すくみCT3。
export function primalGroudonFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "ゲンシグラードン",
    epithet: "たいりくポケモン",
    elementId: "earth",
    subElementId: "flame",
    hp: 1080,
    atk: 50,
    spd: 34,
    skill1Name: "ほのおのパンチ",
    skill1Power: 280,
    skill1Desc: "炎の拳で敵1体を近距離から殴る。30%の確率で相手をやけど状態にする。使用後は1ターン休む。",
    skill1Element: "flame",
    skill2Name: "だんがいのつるぎ",
    skill2Power: 150,
    skill2Desc: "大地から岩の剣を突き上げ、敵全体を近距離から貫く。30%の確率で相手をすくみ状態にする。使用後は3ターン休む。",
    skill2Element: "earth",
    abilityName: "おわりのだいち",
    abilityDesc: "ウォータの攻撃を受けてもダメージを受けず、自身のファイアの与ダメが20%アップする。",
    appearance: { ...base.appearance, species: "primalgroudon", form: "dragon" },
  };
}

// ゲンシカイオーガ (battle form, あいいろのたま
// 2026-12-19): UR かいていポケモン ウォータ
// HP1080・こうげき50・すばやさ36。はじまりのうみ /
// こんげんのはどう280遠単30%すくみCT1 /
// しおふき150遠全30%すばやさ-1CT3。
export function primalKyogreFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "ゲンシカイオーガ",
    epithet: "かいていポケモン",
    elementId: "water",
    subElementId: null,
    hp: 1080,
    atk: 50,
    spd: 36,
    skill1Name: "こんげんのはどう",
    skill1Power: 280,
    skill1Desc: "根源の波動で敵1体を遠距離から貫く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。",
    skill1Element: "water",
    skill2Name: "しおふき",
    skill2Power: 150,
    skill2Desc: "海水を噴き上げ、敵全体を遠距離から飲み込む。30%の確率で相手のすばやさを1段階低下させる。使用後は3ターン休む。",
    skill2Element: "water",
    abilityName: "はじまりのうみ",
    abilityDesc: "ファイアの攻撃を受けてもダメージを受けず、自身のウォータの与ダメが20%アップする。",
    appearance: { ...base.appearance, species: "primalkyogre", form: "fish" },
  };
}


// オーガポン4種 (battle forms, めんアイテム
// 2026-12-19): 全種SSR相当・かめんポケモン・
// HP960・こうげき45・すばやさ44・まけんき。
// ツタこんぼう270近単30%状態、わざ2全体140-150
// 30%状態CT2。server ogerponFormCard と同仕様。
// nda-ogerpon-masks-v1
function ogerponFormFighter(base: Fighter, form: "midori" | "ido" | "kamado" | "ishizue"): Fighter {
  // nda-all-20261219b exact player spec
  const spec = {
    midori: { name: "オーガポン（みどりのめん）", species: "ogerpon", sub: null as string | null, hp: 960, atk: 44, spd: 46,
      abilityName: "まけんき", abilityDesc: "能力が低下した時、こうげきが2段階上昇する。",
      s1Power: 270, s1Element: "leaf", s1Desc: "蔦のこんぼうで敵1体を近距離から殴る。30%の確率でクリティカルとなる。",
      s2Name: "パワーウィップ", s2Power: 130, s2Element: "leaf",
      s2Desc: "蔦を振り回し近距離の相手全員をなぎ払う。30%の確率で相手のすばやさが1段階低下する。使用後は2ターン休む。" },
    ido: { name: "オーガポン（いどのめん）", species: "ogerponwellspring", sub: "water", hp: 960, atk: 44, spd: 46,
      abilityName: "ちょすい", abilityDesc: "ウォータの攻撃を受けてもダメージを受けず、HPを10%回復する。",
      s1Power: 270, s1Element: "water", s1Desc: "水の力を宿した蔦のこんぼうで敵1体を近距離から殴る。30%の確率でクリティカルとなる。",
      s2Name: "ウッドホーン", s2Power: 240, s2Element: "leaf",
      s2Desc: "角で敵1体を近距離から突き刺し養分を吸う。与えたダメージの20%分HPを回復する。" },
    kamado: { name: "オーガポン（かまどのめん）", species: "ogerponhearthflame", sub: "flame", hp: 960, atk: 48, spd: 46,
      abilityName: "かたやぶり", abilityDesc: "相手のアビリティによるダメージ軽減や無効を無視して攻撃する。",
      s1Power: 280, s1Element: "flame", s1Desc: "炎の力を宿した蔦のこんぼうで敵1体を近距離から殴る。30%の確率でクリティカルとなる。",
      s2Name: "じゃれつく", s2Power: 240, s2Element: "lovely",
      s2Desc: "敵1体に近距離でじゃれついて攻撃する。30%の確率で相手のこうげきが1段階低下する。" },
    ishizue: { name: "オーガポン（いしずえのめん）", species: "ogerponcornerstone", sub: "earth", hp: 1020, atk: 44, spd: 42,
      abilityName: "がんじょう", abilityDesc: "HPが満タンの時、倒れるダメージを受けてもHP1で耐える。1試合に1回。",
      s1Power: 270, s1Element: "earth", s1Desc: "岩の力を宿した蔦のこんぼうで敵1体を近距離から殴る。30%の確率でクリティカルとなる。",
      s2Name: "でんこうせっか", s2Power: 220, s2Element: "normal",
      s2Desc: "目にも止まらぬ速さで敵1体へ近距離から突進する。30%の確率ですくみを付与する。" },
  }[form];
  return { ...base, name: spec.name, epithet: "かめんポケモン", elementId: "leaf", subElementId: spec.sub,
    hp: spec.hp, atk: spec.atk, spd: spec.spd,
    skill1Name: "ツタこんぼう", skill1Power: spec.s1Power, skill1Desc: spec.s1Desc, skill1Element: spec.s1Element,
    skill2Name: spec.s2Name, skill2Power: spec.s2Power, skill2Desc: spec.s2Desc, skill2Element: spec.s2Element,
    abilityName: spec.abilityName, abilityDesc: spec.abilityDesc,
    appearance: { ...base.appearance, species: spec.species, form: "humanoid" } };
}
export function ogerponMidoriFighter(base: Fighter): Fighter { return ogerponFormFighter(base, "midori"); }
export function ogerponIdoFighter(base: Fighter): Fighter { return ogerponFormFighter(base, "ido"); }
export function ogerponKamadoFighter(base: Fighter): Fighter { return ogerponFormFighter(base, "kamado"); }
export function ogerponIshizueFighter(base: Fighter): Fighter { return ogerponFormFighter(base, "ishizue"); }
// フランキー将軍 form (nda-all-20261219b exact spec)
export function frankyShogunFighter(base: Fighter): Fighter {
  return { ...base, name: "フランキー将軍（フランキーしょうぐん）", epithet: "男の夢",
    elementId: "metal", subElementId: "brave", rarity: "legend", hp: 1100, atk: 48, spd: 28,
    skill1Name: "将軍おもみ（ジェネラルおもみ）", skill1Power: 280, skill1Element: "metal",
    skill1Desc: "巨大ロボの重さで敵1体を近距離から押し潰す。30%の確率で拘束を付与する。",
    skill2Name: "フラン剣（フランケン）", skill2Power: 150, skill2Element: "metal",
    skill2Desc: "背中の巨大な刀を振り回し、近距離の相手全員を切り裂く。30%の確率で相手のこうげきが1段階低下する。使用後は2ターン休む。",
    abilityName: "ワポメタル", abilityDesc: "自身の被ダメが20%ダウンする。",
    appearance: { ...base.appearance, species: "franky-shogun", form: "beast" } };
}
// USAピョン / クラピカ forms (nda-all-20261219c exact spec)
export function usapyonVaderFighter(base: Fighter): Fighter {
  return { ...base, name: "USAピョン（ベイダーモード）", epithet: "メリケン妖怪",
    elementId: "brave", subElementId: "dark", rarity: "ultra", hp: 920, atk: 42, spd: 44,
    skill1Name: "ラビットショット", skill1Power: 260, skill1Element: "dark",
    skill1Desc: "赤いビームを敵1体へ遠距離から乱射する。30%の確率で恐怖を付与する。",
    skill2Name: "極太USAビーム（ごくぶとUSAビーム）", skill2Power: 140, skill2Element: "brave",
    skill2Desc: "極太ビームで遠距離の相手全員をなぎ払う。30%の確率でやけどを付与する。使用後は2ターン休む。",
    abilityName: "怒り", abilityDesc: "自身の与ダメが20%アップする。アイテム「エンペラーチップ」を使うとエンペラーモードに変身する。",
    appearance: { ...base.appearance, species: "usapyon-vader", form: "humanoid" } };
}
export function usapyonEmperorFighter(base: Fighter): Fighter {
  return { ...base, name: "USAピョン（エンペラーモード）", epithet: "メリケン妖怪",
    elementId: "brave", subElementId: "dark", rarity: "legend", hp: 1000, atk: 48, spd: 48,
    skill1Name: "ラビットショット", skill1Power: 280, skill1Element: "dark",
    skill1Desc: "ピンクのビームを敵1体へ遠距離から高速で乱射する。30%の確率で恐怖を付与する。使用後は1ターン休む。",
    skill2Name: "インペリアルビーム", skill2Power: 150, skill2Element: "brave",
    skill2Desc: "絶大な威力のビームで遠距離の相手全員をなぎ払う。30%の確率でやけどを付与する。使用後は2ターン休む。",
    abilityName: "エンペラーモード", abilityDesc: "自身の与ダメが30%アップし、被ダメが10%ダウンする。",
    appearance: { ...base.appearance, species: "usapyon-emperor", form: "humanoid" } };
}
export function kurapikaEmperorFighter(base: Fighter): Fighter {
  return { ...base, name: "クラピカ（絶対時間）", epithet: "クルタ族の生き残り",
    elementId: "metal", subElementId: "dark", rarity: "legend", hp: 980, atk: 46, spd: 46,
    skill1Name: "束縛する中指の鎖（チェーンジェイル）", skill1Power: 280, skill1Element: "metal",
    skill1Desc: "鎖で敵1体を遠距離から拘束し、絶状態にする。30%の確率で拘束を付与する。使用後は1ターン休む。",
    skill2Name: "律する小指の鎖（ジャッジメントチェーン）", skill2Power: 270, skill2Element: "metal",
    skill2Desc: "短剣の鎖を敵1体の心臓へ近距離から刺す。30%の確率で封印を付与する。使用後は1ターン休む。",
    abilityName: "絶対時間（エンペラータイム）", abilityDesc: "自身の与ダメが20%アップする。ターン終了時、自身のHPが5%減る。",
    appearance: { ...base.appearance, species: "kurapika-emperor", form: "humanoid" } };
}
// ヒストリア・レイス覚醒 form (nda-christa-20261222)
export function historiaAwakenFighter(base: Fighter): Fighter {
  return { ...base, name: "ヒストリア・レイス", epithet: "壁内の女王",
    elementId: "lovely", subElementId: "light", rarity: "ultra", hp: 900, atk: 42, spd: 40,
    skill1Name: "とどめの一撃（とどめのいちげき）", skill1Power: 270, skill1Element: "brave",
    skill1Desc: "巨人のうなじを狙って敵1体へ近距離から渾身の一撃を放つ。30%の確率でクリティカルとなる。使用後は1ターン休む。",
    skill2Name: "吹っ切れる（ふっきれる）", skill2Power: 0, skill2Element: "light",
    skill2Desc: "吹っ切れて自身のこうげきを3段階アップさせる。このターンに受けるダメージを50%軽減する。使用後は2ターン休む。",
    abilityName: "胸を張って生きる（むねをはっていきる）",
    abilityDesc: "覚醒した時、自身の状態異常を解除し、こうげきを1段階上昇させる。ターン終了時、味方全体のHPを5%回復する。",
    appearance: { ...base.appearance, species: "historia2026", form: "humanoid" } };
}

// マダラ六道 form (nda-grms-20261223)
export function madaraRikudoFighter(base: Fighter): Fighter {
  return { ...base, name: "うちはマダラ（六道）", epithet: "六道の力を得し者",
    elementId: "dark", subElementId: "psycho", rarity: "lr", hp: 1250, atk: 50, spd: 46,
    skill1Name: "輪墓・辺獄（りんぼ・へんごく）", skill1Power: 300, skill1Element: "psycho",
    skill1Desc: "見えざる世界の分身が近距離から敵1体を攻撃する。ヒットした相手に30%の確率で恐怖を与える。使用後は1ターン休む。",
    skill2Name: "地爆天星（ちばくてんせい）", skill2Power: 150, skill2Element: "earth",
    skill2Desc: "引力で岩を引き寄せ、遠距離から相手全体を封殺する。ヒットした相手に30%の確率で拘束を与える。使用後は2ターン休む。",
    abilityName: "六道の力（りくどうのちから）",
    abilityDesc: "HPが50%以下になった時、うちはマダラ（六道）の姿になる。与ダメが30%アップし、被ダメが20%ダウンする。",
    appearance: { ...base.appearance, species: "madararikudo2026", form: "humanoid" } };
}
// 小鳥遊ホシノ（臨戦） form (nda-kjhgrk-20261223)
export function hoshinoRinsenFighter(base: Fighter): Fighter {
  return { ...base, name: "小鳥遊ホシノ（臨戦）", epithet: "キヴォトス最高の神秘",
    elementId: "brave", subElementId: "dark", rarity: "legend", hp: 1020, atk: 48, spd: 42,
    skill1Name: "ファストローディング", skill1Power: 280, skill1Element: "brave",
    skill1Desc: "素早い装填から近距離で敵1体を攻撃する。30%の確率でクリティカルになる。使用後は1ターン休む。",
    skill2Name: "制圧射撃（せいあつしゃげき）", skill2Power: 150, skill2Element: "dark",
    skill2Desc: "制圧射撃で遠距離から相手全体を攻撃する。ヒットした相手に30%の確率でこうげきを1段階低下させる。使用後は2ターン休む。",
    abilityName: "防御無視（ぼうぎょむし）",
    abilityDesc: "与ダメが20%アップし、相手の能力上昇を無効化する。",
    appearance: { ...base.appearance, species: "hoshinorinsen2026", form: "humanoid" } };
}
// ゴンさん / ミミッキュばれたすがた forms (nda-all-20261219e)
export function gonSanFighter(base: Fighter): Fighter {
  return { ...base, name: "ゴンさん", epithet: "強制的成長",
    elementId: "brave", subElementId: "dark", rarity: "legend", hp: 1080, atk: 50, spd: 44,
    skill1Name: "ジャジャン拳グー（じゃじゃんけんグー）", skill1Power: 300, skill1Element: "brave",
    skill1Desc: "全てを込めた拳で敵1体を近距離から殴る。30%の確率でクリティカルとなる。使用後は1ターン休む。",
    skill2Name: "ジャジャン拳チー（じゃじゃんけんチー）", skill2Power: 280, skill2Element: "brave",
    skill2Desc: "念の刃で敵1体を近距離から切り裂く。30%の確率で恐怖を付与する。使用後は1ターン休む。",
    abilityName: "強制的成長（きょうせいてきせいちょう）", abilityDesc: "自身の与ダメが30%アップする。ターン終了時、自身のHPが最大HPの10%減る。",
    appearance: { ...base.appearance, species: "gon-san", form: "beast" } };
}
// nda-ff-20261219 変身フォーム (カオス/ユウナレスカ第二・最終)
export function chaosVincentFighter(base: Fighter): Fighter {
  return { ...base, artUrl: null, name: "カオス（FINAL FANTASY VII）", epithet: "星のウェポン",
    elementId: "dark", subElementId: "horror", rarity: "legend", hp: 1080, atk: 49, def: 38, spd: 46,
    skill1Name: "カオスセイバー", skill1Power: 290, skill1Element: "dark",
    skill1Desc: "闇の刃で近距離から相手1体を斬り裂く。命中した相手に30%の確率で呪いを付与する。使った後は1ターン使えない。",
    skill2Name: "サタンスラム", skill2Power: 150, skill2Element: "dark",
    skill2Desc: "魔の翼で遠距離の相手全員を薙ぎ払う。命中した相手に30%の確率で恐怖を付与する。使った後は2ターン使えない。",
    abilityName: "カオス", abilityDesc: "被ダメが20%ダウンし、与ダメが20%アップする。",
    appearance: { ...base.appearance, species: "chaos-vincent", form: "beast" } };
}
export function ffxyunalescaSecondFighter(base: Fighter): Fighter {
  return { ...base, artUrl: null, name: "ユウナレスカ（第二形態）", epithet: "最初の大召喚士",
    elementId: "dark", subElementId: "holy", rarity: "lr", hp: 2900, atk: 48, def: 40, spd: 40,
    skill1Name: "ヘルバイター", skill1Power: 290, skill1Element: "dark",
    skill1Desc: "地獄の顎で遠距離から相手1体を噛み砕く。命中した相手を呪い状態にする。使った後は1ターン使えない。",
    skill2Name: "ケアルガ", skill2Power: 200, skill2Element: "holy",
    skill2Desc: "聖なる光で遠距離の相手全員を攻撃する。呪い状態の相手を傷つける。使った後は2ターン使えない。",
    abilityName: "ゾンビ", abilityDesc: "バトル開始時と変身時に、相手全体を呪い状態にする。",
    appearance: { ...base.appearance, species: "ffxyunalesca2", form: "beast" } };
}
export function ffxyunalescaFinalFighter(base: Fighter): Fighter {
  return { ...base, artUrl: null, name: "ユウナレスカ（最終形態）", epithet: "最初の大召喚士",
    elementId: "dark", subElementId: "holy", rarity: "lr", hp: 2900, atk: 50, def: 42, spd: 42,
    skill1Name: "マインドブラスト", skill1Power: 300, skill1Element: "psycho",
    skill1Desc: "精神を砕く波動で遠距離から相手1体を攻撃する。命中した相手に30%の確率で恐怖を付与する。使った後は1ターン使えない。",
    skill2Name: "メガデス", skill2Power: 150, skill2Element: "dark",
    skill2Desc: "死の魔法で遠距離の相手全員を攻撃する。命中した相手に30%の確率で呪いを付与する。使った後は2ターン使えない。",
    abilityName: "メガデス", abilityDesc: "変身時に相手全体を恐怖状態と呪い状態にする。",
    appearance: { ...base.appearance, species: "ffxyunalescafinal", form: "beast" } };
}
export function mimikyuBustedFighter(base: Fighter): Fighter {
  return { ...base, name: "ミミッキュ（ばれたすがた）", epithet: "ばけのかわポケモン",
    elementId: "horror", subElementId: "lovely", rarity: "sr", hp: 880, atk: 42, spd: 38,
    skill1Name: "じゃれつく", skill1Power: 260, skill1Element: "lovely",
    skill1Desc: "敵1体に近距離でじゃれついて攻撃する。30%の確率で相手のこうげきが1段階低下する。",
    skill2Name: "かげうち", skill2Power: 240, skill2Element: "horror",
    skill2Desc: "影を伸ばして敵1体を近距離から打つ。必ず先制できる。30%の確率ですくみを付与する。",
    abilityName: "ばれたすがた", abilityDesc: "自身の与ダメが10%アップする。",
    appearance: { ...base.appearance, species: "mimikyu-busted", form: "ghost" } };
}


// ヴィンセント→カオス / ユウナレスカ変身 forms (nda-ff20261219-v1)
export function chaosFighter(base: Fighter): Fighter {
  return { ...base, name: "カオス（FINAL FANTASY VII）", epithet: "星のウェポン",
    elementId: "dark", subElementId: "horror", rarity: "legend", hp: 1080, atk: 49, spd: 46,
    skill1Name: "カオスセイバー", skill1Power: 290, skill1Element: "dark",
    skill1Desc: "翼と爪で敵1体を近距離から切り裂く。30%の確率で呪い状態にする。使用後は1ターン休む。",
    skill2Name: "サタンスラム", skill2Power: 150, skill2Element: "dark",
    skill2Desc: "闇の衝撃で遠距離の相手全員を葬る。30%の確率で恐怖状態にする。使用後は2ターン休む。",
    abilityName: "カオス", abilityDesc: "自身の被ダメが20%ダウンし、与ダメが20%アップする。",
    appearance: { ...base.appearance, species: "chaos2026", form: "beast" } };
}
export function yunalesca2Fighter(base: Fighter): Fighter {
  return { ...base, name: "ユウナレスカ（第二形態）", epithet: "最初の大召喚士",
    elementId: "dark", subElementId: "light", rarity: "lr", hp: 2900, atk: 48, spd: 40,
    skill1Name: "ヘルバイター", skill1Power: 290, skill1Element: "dark",
    skill1Desc: "地獄の牙で敵1体を遠距離から噛みつく。呪い状態にする。使用後は1ターン休む。",
    skill2Name: "ケアルガ", skill2Power: 200, skill2Element: "light",
    skill2Desc: "回復魔法を相手全員に放ち、呪い状態の相手を傷つける。使用後は2ターン休む。",
    abilityName: "ゾンビ", abilityDesc: "バトル開始時と変身時に、相手全体を呪い状態にする。",
    appearance: { ...base.appearance, species: "ffxyunalesca2", form: "beast" } };
}
export function yunalescaFinalFighter(base: Fighter): Fighter {
  return { ...base, name: "ユウナレスカ（最終形態）", epithet: "最初の大召喚士",
    elementId: "dark", subElementId: "light", rarity: "lr", hp: 2900, atk: 50, spd: 42,
    skill1Name: "マインドブラスト", skill1Power: 300, skill1Element: "psycho",
    skill1Desc: "精神を破壊する一撃を敵1体へ遠距離から放つ。30%の確率で恐怖状態にする。使用後は1ターン休む。",
    skill2Name: "メガデス", skill2Power: 150, skill2Element: "dark",
    skill2Desc: "死の魔法で遠距離の相手全員を葬る。30%の確率で呪い状態にする。使用後は2ターン休む。",
    abilityName: "メガデス", abilityDesc: "変身時に相手全体を恐怖と呪い状態にする。",
    appearance: { ...base.appearance, species: "ffxyunalescafinal", form: "beast" } };
}

// メガガブリアス (battle-only mega): ドラゴン /
// グラウンド. すなのちから lifts his ドラゴン・
// グラウンド・メタル skills by 1.3x in a sandstorm
// (battle.tsx), and げきりん leaves him confused.
export function megaGarchompFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガガブリアス",
    epithet: "ステルスポケモン",
    elementId: "dragon",
    subElementId: "earth",
    hp: 1055,
    atk: 50,
    spd: 40,
    skill1Name: "げきりん",
    skill1Power: 280,
    skill1Desc: "暴れ回って敵1体を滅多打ちにする近距離攻撃。使用後、自分が「混乱」状態になる。",
    skill1Element: "dragon",
    skill2Name: "じしん",
    skill2Power: 130,
    skill2Desc: "地面を揺らして敵全体を攻撃する近距離攻撃。",
    skill2Element: "earth",
    abilityName: "すなのちから",
    abilityDesc: "「すなあらし」状態のとき、ドラゴンタイプ・グラウンドタイプ・メタルタイプのわざの威力が×1.3になる。",
    appearance: { ...base.appearance, species: "megagarchomp", form: "beast" },
  };
}

// メガガブリアスZ (battle-only mega): ドラゴン.
// ふゆう keeps グラウンド skills off him entirely
// (battle.tsx), and ドラゴンダイブ can flinch.
export function megaGarchompZFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガガブリアスZ",
    epithet: "マッハポケモン",
    elementId: "dragon",
    subElementId: null,
    hp: 950,
    atk: 50,
    spd: 50,
    skill1Name: "ドラゴンクロー",
    skill1Power: 200,
    skill1Desc: "鋭い爪で敵1体を切り裂く近距離攻撃。",
    skill1Element: "dragon",
    skill2Name: "ドラゴンダイブ",
    skill2Power: 240,
    skill2Desc: "空から敵1体に突進する近距離攻撃。30%で相手を「すくみ」状態にする。",
    skill2Element: "dragon",
    abilityName: "ふゆう",
    abilityDesc: "グラウンドタイプのわざを受けない。",
    appearance: { ...base.appearance, species: "megagarchompz", form: "beast" },
  };
}

// メガルカリオ (battle-only mega): バトル / メタル.
// てきおうりょく runs his own-type skills at 1.3x
// (battle.tsx), はどうだん never misses there, and
// ラスターカノン can lower the foe's こうげき.
export function megaLucarioFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガルカリオ",
    epithet: "はどうポケモン",
    elementId: "brave",
    subElementId: "metal",
    hp: 905,
    atk: 50,
    spd: 45,
    skill1Name: "はどうだん",
    skill1Power: 190,
    skill1Desc: "波導の弾で敵1体を撃つ遠距離攻撃。必ず命中する。",
    skill1Element: "brave",
    skill2Name: "ラスターカノン",
    skill2Power: 200,
    skill2Desc: "光の砲撃で敵1体を撃つ遠距離攻撃。30%で相手のこうげきが1段階低下する。",
    skill2Element: "metal",
    abilityName: "てきおうりょく",
    abilityDesc: "自分のタイプと同じタイプ（バトル・メタル）のわざの威力が×1.3になる。",
    appearance: { ...base.appearance, species: "megalucario", form: "beast" },
  };
}

// メガルカリオZ (battle-only mega): バトル / メタル.
// はどうのぼうご sheds 30% of close-range damage
// (battle.tsx); かわらわり strips the foe's 結界
// there, and かみなりパンチ can paralyse.
export function megaLucarioZFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガルカリオZ",
    epithet: "はどうポケモン",
    elementId: "brave",
    subElementId: "metal",
    hp: 845,
    atk: 50,
    spd: 50,
    skill1Name: "かわらわり",
    skill1Power: 150,
    skill1Desc: "手刀で敵1体を打つ近距離攻撃。相手の「結界」を解除する。",
    skill1Element: "brave",
    skill2Name: "かみなりパンチ",
    skill2Power: 180,
    skill2Desc: "電撃の拳で敵1体を殴る近距離攻撃。30%で相手を「麻痺」状態にする。",
    skill2Element: "thunder",
    abilityName: "はどうのぼうご",
    abilityDesc: "近距離のわざでぼうぎょが上がって受けるダメージを30%減らす。",
    appearance: { ...base.appearance, species: "megalucarioz", form: "beast" },
  };
}

// メガユキノオー (battle-only mega): ウィンド / アイス.
// ゆきふらし keeps permanent 雪 up while he stands:
// アイス cards shed 20% of damage taken and アイス
// skills never miss (battle.tsx). ウッドハンマー
// recoils for 1/8 of his max HP there.
export function megaAbomasnowFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガユキノオー",
    epithet: "じゅひょうポケモン",
    elementId: "leaf",
    subElementId: "ice",
    hp: 1100,
    atk: 50,
    spd: 10,
    skill1Name: "ウッドハンマー",
    skill1Power: 250,
    skill1Desc: "木槌で敵1体を殴る近距離攻撃。使用後、自分のHPが最大HPの1/8減る。",
    skill1Element: "leaf",
    skill2Name: "ふぶき",
    skill2Power: 130,
    skill2Desc: "吹雪で敵全体を攻撃する遠距離攻撃。20%で相手を「凍結」状態にする。",
    skill2Element: "ice",
    abilityName: "ゆきふらし",
    abilityDesc: "メガシンカした時から、場にいる間ずっと「雪」状態になる。雪の間は、アイス属性のカードがぼうぎょが上がって受けるダメージが20%減るされ、アイスのわざが必ず命中する。",
    appearance: { ...base.appearance, species: "megaabomasnow", form: "beast" },
  };
}

// メガエルレイド (battle-only mega): フェイカー / バトル.
// せいしんりょく means he never flinches (battle.tsx);
// インファイト drops his own すばやさ there (which he
// shrugs off as a cost), and サイコカッター can crit
// at 1.5x power there.
export function megaGalladeFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガエルレイド",
    epithet: "やいばポケモン",
    elementId: "faker",
    subElementId: "brave",
    hp: 845,
    atk: 50,
    spd: 45,
    skill1Name: "インファイト",
    skill1Power: 260,
    skill1Desc: "刃で敵1体を滅多切りにする近距離攻撃。使用後、自分のすばやさが1段階低下する。",
    skill1Element: "brave",
    skill2Name: "サイコカッター",
    skill2Power: 200,
    skill2Desc: "念力の刃で敵1体を切り裂く近距離攻撃。30%の確率で威力が×1.5になる。",
    skill2Element: "faker",
    abilityName: "せいしんりょく",
    abilityDesc: "「すくみ」状態にならない。",
    appearance: { ...base.appearance, species: "megagallade", form: "beast" },
  };
}

// メガユキメノコ (battle-only mega): アイス / ホラー.
// ゆきふらし raises 雪 for 5 turns from the round she
// mega evolves (battle.tsx stamps snowFromRound);
// while it snows, アイス cards shed 20% of damage
// taken and アイス skills never miss. ゴーストダイブ
// pierces 結界 there, and ふぶき can freeze at 30%.
export function megaFroslassFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガユキメノコ",
    epithet: "ゆきおんなポケモン",
    elementId: "ice",
    subElementId: "horror",
    hp: 800,
    atk: 40,
    spd: 50,
    skill1Name: "ふぶき",
    skill1Power: 130,
    skill1Desc: "吹雪で敵全体を攻撃する遠距離攻撃。30%で相手を「凍結」状態にする。",
    skill1Element: "ice",
    skill2Name: "ゴーストダイブ",
    skill2Power: 200,
    skill2Desc: "姿を消して敵1体に突進する近距離攻撃。相手の「結界」を無視して当たる。",
    skill2Element: "horror",
    abilityName: "ゆきふらし",
    abilityDesc: "メガシンカした時から5ターンの間、「雪」状態になる。雪の間は、アイス属性のカードがぼうぎょが上がって受けるダメージが20%減るされ、アイスのわざが必ず命中する。",
    appearance: { ...base.appearance, species: "megafroslass", form: "beast" },
  };
}

// メガエンブオー (battle-only mega): ファイア / バトル.
// すてみ runs his recoil skills (フレアドライブ /
// もろはのずつき) at 1.2x power (battle.tsx); both
// recoil for 1/8 of his max HP there, and フレア
// ドライブ can burn at 30%.
export function megaDarkraiFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガダークライ",
    epithet: "あんこくポケモン",
    elementId: "dark",
    subElementId: null,
    hp: 1020,
    atk: 48,
    spd: 50,
    skill1Name: "ダークホール",
    skill1Power: 140,
    skill1Desc: "闇の渦で敵全体を包む遠距離攻撃。40%で相手を「ねむけ」状態にする。",
    skill1Element: "dark",
    skill2Name: "ゆめくい",
    skill2Power: 260,
    skill2Desc: "眠っている敵1体の夢を食べる遠距離攻撃。相手が「ねむけ」か「眠り」状態のときだけ当たる。与えたダメージの1/2だけ、自分のHPが回復する。",
    skill2Element: "faker",
    abilityName: "ナイトメア",
    abilityDesc: "「ねむけ」か「眠り」状態の相手が、ターン終了時に最大HPの1/8のダメージを受ける。",
    appearance: { ...base.appearance, species: "megadarkrai", form: "beast" },
  };
}

export function megaExcadrillFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガドリュウズ",
    epithet: "ちていポケモン",
    elementId: "earth",
    subElementId: "metal",
    hp: 1100,
    atk: 45,
    spd: 40,
    skill1Name: "じしん",
    skill1Power: 130,
    skill1Desc: "地面を揺らして敵全体を攻撃する近距離攻撃。",
    skill1Element: "earth",
    skill2Name: "アイアンヘッド",
    skill2Power: 200,
    skill2Desc: "鋼の頭で敵1体に頭突きする近距離攻撃。30%で相手を「すくみ」状態にする。",
    skill2Element: "metal",
    abilityName: "すなかき",
    abilityDesc: "「すなあらし」状態のとき、すばやさが1段階アップする。「すなあらし」のダメージを受けない。",
    appearance: { ...base.appearance, species: "megaexcadrill", form: "beast" },
  };
}

export function megaScolipedeFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガペンドラー",
    epithet: "ムカデポケモン",
    elementId: "creepy",
    subElementId: null,
    hp: 950,
    atk: 50,
    spd: 25,
    skill1Name: "メガホーン",
    skill1Power: 250,
    skill1Desc: "巨大な角で敵1体を突き上げる近距離攻撃。",
    skill1Element: "creepy",
    skill2Name: "どくづき",
    skill2Power: 180,
    skill2Desc: "毒のある牙で敵1体を突く近距離攻撃。30%で相手を「毒」状態にする。",
    skill2Element: "creepy",
    abilityName: "シェルアーマー",
    abilityDesc: "相手のアビリティで上がる、わざの威力アップが効かない。固い甲羅がアビリティの効果をはね返す。",
    appearance: { ...base.appearance, species: "megascolipede", form: "beast" },
  };
}

export function megaScraftyFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガズルズキン",
    epithet: "ふくがんポケモン",
    elementId: "dark",
    subElementId: "brave",
    hp: 950,
    atk: 50,
    spd: 25,
    skill1Name: "インファイト",
    skill1Power: 260,
    skill1Desc: "敵1体に猛烈な連撃を浴びせる近距離攻撃。使用後、自分のすばやさが1段階低下する。",
    skill1Element: "brave",
    skill2Name: "かみくだく",
    skill2Power: 200,
    skill2Desc: "鋭い牙で敵1体をかみ砕く近距離攻撃。30%で相手のこうげきが1段階低下する。",
    skill2Element: "dark",
    abilityName: "いかく",
    abilityDesc: "メガシンカした時、相手全員のこうげきが1段階低下する。",
    appearance: { ...base.appearance, species: "megascrafty", form: "beast" },
  };
}

export function megaEelektrossFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガシビルドン",
    epithet: "でんきうなぎポケモン",
    elementId: "thunder",
    subElementId: null,
    hp: 950,
    atk: 42,
    spd: 35,
    skill1Name: "ワイルドボルト",
    skill1Power: 240,
    skill1Desc: "電気をまとって敵1体に突進する近距離攻撃。使用後、自分のHPが最大HPの1/8減る。",
    skill1Element: "thunder",
    skill2Name: "かみなり",
    skill2Power: 240,
    skill2Desc: "敵1体に雷を落とす遠距離攻撃。30%で相手を「麻痺」状態にする。クールタイム2。",
    skill2Element: "thunder",
    abilityName: "うなぎのぼり",
    abilityDesc: "グラウンドタイプのわざを受けない。自分のわざで相手を倒すたびに、こうげきが1段階アップする。",
    appearance: { ...base.appearance, species: "megaeelektross", form: "beast" },
  };
}

export function megaChandelureFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガシャンデラ",
    epithet: "さそいびポケモン",
    elementId: "horror",
    subElementId: "flame",
    hp: 845,
    atk: 40,
    spd: 40,
    skill1Name: "オーバーヒート",
    skill1Power: 280,
    skill1Desc: "敵1体を灼熱の炎で焼き尽くす遠距離攻撃。使用後、自分のこうげきが1段階低下する。",
    skill1Element: "flame",
    skill2Name: "シャドーボール",
    skill2Power: 220,
    skill2Desc: "敵1体に影の塊を投げつける遠距離攻撃。30%で相手のこうげきが1段階低下する。",
    skill2Element: "horror",
    abilityName: "もらいび",
    abilityDesc: "ファイアタイプのわざを受けたとき、そのダメージを無効にして、自分のファイアタイプのわざの威力が×1.5になる。",
    appearance: { ...base.appearance, species: "megachandelure", form: "beast" },
  };
}

export function megaGolurkFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガゴルーグ",
    epithet: "ゴーレムポケモン",
    elementId: "earth",
    subElementId: "horror",
    hp: 1055,
    atk: 50,
    spd: 15,
    skill1Name: "じしん",
    skill1Power: 130,
    skill1Desc: "敵全体を揺らす近距離攻撃。",
    skill1Element: "earth",
    skill2Name: "ほのおのパンチ",
    skill2Power: 170,
    skill2Desc: "炎をまとった拳で敵1体を殴る近距離攻撃。30%で相手を「火傷」状態にする。",
    skill2Element: "flame",
    abilityName: "ふかしのこぶし",
    abilityDesc: "近距離のわざは、相手の「結界」やアビリティによるダメージ軽減を貫通してダメージを与える。",
    appearance: { ...base.appearance, species: "megagolurk", form: "beast" },
  };
}

export function megaEmboarFighter(base: Fighter): Fighter {
  return {
    ...base,
    name: "メガエンブオー",
    epithet: "こうてつポケモン",
    elementId: "flame",
    subElementId: "brave",
    hp: 1100,
    atk: 50,
    spd: 20,
    skill1Name: "フレアドライブ",
    skill1Power: 250,
    skill1Desc: "炎をまとって敵1体に突進する近距離攻撃。使用後、自分のHPが最大HPの1/8減る。30%で相手を「火傷」状態にする。",
    skill1Element: "flame",
    skill2Name: "もろはのずつき",
    skill2Power: 200,
    skill2Desc: "捨て身で敵1体に頭突きする近距離攻撃。使用後、自分のHPが最大HPの1/8減る。",
    skill2Element: "earth",
    abilityName: "すてみ",
    abilityDesc: "使用後に自分のHPが減るわざの威力が、×1.2になる。",
    appearance: { ...base.appearance, species: "megaemboar", form: "beast" },
  };
}

// わざ3 (LRなどが持つ第3のわざ) for card detail display.
// Battle resolves the live form; this is the card-face table.
export function thirdSkillOfSpecies(
  species: string | undefined,
  name: string,
): { name: string; power: number; element: string; desc: string } | null {
  if (name.includes("オルゴ") && name.includes("第4形態")) {
    return { name: "マダンテ", power: 150, element: "dark", desc: "魔力の全てを爆発させ、敵全体を打つ。" };
  }
  if (name.includes("冥獣王ネルゲル")) {
    return { name: "超回復", power: 200, element: "dark", desc: "味方1人のHPを大きく回復する。" };
  }
  switch (species) {
    case "ajurozak":
      return { name: "邪神のおたけび", power: 100, element: "horror", desc: "邪神の咆哮で敵全体を打つ。25%の確率ですくみ状態にする。わざ4は邪眼（威力250・ホラー・単体・40%石化）。" };
    case "smtyaldabaoth":
      return { name: "四つの戒具", power: 230, element: "brave", desc: "HPが半分以下で顕現する戒具。選んだ戒具（処刑の銃・宣告の鐘・信念の剣）で攻撃する。" };
    case "dqnizuzerufa":
      return { name: "天に向かって魔力を放出", power: 280, element: "dark", desc: "魔力を天に向かって放出し、敵1体を打つ。" };
    case "ncbtomodachi":
      return { name: "ウイルス散布", power: 150, element: "dark", desc: "ウイルスを散布し、敵全体を打つ。" };
    case "rhapthorne":
      return { name: "痛恨の一撃", power: 280, element: "brave", desc: "渾身の一撃で敵1体を打つ。クールタイム3。" };
    case "dqnergel":
      return { name: "いてつくはどう", power: 90, element: "dark", desc: "いてつく波動で敵全体の能力アップを消す。冥獣王に変身すると超回復になる。" };
    case "zygarde":
      return { name: "コアパニッシャー", power: 130, element: "dragon", desc: "コアの光線で敵全体を打つ。" };
    case "zygardeperfect":
      return { name: "コアパニッシャー", power: 140, element: "dragon", desc: "コアの光線で敵全体を打つ。" };
    case "megazygarde":
      return { name: "コアパニッシャー", power: 168, element: "dragon", desc: "コアの光線で敵全体を打つ。" };
    case "yoshitsune":
      return { name: "神速斬り", power: 240, element: "horror", desc: "神速の斬撃で敵1体を斬る。" };
    case "yoshitsune-ultimate":
      return { name: "伝説の弓射", power: 50, element: "brave", desc: "ランダムな敵へ5回矢を射る。クールタイム2。" };
    case "jjktakaba":
      return { name: "漫才（ツッコミ待ち）", power: 150, element: "faker", desc: "漫才で敵1体を打つ。ツッコミ待ちの間、相手の行動を封じる。" };
    default:
      return null;
  }
}

// レゼ（爆弾の悪魔） (player spec 2026-12-18):
// HP50%以下で安全ピンにより変身、HP引き継ぎ、
// ファイア・ホラー、こうげき44・すばやさ46。
// 爆発: 攻撃命中時30%で威力100追撃 (battle.tsx)。
// 部分爆破270遠単ファイア30%やけどCT1、
// 全身爆破140近全ファイア30%すくみCT2。
export function rezeBombForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "レゼ（爆弾の悪魔）",
    epithet: "爆弾の武器人間",
    elementId: "fire",
    subElementId: "horror",
    hp: f.hp,
    atk: 44,
    spd: 46,
    skill1Name: "部分爆破（ぶぶんばくは）",
    skill1Power: 270,
    skill1Desc: "体の一部を爆破して遠距離から相手1体を攻撃する。命中した相手に30%の確率でやけどを付与する。使った後は1ターン使えない。",
    skill1Element: "fire",
    skill2Name: "全身爆破（ぜんしんばくは）",
    skill2Power: 140,
    skill2Desc: "全身を爆破して近距離の相手全員を攻撃する。命中した相手に30%の確率ですくみを付与する。使った後は2ターン使えない。",
    skill2Element: "fire",
    abilityName: "爆発（ばくはつ）",
    abilityDesc: "攻撃が命中した時、30%の確率で威力100の追撃をする。",
    appearance: { ...f.appearance, species: "reze-bomb" },
  };
}

// ちいかぶ（正体）【SR】擬態型モンスター、
// クリーピー・リーフ、HP引き継ぎ・こうげき40・
// すばやさ38。ムキムキ: 変身時こうげき+1・
// 被ダメ15%軽減。角突き250近単30%すくみ、
// 羽音120遠全ウィンド30%すばやさ-1 CT1。
export function chiikabuTrueForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ちいかぶ（正体）",
    epithet: "擬態型モンスター",
    elementId: "creepy",
    subElementId: "leaf",
    hp: f.hp,
    atk: 40,
    spd: 38,
    skill1Name: "角突き（つのづき）",
    skill1Power: 250,
    skill1Desc: "角で近距離から相手1体を突く。命中した相手に30%の確率ですくみを付与する。",
    skill1Element: "leaf",
    skill2Name: "羽音（はおと）",
    skill2Power: 120,
    skill2Desc: "羽音で遠距離から相手全員を攻撃する。命中した相手のすばやさが30%の確率で1段階低下する。使った後は1ターン使えない。",
    skill2Element: "wind",
    abilityName: "ムキムキ",
    abilityDesc: "変身した時、こうげきが1段階上昇し、被ダメを15%軽減する。",
    appearance: { ...f.appearance, species: "chiikabu-true" },
  };
}

// ヘンドリクセン（灰魔神化）【SSR】 (player spec 2026-12-18):
// HP50%以下で魔神の血により変身、HP引き継ぎ、
// ダークネス・クリーピー、こうげき46・すばやさ42。
// 獄炎: 攻撃命中時30%やけど (battle.tsx)。
// 黒雪280遠単ダークネス30%恐怖CT1、
// 暗黒の環140遠全ダークネス30%呪いCT2。
export function hendricksonGreyForm(f: Fighter): Fighter {
  return {
    ...f,
    artUrl: null,
    name: "ヘンドリクセン（灰魔神化）",
    epithet: "灰色の魔神",
    elementId: "dark",
    subElementId: "creepy",
    hp: f.hp,
    atk: 46,
    spd: 42,
    skill1Name: "黒雪",
    skill1Power: 280,
    skill1Desc: "黒雪で遠距離から相手1体を攻撃する。命中した相手に30%の確率で恐怖を付与する。使った後は1ターン使えない。",
    skill1Element: "dark",
    skill2Name: "暗黒の環",
    skill2Power: 140,
    skill2Desc: "暗黒の環で遠距離の相手全員を攻撃する。命中した相手に30%の確率で呪いを付与する。使った後は2ターン使えない。",
    skill2Element: "dark",
    abilityName: "獄炎",
    abilityDesc: "攻撃が命中した時、30%の確率で相手をやけど状態にする。",
    appearance: { ...f.appearance, species: "hendrickson-grey" },
  };
}

// マエル（戒禁暴走） (player spec 2026-12-18)
export function maelCommandmentForm(f: Fighter): Fighter {
return {
...f,
artUrl: null,
name: "マエル（戒禁暴走）",
epithet: "絶望の天使",
elementId: "dark",
subElementId: "holy",
hp: f.hp,
atk: 50,
spd: 42,
skill1Name: "沈黙の大鎌",
skill1Power: 290,
skill1Desc: "闇の大鎌で近距離から相手1体を斬り裂く。命中した相手に30%の確率で封印を付与する。使った後は1ターン使えない。",
skill1Element: "dark",
skill2Name: "純潔の香＆慈愛の光玉",
skill2Power: 150,
skill2Desc: "光玉で遠距離の相手全員を焼く。命中した相手のこうげきとすばやさが30%の確率で1段階低下する。使った後は3ターン使えない。",
skill2Element: "holy",
abilityName: "堕落天使",
abilityDesc: "変身した時、こうげきが1段階上昇し、状態異常を解除する。",
appearance: {...f.appearance, species: "mael-commandment"},
};
}
