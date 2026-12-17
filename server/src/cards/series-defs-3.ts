// @ts-nocheck
// 作品別DEFSテーブル（続き）
// カードデータ（作品別ファイル。旧 generate.ts L76819-L78012）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import { ALIAS_CANONICAL } from "./alias-register";
import { FF_PALETTES } from "./series-defs";

export var WT_DEFS = [
  { name: "三雲修", aliases: ["三雲修", "みくもおさむ", "Osamu Mikumo", "Osamu", "三雲", "ワールドトリガー"], epithet: "玉狛第二の隊長", classId: "hero", elementId: "normal", subElementId: "light", hp: 145, atk: 25, spd: 26, form: "humanoid", species: "wtosamu", s1: ["アステロイド", 210, "normal"], d1: "トリオン弾を敵1体へ遠距離から撃ち込む。", s2: ["スパイダー", 150, "metal"], d2: "ワイヤーを敵1体へ遠距離から張り巡らせる。中確率で麻痺状態にする。" },
  { name: "空閑遊真", aliases: ["空閑遊真", "くがゆうま", "遊真", "Yuma Kuga", "Yuma", "空閑"], epithet: "黒トリガーの継承者", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 200, atk: 38, spd: 35, form: "humanoid", species: "wtyuma", s1: ["黒トリガーの斬撃", 280, "dark"], d1: "黒トリガーの力で敵1体を斬りつける。", s2: ["印の連鎖", 110, "dark"], d2: "印を組み合わせた衝撃で敵全体を遠距離から攻撃する。" },
  { name: "雨取千佳", aliases: ["雨取千佳", "あまとりちか", "千佳", "Chika Amatori", "Chika", "雨取"], epithet: "怪物級のトリオン量", classId: "ranger", elementId: "thunder", subElementId: "normal", hp: 150, atk: 33, spd: 24, form: "humanoid", species: "wtchika", s1: ["アイビスの狙撃", 265, "thunder"], d1: "巨大な狙撃銃で敵1体を遠距離から撃ち抜く。", s2: ["鉛弾の砲撃", 105, "thunder"], d2: "鉛弾の巨大な砲撃で敵全体を遠距離から攻撃する。" },
  { name: "ヒュース", aliases: ["ヒュース", "Hyuse", "ヒュース（ワールドトリガー）"], epithet: "アフトクラトルの近界民", classId: "knight", elementId: "metal", subElementId: "battle", hp: 180, atk: 34, spd: 29, form: "humanoid", species: "wthyuse", s1: ["ランビリスの磁力斬", 255, "metal"], d1: "磁力を帯びた刃で敵1体を斬る。", s2: ["磁力の拘束", 150, "metal"], d2: "磁力で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "レプリカ", aliases: ["レプリカ", "Replica", "レプリカ（ワールドトリガー）"], epithet: "多機能型トリオン兵", classId: "priest", elementId: "light", subElementId: "metal", hp: 140, atk: 24, spd: 22, form: "robot", species: "wtreplica", s1: ["トリオンの再構成", 0, "light"], d1: "倒れた味方1人をトリオンで再構成し、HP半分で蘇生する。クールタイム3ターン。", s2: ["索敵の光弾", 215, "light"], d2: "索敵の光弾で敵1体を遠距離から撃つ。" },
  { name: "木崎レイジ", aliases: ["木崎レイジ", "きざきレイジ", "レイジ", "Reiji Kizaki", "Reiji"], epithet: "玉狛第一の隊長", classId: "knight", elementId: "battle", subElementId: "metal", hp: 195, atk: 35, spd: 23, form: "humanoid", species: "wtreiji", s1: ["レイガストの猛打", 260, "battle"], d1: "レイガストの拳で敵1体を殴り飛ばす。", s2: ["ガトリング掃射", 105, "metal"], d2: "ガトリングの掃射で敵全体を遠距離から攻撃する。" },
  { name: "小南桐絵", aliases: ["小南桐絵", "こなみきりえ", "桐絵", "Kirie Konami", "Kirie"], epithet: "玉狛のツインテール", classId: "assassin", elementId: "flame", subElementId: "battle", hp: 165, atk: 33, spd: 34, form: "humanoid", species: "wtkirie", s1: ["双斧の連撃", 250, "battle"], d1: "二本の斧で敵1体を連撃する。", s2: ["コネクターの猛攻", 235, "flame"], d2: "コネクターで巨大化した斧を敵1体に叩き込む。" },
  { name: "烏丸京介", aliases: ["烏丸京介", "からすまきょうすけ", "烏丸", "Kyosuke Karasuma", "Karasuma"], epithet: "玉狛第一の万能手", classId: "ranger", elementId: "wind", subElementId: "metal", hp: 170, atk: 31, spd: 31, form: "humanoid", species: "wtkyosuke", s1: ["双剣の弧月", 240, "wind"], d1: "二刀の弧月で敵1体を斬る。", s2: ["ガイストの疾走", 225, "wind"], d2: "高速形態で敵1体へ遠距離から斬り込む。" },
  { name: "迅悠一", aliases: ["迅悠一", "じんゆういち", "迅", "Yuichi Jin", "Jin"], epithet: "未来視のエリート", classId: "assassin", elementId: "wind", subElementId: "light", hp: 175, atk: 34, spd: 36, form: "humanoid", species: "wtjin", s1: ["風刃の斬撃", 265, "wind"], d1: "黒い風刃で敵1体を斬る。", s2: ["未来視の先読み", 150, "wind"], d2: "未来を見通し敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "太刀川慶", aliases: ["太刀川慶", "たちかわけい", "太刀川", "Kei Tachikawa", "Tachikawa"], epithet: "ボーダーNo.1アタッカー", classId: "knight", elementId: "battle", subElementId: "wind", hp: 185, atk: 36, spd: 32, form: "humanoid", species: "wttachikawa", s1: ["弧月の太刀", 270, "battle"], d1: "弧月の太刀で敵1体を斬る。", s2: ["旋空弧月", 240, "wind"], d2: "旋空で伸びた弧月を敵1体へ遠距離から斬りつける。" },
  { name: "風間蒼也", aliases: ["風間蒼也", "かざまそうや", "風間", "Soya Kazama", "Kazama"], epithet: "ステルスの指揮官", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 165, atk: 32, spd: 35, form: "humanoid", species: "wtkazama", s1: ["カメレオンの奇襲", 250, "dark"], d1: "透明化からの奇襲で敵1体を斬る。", s2: ["風間隊の連携", 100, "dark"], d2: "透明化した隊の連携で敵全体を攻撃する。" },
  { name: "三輪秀次", aliases: ["三輪秀次", "みわしゅうじ", "三輪", "Shuji Miwa", "Miwa"], epithet: "近界民を憎む青年", classId: "ranger", elementId: "metal", subElementId: "flame", hp: 170, atk: 31, spd: 27, form: "humanoid", species: "wtmiwa", s1: ["鉛弾の射撃", 245, "metal"], d1: "鉛弾を敵1体へ遠距離から撃ち込む。", s2: ["近界への怒り", 235, "flame"], d2: "近界民への怒りを込めて敵1体を斬る。" },
  { name: "米屋陽介", aliases: ["米屋陽介", "よねやようすけ", "米屋", "Yosuke Yoneya", "Yoneya"], epithet: "槍一筋のバカ", classId: "knight", elementId: "battle", subElementId: "earth", hp: 180, atk: 33, spd: 28, form: "humanoid", species: "wtyoneya", s1: ["弧月の槍", 255, "battle"], d1: "槍型の弧月で敵1体を突く。", s2: ["槍の旋風", 100, "earth"], d2: "槍を振り回し敵全体を攻撃する。" },
  { name: "奈良坂透", aliases: ["奈良坂透", "ならさかとおる", "奈良坂", "Toru Narasaka", "Narasaka"], epithet: "寡黙な狙撃手", classId: "ranger", elementId: "ice", subElementId: "normal", hp: 155, atk: 30, spd: 25, form: "humanoid", species: "wtnarasaka", s1: ["イーグレットの狙撃", 250, "ice"], d1: "イーグレットで敵1体を遠距離から撃ち抜く。", s2: ["静寂の弾丸", 150, "ice"], d2: "冷たい弾丸で敵1体を遠距離から撃つ。中確率で凍結状態にする。" },
  { name: "木虎藍", aliases: ["木虎藍", "きとらあい", "木虎", "Ai Kitora", "Kitora"], epithet: "天才肌の少女", classId: "assassin", elementId: "thunder", subElementId: "metal", hp: 155, atk: 30, spd: 32, form: "humanoid", species: "wtkitora", s1: ["スコーピオンの刺突", 245, "thunder"], d1: "スコーピオンで敵1体を突く。", s2: ["天才の計算", 150, "faker"], d2: "天才的な計算で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "嵐山准", aliases: ["嵐山准", "あらしやまじゅん", "嵐山", "Jun Arashiyama", "Arashiyama"], epithet: "爽やか隊長", classId: "hero", elementId: "light", subElementId: "battle", hp: 175, atk: 30, spd: 29, form: "humanoid", species: "wtarashiyama", s1: ["嵐山隊の斬撃", 240, "battle"], d1: "弧月で敵1体を斬る。", s2: ["絆の癒し", 140, "light"], d2: "隊の絆の力で味方全員のHPを回復する。" },
  { name: "佐鳥賢", aliases: ["佐鳥賢", "さとりけん", "佐鳥", "Ken Satori", "Satori"], epithet: "ツッコミ上手の狙撃手", classId: "ranger", elementId: "normal", subElementId: "thunder", hp: 150, atk: 28, spd: 26, form: "humanoid", species: "wtsatori", s1: ["二挺の狙撃", 240, "normal"], d1: "二挺の狙撃銃で敵1体を遠距離から撃つ。", s2: ["ツッコミの一撃", 150, "normal"], d2: "鋭いツッコミで敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "村上鋼", aliases: ["村上鋼", "むらかみこう", "村上", "Ko Murakami", "Murakami"], epithet: "眠れる最強のアタッカー", classId: "knight", elementId: "battle", subElementId: "dark", hp: 185, atk: 35, spd: 26, form: "humanoid", species: "wtmurakami", s1: ["弧月の居合", 260, "battle"], d1: "居合の弧月で敵1体を斬る。", s2: ["強化睡眠の夢", 150, "dark"], d2: "眠りの暗示で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "出水公平", aliases: ["出水公平", "いずみこうへい", "出水", "Kohei Izumi", "Izumi"], epithet: "弾バカ", classId: "mage", elementId: "flame", subElementId: "thunder", hp: 160, atk: 32, spd: 27, form: "humanoid", species: "wtizumi", s1: ["アステロイド斉射", 245, "flame"], d1: "大量の弾丸を敵1体へ遠距離から撃ち込む。", s2: ["メテオラの爆発", 105, "flame"], d2: "メテオラの爆発で敵全体を遠距離から攻撃する。" },
  { name: "二宮匡貴", aliases: ["二宮匡貴", "にのみやまさたか", "二宮", "Masataka Ninomiya", "Ninomiya"], epithet: "No.2シューター", classId: "mage", elementId: "water", subElementId: "normal", hp: 175, atk: 34, spd: 25, form: "humanoid", species: "wtninomiya", s1: ["フルアタックの弾幕", 260, "water"], d1: "フルアタックの弾幕で敵1体を遠距離から撃つ。", s2: ["ハウンドの追尾弾", 235, "water"], d2: "追尾する弾丸で敵1体を遠距離から撃つ。" },
  { name: "犬飼澄晴", aliases: ["犬飼澄晴", "いぬかいすみはる", "犬飼", "Sumiharu Inukai", "Inukai"], epithet: "二宮隊のムードメーカー", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "wtinukai", s1: ["ハウンドの弾丸", 235, "wind"], d1: "ハウンドの弾丸で敵1体を遠距離から撃つ。", s2: ["笑顔の奇襲", 220, "lovely"], d2: "笑顔のまま敵1体に斬り込む。" },
  { name: "東春秋", aliases: ["東春秋", "あずまはるあき", "東", "Haruaki Azuma", "Azuma"], epithet: "初代No.1スナイパー", classId: "ranger", elementId: "earth", subElementId: "metal", hp: 170, atk: 31, spd: 24, form: "humanoid", species: "wtazuma", s1: ["ベテランの狙撃", 255, "earth"], d1: "ベテランの狙撃で敵1体を遠距離から撃ち抜く。", s2: ["教官の癒し", 150, "light"], d2: "的確な指導で味方1人のHPを回復する。" },
  { name: "荒船哲次", aliases: ["荒船哲次", "あらふねてつじ", "荒船", "Tetsuji Arafune", "Arafune"], epithet: "荒船隊の隊長", classId: "ranger", elementId: "earth", subElementId: "battle", hp: 175, atk: 31, spd: 26, form: "humanoid", species: "wtarafune", s1: ["弧月から狙撃へ", 245, "earth"], d1: "狙撃銃で敵1体を遠距離から撃つ。", s2: ["荒船隊の連携", 100, "earth"], d2: "荒船隊の連携で敵全体を攻撃する。" },
  { name: "諏訪洸太郎", aliases: ["諏訪洸太郎", "すわこうたろう", "諏訪", "Kotaro Suwa", "Suwa"], epithet: "面倒見のいい隊長", classId: "mage", elementId: "flame", subElementId: "earth", hp: 180, atk: 30, spd: 23, form: "humanoid", species: "wtsuwa", s1: ["ショットガンの散弾", 240, "flame"], d1: "ショットガンの散弾で敵1体を撃つ。", s2: ["援護の癒し", 150, "light"], d2: "手厚い援護で味方1人のHPを回復する。" },
  { name: "生駒達人", aliases: ["生駒達人", "いこまたつひと", "生駒", "Tatsuhito Ikoma", "Ikoma"], epithet: "旋空の使い手", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "wtikoma", s1: ["旋空弧月の斬撃", 255, "wind"], d1: "旋空で伸びた弧月で敵1体を遠距離から斬る。", s2: ["生駒隊の突撃", 230, "battle"], d2: "生駒隊の勢いで敵1体に突撃する。" },
  { name: "水上敏志", aliases: ["水上敏志", "みなかみさとし", "水上", "Satoshi Mizukami", "Mizukami"], epithet: "将棋指しのシューター", classId: "mage", elementId: "faker", subElementId: "water", hp: 165, atk: 31, spd: 27, form: "humanoid", species: "wtmizukami", s1: ["読み切った弾幕", 245, "faker"], d1: "読み切った弾幕で敵1体を遠距離から撃つ。", s2: ["将棋の布石", 150, "faker"], d2: "布石で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "王子一彰", aliases: ["王子一彰", "おうじかずあき", "王子", "Kazuaki Ouji", "Ouji"], epithet: "自称・王子", classId: "knight", elementId: "lovely", subElementId: "light", hp: 170, atk: 30, spd: 29, form: "humanoid", species: "wtouji", s1: ["王子の弧月", 245, "lovely"], d1: "優雅な弧月で敵1体を斬る。", s2: ["王子隊の采配", 100, "lovely"], d2: "王子隊の采配で敵全体を攻撃する。" },
  { name: "香取葉子", aliases: ["香取葉子", "かとりようこ", "香取", "Yoko Katori", "Katori"], epithet: "天才肌の問題児", classId: "assassin", elementId: "thunder", subElementId: "flame", hp: 160, atk: 31, spd: 33, form: "humanoid", species: "wtkatori", s1: ["スコーピオンの連撃", 245, "thunder"], d1: "スコーピオンで敵1体を連撃する。", s2: ["ドリアンのワイヤー", 150, "metal"], d2: "ワイヤーの罠で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "那須玲", aliases: ["那須玲", "なすれい", "那須", "Rei Nasu", "Nasu"], epithet: "病弱なバイパー使い", classId: "mage", elementId: "ice", subElementId: "lovely", hp: 140, atk: 29, spd: 26, form: "humanoid", species: "wtnasu", s1: ["バイパーの弾道", 240, "ice"], d1: "曲がる弾道のバイパーで敵1体を遠距離から撃つ。", s2: ["バイパーの雨", 100, "ice"], d2: "バイパーの雨で敵全体を遠距離から攻撃する。" },
  { name: "当真勇", aliases: ["当真勇", "とうまいさみ", "当真", "Isami Toma", "Toma"], epithet: "No.1スナイパー", classId: "ranger", elementId: "metal", subElementId: "ice", hp: 165, atk: 32, spd: 27, form: "humanoid", species: "wttoma", s1: ["一撃必中の狙撃", 260, "metal"], d1: "一撃必中の狙撃で敵1体を遠距離から撃ち抜く。", s2: ["ライトニングの速射", 235, "thunder"], d2: "ライトニングの速射で敵1体を遠距離から撃つ。" },
  { name: "林藤匠", aliases: ["林藤匠", "りんどうたくみ", "林藤", "Takumi Rindo", "Rindo"], epithet: "玉狛支部の支部長", classId: "priest", elementId: "metal", subElementId: "light", hp: 165, atk: 27, spd: 22, form: "humanoid", species: "wtrindo", s1: ["エンジニアの工具", 225, "metal"], d1: "エンジニアの工具で敵1体を叩く。", s2: ["玉狛の癒し", 155, "light"], d2: "玉狛の技術で味方1人のHPを回復する。" },
  { name: "城戸正宗", aliases: ["城戸正宗", "きどまさむね", "城戸", "Masamune Kido", "Kido"], epithet: "ボーダー最高司令官", classId: "hero", elementId: "light", subElementId: "dark", hp: 185, atk: 33, spd: 25, form: "humanoid", species: "wtkido", s1: ["司令官の断罪", 255, "light"], d1: "司令官の断罪で敵1体を斬る。", s2: ["本部の総攻撃", 105, "light"], d2: "本部の総攻撃で敵全体を遠距離から攻撃する。" },
  { name: "ヴィザ", aliases: ["ヴィザ", "Viza", "ヴィザ（ワールドトリガー）"], epithet: "アフトクラトルの国宝", classId: "mage", elementId: "light", subElementId: "metal", hp: 205, atk: 37, spd: 24, form: "humanoid", species: "wtviza", s1: ["オーガノンの光刃", 275, "light"], d1: "国宝オーガノンの光刃で敵1体を斬る。", s2: ["星の杖の閃光", 110, "light"], d2: "星の杖の閃光で敵全体を遠距離から攻撃する。" },
  { name: "ハイレイン", aliases: ["ハイレイン", "Hyrein", "ハイレイン（ワールドトリガー）"], epithet: "アフトクラトルの若き当主", classId: "mage", elementId: "water", subElementId: "dark", hp: 195, atk: 36, spd: 28, form: "humanoid", species: "wthairein", s1: ["アレクトールの卵弾", 270, "water"], d1: "卵型の弾丸で敵1体を遠距離から撃つ。", s2: ["蝶の群れ", 105, "water"], d2: "蝶の群れで敵全体を遠距離から攻撃する。" },
  { name: "ミラ（ワールドトリガー）", aliases: ["ミラ（ワールドトリガー）", "Mira", "みら（ワールドトリガー）"], epithet: "窓のトリガーの使い手", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 160, atk: 30, spd: 30, form: "humanoid", species: "wtmira", s1: ["窓の暗殺", 245, "dark"], d1: "窓から現れて敵1体を斬る。", s2: ["空間の歪み", 150, "dark"], d2: "空間の歪みで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "エネドラ", aliases: ["エネドラ", "Enedora", "エネドラ（ワールドトリガー）"], epithet: "泥のトリガー使い", classId: "mage", elementId: "earth", subElementId: "horror", hp: 175, atk: 31, spd: 25, form: "humanoid", species: "wtenedora", s1: ["泥の吸収", 190, "earth"], d1: "泥で敵1体を遠距離から攻め、与えたダメージの半分を吸収する。", s2: ["泥の拘束", 150, "earth"], d2: "泥で敵1体を遠距離から縛る。中確率で麻痺状態にする。" }
];
export var WT_SPLR_NAMES = new Set(["空閑遊真", "ヴィザ", "ハイレイン"]);
export function generateWTBatchCard(name) {
  const def = WT_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return WT_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of WT_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SAO_DEFS = [
  { name: "キリト", aliases: ["キリト", "桐ヶ谷和人", "きりがやかずと", "Kirito", "Kazuto Kirigaya", "黒の剣士", "ソードアート・オンライン", "SAO"], epithet: "黒の剣士", classId: "hero", elementId: "dark", subElementId: "battle", hp: 200, atk: 38, spd: 36, form: "humanoid", species: "saokirito", s1: ["スターバースト・ストリーム", 290, "dark"], d1: "十六連撃の剣技で敵1体を斬り刻む。", s2: ["ソニック・リープ", 230, "dark"], d2: "跳躍からの斬撃で敵1体を斬る。" },
  { name: "結城明日奈", aliases: ["結城明日奈", "ゆうきあすな", "Asuna Yuuki", "Yuuki Asuna", "閃光のアスナ", "アスナ（SAO）"], epithet: "閃光", classId: "assassin", elementId: "light", subElementId: "wind", hp: 175, atk: 34, spd: 37, form: "humanoid", species: "saoasuna", s1: ["フラッシング・ペネトレイター", 265, "light"], d1: "閃光のような突きで敵1体を貫く。", s2: ["癒しの妖精魔法", 150, "light"], d2: "妖精の魔法で味方1人のHPを回復する。" },
  { name: "リーファ", aliases: ["リーファ", "桐ヶ谷直葉", "きりがやすぐは", "Leafa", "Suguha Kirigaya", "直葉"], epithet: "疾風の妖精剣士", classId: "ranger", elementId: "wind", subElementId: "light", hp: 160, atk: 30, spd: 34, form: "humanoid", species: "saoleafa", s1: ["疾風の妖精剣", 245, "wind"], d1: "疾風のごとき太刀で敵1体を斬る。", s2: ["風精の回復魔法", 150, "wind"], d2: "風精の魔法で味方1人のHPを回復する。" },
  { name: "シノン", aliases: ["シノン", "朝田詩乃", "あさだしの", "Sinon", "Shino Asada", "詩乃"], epithet: "氷の狙撃手", classId: "ranger", elementId: "ice", subElementId: "metal", hp: 155, atk: 33, spd: 28, form: "humanoid", species: "saosinon", s1: ["ヘカーテの狙撃", 270, "ice"], d1: "巨大な狙撃銃で敵1体を遠距離から撃ち抜く。", s2: ["凍てつく弾丸", 150, "ice"], d2: "冷たい弾丸で敵1体を遠距離から撃つ。中確率で凍結状態にする。" },
  { name: "ユウキ", aliases: ["ユウキ", "紺野木綿季", "こんのゆうき", "Yuuki Konno", "Yuuki", "絶剣ユウキ", "絶剣"], epithet: "絶剣", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 190, atk: 37, spd: 38, form: "humanoid", species: "saoyuuki", s1: ["マザーズ・ロザリオ", 285, "dark"], d1: "十一連撃の剣技で敵1体を斬り刻む。", s2: ["絶剣の剣舞", 105, "dark"], d2: "舞うような剣技で敵全体を攻撃する。" },
  { name: "ユイ", aliases: ["ユイ", "Yui", "ユイ（SAO）"], epithet: "心の妖精", classId: "priest", elementId: "light", subElementId: "lovely", hp: 130, atk: 22, spd: 26, form: "humanoid", species: "saoyui", s1: ["ナビゲーションの光", 200, "light"], d1: "導きの光で敵1体を遠距離から撃つ。", s2: ["心の回復歌", 140, "light"], d2: "心安らぐ歌で味方全員のHPを回復する。" },
  { name: "シリカ", aliases: ["シリカ", "綾野珪子", "あやのけいこ", "Silica", "Keiko Ayano", "珪子"], epithet: "竜使い", classId: "ranger", elementId: "lovely", subElementId: "wind", hp: 140, atk: 26, spd: 30, form: "humanoid", species: "saosilica", s1: ["短剣の連撃", 230, "lovely"], d1: "短剣で敵1体を連撃する。", s2: ["ピナの癒し", 150, "light"], d2: "ピナの吐息で味方1人のHPを回復する。" },
  { name: "リズベット", aliases: ["リズベット", "篠崎里香", "しのざきりか", "Lisbeth", "Rika Shinozaki", "里香", "リズ"], epithet: "鍛冶屋の職人", classId: "knight", elementId: "flame", subElementId: "metal", hp: 165, atk: 29, spd: 22, form: "humanoid", species: "saolisbeth", s1: ["鍛冶の鉄槌", 245, "flame"], d1: "鍛冶の鉄槌で敵1体を叩く。", s2: ["炎の粉砕", 100, "flame"], d2: "炎をまとった一撃で敵全体を攻撃する。" },
  { name: "クライン", aliases: ["クライン", "壷井遼太郎", "つぼいりょうたろう", "Klein", "Ryotaro Tsuboi", "遼太郎"], epithet: "風林火山の長", classId: "knight", elementId: "flame", subElementId: "battle", hp: 180, atk: 31, spd: 25, form: "humanoid", species: "saoklein", s1: ["太刀の居合", 255, "flame"], d1: "居合の太刀で敵1体を斬る。", s2: ["風林火山の連携", 100, "flame"], d2: "風林火山の連携で敵全体を攻撃する。" },
  { name: "エギル", aliases: ["エギル", "アンドリュー・ギルバート・ミルズ", "Agil", "Andrew Gilbert Mills", "アンドリュー"], epithet: "商魂の巨漢", classId: "knight", elementId: "earth", subElementId: "metal", hp: 195, atk: 33, spd: 18, form: "humanoid", species: "saoagil", s1: ["巨斧の一撃", 270, "earth"], d1: "巨斧で敵1体を叩き斬る。", s2: ["大地の盾壁", 0, "earth"], d2: "大地の盾壁を構える。特に効果はない。" },
  { name: "サチ", aliases: ["サチ", "Sachi", "サチ（SAO）"], epithet: "黒猫団の歌姫", classId: "priest", elementId: "lovely", subElementId: "light", hp: 135, atk: 24, spd: 24, form: "humanoid", species: "saosachi", s1: ["槍の突き", 215, "lovely"], d1: "槍で敵1体を突く。", s2: ["歌声の癒し", 150, "lovely"], d2: "優しい歌声で味方1人のHPを回復する。" },
  { name: "ディアベル", aliases: ["ディアベル", "Diavel", "Diabel"], epithet: "始まりの騎士", classId: "knight", elementId: "light", subElementId: "battle", hp: 170, atk: 30, spd: 26, form: "humanoid", species: "saodiabel", s1: ["始まりの突撃", 250, "light"], d1: "騎士の突撃で敵1体を斬る。", s2: ["鼓舞の号令", 100, "light"], d2: "号令とともに敵全体へ遠距離から攻撃する。" },
  { name: "キバオウ", aliases: ["キバオウ", "Kibaou"], epithet: "棘の策士", classId: "assassin", elementId: "earth", subElementId: "faker", hp: 150, atk: 27, spd: 27, form: "humanoid", species: "saokibaou", s1: ["棘の剣", 230, "earth"], d1: "棘のような剣で敵1体を斬る。", s2: ["煽動の演説", 150, "faker"], d2: "煽動の演説で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "クラディール", aliases: ["クラディール", "Kuradeel"], epithet: "狂信の騎士", classId: "knight", elementId: "dark", subElementId: "horror", hp: 175, atk: 31, spd: 24, form: "humanoid", species: "saokuradeel", s1: ["麻痺毒の剣", 240, "dark"], d1: "麻痺毒を塗った剣で敵1体を斬る。中確率で麻痺状態にする。", s2: ["笑う棺桶の誘い", 150, "horror"], d2: "不気味な誘いで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "アルゴ", aliases: ["アルゴ", "細川知里", "ほそかわちさと", "Argo", "Chisato Hosokawa", "知里"], epithet: "鼠の情報屋", classId: "assassin", elementId: "wind", subElementId: "faker", hp: 145, atk: 27, spd: 35, form: "humanoid", species: "saoargo", s1: ["鼠の爪撃", 235, "wind"], d1: "鋭い爪で敵1体を連撃する。", s2: ["噂の拡散", 150, "faker"], d2: "噂を広めて敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "茅場晶彦", aliases: ["茅場晶彦", "かやばあきひこ", "ヒースクリフ", "Akihiko Kayaba", "Heathcliff", "晶彦"], epithet: "世界の創造者", classId: "knight", elementId: "light", subElementId: "dark", hp: 195, atk: 35, spd: 27, form: "humanoid", species: "saokayaba", s1: ["神聖剣", 275, "light"], d1: "神聖剣で敵1体を斬る。", s2: ["創造主の裁き", 105, "light"], d2: "創造主の裁きで敵全体を遠距離から攻撃する。" },
  { name: "須郷伸之", aliases: ["須郷伸之", "すごうのぶゆき", "オベイロン", "Nobuyuki Sugou", "Oberon", "伸之"], epithet: "妖精王", classId: "mage", elementId: "faker", subElementId: "dark", hp: 165, atk: 30, spd: 26, form: "humanoid", species: "saosugou", s1: ["重力の圧殺", 250, "faker"], d1: "重力魔法で敵1体を遠距離から押し潰す。", s2: ["洗脳の囁き", 150, "faker"], d2: "洗脳の囁きで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "PoH", aliases: ["PoH", "ヴァサゴ", "ヴァサゴ・カサルス", "Vassago Casals", "プー", "笑う棺桶の首領"], epithet: "笑う棺桶の首領", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "saopoh", s1: ["友切包丁の斬撃", 260, "horror"], d1: "友切包丁で敵1体を斬る。", s2: ["殺意の煽動", 150, "horror"], d2: "殺意を煽り敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "デス・ガン", aliases: ["デス・ガン", "ステルベン", "新川昌一", "しんかわしょういち", "Death Gun", "Sterben", "デスガン", "昌一"], epithet: "死の銃", classId: "ranger", elementId: "dark", subElementId: "horror", hp: 165, atk: 32, spd: 27, form: "humanoid", species: "saodeathgun", s1: ["黒星の狙撃", 265, "dark"], d1: "黒星の銃で敵1体を遠距離から撃ち抜く。", s2: ["死銃の宣告", 150, "dark"], d2: "死の宣告で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "レン", aliases: ["レン", "小比類巻香蓮", "こひるいまきかれん", "LLENN", "Karen Kohiruimaki", "香蓮"], epithet: "ピンクの小悪魔", classId: "ranger", elementId: "lovely", subElementId: "thunder", hp: 145, atk: 28, spd: 36, form: "humanoid", species: "saollenn", s1: ["P90の連射", 245, "lovely"], d1: "ピンクのP90で敵1体を遠距離から連射する。", s2: ["高速の跳躍連射", 105, "lovely"], d2: "跳躍しながらの連射で敵全体を遠距離から攻撃する。" },
  { name: "ピトフーイ", aliases: ["ピトフーイ", "神崎エルザ", "かんざきエルザ", "Pitohui", "Elsa Kanzaki", "エルザ"], epithet: "戦場の歌姫", classId: "ranger", elementId: "flame", subElementId: "lovely", hp: 160, atk: 31, spd: 29, form: "humanoid", species: "saopitohui", s1: ["戦場の絶唱", 255, "flame"], d1: "絶唱のような射撃で敵1体を遠距離から撃つ。", s2: ["死線の快感", 150, "flame"], d2: "死線の快感で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "フカ次郎", aliases: ["フカ次郎", "篠原美優", "しのはらみゆ", "Fukaziroh", "Miyu Shinohara", "美優"], epithet: "爆裂の相棒", classId: "ranger", elementId: "flame", subElementId: "earth", hp: 155, atk: 29, spd: 25, form: "humanoid", species: "saofukaziro", s1: ["グレネードの斉射", 105, "flame"], d1: "グレネードの斉射で敵全体を遠距離から攻撃する。", s2: ["爆腕の一撃", 240, "flame"], d2: "力任せの一撃で敵1体を叩く。" },
  { name: "エム", aliases: ["エム", "阿僧祇豪志", "あそうぎごうし", "M", "Goshi Asogi", "豪志"], epithet: "盾の狙撃手", classId: "knight", elementId: "metal", subElementId: "earth", hp: 185, atk: 30, spd: 20, form: "humanoid", species: "saom", s1: ["盾の猛打", 250, "metal"], d1: "大きな盾で敵1体を殴る。", s2: ["狙撃の構え", 235, "metal"], d2: "盾の陰から敵1体を遠距離から撃つ。" },
  { name: "ユージオ", aliases: ["ユージオ", "Eugeo", "ユージオ（SAO）"], epithet: "青薔薇の剣士", classId: "knight", elementId: "ice", subElementId: "wind", hp: 180, atk: 33, spd: 30, form: "humanoid", species: "saoeugeo", s1: ["青薔薇の剣", 260, "ice"], d1: "青薔薇の剣で敵1体を斬る。", s2: ["凍てつく薔薇", 150, "ice"], d2: "凍てつく薔薇で敵1体を遠距離から攻める。中確率で凍結状態にする。" },
  { name: "アリス・ツーベルク", aliases: ["アリス・ツーベルク", "アリス・シンセシス・サーティ", "Alice Zuberg", "Alice Synthesis Thirty", "アリス（SAO）"], epithet: "金木犀の騎士", classId: "knight", elementId: "light", subElementId: "metal", hp: 185, atk: 34, spd: 29, form: "humanoid", species: "saoalice", s1: ["金木犀の剣", 270, "light"], d1: "金木犀の剣で敵1体を斬る。", s2: ["花の剣舞", 105, "light"], d2: "花びらのような剣舞で敵全体を攻撃する。" },
  { name: "ベルクーリ", aliases: ["ベルクーリ", "ベルクーリ・シンセシス・ワン", "Bercouli", "Bercouli Synthesis One"], epithet: "時穿剣の騎士長", classId: "knight", elementId: "battle", subElementId: "light", hp: 195, atk: 35, spd: 26, form: "humanoid", species: "saobercouli", s1: ["時穿剣の一閃", 275, "battle"], d1: "時穿剣の一閃で敵1体を斬る。", s2: ["裂空の剣圧", 240, "battle"], d2: "裂空の剣圧で敵1体を遠距離から斬る。" },
  { name: "ファナティオ", aliases: ["ファナティオ", "ファナティオ・シンセシス・ツー", "Fanatio", "Fanatio Synthesis Two"], epithet: "四旋剣の副長", classId: "knight", elementId: "light", subElementId: "flame", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "saofanatio", s1: ["天穿剣の光", 255, "light"], d1: "天穿剣の光線で敵1体を遠距離から貫く。", s2: ["四旋の連携", 100, "light"], d2: "四旋剣の連携で敵全体を遠距離から攻撃する。" },
  { name: "アドミニストレータ", aliases: ["アドミニストレータ", "クイネラ", "Administrator", "Quinella", "最高司祭"], epithet: "最高司祭", classId: "mage", elementId: "light", subElementId: "dark", hp: 205, atk: 36, spd: 25, form: "humanoid", species: "saoquinella", s1: ["最高司祭の裁き", 280, "light"], d1: "最高司祭の裁きで敵1体を遠距離から撃つ。", s2: ["記憶改変の術式", 150, "faker"], d2: "記憶改変の術式で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "カーディナル", aliases: ["カーディナル", "Cardinal", "カーディナル（SAO）"], epithet: "図書室の賢者", classId: "mage", elementId: "light", subElementId: "wind", hp: 150, atk: 28, spd: 24, form: "humanoid", species: "saocardinal", s1: ["賢者の雷", 245, "light"], d1: "賢者の雷で敵1体を遠距離から撃つ。", s2: ["大図書室の蘇生", 0, "light"], d2: "倒れた味方1人を大図書室の力でHP半分で蘇生する。クールタイム3ターン。" },
  { name: "ロニエ", aliases: ["ロニエ", "ロニエ・アラベル", "Ronie Arabel", "ロニエ（SAO）"], epithet: "忠実な付き人", classId: "priest", elementId: "lovely", subElementId: "light", hp: 140, atk: 25, spd: 25, form: "humanoid", species: "saoronie", s1: ["見習いの剣", 220, "lovely"], d1: "見習いの剣で敵1体を斬る。", s2: ["付き人の癒し", 150, "lovely"], d2: "付き人の務めで味方1人のHPを回復する。" },
  { name: "ティーゼ", aliases: ["ティーゼ", "ティーゼ・シュトリーネン", "Tiese Shtolienen", "ティーゼ（SAO）"], epithet: "情熱の付き人", classId: "knight", elementId: "flame", subElementId: "lovely", hp: 145, atk: 26, spd: 26, form: "humanoid", species: "saotiese", s1: ["見習いの猛剣", 230, "flame"], d1: "情熱の剣で敵1体を斬る。", s2: ["焔の剣舞", 105, "flame"], d2: "焔の剣舞で敵全体を攻撃する。" },
  { name: "ソルティリーナ", aliases: ["ソルティリーナ", "ソルティリーナ・セルルト", "Sortiliena Serlut", "リーナ先輩", "ソルティリーナ（SAO）"], epithet: "剣術学院の首席", classId: "knight", elementId: "water", subElementId: "ice", hp: 165, atk: 30, spd: 27, form: "humanoid", species: "saosolterina", s1: ["セルルト流の連撃", 250, "water"], d1: "セルルト流の連撃で敵1体を斬る。", s2: ["水流の剣圧", 235, "water"], d2: "水流の剣圧で敵1体を遠距離から斬る。" },
  { name: "ガブリエル・ミラー", aliases: ["ガブリエル・ミラー", "ガブリエル", "Gabriel Miller", "ベクタ", "ガブリエル（SAO）"], epithet: "魂を喰らう男", classId: "mage", elementId: "horror", subElementId: "dark", hp: 180, atk: 33, spd: 26, form: "humanoid", species: "saogabriel", s1: ["魂の吸収", 200, "horror"], d1: "魂を喰らい敵1体を遠距離から攻め、与えたダメージの半分を吸収する。", s2: ["ベクタの咆哮", 105, "horror"], d2: "ベクタの咆哮で敵全体を遠距離から攻撃する。" },
  { name: "ユナ", aliases: ["ユナ", "重村悠那", "しげむらゆうな", "Yuna", "Yuna Shigemura", "悠那", "ユナ（SAO）"], epithet: "電子の歌姫", classId: "priest", elementId: "lovely", subElementId: "light", hp: 145, atk: 26, spd: 27, form: "humanoid", species: "saoyuna", s1: ["電子の歌声", 235, "lovely"], d1: "電子の歌声の衝撃で敵1体を遠距離から攻める。", s2: ["歌の癒し", 150, "lovely"], d2: "歌の力で味方1人のHPを回復する。" },
  { name: "後沢鋭二", aliases: ["後沢鋭二", "のちざわえいじ", "ノーチラス", "Eiji Nochizawa", "Nautilus", "鋭二"], epithet: "復讐の騎士", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "saoeiji", s1: ["ノーチラスの斬撃", 250, "dark"], d1: "ノーチラスの剣で敵1体を斬る。", s2: ["復讐の奇襲", 150, "dark"], d2: "復讐の奇襲で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "菊岡誠二郎", aliases: ["菊岡誠二郎", "きくおかせいじろう", "Seijirou Kikuoka", "菊岡", "クリスハイト"], epithet: "ラースの仕掛け人", classId: "mage", elementId: "faker", subElementId: "metal", hp: 155, atk: 27, spd: 23, form: "humanoid", species: "saokikuoka", s1: ["交渉術の圧力", 230, "faker"], d1: "交渉術の圧力で敵1体を遠距離から攻める。", s2: ["裏取引の囁き", 150, "faker"], d2: "裏取引の囁きで敵1体を遠距離から惑わす。中確率で混乱状態にする。" }
];
export var SAO_SPLR_NAMES = new Set(["キリト", "ユウキ", "アドミニストレータ"]);
export function generateSAOBatchCard(name) {
  const def = SAO_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return SAO_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of SAO_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var FM_DEFS = [
  { name: "エドワード・エルリック", aliases: ["エドワード・エルリック", "エドワード", "エド", "Edward Elric", "Edward", "鋼の錬金術師", "Fullmetal Alchemist", "ハガレン"], epithet: "鋼の錬金術師", classId: "hero", elementId: "metal", subElementId: "earth", hp: 200, atk: 38, spd: 34, form: "humanoid", species: "fmedward", s1: ["オートメイルの刃", 285, "metal"], d1: "機械鎧の腕を刃に変え、敵1体を斬りつける。", s2: ["大地の錬成", 110, "earth"], d2: "大地を錬成して敵全体を遠距離から攻撃する。", ab: ["等価交換", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "アルフォンス・エルリック", aliases: ["アルフォンス・エルリック", "アルフォンス", "アル", "Alphonse Elric", "Alphonse"], epithet: "優しき鎧の魂", classId: "knight", elementId: "metal", subElementId: "normal", hp: 195, atk: 33, spd: 24, form: "humanoid", species: "fmalphonse", s1: ["鎧の拳", 260, "metal"], d1: "鎧の巨体の拳で敵1体を殴りつける。", s2: ["土の檻", 150, "earth"], d2: "錬成した土の檻で敵1体を遠距離から閉じ込める。中確率で麻痺状態にする。", ab: ["魂の定着", "一度だけ、HPが0になるダメージを受けてもHP1で耐える。"] },
  { name: "ウィンリィ・ロックベル", aliases: ["ウィンリィ・ロックベル", "ウィンリィ", "Winry Rockbell", "Winry"], epithet: "オートメイルの整備士", classId: "ranger", elementId: "metal", subElementId: "lovely", hp: 150, atk: 27, spd: 29, form: "humanoid", species: "fmwinry", s1: ["レンチの一撃", 235, "metal"], d1: "大きなレンチで敵1体を叩く。", s2: ["整備の癒し", 150, "light"], d2: "丁寧な整備の心で味方1人のHPを回復する。" },
  { name: "ロイ・マスタング", aliases: ["ロイ・マスタング", "マスタング", "Roy Mustang", "Mustang", "焔の錬金術師"], epithet: "焔の錬金術師", classId: "mage", elementId: "flame", subElementId: "battle", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "fmmustang", s1: ["発火の指鳴らし", 270, "flame"], d1: "指を鳴らし、敵1体を遠距離から爆炎で焼く。中確率でやけど状態にする。", s2: ["炎の渦", 110, "flame"], d2: "燃え上がる炎の渦で敵全体を遠距離から攻撃する。", ab: ["雨の日は無能", "ウォータ属性の技でぼうぎょが下がって受けるダメージが1.5倍になる。"] },
  { name: "リザ・ホークアイ", aliases: ["リザ・ホークアイ", "ホークアイ", "Riza Hawkeye", "Hawkeye"], epithet: "鷹の眼", classId: "ranger", elementId: "normal", subElementId: "battle", hp: 160, atk: 31, spd: 30, form: "humanoid", species: "fmhawkeye", s1: ["鷹の眼の狙撃", 255, "normal"], d1: "鷹の眼で狙い澄まし、敵1体を遠距離から撃ち抜く。", s2: ["援護の連射", 225, "battle"], d2: "正確な連射で敵1体を遠距離から撃つ。" },
  { name: "アレックス・ルイ・アームストロング", aliases: ["アレックス・ルイ・アームストロング", "アームストロング", "Alex Louis Armstrong", "Armstrong", "豪腕の錬金術師"], epithet: "豪腕の錬金術師", classId: "knight", elementId: "earth", subElementId: "metal", hp: 195, atk: 34, spd: 20, form: "humanoid", species: "fmarmstrong", s1: ["豪腕の錬成拳", 265, "earth"], d1: "代々伝わる豪腕の錬成拳で敵1体を殴り飛ばす。", s2: ["石柱の錬成", 230, "earth"], d2: "錬成した石柱で敵1体を遠距離から打ち据える。" },
  { name: "オリヴィエ・ミラ・アームストロング", aliases: ["オリヴィエ・ミラ・アームストロング", "オリヴィエ", "Olivier Mira Armstrong", "Olivier", "ブリッグズの北壁"], epithet: "ブリッグズの北壁", classId: "knight", elementId: "ice", subElementId: "battle", hp: 185, atk: 33, spd: 26, form: "humanoid", species: "fmolivier", s1: ["北壁のサーベル", 260, "ice"], d1: "冷徹なサーベル捌きで敵1体を斬る。", s2: ["雪原の砲撃", 105, "ice"], d2: "要塞の砲撃で敵全体を遠距離から攻撃する。" },
  { name: "マース・ヒューズ", aliases: ["マース・ヒューズ", "ヒューズ", "Maes Hughes", "Hughes"], epithet: "家族想いの中佐", classId: "assassin", elementId: "normal", subElementId: "wind", hp: 165, atk: 30, spd: 31, form: "humanoid", species: "fmhughes", s1: ["投げナイフ", 245, "normal"], d1: "隠し持ったナイフを敵1体へ遠距離から投げる。", s2: ["家族写真の自慢", 150, "lovely"], d2: "家族写真を見せびらかし、敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ジャン・ハボック", aliases: ["ジャン・ハボック", "ハボック", "Jean Havoc", "Havoc"], epithet: "気楽な愛煙家", classId: "ranger", elementId: "wind", subElementId: "normal", hp: 160, atk: 29, spd: 27, form: "humanoid", species: "fmhavoc", s1: ["ライフルの一射", 240, "wind"], d1: "ライフルで敵1体を遠距離から撃つ。", s2: ["煙幕の奇襲", 150, "wind"], d2: "煙に紛れた奇襲で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "マリア・ロス", aliases: ["マリア・ロス", "ロス", "Maria Ross", "Ross"], epithet: "真面目な少尉", classId: "knight", elementId: "normal", subElementId: "light", hp: 155, atk: 28, spd: 26, form: "humanoid", species: "fmross", s1: ["平手の一撃", 230, "normal"], d1: "渾身の平手で敵1体を打つ。", s2: ["護衛の構え", 215, "battle"], d2: "仲間を守る構えから敵1体を殴る。" },
  { name: "シェスカ", aliases: ["シェスカ", "Sheska", "本の虫"], epithet: "歩く図書館", classId: "mage", elementId: "normal", subElementId: "faker", hp: 130, atk: 23, spd: 22, form: "humanoid", species: "fmsheska", s1: ["分厚い本の一撃", 205, "normal"], d1: "分厚い本で敵1体を叩く。", s2: ["完全記憶の再現", 150, "faker"], d2: "記憶した文書を再現し、敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ティム・マルコー", aliases: ["ティム・マルコー", "マルコー", "Tim Marcoh", "Marcoh", "結晶のマルコー"], epithet: "結晶の錬金術師", classId: "priest", elementId: "light", subElementId: "earth", hp: 155, atk: 28, spd: 23, form: "humanoid", species: "fmmarcoh", s1: ["賢者の石の光", 240, "light"], d1: "賢者の石の光で敵1体を遠距離から撃つ。", s2: ["賢者の石の回復", 165, "light"], d2: "賢者の石の力で味方1人のHPを回復する。" },
  { name: "イズミ・カーティス", aliases: ["イズミ・カーティス", "イズミ", "Izumi Curtis", "Izumi", "師匠（鋼の錬金術師）"], epithet: "一は全、全は一", classId: "mage", elementId: "earth", subElementId: "water", hp: 180, atk: 34, spd: 29, form: "humanoid", species: "fmizumi", s1: ["師匠の鉄拳", 265, "battle"], d1: "弟子を鍛える容赦ない鉄拳で敵1体を殴る。", s2: ["大地の怒り", 105, "earth"], d2: "錬成した大地の隆起で敵全体を遠距離から攻撃する。" },
  { name: "シグ・カーティス", aliases: ["シグ・カーティス", "シグ", "Sig Curtis", "Sig"], epithet: "寡黙な肉屋", classId: "knight", elementId: "battle", subElementId: "earth", hp: 190, atk: 33, spd: 19, form: "humanoid", species: "fmsig", s1: ["肉屋の包丁", 255, "battle"], d1: "大きな包丁で敵1体を斬る。", s2: ["筋肉の威圧", 150, "battle"], d2: "圧倒的な筋肉の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "ピナコ・ロックベル", aliases: ["ピナコ・ロックベル", "ピナコ", "Pinako Rockbell", "Pinako", "ばっちゃん"], epithet: "ラッシュバレーの豹", classId: "ranger", elementId: "metal", subElementId: "normal", hp: 135, atk: 25, spd: 24, form: "humanoid", species: "fmpinako", s1: ["義肢の投擲", 220, "metal"], d1: "オートメイルの義肢を敵1体へ遠距離から投げつける。", s2: ["職人の叱咤", 150, "normal"], d2: "職人の鋭い叱咤で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "ヴァン・ホーエンハイム", aliases: ["ヴァン・ホーエンハイム", "ホーエンハイム", "Van Hohenheim", "Hohenheim"], epithet: "光のホーエンハイム", classId: "mage", elementId: "light", subElementId: "earth", hp: 200, atk: 37, spd: 27, form: "humanoid", species: "fmhohenheim", s1: ["賢者の錬成", 280, "light"], d1: "膨大な魂の力で錬成し、敵1体を遠距離から打ち据える。", s2: ["魂の共鳴", 105, "light"], d2: "体内の魂たちの共鳴で敵全体を遠距離から攻撃する。" },
  { name: "トリシャ・エルリック", aliases: ["トリシャ・エルリック", "トリシャ", "Trisha Elric", "Trisha"], epithet: "優しき母", classId: "priest", elementId: "lovely", subElementId: "light", hp: 135, atk: 24, spd: 25, form: "humanoid", species: "fmtrisha", s1: ["母の平手", 200, "lovely"], d1: "愛情のこもった平手で敵1体を打つ。", s2: ["みんなの回復", 140, "light"], d2: "温かい手料理と笑顔で味方全員のHPを回復する。" },
  { name: "エンヴィー", aliases: ["エンヴィー", "Envy", "嫉妬のエンヴィー"], epithet: "嫉妬", classId: "assassin", elementId: "horror", subElementId: "faker", hp: 175, atk: 32, spd: 32, form: "humanoid", species: "fmenvy", s1: ["変化の爪", 250, "horror"], d1: "姿を変えた爪で敵1体を切り裂く。", s2: ["偽りの微笑み", 150, "faker"], d2: "他人の姿の微笑みで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ラスト", aliases: ["ラスト", "Lust", "色欲のラスト", "最強の矛"], epithet: "色欲", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 170, atk: 33, spd: 30, form: "humanoid", species: "fmlust", s1: ["最強の矛", 265, "dark"], d1: "伸縮する鋭い爪で敵1体を貫く。", s2: ["誘惑の囁き", 150, "dark"], d2: "甘い囁きで敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "グラトニー", aliases: ["グラトニー", "Gluttony", "暴食のグラトニー"], epithet: "暴食", classId: "knight", elementId: "horror", subElementId: "dark", hp: 195, atk: 31, spd: 18, form: "humanoid", species: "fmgluttony", s1: ["丸呑みの一撃", 255, "horror"], d1: "大きな口で敵1体に噛みつく。", s2: ["偽りの扉", 235, "dark"], d2: "腹に開いた偽りの真理の扉で敵1体を遠距離から飲み込む。" },
  { name: "グリード", aliases: ["グリード", "Greed", "強欲のグリード", "グリード様"], epithet: "強欲", classId: "knight", elementId: "metal", subElementId: "dark", hp: 185, atk: 34, spd: 29, form: "humanoid", species: "fmgreed", s1: ["最強の盾の爪", 260, "metal"], d1: "炭素で硬化した爪で敵1体を切り裂く。", s2: ["欲望の掌握", 230, "dark"], d2: "全てを欲する力で敵1体を打ち据える。", ab: ["最強の盾", "ぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "キング・ブラッドレイ", aliases: ["キング・ブラッドレイ", "ブラッドレイ", "King Bradley", "Bradley", "大総統", "ラース（鋼の錬金術師）", "憤怒のラース"], epithet: "憤怒", classId: "knight", elementId: "battle", subElementId: "dark", hp: 195, atk: 36, spd: 33, form: "humanoid", species: "fmbradley", s1: ["最強の眼の剣", 275, "battle"], d1: "最強の眼で見切り、サーベルで敵1体を斬る。", s2: ["大総統の威圧", 150, "dark"], d2: "大総統の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "セリム・ブラッドレイ", aliases: ["セリム・ブラッドレイ", "セリム", "Selim Bradley", "Selim", "プライド", "傲慢のプライド"], epithet: "傲慢", classId: "mage", elementId: "dark", subElementId: "horror", hp: 185, atk: 34, spd: 28, form: "humanoid", species: "fmselim", s1: ["影の触手", 150, "dark"], d1: "目と牙のある影の触手で敵1体を遠距離から縛る。中確率で恐怖状態にする。", s2: ["影の蹂躙", 110, "dark"], d2: "広がる影で敵全体を遠距離から攻撃する。" },
  { name: "スロウス", aliases: ["スロウス", "Sloth", "怠惰のスロウス"], epithet: "怠惰", classId: "knight", elementId: "earth", subElementId: "normal", hp: 200, atk: 35, spd: 35, form: "humanoid", species: "fmsloth", s1: ["最速の突進", 270, "earth"], d1: "巨体に似合わぬ最速の突進で敵1体に体当たりする。", s2: ["鎖の薙ぎ払い", 240, "metal"], d2: "重い鎖で敵1体を薙ぎ払う。" },
  { name: "お父様", aliases: ["お父様", "フラスコの中の小人", "Father (Fullmetal Alchemist)", "ホムンクルス（鋼の錬金術師）"], epithet: "フラスコの中の小人", classId: "mage", elementId: "dark", subElementId: "light", hp: 200, atk: 38, spd: 26, form: "humanoid", species: "fmfather", s1: ["神の錬成", 285, "dark"], d1: "神に近づいた力の錬成で敵1体を遠距離から打ち据える。", s2: ["命の吸収", 200, "dark"], d2: "賢者の石の命を吸い取り、与えたダメージの半分を吸収する。" },
  { name: "スカー", aliases: ["スカー", "Scar", "傷の男"], epithet: "傷の男", classId: "assassin", elementId: "earth", subElementId: "dark", hp: 180, atk: 34, spd: 30, form: "humanoid", species: "fmscar", s1: ["破壊の右手", 270, "earth"], d1: "分解の錬金術の右手で敵1体を破壊する。", s2: ["イシュヴァールの怒り", 235, "dark"], d2: "滅びた民の怒りを込め、敵1体を殴りつける。" },
  { name: "メイ・チャン", aliases: ["メイ・チャン", "メイ", "May Chang", "May", "シャオメイ"], epithet: "シンの皇女", classId: "mage", elementId: "earth", subElementId: "wind", hp: 150, atk: 29, spd: 33, form: "humanoid", species: "fmmay", s1: ["錬丹術の苦無", 240, "earth"], d1: "錬丹術の苦無で敵1体を遠距離から打つ。", s2: ["龍脈の回復", 155, "light"], d2: "龍脈の気で味方1人のHPを回復する。" },
  { name: "リン・ヤオ", aliases: ["リン・ヤオ", "リン", "Ling Yao", "Ling", "シンの皇子"], epithet: "シンの第十二皇子", classId: "hero", elementId: "wind", subElementId: "battle", hp: 170, atk: 32, spd: 33, form: "humanoid", species: "fmling", s1: ["皇子の剣", 250, "wind"], d1: "シンの剣術で敵1体を斬る。", s2: ["気の探知", 150, "wind"], d2: "龍脈の気を探り、敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "ランファン", aliases: ["ランファン", "Lan Fan", "Lanfan"], epithet: "忠義の護衛", classId: "assassin", elementId: "battle", subElementId: "metal", hp: 160, atk: 31, spd: 36, form: "humanoid", species: "fmlanfan", s1: ["護衛の苦無", 245, "battle"], d1: "素早い苦無で敵1体を斬りつける。", s2: ["閃光弾の奇襲", 150, "thunder"], d2: "閃光弾の奇襲で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "フー", aliases: ["フー", "Fu (Fullmetal Alchemist)", "お爺ちゃん（鋼の錬金術師）"], epithet: "歴戦の老護衛", classId: "assassin", elementId: "battle", subElementId: "flame", hp: 165, atk: 30, spd: 29, form: "humanoid", species: "fmfu", s1: ["老兵の剣", 240, "battle"], d1: "歴戦の剣捌きで敵1体を斬る。", s2: ["爆弾の投擲", 225, "flame"], d2: "小型爆弾を敵1体へ遠距離から投げる。" },
  { name: "ゾルフ・J・キンブリー", aliases: ["ゾルフ・J・キンブリー", "キンブリー", "Solf J. Kimblee", "Kimblee", "紅蓮の錬金術師"], epithet: "紅蓮の錬金術師", classId: "mage", elementId: "flame", subElementId: "dark", hp: 170, atk: 33, spd: 27, form: "humanoid", species: "fmkimblee", s1: ["掌の爆発", 265, "flame"], d1: "両掌の錬成陣で敵1体を遠距離から爆破する。中確率でやけど状態にする。", s2: ["爆炎の連鎖", 110, "flame"], d2: "連鎖する爆炎で敵全体を遠距離から攻撃する。" },
  { name: "ショウ・タッカー", aliases: ["ショウ・タッカー", "タッカー", "Shou Tucker", "Tucker", "綴命の錬金術師"], epithet: "綴命の錬金術師", classId: "mage", elementId: "horror", subElementId: "earth", hp: 145, atk: 27, spd: 21, form: "humanoid", species: "fmtucker", s1: ["キメラの爪", 225, "horror"], d1: "錬成したキメラの爪で敵1体を切り裂く。", s2: ["狂気の囁き", 150, "horror"], d2: "狂気の囁きで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ニーナ・タッカー", aliases: ["ニーナ・タッカー", "ニーナ", "Nina Tucker", "Nina"], epithet: "無垢な少女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 120, atk: 21, spd: 23, form: "humanoid", species: "fmnina", s1: ["アレキサンダーの体当たり", 195, "lovely"], d1: "愛犬アレキサンダーが敵1体に体当たりする。", s2: ["無垢な癒し", 135, "light"], d2: "無垢な笑顔で味方1人のHPを回復する。" },
  { name: "バリー・ザ・チョッパー", aliases: ["バリー・ザ・チョッパー", "バリー", "Barry the Chopper", "Barry", "チョッパー（鋼の錬金術師）"], epithet: "切り裂きバリー", classId: "assassin", elementId: "horror", subElementId: "metal", hp: 165, atk: 30, spd: 28, form: "humanoid", species: "fmbarry", s1: ["肉屋の包丁", 245, "horror"], d1: "大きな包丁で敵1体を切り裂く。", s2: ["狂笑の威圧", 150, "horror"], d2: "狂った笑い声で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "コーネロ", aliases: ["コーネロ", "Cornello", "教主コーネロ"], epithet: "偽りの教主", classId: "mage", elementId: "faker", subElementId: "light", hp: 150, atk: 26, spd: 18, form: "humanoid", species: "fmcornello", s1: ["偽りの奇跡", 230, "faker"], d1: "賢者の石の偽りの奇跡で敵1体を遠距離から打つ。", s2: ["扇動の説教", 150, "faker"], d2: "扇動の説教で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ロゼ・トーマス", aliases: ["ロゼ・トーマス", "ロゼ", "Rose Thomas", "Rose (Fullmetal Alchemist)", "リオールの聖女"], epithet: "リオールの聖女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 140, atk: 25, spd: 24, form: "humanoid", species: "fmrose", s1: ["祈りの一撃", 210, "light"], d1: "祈りを込めた一撃で敵1体を打つ。", s2: ["聖女の癒し", 150, "light"], d2: "穏やかな祈りで味方1人のHPを回復する。" },
  { name: "ヨキ", aliases: ["ヨキ", "Yoki", "元中尉ヨキ"], epithet: "落ちぶれた元中尉", classId: "ranger", elementId: "normal", subElementId: "faker", hp: 130, atk: 23, spd: 25, form: "humanoid", species: "fmyoki", s1: ["卑屈な一撃", 200, "normal"], d1: "卑屈ながらも敵1体を殴る。", s2: ["土下座の懇願", 150, "faker"], d2: "必死の懇願で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "パニーニャ", aliases: ["パニーニャ", "Paninya"], epithet: "ラッシュバレーのスリ", classId: "assassin", elementId: "wind", subElementId: "metal", hp: 145, atk: 27, spd: 35, form: "humanoid", species: "fmpaninya", s1: ["義足の蹴り", 235, "wind"], d1: "オートメイルの義足で敵1体を蹴りつける。", s2: ["屋根の跳躍", 150, "wind"], d2: "屋根から屋根へ跳ぶ身軽さで敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "グレイシア・ヒューズ", aliases: ["グレイシア・ヒューズ", "グレイシア", "Gracia Hughes", "Gracia"], epithet: "花屋の妻", classId: "priest", elementId: "lovely", subElementId: "light", hp: 140, atk: 24, spd: 24, form: "humanoid", species: "fmgracia", s1: ["花束の一撃", 205, "lovely"], d1: "花束で敵1体を叩く。", s2: ["花の癒し", 150, "light"], d2: "花の香りで味方1人のHPを回復する。" },
  { name: "エリシア・ヒューズ", aliases: ["エリシア・ヒューズ", "エリシア", "Elicia Hughes", "Elicia"], epithet: "天使の笑顔", classId: "priest", elementId: "lovely", subElementId: "light", hp: 120, atk: 20, spd: 26, form: "humanoid", species: "fmelicia", s1: ["ぬいぐるみの一撃", 185, "lovely"], d1: "ぬいぐるみで敵1体を叩く。", s2: ["無邪気な癒し", 130, "light"], d2: "無邪気な笑顔で味方1人のHPを回復する。" },
  { name: "ハインケル", aliases: ["ハインケル", "Heinkel", "獅子のキメラ"], epithet: "獅子のキメラ", classId: "knight", elementId: "battle", subElementId: "earth", hp: 180, atk: 32, spd: 26, form: "beast", species: "fmheinkel", s1: ["獅子の爪", 255, "battle"], d1: "獅子の鋭い爪で敵1体を切り裂く。", s2: ["獅子の咆哮", 150, "battle"], d2: "獅子の咆哮で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "ダリウス", aliases: ["ダリウス", "Darius (Fullmetal Alchemist)", "ゴリラのキメラ"], epithet: "ゴリラのキメラ", classId: "knight", elementId: "battle", subElementId: "earth", hp: 190, atk: 33, spd: 21, form: "beast", species: "fmdarius", s1: ["ゴリラの拳", 260, "battle"], d1: "巨腕の拳で敵1体を殴り飛ばす。", s2: ["頼れる背中", 220, "earth"], d2: "仲間を背負う力で敵1体を打ち据える。" },
  { name: "ザンパーノ", aliases: ["ザンパーノ", "Zampano", "ハリネズミのキメラ"], epithet: "ハリネズミのキメラ", classId: "assassin", elementId: "metal", subElementId: "horror", hp: 155, atk: 29, spd: 30, form: "humanoid", species: "fmzampano", s1: ["針の連射", 240, "metal"], d1: "背中の針を敵1体へ遠距離から連射する。中確率で毒状態にする。", s2: ["針の防御", 215, "metal"], d2: "針を逆立てて敵1体を突き刺す。" },
  { name: "ジャーソー", aliases: ["ジャーソー", "Jerso", "カエルのキメラ"], epithet: "カエルのキメラ", classId: "assassin", elementId: "water", subElementId: "horror", hp: 160, atk: 28, spd: 25, form: "humanoid", species: "fmjerso", s1: ["長い舌の一撃", 235, "water"], d1: "長い舌で敵1体を遠距離から打ち据える。", s2: ["粘液の拘束", 150, "water"], d2: "粘液で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "ノックス", aliases: ["ノックス", "Dr. Knox", "Knox", "検死医ノックス"], epithet: "戦場帰りの検死医", classId: "priest", elementId: "normal", subElementId: "dark", hp: 145, atk: 26, spd: 22, form: "humanoid", species: "fmknox", s1: ["メスの一撃", 225, "normal"], d1: "医療用のメスで敵1体を斬る。", s2: ["検死医の手当て", 155, "light"], d2: "確かな医療技術で味方1人のHPを回復する。" },
  { name: "グラマン", aliases: ["グラマン", "Grumman", "グラマン中将"], epithet: "老練の中将", classId: "knight", elementId: "normal", subElementId: "faker", hp: 170, atk: 29, spd: 20, form: "humanoid", species: "fmgrumman", s1: ["将棋の布石", 235, "normal"], d1: "将棋のような読みの一手で敵1体を打つ。", s2: ["老将の采配", 105, "normal"], d2: "老将の采配の一斉行動で敵全体を攻撃する。" },
  { name: "レベッカ・カタリーナ", aliases: ["レベッカ・カタリーナ", "レベッカ", "Rebecca Catalina", "Rebecca"], epithet: "東部の狙撃手", classId: "ranger", elementId: "normal", subElementId: "lovely", hp: 155, atk: 29, spd: 28, form: "humanoid", species: "fmrebecca", s1: ["拳銃の一射", 240, "normal"], d1: "拳銃で敵1体を遠距離から撃つ。", s2: ["明るい声援", 150, "lovely"], d2: "明るい声援で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "デニー・ブロッシュ", aliases: ["デニー・ブロッシュ", "ブロッシュ", "Denny Brosh", "Brosh"], epithet: "緊張気味の軍曹", classId: "knight", elementId: "normal", subElementId: "battle", hp: 150, atk: 27, spd: 25, form: "humanoid", species: "fmbrosh", s1: ["軍曹の一撃", 225, "normal"], d1: "緊張しながらも敵1体を殴る。", s2: ["護衛の連携", 215, "battle"], d2: "ロス少尉との連携で敵1体を攻める。" }
];
export var FM_SPLR_NAMES = new Set(["エドワード・エルリック", "ヴァン・ホーエンハイム", "お父様"]);
export function generateFMBatchCard(name) {
  const def = FM_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return FM_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of FM_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var DN_DEFS = [
  { name: "ベル・クラネル", aliases: ["ベル・クラネル", "クラネル", "Bell Cranel", "リトル・ルーキー", "ベルくん", "ダンまち", "ダンジョンに出会いを求めるのは間違っているだろうか"], epithet: "リトル・ルーキー", classId: "hero", elementId: "flame", subElementId: "battle", hp: 185, atk: 36, spd: 38, form: "humanoid", species: "dnbell", s1: ["ファイアボルト", 245, "flame"], d1: "速射の炎雷で敵1体を遠距離から撃つ。中確率でやけど状態にする。", s2: ["英雄撃", 290, "battle"], d2: "英雄への憧れを込めた渾身の一撃で敵1体を斬る。クールタイム2ターン。", ab: ["英雄願望", "HPが1/3以下になると、英雄への憧れでこうげきが1.5倍になる。"] },
  { name: "ヘスティア", aliases: ["ヘスティア", "Hestia", "竈火の女神", "ロリ神様"], epithet: "竈火の女神", classId: "priest", elementId: "light", subElementId: "lovely", hp: 140, atk: 25, spd: 26, form: "humanoid", species: "dnhestia", s1: ["炉火の癒し", 160, "light"], d1: "竈火の温もりで味方1人のHPを回復する。", s2: ["神威の閃光", 230, "light"], d2: "神の威光の閃光で敵1体を遠距離から撃つ。", ab: ["神の恩寵", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "アイズ・ヴァレンシュタイン", aliases: ["アイズ・ヴァレンシュタイン", "アイズ", "Ais Wallenstein", "Ais", "剣姫"], epithet: "剣姫", classId: "knight", elementId: "wind", subElementId: "battle", hp: 195, atk: 37, spd: 36, form: "humanoid", species: "dnais", s1: ["エアリエル", 270, "wind"], d1: "風を纏った剣で敵1体を斬りつける。", s2: ["風の剣舞", 105, "wind"], d2: "旋風のような剣舞で敵全体を攻撃する。", ab: ["復讐姫", "HPが半分以下になると、復讐心でこうげきが1.3倍になる。"] },
  { name: "リリルカ・アーデ", aliases: ["リリルカ・アーデ", "リリ", "Liliruca Arde", "Lili", "リリルカ"], epithet: "大きな荷物のサポーター", classId: "ranger", elementId: "normal", subElementId: "earth", hp: 135, atk: 26, spd: 30, form: "humanoid", species: "dnlili", s1: ["小人族の弓", 225, "normal"], d1: "小さな弓で敵1体を遠距離から射る。", s2: ["灰色の魔法", 150, "dark"], d2: "変身の魔法の余波で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ヴェルフ・クロッゾ", aliases: ["ヴェルフ・クロッゾ", "ヴェルフ", "Welf Crozzo", "Welf", "クロッゾ"], epithet: "クロッゾの魔剣鍛冶", classId: "knight", elementId: "flame", subElementId: "metal", hp: 175, atk: 33, spd: 27, form: "humanoid", species: "dnwelf", s1: ["魔剣の炎", 260, "flame"], d1: "クロッゾの魔剣の炎で敵1体を斬る。中確率でやけど状態にする。", s2: ["ウィル・オ・ウィスプ", 230, "flame"], d2: "対魔法の炎を敵1体へ遠距離から放つ。" },
  { name: "ヤマト・命", aliases: ["ヤマト・命", "命", "Yamato Mikoto", "Mikoto", "ミコト"], epithet: "絶影", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 165, atk: 32, spd: 34, form: "humanoid", species: "dnmikoto", s1: ["居合の一閃", 265, "battle"], d1: "居合の太刀で敵1体を一閃する。", s2: ["フツノミタマ", 150, "earth"], d2: "重力の魔法で敵1体を遠距離から押し潰す。中確率で麻痺状態にする。" },
  { name: "サンジョウノ・春姫", aliases: ["サンジョウノ・春姫", "春姫", "Sanjouno Haruhime", "Haruhime", "ハルヒメ"], epithet: "九尾の妖狐", classId: "priest", elementId: "lovely", subElementId: "light", hp: 130, atk: 23, spd: 24, form: "humanoid", species: "dnhime", s1: ["九重の術", 150, "lovely"], d1: "九つの尾の幻術で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["妖狐の蘇生", 0, "light"], d2: "倒れた味方1人を妖狐の力でHP半分で蘇生する。クールタイム3ターン。" },
  { name: "リュー・リオン", aliases: ["リュー・リオン", "リュー", "Ryuu Lion", "Ryuu", "疾風（ダンまち）"], epithet: "疾風", classId: "assassin", elementId: "wind", subElementId: "brave", hp: 180, atk: 34, spd: 35, form: "humanoid", species: "dnryu", s1: ["風の妖精剣", 260, "wind"], d1: "疾風の剣捌きで敵1体を斬る。", s2: ["ルミナス・ウィンド", 105, "wind"], d2: "光る風の魔法で敵全体を遠距離から攻撃する。" },
  { name: "シル・フローヴァ", aliases: ["シル・フローヴァ", "シル", "Syr Flova", "Syr"], epithet: "酒場の看板娘", classId: "priest", elementId: "lovely", subElementId: "normal", hp: 140, atk: 24, spd: 27, form: "humanoid", species: "dnsyr", s1: ["優しい一撃", 200, "lovely"], d1: "笑顔からの意外な一撃で敵1体を打つ。", s2: ["酒場の癒し", 150, "light"], d2: "酒場の温かい料理で味方1人のHPを回復する。" },
  { name: "ヘファイストス", aliases: ["ヘファイストス", "Hephaestus", "鍛冶の女神"], epithet: "鍛冶の女神", classId: "mage", elementId: "flame", subElementId: "metal", hp: 160, atk: 30, spd: 22, form: "humanoid", species: "dnhepha", s1: ["神の炎槌", 255, "flame"], d1: "鍛冶神の炎槌で敵1体を打ち据える。中確率でやけど状態にする。", s2: ["炎神の砲撃", 235, "flame"], d2: "炉の炎の砲撃で敵1体を遠距離から焼く。" },
  { name: "ロキ", aliases: ["ロキ", "Loki", "トリックスター（ダンまち）"], epithet: "トリックスター", classId: "mage", elementId: "faker", subElementId: "dark", hp: 150, atk: 29, spd: 28, form: "humanoid", species: "dnloki", s1: ["トリックスターの悪戯", 150, "faker"], d1: "神の悪戯で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["悪戯の連鎖", 105, "faker"], d2: "次々と仕掛ける悪戯で敵全体を遠距離から攻撃する。" },
  { name: "フィン・ディムナ", aliases: ["フィン・ディムナ", "フィン", "Finn Deimne", "Finn", "小人族の勇者"], epithet: "勇者", classId: "knight", elementId: "brave", subElementId: "battle", hp: 170, atk: 33, spd: 32, form: "humanoid", species: "dnfinn", s1: ["勇者の槍", 265, "brave"], d1: "小人族の勇者の槍で敵1体を突く。", s2: ["指揮官の号令", 105, "brave"], d2: "指揮官の号令と共に敵全体を攻撃する。", ab: ["勇猛果敢", "味方全員が立っている間、こうげきが1.2倍になる。"] },
  { name: "リヴェリア・リヨス・アールヴ", aliases: ["リヴェリア・リヨス・アールヴ", "リヴェリア", "Riveria Ljos Alf", "Riveria", "九魔姫"], epithet: "九魔姫", classId: "mage", elementId: "ice", subElementId: "wind", hp: 175, atk: 35, spd: 26, form: "humanoid", species: "dnriveria", s1: ["氷結の魔法", 250, "ice"], d1: "氷結の魔法で敵1体を遠距離から凍らせる。中確率で凍結状態にする。", s2: ["妖精の回復歌", 140, "light"], d2: "妖精の歌で味方全員のHPを回復する。" },
  { name: "ガレス・ランドロック", aliases: ["ガレス・ランドロック", "ガレス", "Gareth Landrock", "Gareth", "エルガーム"], epithet: "エルガーム", classId: "knight", elementId: "earth", subElementId: "metal", hp: 200, atk: 34, spd: 19, form: "humanoid", species: "dngareth", s1: ["大地の斧", 265, "earth"], d1: "巨斧で敵1体を叩き割る。", s2: ["岩壁の猛打", 230, "earth"], d2: "岩壁のような体躯で敵1体を打ち据える。" },
  { name: "ティオナ・ヒリュテ", aliases: ["ティオナ・ヒリュテ", "ティオナ", "Tiona Hiryute", "Tiona"], epithet: "粉砕者", classId: "knight", elementId: "battle", subElementId: "wind", hp: 185, atk: 35, spd: 33, form: "humanoid", species: "dntiona", s1: ["ウルガの斬撃", 270, "battle"], d1: "大双刃ウルガで敵1体を斬る。", s2: ["旋風の連撃", 105, "battle"], d2: "旋風のような連撃で敵全体を攻撃する。" },
  { name: "ティオネ・ヒリュテ", aliases: ["ティオネ・ヒリュテ", "ティオネ", "Tione Hiryute", "Tione"], epithet: "怒蛇", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 180, atk: 34, spd: 31, form: "humanoid", species: "dntione", s1: ["双剣の舞", 260, "battle"], d1: "双剣の舞で敵1体を切り刻む。", s2: ["ククリの投擲", 225, "battle"], d2: "ククリを敵1体へ遠距離から投げる。" },
  { name: "ベート・ローガ", aliases: ["ベート・ローガ", "ベート", "Bete Loga", "Bete", "凶狼"], epithet: "凶狼", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 185, atk: 36, spd: 37, form: "humanoid", species: "dnbeete", s1: ["凶狼の牙", 275, "battle"], d1: "凶暴な狼の牙で敵1体を切り裂く。", s2: ["狼の咆哮", 150, "battle"], d2: "狼の咆哮で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["孤狼の牙", "自分が最後の1枚になると、こうげきが1.5倍になる。"] },
  { name: "レフィーヤ・ウィリディス", aliases: ["レフィーヤ・ウィリディス", "レフィーヤ", "Lefiya Viridis", "Lefiya", "千の妖精"], epithet: "千の妖精", classId: "mage", elementId: "light", subElementId: "wind", hp: 150, atk: 30, spd: 28, form: "humanoid", species: "dnlefiya", s1: ["妖精の光弾", 240, "light"], d1: "妖精の光弾で敵1体を遠距離から撃つ。", s2: ["並行詠唱の回復", 155, "light"], d2: "並行詠唱の回復魔法で味方1人のHPを回復する。" },
  { name: "アイシャ・ベルカ", aliases: ["アイシャ・ベルカ", "アイシャ", "Aisha Belka", "Aisha（ダンまち）"], epithet: "麗しき戦華", classId: "knight", elementId: "flame", subElementId: "battle", hp: 180, atk: 33, spd: 29, form: "humanoid", species: "dnaisha", s1: ["戦華の大剣", 260, "flame"], d1: "大剣で敵1体を斬る。", s2: ["爆炎の薙ぎ", 105, "flame"], d2: "爆炎の薙ぎ払いで敵全体を攻撃する。" },
  { name: "ダフネ・ラウロス", aliases: ["ダフネ・ラウロス", "ダフネ", "Daphne Lauros", "Daphne"], epithet: "逃げ足の月桂樹", classId: "ranger", elementId: "wind", subElementId: "normal", hp: 155, atk: 28, spd: 30, form: "humanoid", species: "dndaphne", s1: ["月桂樹の弓", 235, "wind"], d1: "月桂樹の弓で敵1体を遠距離から射る。", s2: ["俊足の奇襲", 150, "wind"], d2: "俊足の奇襲で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "カサンドラ・イリオン", aliases: ["カサンドラ・イリオン", "カサンドラ", "Cassandra Ilion", "Cassandra"], epithet: "悲劇の予知者", classId: "priest", elementId: "light", subElementId: "faker", hp: 145, atk: 26, spd: 25, form: "humanoid", species: "dncassandra", s1: ["予知の光", 235, "light"], d1: "予知の光で敵1体を遠距離から撃つ。", s2: ["癒しの予夢", 150, "light"], d2: "予夢に導かれた癒しで味方1人のHPを回復する。" },
  { name: "アスフィ・アル・アンドロメダ", aliases: ["アスフィ・アル・アンドロメダ", "アスフィ", "Asfi Al Andromeda", "Asfi", "万能者"], epithet: "万能者", classId: "ranger", elementId: "wind", subElementId: "metal", hp: 160, atk: 29, spd: 33, form: "humanoid", species: "dnasfi", s1: ["万能者の短剣", 245, "wind"], d1: "万能者の短剣で敵1体を斬る。", s2: ["飛行の奇襲", 150, "wind"], d2: "飛行の魔道具からの奇襲で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "ヘルメス", aliases: ["ヘルメス", "Hermes", "旅人の神"], epithet: "旅人の神", classId: "mage", elementId: "wind", subElementId: "faker", hp: 155, atk: 28, spd: 34, form: "humanoid", species: "dnhermes", s1: ["旅人の短剣", 230, "wind"], d1: "旅人の短剣で敵1体を斬る。", s2: ["神速の伝令", 150, "wind"], d2: "神速の伝令で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "建御雷", aliases: ["建御雷", "タケミカヅチ", "Takemikazuchi", "軍神（ダンまち）"], epithet: "軍神", classId: "knight", elementId: "thunder", subElementId: "battle", hp: 185, atk: 34, spd: 28, form: "humanoid", species: "dntake", s1: ["雷神の太刀", 265, "thunder"], d1: "雷を纏った太刀で敵1体を斬る。", s2: ["軍神の采配", 105, "thunder"], d2: "軍神の采配の一斉攻撃で敵全体を攻撃する。" },
  { name: "桜花", aliases: ["桜花", "オウカ", "Kashima Ouka", "Ouka", "オウカ（ダンまち）"], epithet: "不屈の隊長", classId: "knight", elementId: "earth", subElementId: "battle", hp: 190, atk: 33, spd: 24, form: "humanoid", species: "dnouka", s1: ["大太刀の一閃", 260, "earth"], d1: "大太刀で敵1体を一閃する。", s2: ["盾の猛打", 230, "battle"], d2: "大盾で敵1体を打ち据える。" },
  { name: "アポロン", aliases: ["アポロン", "Apollo", "太陽の神（ダンまち）"], epithet: "太陽の神", classId: "mage", elementId: "light", subElementId: "flame", hp: 165, atk: 31, spd: 25, form: "humanoid", species: "dnapollo", s1: ["太陽の矢", 250, "light"], d1: "太陽の矢で敵1体を遠距離から射る。", s2: ["太陽神の威圧", 150, "light"], d2: "太陽神の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "フレイヤ", aliases: ["フレイヤ", "Freya", "美の女神", "フレイヤ（ダンまち）"], epithet: "美の女神", classId: "mage", elementId: "lovely", subElementId: "dark", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "dnfreya", s1: ["魅了の魔眼", 150, "lovely"], d1: "魅了の魔眼で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["愛の吸収", 200, "lovely"], d2: "敵1体を遠距離から魅了し、与えたダメージの半分を吸収する。" },
  { name: "オッタル", aliases: ["オッタル", "Ottar", "猛猪", "オッタル（ダンまち）"], epithet: "猛猪", classId: "knight", elementId: "battle", subElementId: "earth", hp: 200, atk: 38, spd: 26, form: "humanoid", species: "dnottar", s1: ["覇気の大剣", 285, "battle"], d1: "覇気を纏った大剣で敵1体を斬る。", s2: ["猛猪の突進", 250, "earth"], d2: "猛猪のごとき突進で敵1体に体当たりする。", ab: ["猛猪の覇気", "HPが半分以下になると、ぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "アレン・フローメル", aliases: ["アレン・フローメル", "アレン", "Allen Fromel", "Allen", "戦車（ダンまち）"], epithet: "黒猫の戦車", classId: "assassin", elementId: "thunder", subElementId: "wind", hp: 175, atk: 34, spd: 38, form: "humanoid", species: "dnallen", s1: ["戦車の双剣", 270, "thunder"], d1: "最速の双剣で敵1体を切り刻む。", s2: ["黒猫の奇襲", 150, "dark"], d2: "黒猫の奇襲で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "アーニャ・フローメル", aliases: ["アーニャ・フローメル", "アーニャ", "Anya Fromel", "Anya"], epithet: "酒場の猫娘", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 140, atk: 24, spd: 29, form: "humanoid", species: "dnanya", s1: ["猫の手パン", 205, "lovely"], d1: "猫の手で敵1体を叩く。", s2: ["元気の回復歌", 140, "light"], d2: "元気な歌で味方全員のHPを回復する。" },
  { name: "クロエ・ロロ", aliases: ["クロエ・ロロ", "クロエ", "Chloe Rollo", "Chloe", "クロエ（ダンまち）"], epithet: "黒猫の暗殺者", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 150, atk: 28, spd: 34, form: "humanoid", species: "dnchloe", s1: ["猫の暗殺術", 245, "dark"], d1: "元暗殺者の技で敵1体を斬る。", s2: ["毒舌の挑発", 150, "dark"], d2: "毒舌の挑発で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ミア・グランド", aliases: ["ミア・グランド", "Mia Grand", "ミア母さん", "豊穣の女主人"], epithet: "豊穣の女主人", classId: "knight", elementId: "earth", subElementId: "battle", hp: 185, atk: 33, spd: 22, form: "humanoid", species: "dnmia", s1: ["母さんの平手", 255, "earth"], d1: "元冒険者の渾身の平手で敵1体を打つ。", s2: ["酒場の威圧", 150, "earth"], d2: "女主人の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "エイナ・チュール", aliases: ["エイナ・チュール", "エイナ", "Eina Tulle", "Eina"], epithet: "ギルドの受付嬢", classId: "priest", elementId: "normal", subElementId: "light", hp: 135, atk: 23, spd: 26, form: "humanoid", species: "dneina", s1: ["ギルドの一撃", 200, "normal"], d1: "護身用の一撃で敵1体を打つ。", s2: ["受付嬢の癒し", 150, "light"], d2: "的確な助言と手当てで味方1人のHPを回復する。" },
  { name: "ウィーネ", aliases: ["ウィーネ", "Wiene", "ウィーネ（ダンまち）"], epithet: "心優しきヴーヴル", classId: "monster", elementId: "dragon", subElementId: "water", hp: 160, atk: 29, spd: 27, form: "humanoid", species: "dnwiene", s1: ["竜の爪", 245, "dragon"], d1: "ヴーヴルの鋭い爪で敵1体を切り裂く。", s2: ["癒しの歌声", 140, "light"], d2: "優しい歌で味方全員のHPを回復する。", ab: ["人とモンスターの絆", "一度だけ、HPが0になるダメージを受けてもHP半分で復活する。"] },
  { name: "リド", aliases: ["リド", "Lido", "リド（ダンまち）", "ゼノスのリーダー"], epithet: "ゼノスのリーダー", classId: "monster", elementId: "earth", subElementId: "battle", hp: 175, atk: 31, spd: 28, form: "beast", species: "dnlido", s1: ["蜥蜴の槍", 250, "earth"], d1: "リザードマンの槍で敵1体を突く。", s2: ["仲間への咆哮", 150, "battle"], d2: "仲間を想う咆哮で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "ミノタウロス（ダンまち）", aliases: ["ミノタウロス（ダンまち）", "Minotaur (DanMachi)", "ダンジョンのミノタウロス"], epithet: "ダンジョンの悪夢", classId: "monster", elementId: "horror", subElementId: "earth", hp: 200, atk: 36, spd: 30, form: "beast", species: "dnmino", s1: ["暴牛の突進", 280, "horror"], d1: "暴れる牛のごとき突進で敵1体に体当たりする。", s2: ["地響きの咆哮", 105, "horror"], d2: "地響きする咆哮で敵全体を攻撃する。" }
];
export var DN_SPLR_NAMES = new Set(["ベル・クラネル", "アイズ・ヴァレンシュタイン", "フレイヤ"]);
export function generateDNBatchCard(name) {
  const def = DN_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return DN_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of DN_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var TS_DEFS = [
  { name: "ムコーダ", aliases: ["ムコーダ", "向田剛志", "むこうだつよし", "Mukoda", "Tsuyoshi Mukoda", "剛志", "とんでもスキル", "とんでもスキルで異世界放浪飯", "異世界放浪飯"], epithet: "ネットスーパーの使い手", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 150, atk: 24, spd: 25, form: "humanoid", species: "tsmukoda", s1: ["特製バーガーの一撃", 210, "lovely"], d1: "特製バーガーを押しつける意外な一撃で敵1体を打つ。", s2: ["キャンプ飯の回復", 150, "light"], d2: "栄養満点のキャンプ飯で味方1人のHPを回復する。", ab: ["異世界の食卓", "ターン終了時に、美味しいご飯の力で最大HPの10%を回復する。"] },
  { name: "フェル", aliases: ["フェル", "フェンリル", "Fel", "Fenrir"], epithet: "伝説の魔獣フェンリル", classId: "monster", elementId: "wind", subElementId: "battle", hp: 205, atk: 38, spd: 36, form: "beast", species: "tsfel", s1: ["フェンリルの神牙", 290, "wind"], d1: "神をも噛み砕く牙で敵1体を噛み砕く。クールタイム2ターン。", s2: ["疾風の爪", 105, "wind"], d2: "疾風のごとき爪の連撃で敵全体を切り裂く。", ab: ["伝説の魔獣", "ぼうぎょが上がって受けるダメージを20%減らす。"] },
  { name: "スイ", aliases: ["スイ", "Sui", "スライムのスイ", "ベビースライム（とんでも）"], epithet: "愛らしいベビースライム", classId: "monster", elementId: "water", subElementId: "lovely", hp: 170, atk: 30, spd: 28, form: "slime", species: "tssui", s1: ["スイの水鉄砲", 240, "water"], d1: "高圧の水鉄砲で敵1体を遠距離から撃つ。", s2: ["ぷるぷる回復", 140, "light"], d2: "ぷるぷるした癒しの力で味方全員のHPを回復する。", ab: ["分裂スライム", "一度だけ、HPが0になるダメージを受けても分裂してHP半分で復活する。"] },
  { name: "ドラちゃん", aliases: ["ドラちゃん", "ピクシードラゴン", "Dora-chan", "Pixie Dragon"], epithet: "小さなピクシードラゴン", classId: "monster", elementId: "dragon", subElementId: "wind", hp: 145, atk: 29, spd: 37, form: "dragon", species: "tsdora", s1: ["ピクシードラゴンの息吹", 235, "dragon"], d1: "小さな体に似合わぬ竜の息吹で敵1体を遠距離から焼く。", s2: ["ちび竜の旋風", 100, "wind"], d2: "旋風を巻き起こして敵全体を遠距離から攻撃する。", ab: ["ピクシーの疾風", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "ニンリル", aliases: ["ニンリル", "Ninlil", "風の女神（とんでも）"], epithet: "風の女神", classId: "mage", elementId: "wind", subElementId: "light", hp: 140, atk: 28, spd: 30, form: "humanoid", species: "tsninlil", s1: ["風神の裁き", 250, "wind"], d1: "風の裁きで敵1体を遠距離から切り裂く。", s2: ["プリンの甘い誘惑", 150, "lovely"], d2: "プリンの甘い香りで敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["風神の寵愛", "HPが1/3以下になると、風神の寵愛でこうげきが1.5倍になる。"] },
  { name: "キシャル", aliases: ["キシャル", "Kishar", "大地の女神（とんでも）"], epithet: "大地の女神", classId: "mage", elementId: "earth", subElementId: "flame", hp: 165, atk: 30, spd: 22, form: "humanoid", species: "tskishar", s1: ["豊穣の鎌", 255, "earth"], d1: "豊穣の鎌で敵1体を薙ぎ払う。", s2: ["美酒の酔いしれ", 150, "faker"], d2: "美酒の香りで敵1体を遠距離から酔わせる。中確率で混乱状態にする。", ab: ["大地の守り", "HPが半分以下になると、大地の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "アグニ", aliases: ["アグニ", "Agni", "火の女神（とんでも）"], epithet: "火の女神", classId: "mage", elementId: "flame", subElementId: "battle", hp: 155, atk: 31, spd: 27, form: "humanoid", species: "tsagni", s1: ["炎神の串焼き", 260, "flame"], d1: "炎の串で敵1体を突き刺す。中確率でやけど状態にする。", s2: ["豪炎の宴", 105, "flame"], d2: "豪炎の宴の炎で敵全体を遠距離から焼く。" },
  { name: "ルサルカ", aliases: ["ルサルカ", "Rusalka", "水の女神（とんでも）"], epithet: "水の女神", classId: "priest", elementId: "water", subElementId: "ice", hp: 135, atk: 25, spd: 26, form: "humanoid", species: "tsrusalka", s1: ["清流の水柱", 240, "water"], d1: "清流の水柱で敵1体を遠距離から撃つ。", s2: ["泉の回復", 155, "water"], d2: "清らかな泉の水で味方1人のHPを回復する。" },
  { name: "デミウルゴス", aliases: ["デミウルゴス", "Demiurge", "創造神（とんでも）"], epithet: "創造神", classId: "mage", elementId: "light", subElementId: "dark", hp: 195, atk: 35, spd: 24, form: "humanoid", species: "tsdemi", s1: ["創造の光", 275, "light"], d1: "世界を創る光で敵1体を遠距離から撃つ。", s2: ["創造神の蘇生", 0, "light"], d2: "倒れた味方1人を創造神の力でHP半分で蘇生する。クールタイム3ターン。" },
  { name: "ヘパイストス", aliases: ["ヘパイストス", "Hephaestus", "鍛冶神（とんでも）"], epithet: "鍛冶神", classId: "alchemist", elementId: "metal", subElementId: "flame", hp: 175, atk: 33, spd: 20, form: "humanoid", species: "tshepha", s1: ["神器の鉄槌", 270, "metal"], d1: "神器を打つ鉄槌で敵1体を打ち据える。", s2: ["溶鉱炉の炎", 105, "flame"], d2: "溶鉱炉の炎で敵全体を遠距離から焼く。" },
  { name: "ヴァハグン", aliases: ["ヴァハグン", "Vahagn", "戦神（とんでも）"], epithet: "戦神", classId: "knight", elementId: "battle", subElementId: "thunder", hp: 190, atk: 36, spd: 26, form: "humanoid", species: "tsvahagun", s1: ["戦神の槍", 280, "battle"], d1: "戦神の槍で敵1体を貫く。", s2: ["戦場の咆哮", 150, "battle"], d2: "戦場に響く咆哮で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "ランベルト", aliases: ["ランベルト", "Lambert", "ランベルト商会"], epithet: "商会の主人", classId: "ranger", elementId: "normal", subElementId: "metal", hp: 145, atk: 26, spd: 24, form: "humanoid", species: "tslambert", s1: ["革細工の鞭", 225, "normal"], d1: "自慢の革細工の鞭で敵1体を打つ。", s2: ["商会の回復薬", 150, "light"], d2: "商会秘蔵の回復薬で味方1人のHPを回復する。" },
  { name: "ヨランド", aliases: ["ヨランド", "Yoland", "ギルドマスター（とんでも）"], epithet: "冒険者ギルドのマスター", classId: "knight", elementId: "normal", subElementId: "battle", hp: 160, atk: 28, spd: 23, form: "humanoid", species: "tsyoland", s1: ["ギルドマスターの剣", 245, "normal"], d1: "歴戦のギルドマスターの剣で敵1体を斬る。", s2: ["討伐依頼の号令", 100, "battle"], d2: "討伐依頼の号令と共に敵全体を遠距離から攻撃する。" },
  { name: "ロックバード", aliases: ["ロックバード", "Rock Bird"], epithet: "岩山の大鳥", classId: "monster", elementId: "wind", subElementId: "earth", hp: 170, atk: 31, spd: 29, form: "bird", species: "tsrockbird", s1: ["岩鳥の嘴", 255, "wind"], d1: "岩のような嘴で敵1体を突く。", s2: ["落石の羽ばたき", 100, "earth"], d2: "羽ばたきで落石を起こし、敵全体を攻撃する。" },
  { name: "ワイバーン（とんでも）", aliases: ["ワイバーン（とんでも）", "ワイバーン（異世界）", "Wyvern (Tondemo)"], epithet: "空の毒竜", classId: "monster", elementId: "dragon", subElementId: "wind", hp: 180, atk: 33, spd: 31, form: "dragon", species: "tswyvern", s1: ["ワイバーンの毒尾", 250, "dragon"], d1: "毒のある尾で敵1体を刺す。中確率で毒状態にする。", s2: ["空からの奇襲", 150, "wind"], d2: "空からの奇襲で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "レッドオーガ", aliases: ["レッドオーガ", "Red Ogre"], epithet: "赤き巨鬼", classId: "monster", elementId: "flame", subElementId: "horror", hp: 195, atk: 35, spd: 21, form: "beast", species: "tsredogre", s1: ["赤鬼の金棒", 275, "flame"], d1: "真っ赤な金棒で敵1体を叩き潰す。", s2: ["炎の咆哮", 150, "horror"], d2: "炎を帯びた咆哮で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "オーク（とんでも）", aliases: ["オーク（とんでも）", "Orc (Tondemo)"], epithet: "森の蛮族", classId: "monster", elementId: "earth", subElementId: "battle", hp: 175, atk: 30, spd: 19, form: "beast", species: "tsorc", s1: ["オークの斧", 245, "earth"], d1: "錆びた斧で敵1体を斬る。", s2: ["仲間呼びの雄叫び", 100, "battle"], d2: "仲間を呼ぶ雄叫びと共に敵全体を攻撃する。" },
  { name: "コボルト（とんでも）", aliases: ["コボルト（とんでも）", "Kobold (Tondemo)"], epithet: "洞窟の番犬", classId: "monster", elementId: "earth", subElementId: "normal", hp: 130, atk: 24, spd: 27, form: "beast", species: "tskobold", s1: ["コボルトの槍", 220, "earth"], d1: "小さな槍で敵1体を突く。", s2: ["群れの奇襲", 150, "normal"], d2: "群れでの奇襲で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "ゴブリン（とんでも）", aliases: ["ゴブリン（とんでも）", "Goblin (Tondemo)"], epithet: "洞窟の小鬼", classId: "monster", elementId: "dark", subElementId: "earth", hp: 125, atk: 23, spd: 28, form: "beast", species: "tsgoblin", s1: ["ゴブリンの短剣", 215, "dark"], d1: "短剣で敵1体を斬る。", s2: ["盗みの手際", 200, "dark"], d2: "敵1体を遠距離から斬り、与えたダメージの半分を吸収する。" },
  { name: "ミノタウロス（とんでも）", aliases: ["ミノタウロス（とんでも）", "Minotaur (Tondemo)"], epithet: "迷宮の暴牛", classId: "monster", elementId: "horror", subElementId: "earth", hp: 200, atk: 36, spd: 24, form: "beast", species: "tsminotaur", s1: ["暴牛の斧", 280, "horror"], d1: "暴れる牛のごとき斧で敵1体を叩き割る。", s2: ["迷宮の咆哮", 105, "horror"], d2: "迷宮に響く咆哮で敵全体を遠距離から攻撃する。" },
  { name: "地竜", aliases: ["地竜", "アースドラゴン", "Earth Dragon"], epithet: "大地を這う古竜", classId: "monster", elementId: "earth", subElementId: "dragon", hp: 205, atk: 37, spd: 20, form: "dragon", species: "tsearthdragon", s1: ["地竜の牙", 285, "earth"], d1: "岩をも砕く牙で敵1体を噛み砕く。", s2: ["大地の震動", 110, "earth"], d2: "大地を震わせて敵全体を攻撃する。" },
  { name: "クラーケン（とんでも）", aliases: ["クラーケン（とんでも）", "Kraken (Tondemo)"], epithet: "深海の巨獣", classId: "monster", elementId: "water", subElementId: "horror", hp: 200, atk: 34, spd: 18, form: "octopus", species: "tskraken", s1: ["触手の締め付け", 260, "water"], d1: "巨大な触手で敵1体を締め付ける。中確率で麻痺状態にする。", s2: ["墨の煙幕", 150, "water"], d2: "墨の煙幕で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "ベヒモス", aliases: ["ベヒモス", "Behemoth"], epithet: "陸の巨獣王", classId: "monster", elementId: "dark", subElementId: "earth", hp: 205, atk: 37, spd: 22, form: "beast", species: "tsbehemoth", s1: ["巨獣の突進", 285, "dark"], d1: "山のような巨体の突進で敵1体を吹き飛ばす。", s2: ["大地踏み鳴らし", 105, "earth"], d2: "大地を踏み鳴らして敵全体を攻撃する。", ab: ["巨獣の体躯", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "キマイラ（とんでも）", aliases: ["キマイラ（とんでも）", "Chimera (Tondemo)"], epithet: "三つ首の合成獣", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 185, atk: 33, spd: 27, form: "beast", species: "tschimera", s1: ["獅子の牙", 260, "flame"], d1: "獅子の牙で敵1体を噛み砕く。", s2: ["蛇尾の毒牙", 150, "dragon"], d2: "蛇の尾の毒牙で敵1体を遠距離から刺す。中確率で毒状態にする。" },
  { name: "グリフォン（とんでも）", aliases: ["グリフォン（とんでも）", "Griffon (Tondemo)"], epithet: "天空の獅子鷲", classId: "monster", elementId: "wind", subElementId: "light", hp: 175, atk: 32, spd: 33, form: "beast", species: "tsgriffon", s1: ["鷲の爪", 260, "wind"], d1: "鷲の鋭い爪で敵1体を切り裂く。", s2: ["天空の急襲", 240, "wind"], d2: "天空からの急襲で敵1体を遠距離から切り裂く。" },
  { name: "コカトリス（とんでも）", aliases: ["コカトリス（とんでも）", "Cockatrice (Tondemo)"], epithet: "石化の鶏蛇", classId: "monster", elementId: "horror", subElementId: "earth", hp: 150, atk: 28, spd: 26, form: "beast", species: "tscockatrice", s1: ["石化の視線", 150, "horror"], d1: "石化の視線で敵1体を遠距離から固める。中確率で麻痺状態にする。", s2: ["鶏蛇の嘴", 230, "earth"], d2: "鶏蛇の嘴で敵1体を突く。" },
  { name: "バジリスク（とんでも）", aliases: ["バジリスク（とんでも）", "Basilisk (Tondemo)"], epithet: "死を運ぶ大蛇", classId: "monster", elementId: "horror", subElementId: "dark", hp: 180, atk: 32, spd: 23, form: "serpent", species: "tsbasilisk", s1: ["死の視線", 150, "horror"], d1: "死の視線で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["毒牙の噛みつき", 245, "dark"], d2: "毒牙で敵1体を噛む。中確率で毒状態にする。" },
  { name: "ヒッポグリフ", aliases: ["ヒッポグリフ", "Hippogriff"], epithet: "馬鷲の疾風", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 165, atk: 30, spd: 32, form: "beast", species: "tshippogriff", s1: ["馬鷲の蹴り", 250, "wind"], d1: "馬鷲の強靭な蹴りで敵1体を蹴り飛ばす。", s2: ["大空の舞", 100, "wind"], d2: "大空を舞いながら敵全体を遠距離から攻撃する。" },
  { name: "ブラッディホーンボア", aliases: ["ブラッディホーンボア", "Bloody Horn Boar"], epithet: "血角の暴れ猪", classId: "monster", elementId: "battle", subElementId: "earth", hp: 185, atk: 34, spd: 28, form: "beast", species: "tsboar", s1: ["血角の突進", 270, "battle"], d1: "血のように赤い角での突進で敵1体を吹き飛ばす。", s2: ["地響きの暴走", 105, "earth"], d2: "地響きする暴走で敵全体を攻撃する。" },
  { name: "ジャイアントスコーピオン", aliases: ["ジャイアントスコーピオン", "Giant Scorpion"], epithet: "砂漠の巨蠍", classId: "monster", elementId: "earth", subElementId: "dark", hp: 175, atk: 31, spd: 24, form: "beast", species: "tsscorpion", s1: ["巨蠍の鋏", 255, "earth"], d1: "巨大な鋏で敵1体を挟み斬る。", s2: ["毒針の一刺し", 150, "dark"], d2: "毒針で敵1体を遠距離から刺す。中確率で毒状態にする。" },
  { name: "トロル（とんでも）", aliases: ["トロル（とんでも）", "Troll (Tondemo)"], epithet: "橋の下の巨人", classId: "monster", elementId: "earth", subElementId: "horror", hp: 200, atk: 33, spd: 16, form: "beast", species: "tstroll", s1: ["トロルの棍棒", 265, "earth"], d1: "丸太のような棍棒で敵1体を叩く。", s2: ["トロルの再生回復", 160, "earth"], d2: "驚異の再生力で味方1人のHPを回復する。" },
  { name: "ワーグ", aliases: ["ワーグ", "Warg"], epithet: "群れなす魔狼", classId: "monster", elementId: "dark", subElementId: "wind", hp: 160, atk: 30, spd: 33, form: "beast", species: "tswarg", s1: ["ワーグの牙", 250, "dark"], d1: "魔狼の牙で敵1体を噛み砕く。", s2: ["群狼の遠吠え", 150, "dark"], d2: "群狼の遠吠えで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "ミミック（とんでも）", aliases: ["ミミック（とんでも）", "Mimic (Tondemo)"], epithet: "宝箱の罠", classId: "monster", elementId: "dark", subElementId: "metal", hp: 155, atk: 29, spd: 15, form: "golem", species: "tsmimic", s1: ["宝箱の噛みつき", 245, "dark"], d1: "宝箱の姿から牙をむいて敵1体を噛む。", s2: ["金貨の誘惑", 150, "faker"], d2: "金貨の輝きで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "炎竜", aliases: ["炎竜", "ファイアドラゴン", "Fire Dragon"], epithet: "灼熱の古竜", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 200, atk: 36, spd: 25, form: "dragon", species: "tsfiredragon", s1: ["炎竜のブレス", 270, "flame"], d1: "灼熱のブレスで敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["灼熱の翼", 105, "flame"], d2: "灼熱の翼の羽ばたきで敵全体を攻撃する。" },
  { name: "ジャイアントビー", aliases: ["ジャイアントビー", "Giant Bee"], epithet: "群れる巨蜂", classId: "monster", elementId: "wind", subElementId: "thunder", hp: 140, atk: 27, spd: 34, form: "beast", species: "tsbee", s1: ["巨蜂の毒針", 230, "wind"], d1: "巨蜂の毒針で敵1体を刺す。中確率で毒状態にする。", s2: ["蜂群の襲撃", 100, "wind"], d2: "蜂の群れの襲撃で敵全体を遠距離から攻撃する。" },
  { name: "オークキング（とんでも）", aliases: ["オークキング（とんでも）", "Orc King (Tondemo)"], epithet: "オークの王", classId: "monster", elementId: "battle", subElementId: "dark", hp: 200, atk: 35, spd: 21, form: "beast", species: "tsorcking", s1: ["王の戦斧", 280, "battle"], d1: "王の戦斧で敵1体を叩き割る。", s2: ["配下への号令", 105, "battle"], d2: "配下への号令と共に敵全体を遠距離から攻撃する。" }
];
export var TS_SPLR_NAMES = new Set(["ムコーダ", "フェル", "スイ"]);
export function generateTSBatchCard(name) {
  const def = TS_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return TS_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of TS_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var YC_DEFS = [
  { name: "志摩リン", aliases: ["志摩リン", "しまりん", "リン（ゆるキャン）", "Rin Shima", "Shima Rin", "ゆるキャン△", "ゆるキャン", "Yuru Camp"], epithet: "ソロキャンの達人", classId: "ranger", elementId: "wind", subElementId: "ice", hp: 175, atk: 32, spd: 34, form: "humanoid", species: "ycrin", s1: ["極みの焚き火炎", 290, "flame"], d1: "極めた火起こしの一撃で敵1体を焼く。クールタイム2ターン。", s2: ["松ぼっくりの火種", 150, "flame"], d2: "松ぼっくりで起こした火種を敵1体へ遠距離から放つ。中確率でやけど状態にする。", ab: ["一人の時間", "HPが半分以下になると、一人の時間の集中で、すばやさが1.5倍になる。"] },
  { name: "各務原なでしこ", aliases: ["各務原なでしこ", "なでしこ（ゆるキャン）", "Nadeshiko Kagamihara", "Kagamihara Nadeshiko"], epithet: "富士山に魅せられた少女", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 180, atk: 30, spd: 30, form: "humanoid", species: "ycnadeshiko", s1: ["絶景カレーの一撃", 245, "lovely"], d1: "絶景に感動した勢いでカレーを差し出し、敵1体を圧倒する。", s2: ["みんなのキャンプ飯", 150, "light"], d2: "手作りキャンプ飯で味方全員のHPを回復する。", ab: ["天真爛漫", "ターン終了時に、美味しいキャンプ飯の力で最大HPの10%を回復する。"] },
  { name: "大垣千明", aliases: ["大垣千明", "千明（ゆるキャン）", "Chiaki Ogaki", "Ogaki Chiaki", "野クルの部長"], epithet: "野クル部長", classId: "hero", elementId: "battle", subElementId: "wind", hp: 170, atk: 31, spd: 27, form: "humanoid", species: "ycchiaki", s1: ["ペグ打ちハンマー", 230, "battle"], d1: "テントのペグを打ち込む勢いで敵1体を叩く。", s2: ["野クル部長の号令", 105, "battle"], d2: "野クル部長の号令と共に敵全体を遠距離から攻撃する。", ab: ["節約上手", "味方全員が立っている間、節約の工夫でこうげきが1.2倍になる。"] },
  { name: "犬山あおい", aliases: ["犬山あおい", "あおい（ゆるキャン）", "Aoi Inuyama", "Inuyama Aoi"], epithet: "関西弁のほら吹き", classId: "ranger", elementId: "wind", subElementId: "faker", hp: 160, atk: 28, spd: 29, form: "humanoid", species: "ycaoi", s1: ["関西弁のツッコミ", 235, "wind"], d1: "鋭い関西弁のツッコミで敵1体を切り込む。", s2: ["嘘つきの煙幕", 150, "faker"], d2: "得意の嘘で煙に巻き、敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["ほら吹きの余裕", "HPが半分以下になると、余裕の立ち回りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "斉藤恵那", aliases: ["斉藤恵那", "恵那（ゆるキャン）", "Ena Saito", "Saito Ena"], epithet: "マイペースな愛犬家", classId: "priest", elementId: "lovely", subElementId: "normal", hp: 150, atk: 26, spd: 26, form: "humanoid", species: "ycena", s1: ["ちくわの大ジャンプ", 220, "lovely"], d1: "愛犬ちくわと息を合わせた大ジャンプで敵1体に体当たりする。", s2: ["ゆるい応援の回復", 155, "light"], d2: "ゆるい応援で味方1人のHPを回復する。", ab: ["ハンモックの昼寝", "ターン終了時に、ハンモックの昼寝で最大HPの10%を回復する。"] },
  { name: "各務原桜", aliases: ["各務原桜", "桜（ゆるキャン）", "Sakura Kagamihara", "Kagamihara Sakura", "なでしこの姉"], epithet: "クールな姉", classId: "ranger", elementId: "water", subElementId: "ice", hp: 165, atk: 29, spd: 31, form: "humanoid", species: "ycsakura", s1: ["夜桜ドライブ", 245, "water"], d1: "夜桜の下のドライブの勢いで敵1体を追い抜きざまに打つ。", s2: ["夜桜の吸収", 200, "water"], d2: "敵1体を遠距離から夜桜の静けさで包み、与えたダメージの半分を吸収する。", ab: ["クールな姉御", "一度だけ、HPが0になるダメージを受けても冷静に立て直し、HP半分で復活する。"] },
  { name: "鳥羽美波", aliases: ["鳥羽美波", "鳥羽先生", "Minami Toba", "Toba Minami", "野クルの顧問"], epithet: "野クルの顧問", classId: "trainer", elementId: "normal", subElementId: "wind", hp: 155, atk: 27, spd: 24, form: "humanoid", species: "yctoba", s1: ["顧問の小言", 225, "normal"], d1: "顧問としての小言の連打で敵1体を打つ。", s2: ["顧問の救助", 0, "light"], d2: "倒れた味方1人を顧問の救助でHP半分で蘇生する。クールタイム3ターン。", ab: ["ほろ酔い顧問", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "犬山あかり", aliases: ["犬山あかり", "あかり（ゆるキャン）", "Akari Inuyama", "Inuyama Akari", "あおいの妹"], epithet: "元気いっぱいの妹", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 140, atk: 25, spd: 30, form: "humanoid", species: "ycakari", s1: ["妹の元気タックル", 215, "lovely"], d1: "元気いっぱいのタックルで敵1体に体当たりする。", s2: ["お姉ちゃん大好きコール", 150, "lovely"], d2: "大きな声援で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["お姉ちゃんっ子", "HPが半分以下になると、お姉ちゃんへの想いで、すばやさが1.5倍になる。"] },
  { name: "土岐綾乃", aliases: ["土岐綾乃", "綾乃（ゆるキャン）", "Ayano Toki", "Toki Ayano", "なでしこの幼なじみ"], epithet: "ツーリングの幼なじみ", classId: "ranger", elementId: "flame", subElementId: "earth", hp: 168, atk: 30, spd: 32, form: "humanoid", species: "ycayano", s1: ["バイクの疾走", 255, "flame"], d1: "バイクで疾走する勢いで敵1体に突っ込む。", s2: ["幼なじみの差し入れ回復", 150, "light"], d2: "幼なじみの差し入れで味方1人のHPを回復する。", ab: ["ツーリングの達人", "HPが1/3以下になると、ツーリングの意地でこうげきが1.5倍になる。"] },
  { name: "ちくわ", aliases: ["ちくわ", "ちくわ（ゆるキャン）", "Chikuwa", "恵那の愛犬"], epithet: "恵那の愛犬チワワ", classId: "monster", elementId: "lovely", subElementId: "normal", hp: 120, atk: 22, spd: 28, form: "beast", species: "ycchikuwa", s1: ["ちくわの噛みつき", 205, "lovely"], d1: "小さな体で勇敢に敵1体に噛みつく。", s2: ["わんわん大合唱", 100, "lovely"], d2: "元気な鳴き声の合唱で敵全体を攻撃する。", ab: ["小さな番犬", "HPが半分以下になると、番犬の意地でこうげきが1.3倍になる。"] },
  { name: "新城肇", aliases: ["新城肇", "肇（ゆるキャン）", "Hajime Shinshiro", "Shinshiro Hajime", "リンの祖父"], epithet: "ベテランキャンパー", classId: "knight", elementId: "earth", subElementId: "battle", hp: 185, atk: 33, spd: 22, form: "humanoid", species: "ychajime", s1: ["ベテランキャンパーの斧", 270, "earth"], d1: "長年の経験を込めた斧で敵1体を叩き割る。", s2: ["焚き火の極意", 105, "flame"], d2: "極意の焚き火の炎で敵全体を遠距離から焼く。", ab: ["キャンプの師匠", "HPが半分以下になると、師匠の経験でこうげきが1.3倍になる。"] },
  { name: "志摩渉", aliases: ["志摩渉", "渉（ゆるキャン）", "Wataru Shima", "Shima Wataru", "リンの父"], epithet: "リンの父", classId: "trainer", elementId: "normal", subElementId: "metal", hp: 160, atk: 27, spd: 23, form: "humanoid", species: "ycwataru", s1: ["父の仕事帰りタックル", 230, "normal"], d1: "仕事帰りの疲れをぶつけるタックルで敵1体に体当たりする。", s2: ["サラリーマンの威圧", 150, "normal"], d2: "社会人の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["家族思いの父", "一度だけ、HPが0になるダメージを受けても家族の想いでHP半分で復活する。"] },
  { name: "志摩咲", aliases: ["志摩咲", "咲（ゆるキャン）", "Saki Shima", "Shima Saki", "リンの母"], epithet: "リンの母", classId: "priest", elementId: "water", subElementId: "lovely", hp: 150, atk: 26, spd: 25, form: "humanoid", species: "ycsaki", s1: ["母の手料理の回復", 160, "light"], d1: "温かい手料理で味方1人のHPを回復する。", s2: ["穏やかな微笑み", 150, "water"], d2: "穏やかな微笑みで敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["母の包容力", "HPが半分以下になると、母の包容力でぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "各務原静花", aliases: ["各務原静花", "静花（ゆるキャン）", "Shizuka Kagamihara", "Kagamihara Shizuka", "なでしこの母"], epithet: "なでしこの母", classId: "priest", elementId: "lovely", subElementId: "light", hp: 148, atk: 25, spd: 24, form: "humanoid", species: "ycshizuka", s1: ["母の温かい手料理", 230, "lovely"], d1: "温かい手料理の湯気ごと敵1体を押し切る。", s2: ["温かいお茶の香り", 150, "lovely"], d2: "温かいお茶の香りで敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["母の勘", "HPが1/3以下になると、母の勘でこうげきが1.5倍になる。"] },
  { name: "各務原修一郎", aliases: ["各務原修一郎", "修一郎（ゆるキャン）", "Shuichiro Kagamihara", "Kagamihara Shuichiro", "なでしこの父"], epithet: "なでしこの父", classId: "trainer", elementId: "normal", subElementId: "earth", hp: 162, atk: 28, spd: 21, form: "humanoid", species: "ycshuichiro", s1: ["父の威厳パンチ", 240, "normal"], d1: "父の威厳を込めたパンチで敵1体を殴る。", s2: ["庭キャンの設営", 100, "earth"], d2: "庭キャンの設営の勢いで敵全体を攻撃する。", ab: ["父の威厳", "味方全員が立っている間、父の威厳でこうげきが1.2倍になる。"] },
  { name: "中津川メイ", aliases: ["中津川メイ", "メイ（ゆるキャン）", "Mei Nakatsugawa", "Nakatsugawa Mei", "野クルの新入部員"], epithet: "野クルの新入部員", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 145, atk: 26, spd: 29, form: "humanoid", species: "ycmei", s1: ["新入部員の突撃", 225, "wind"], d1: "やる気いっぱいの突撃で敵1体に体当たりする。", s2: ["キャンプ道具の物色", 150, "wind"], d2: "キャンプ道具を投げつけて敵1体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["新入部員の勢い", "HPが半分以下になると、新入部員の勢いでこうげきが1.3倍になる。"] },
  { name: "瑞牆真依", aliases: ["瑞牆真依", "真依（ゆるキャン）", "Mai Mizugaki", "Mizugaki Mai"], epithet: "静かな読書家", classId: "mage", elementId: "ice", subElementId: "water", hp: 142, atk: 25, spd: 27, form: "humanoid", species: "ycmai", s1: ["雪玉の直撃", 230, "ice"], d1: "固く握った雪玉を敵1体に投げつける。", s2: ["静かな読書の集中", 150, "ice"], d2: "読書で鍛えた集中の冷気で敵1体を遠距離から凍らせる。中確率で凍結状態にする。", ab: ["静寂の集中", "HPが半分以下になると、静寂の集中で、すばやさが1.5倍になる。"] }
];
export var YC_SPLR_NAMES = new Set(["志摩リン", "各務原なでしこ"]);
export function generateYCBatchCard(name) {
  const def = YC_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return YC_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of YC_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var KS_DEFS = [
  { name: "クリス（この素晴らしい世界に祝福を！）", aliases: ["クリス（この素晴らしい世界に祝福を！）", "クリス", "クリス（このすば）", "Chris (KonoSuba)", "盗賊クリス"], epithet: "幸運の盗賊", classId: "assassin", elementId: "wind", subElementId: "normal", hp: 150, atk: 28, spd: 34, form: "humanoid", species: "kschris", s1: ["バインド", 230, "wind"], d1: "縄で敵1体を縛り上げる。中確率で麻痺状態にする。", s2: ["幸運の盗み", 200, "wind"], d2: "敵1体を遠距離から斬り、与えたダメージの半分を吸収する。", ab: ["女神の幸運", "HPが半分以下になると、女神の幸運で、すばやさが1.5倍になる。"] },
  { name: "アイリス", aliases: ["アイリス", "アイリス（このすば）", "Iris (KonoSuba)", "ベルゼルグ王女"], epithet: "ベルゼルグの王女", classId: "hero", elementId: "brave", subElementId: "light", hp: 210, atk: 36, spd: 28, form: "humanoid", species: "ksiris", s1: ["エクスカリバー", 275, "brave"], d1: "聖剣の一閃で敵1体を斬り裂く。", s2: ["王家の号令", 105, "brave"], d2: "王家の号令と共に敵全体を遠距離から攻撃する。", ab: ["王女の威厳", "味方全員が立っている間、王女の威厳でこうげきが1.2倍になる。"] },
  { name: "ベルディア", aliases: ["ベルディア", "Verdia", "デュラハン"], epithet: "首なし騎士", classId: "knight", elementId: "dark", subElementId: "battle", hp: 195, atk: 36, spd: 20, form: "humanoid", species: "ksverdier", s1: ["デュラハンの斬首", 275, "dark"], d1: "呪いの大剣で敵1体を斬りつける。", s2: ["死の宣告", 150, "dark"], d2: "死の宣告で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["首なし騎士の呪い", "一度だけ、HPが0になるダメージを受けても呪いでHP1で耐える。"] },
  { name: "ハンス", aliases: ["ハンス", "ハンス（このすば）", "Hans (KonoSuba)", "劇毒のハンス"], epithet: "劇毒スライム", classId: "monster", elementId: "horror", subElementId: "water", hp: 185, atk: 32, spd: 18, form: "slime", species: "kshans", s1: ["毒スライムの溶解", 245, "horror"], d1: "劇毒の体で敵1体を溶かす。中確率で毒状態にする。", s2: ["毒霧の拡散", 105, "horror"], d2: "毒霧をまき散らし、敵全体を遠距離から攻撃する。", ab: ["劇毒の体躯", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "シルビア（このすば）", aliases: ["シルビア（このすば）", "シルビア（この素晴らしい世界に祝福を）", "Sylvia (KonoSuba)", "魔改造シルビア"], epithet: "魔改造の将軍", classId: "monster", elementId: "faker", subElementId: "dark", hp: 180, atk: 33, spd: 26, form: "humanoid", species: "kssylvia", s1: ["魔改造の抱擁", 250, "faker"], d1: "魔改造の腕力で敵1体を抱き潰す。中確率で混乱状態にする。", s2: ["対魔法砲撃", 240, "metal"], d2: "対魔法兵器の砲撃で敵1体を遠距離から撃つ。", ab: ["魔改造の肉体", "HPが半分以下になると、魔改造の肉体でこうげきが1.3倍になる。"] },
  { name: "ウォルバックス", aliases: ["ウォルバックス", "ウォルバックス（このすば）", "Wolbach", "邪神ウォルバックス"], epithet: "爆裂を教えし邪神", classId: "mage", elementId: "flame", subElementId: "dragon", hp: 170, atk: 34, spd: 27, form: "humanoid", species: "kswolbach", s1: ["邪神の炎", 270, "flame"], d1: "邪神の炎で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["分身体の奇襲", 150, "dark"], d2: "分身体の奇襲で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["邪神の半身", "HPが1/3以下になると、邪神の半身の力でこうげきが1.5倍になる。"] },
  { name: "ミツルギ", aliases: ["ミツルギ", "御剣響夜", "キョウヤ", "Mitsurugi Kyouya", "御剣"], epithet: "魔剣の勇者候補", classId: "swordsman", elementId: "brave", subElementId: "metal", hp: 165, atk: 31, spd: 29, form: "humanoid", species: "ksmitsurugi", s1: ["魔剣グラム", 260, "brave"], d1: "意思を持つ魔剣で敵1体を斬る。", s2: ["カースドクリスタル", 150, "metal"], d2: "呪いの結晶を敵1体へ遠距離から放つ。中確率で麻痺状態にする。", ab: ["主人公の矜持", "味方全員が立っている間、主人公の矜持でこうげきが1.2倍になる。"] },
  { name: "ダスト", aliases: ["ダスト", "ダスト（このすば）", "Dust (KonoSuba)", "槍使いダスト"], epithet: "自由な槍使い", classId: "hero", elementId: "battle", subElementId: "wind", hp: 160, atk: 29, spd: 27, form: "humanoid", species: "ksdust", s1: ["ランスの突き", 235, "battle"], d1: "愛用の槍で敵1体を突く。", s2: ["竜騎士の槍投げ", 150, "wind"], d2: "槍を投げて敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["自由人の勘", "HPが半分以下になると、自由人の勘で、すばやさが1.5倍になる。"] },
  { name: "リーン（このすば）", aliases: ["リーン（このすば）", "リーン（この素晴らしい世界に祝福を）", "Lean (KonoSuba)", "賢者リーン"], epithet: "ダストの相棒賢者", classId: "mage", elementId: "wind", subElementId: "light", hp: 145, atk: 26, spd: 26, form: "humanoid", species: "kslean", s1: ["ウィンドブレード", 230, "wind"], d1: "風の刃で敵1体を遠距離から切り裂く。", s2: ["賢者の回復", 155, "light"], d2: "賢者の魔法で味方1人のHPを回復する。", ab: ["賢者の瞑想", "ターン終了時に、瞑想の集中で最大HPの10%を回復する。"] },
  { name: "ルナ", aliases: ["ルナ", "ルナ（このすば）", "Luna (KonoSuba)", "ギルド受付嬢ルナ"], epithet: "アクセルの受付嬢", classId: "priest", elementId: "lovely", subElementId: "light", hp: 148, atk: 25, spd: 24, form: "humanoid", species: "ksluna", s1: ["ギルドの鉄拳", 220, "lovely"], d1: "受付嬢の鉄拳で敵1体を殴る。", s2: ["受付嬢の回復", 160, "light"], d2: "受付嬢の魔法で味方1人のHPを回復する。", ab: ["ギルドの守り", "HPが半分以下になると、ギルドの守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "セナ", aliases: ["セナ", "セナ（このすば）", "Sena (KonoSuba)", "王国検察官セナ"], epithet: "王国の検察官", classId: "mage", elementId: "ice", subElementId: "normal", hp: 150, atk: 27, spd: 25, form: "humanoid", species: "kssena", s1: ["検察の尋問", 235, "ice"], d1: "鋭い尋問の冷気で敵1体を遠距離から追い詰める。中確率で混乱状態にする。", s2: ["証拠の凍結", 150, "ice"], d2: "証拠ごと敵1体を遠距離から凍らせる。中確率で凍結状態にする。", ab: ["冷静な検事", "HPが半分以下になると、冷静な検事の集中でこうげきが1.3倍になる。"] },
  { name: "クレア（この素晴らしい世界に祝福を！）", aliases: ["クレア（この素晴らしい世界に祝福を！）", "クレア", "クレア（このすば）", "Claire (KonoSuba)", "白猪のクレア"], epithet: "王女の近衛騎士", classId: "knight", elementId: "brave", subElementId: "battle", hp: 175, atk: 32, spd: 23, form: "humanoid", species: "ksclaire", s1: ["白猪騎士の剣", 255, "brave"], d1: "近衛騎士の剣で敵1体を斬る。", s2: ["王城の号令", 100, "battle"], d2: "王城の号令と共に敵全体を遠距離から攻撃する。", ab: ["王女への忠誠", "HPが半分以下になると、王女への忠誠でぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "レイン", aliases: ["レイン", "レイン（このすば）", "Rain (KonoSuba)", "王宮魔術師レイン"], epithet: "王宮魔術師", classId: "mage", elementId: "water", subElementId: "ice", hp: 152, atk: 28, spd: 26, form: "humanoid", species: "ksrain", s1: ["王宮の水魔法", 240, "water"], d1: "王宮仕込みの水魔法で敵1体を遠距離から撃つ。", s2: ["治癒の雨", 150, "light"], d2: "癒しの雨で味方全員のHPを回復する。", ab: ["王宮の瞑想", "ターン終了時に、瞑想の集中で最大HPの10%を回復する。"] },
  { name: "こめっこ", aliases: ["こめっこ", "こめっこ（このすば）", "Komekko", "めぐみんの妹"], epithet: "紅魔の末っ子", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 135, atk: 24, spd: 30, form: "humanoid", species: "kskomekko", s1: ["紅魔の幼き杖", 215, "lovely"], d1: "小さな杖で敵1体を叩く。", s2: ["爆裂への憧れ", 150, "flame"], d2: "姉への憧れの炎で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["紅魔の末妹", "HPが半分以下になると、お姉ちゃんへの想いで、すばやさが1.5倍になる。"] },
  { name: "ちょむすけ", aliases: ["ちょむすけ", "ちょむすけ（このすば）", "Chomusuke", "めぐみんの使魔"], epithet: "炎をまとう黒猫", classId: "monster", elementId: "flame", subElementId: "dark", hp: 120, atk: 23, spd: 32, form: "beast", species: "kschomusuke", s1: ["黒猫の爪", 205, "flame"], d1: "鋭い爪で敵1体を引っ掻く。", s2: ["使魔の炎", 100, "flame"], d2: "使魔の炎で敵全体を攻撃する。", ab: ["使魔の意地", "HPが半分以下になると、使魔の意地でこうげきが1.3倍になる。"] },
  { name: "セシリー", aliases: ["セシリー", "セシリー（このすば）", "Cecily (KonoSuba)", "アクシズ教徒セシリー"], epithet: "熱烈なアクシズ教徒", classId: "priest", elementId: "light", subElementId: "lovely", hp: 142, atk: 26, spd: 25, form: "humanoid", species: "kscecily", s1: ["アクシズ教の布教", 230, "light"], d1: "熱烈な布教の勢いで敵1体を遠距離から圧倒する。中確率で混乱状態にする。", s2: ["教団の回復", 150, "light"], d2: "教団の魔法で味方1人のHPを回復する。", ab: ["熱烈な信仰", "ターン終了時に、熱烈な信仰で最大HPの10%を回復する。"] },
  { name: "テイラー", aliases: ["テイラー", "テイラー（このすば）", "Taylor (KonoSuba)", "盾役テイラー"], epithet: "堅実な盾役", classId: "knight", elementId: "earth", subElementId: "battle", hp: 180, atk: 30, spd: 19, form: "humanoid", species: "kstaylor", s1: ["大盾の猛進", 240, "earth"], d1: "大盾ごと敵1体に突進する。", s2: ["盾役の挑発", 150, "earth"], d2: "盾役の挑発で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["堅実な盾", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "キース（この素晴らしい世界に祝福を！）", aliases: ["キース（この素晴らしい世界に祝福を！）", "キース", "キース（このすば）", "Keith (KonoSuba)", "弓使いキース"], epithet: "罠師の弓使い", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 150, atk: 27, spd: 31, form: "humanoid", species: "kskeith", s1: ["弓の連射", 225, "wind"], d1: "弓の連射で敵1体を遠距離から射る。", s2: ["罠師の仕掛け", 150, "wind"], d2: "仕掛けた罠で敵1体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["罠師の足捌き", "HPが半分以下になると、罠師の足捌きで、すばやさが1.5倍になる。"] },
  { name: "アルダープ", aliases: ["アルダープ", "アルダープ（このすば）", "Alderp", "領主アルダープ"], epithet: "アクセルの領主", classId: "trainer", elementId: "faker", subElementId: "dark", hp: 158, atk: 26, spd: 21, form: "humanoid", species: "ksalderp", s1: ["領主の圧政", 230, "faker"], d1: "領主の権力で敵1体を押し切る。", s2: ["金権の買収", 150, "faker"], d2: "札束の輝きで敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["強欲な領主", "味方全員が立っている間、強欲な領主の執念でこうげきが1.2倍になる。"] },
  { name: "ふにふら", aliases: ["ふにふら", "ふにふら（このすば）", "Funifura", "精霊ふにふら"], epithet: "気まぐれな精霊", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 128, atk: 22, spd: 29, form: "beast", species: "ksfunifura", s1: ["猫パンチ連打", 210, "lovely"], d1: "小さい拳の連打で敵1体を叩く。", s2: ["精霊の悪戯", 150, "wind"], d2: "精霊の悪戯で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["精霊の気まぐれ", "HPが半分以下になると、精霊の気まぐれで、すばやさが1.5倍になる。"] }
];
export var KS_SPLR_NAMES = new Set(["アイリス"]);
export function generateKSBatchCard(name) {
  const def = KS_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return KS_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of KS_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var GM_DEFS = [
  { name: "響裕太", aliases: ["響裕太", "ひびきゆうた", "Yuta Hibiki", "Hibiki Yuta"], epithet: "アクセスフラッシュの少年", classId: "hero", elementId: "brave", subElementId: "light", hp: 165, atk: 30, spd: 28, form: "humanoid", species: "gmyuta", s1: ["勇気のアクセス", 230, "brave"], d1: "グリッドマンと心を一つにし、敵1体に勇気の一撃を放つ。", s2: ["ジャンクの回復", 155, "light"], d2: "ジャンク屋の道具で味方1人のHPを回復する。", ab: ["ヒーローへの憧れ", "味方全員が立っている間、ヒーローへの憧れでこうげきが1.2倍になる。"] },
  { name: "グリッドマン", aliases: ["グリッドマン", "Gridman", "電光超人グリッドマン"], epithet: "ハイパーエージェント", classId: "hero", elementId: "brave", subElementId: "thunder", hp: 215, atk: 38, spd: 30, form: "robot", species: "gmgridman", s1: ["グリッドビーム", 290, "thunder"], d1: "胸の光線で敵1体を遠距離から撃ち抜く。クールタイム2ターン。", s2: ["フィクサービーム", 0, "light"], d2: "倒れた味方1人をフィクサービームでHP半分で蘇生する。クールタイム3ターン。", ab: ["アクセスフラッシュ", "一度だけ、HPが0になるダメージを受けてもアクセスフラッシュでHP半分で復活する。"] },
  { name: "宝多六花", aliases: ["宝多六花", "六花", "りっか", "Rikka Takarada", "Takarada Rikka"], epithet: "ジャンク屋の看板娘", classId: "priest", elementId: "lovely", subElementId: "water", hp: 150, atk: 25, spd: 26, form: "humanoid", species: "gmrikka", s1: ["ジャンクパソコンの電撃", 220, "thunder"], d1: "ジャンクパソコンの電撃で敵1体を遠距離から撃つ。中確率で麻痺状態にする。", s2: ["お弁当の回復", 160, "light"], d2: "手作り弁当で味方1人のHPを回復する。", ab: ["ツンデレの意地", "HPが半分以下になると、ツンデレの意地でこうげきが1.3倍になる。"] },
  { name: "内海将", aliases: ["内海将", "うつみしょう", "Sho Utsumi", "Utsumi Sho"], epithet: "特撮オタクの参謀", classId: "trainer", elementId: "normal", subElementId: "wind", hp: 155, atk: 27, spd: 25, form: "humanoid", species: "gmutsumi", s1: ["特撮愛の突進", 225, "normal"], d1: "特撮への愛を込めて敵1体に突進する。", s2: ["特撮愛の回復歌", 150, "light"], d2: "特撮愛の応援で味方全員のHPを回復する。", ab: ["オタクの情熱", "ターン終了時に、オタクの情熱で最大HPの10%を回復する。"] },
  { name: "新条アカネ", aliases: ["新条アカネ", "アカネ", "Akane Shinjo", "Shinjo Akane"], epithet: "怪獣を創る神様", classId: "mage", elementId: "faker", subElementId: "dark", hp: 160, atk: 33, spd: 27, form: "humanoid", species: "gmakane", s1: ["怪獣の創造", 250, "horror"], d1: "創り出した怪獣を敵1体に遠距離からけしかける。中確率で混乱状態にする。", s2: ["神のいたずら", 150, "faker"], d2: "神のいたずらで敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["世界の神様", "HPが1/3以下になると、世界の神様の力でこうげきが1.5倍になる。"] },
  { name: "アレクシス・ケリヴ", aliases: ["アレクシス・ケリヴ", "アレクシス", "Alexis Kerib"], epithet: "永遠を求める侵略者", classId: "mage", elementId: "dark", subElementId: "horror", hp: 205, atk: 37, spd: 26, form: "humanoid", species: "gmalexis", s1: ["インスタンス・ドミネーション", 280, "dark"], d1: "実体化させた怪獣の力で敵1体を遠距離から支配する。", s2: ["絶望の拡散", 105, "dark"], d2: "絶望をまき散らし、敵全体を遠距離から攻撃する。中確率で恐怖状態にする。", ab: ["不死の傀儡師", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "アンチ", aliases: ["アンチ", "Anti", "グリッドナイト（アンチ）"], epithet: "グリッドマンを倒す怪獣", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 170, atk: 34, spd: 33, form: "humanoid", species: "gmanti", s1: ["模倣の斬撃", 260, "battle"], d1: "グリッドマンの技を模倣した斬撃で敵1体を斬る。", s2: ["模倣の吸収", 200, "dark"], d2: "敵1体を遠距離から斬り、与えたダメージの半分を吸収する。", ab: ["学習する怪獣", "HPが半分以下になると、学習する怪獣の適応で、すばやさが1.5倍になる。"] },
  { name: "サムライ・キャリバー", aliases: ["サムライ・キャリバー", "キャリバー", "Samurai Calibur"], epithet: "侍の新世紀中学生", classId: "swordsman", elementId: "metal", subElementId: "battle", hp: 175, atk: 33, spd: 24, form: "robot", species: "gmcalibur", s1: ["グリッドカリバー斬", 265, "metal"], d1: "大剣グリッドカリバーで敵1体を斬り裂く。", s2: ["居合の閃光", 150, "metal"], d2: "居合の閃光で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["侍の忠義", "HPが半分以下になると、侍の忠義でぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "マックス", aliases: ["マックス", "マックス（グリッドマン）", "Max (Gridman)"], epithet: "装甲の新世紀中学生", classId: "knight", elementId: "metal", subElementId: "earth", hp: 190, atk: 34, spd: 19, form: "robot", species: "gmmax", s1: ["マックスキャノン", 255, "metal"], d1: "戦車形態の大砲で敵1体を遠距離から撃つ。", s2: ["戦車の突進", 150, "earth"], d2: "戦車の突進で敵1体を怯えさせる。中確率で恐怖状態にする。", ab: ["装甲の巨体", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "ボラー", aliases: ["ボラー", "Borr"], epithet: "ドリルの新世紀中学生", classId: "ranger", elementId: "metal", subElementId: "flame", hp: 165, atk: 30, spd: 27, form: "robot", species: "gmborr", s1: ["ボラードリル", 240, "metal"], d1: "巨大ドリルで敵1体を突き破る。", s2: ["ドリルミサイル", 150, "flame"], d2: "ドリルミサイルで敵1体を遠距離から撃つ。中確率でやけど状態にする。", ab: ["ドリルの意地", "HPが半分以下になると、ドリルの意地でこうげきが1.3倍になる。"] },
  { name: "ヴィット", aliases: ["ヴィット", "Vit"], epithet: "疾風の新世紀中学生", classId: "ranger", elementId: "metal", subElementId: "wind", hp: 160, atk: 29, spd: 31, form: "robot", species: "gmvit", s1: ["ヴィットスライサー", 235, "wind"], d1: "ジェットの翼で敵1体を切り裂く。", s2: ["ジェットダッシュ", 150, "wind"], d2: "超高速のダッシュで敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["スピードスター", "HPが半分以下になると、スピードスターの疾走で、すばやさが1.5倍になる。"] },
  { name: "アノシラス（2代目）", aliases: ["アノシラス（2代目）", "アノシラス2代目", "2代目", "Anosillus the 2nd"], epithet: "優しい怪獣少女", classId: "monster", elementId: "lovely", subElementId: "water", hp: 145, atk: 24, spd: 23, form: "humanoid", species: "gmanosillus", s1: ["怪獣の鳴き声", 210, "lovely"], d1: "大きな鳴き声の衝撃で敵1体を攻撃する。", s2: ["子守唄の癒し", 160, "light"], d2: "優しい子守唄で味方1人のHPを回復する。", ab: ["優しい怪獣", "ターン終了時に、優しい怪獣の癒しで最大HPの10%を回復する。"] },
  { name: "グールギラス", aliases: ["グールギラス", "Ghoulghilas"], epithet: "熱線の怪獣", classId: "monster", elementId: "horror", subElementId: "flame", hp: 185, atk: 33, spd: 21, form: "dragon", species: "gmghoul", s1: ["熱線ブレス", 255, "flame"], d1: "灼熱の熱線で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["怪獣の咆哮", 100, "horror"], d2: "怪獣の咆哮で敵全体を攻撃する。中確率で恐怖状態にする。", ab: ["炎の体躯", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "デバダダン", aliases: ["デバダダン", "Devadadan"], epithet: "岩塊の怪獣", classId: "monster", elementId: "earth", subElementId: "horror", hp: 195, atk: 32, spd: 16, form: "golem", species: "gmdeva", s1: ["岩石の拳", 250, "earth"], d1: "岩石の拳で敵1体を叩き潰す。", s2: ["地震の波動", 105, "earth"], d2: "地震の波動で敵全体を遠距離から攻撃する。", ab: ["岩の守り", "HPが半分以下になると、岩の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ナナシ", aliases: ["ナナシ", "ナナシ（グリッドマン）", "Nanashi (Gridman)"], epithet: "名前のない怪獣", classId: "monster", elementId: "horror", subElementId: "normal", hp: 135, atk: 23, spd: 26, form: "humanoid", species: "gmnanashi", s1: ["名前のない一撃", 205, "horror"], d1: "虚ろな力で敵1体を打つ。", s2: ["虚ろな視線", 150, "horror"], d2: "虚ろな視線で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["名前のない存在", "HPが半分以下になると、名前のない存在の身軽さで、すばやさが1.5倍になる。"] },
  { name: "グリッドナイト", aliases: ["グリッドナイト", "Gridknight", "ナイト（グリッドマン）"], epithet: "贖罪の黒騎士", classId: "knight", elementId: "metal", subElementId: "battle", hp: 185, atk: 35, spd: 29, form: "robot", species: "gmknight", s1: ["ナイトカリバー斬", 270, "metal"], d1: "黒き大剣で敵1体を斬り裂く。", s2: ["サーキュラー斬", 150, "battle"], d2: "円盤の刃を敵1体へ遠距離から放つ。", ab: ["贖罪の騎士", "HPが1/3以下になると、贖罪の騎士の覚悟でこうげきが1.5倍になる。"] },
  { name: "麻中蓬", aliases: ["麻中蓬", "蓬", "よもぎ", "Yomogi Asanaka", "Asanaka Yomogi"], epithet: "平凡な合体操縦者", classId: "hero", elementId: "battle", subElementId: "wind", hp: 168, atk: 31, spd: 29, form: "humanoid", species: "gmyomogi", s1: ["ダイナソルジャーの拳", 245, "battle"], d1: "ダイナソルジャーの拳で敵1体を殴る。", s2: ["バイト代の意地", 150, "normal"], d2: "バイト代を懸けた意地で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["平凡な勇気", "味方全員が立っている間、平凡な勇気でこうげきが1.2倍になる。"] },
  { name: "南夢芽", aliases: ["南夢芽", "夢芽", "ゆめ", "Yume Minami", "Minami Yume"], epithet: "指輪を託されし少女", classId: "priest", elementId: "water", subElementId: "lovely", hp: 152, atk: 26, spd: 27, form: "humanoid", species: "gmyume", s1: ["水の指輪の力", 230, "water"], d1: "姉の指輪の力で敵1体を遠距離から撃つ。", s2: ["手作りカレーの回復", 160, "light"], d2: "手作りカレーで味方1人のHPを回復する。", ab: ["姉への想い", "HPが半分以下になると、姉への想いで、すばやさが1.5倍になる。"] },
  { name: "山中暦", aliases: ["山中暦", "暦", "こよみ", "Koyomi Yamanaka", "Yamanaka Koyomi"], epithet: "働かざる合体操縦者", classId: "trainer", elementId: "normal", subElementId: "earth", hp: 158, atk: 27, spd: 22, form: "humanoid", species: "gmkoyomi", s1: ["ニートの意地", 220, "normal"], d1: "ニートの意地で敵1体に体当たりする。", s2: ["就活の威圧", 150, "normal"], d2: "就活の重圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["働く決意", "HPが半分以下になると、働く決意でこうげきが1.3倍になる。"] },
  { name: "飛鳥川ちせ", aliases: ["飛鳥川ちせ", "ちせ", "Chise Asukagawa", "Asukagawa Chise"], epithet: "小さな怪獣使い", classId: "mage", elementId: "lovely", subElementId: "flame", hp: 140, atk: 25, spd: 30, form: "humanoid", species: "gmchise", s1: ["ちせの悪戯", 215, "lovely"], d1: "悪戯な奇襲で敵1体を惑わす。中確率で幻状態にする。", s2: ["ゴルドバーン召喚", 240, "light"], d2: "ゴルドバーンを呼び出し、敵1体を遠距離から攻撃する。", ab: ["小さな相棒", "味方全員が立っている間、小さな相棒との絆でこうげきが1.2倍になる。"] },
  { name: "ガウマ", aliases: ["ガウマ", "Gauma", "ガウマ隊長"], epithet: "五千年の怪獣使い", classId: "knight", elementId: "battle", subElementId: "dragon", hp: 180, atk: 33, spd: 24, form: "humanoid", species: "gmgauma", s1: ["怪獣使いの鞭", 250, "battle"], d1: "怪獣使いの鞭で敵1体を縛り上げる。中確率で麻痺状態にする。", s2: ["五千年の約束", 150, "dragon"], d2: "五千年の約束の力で敵1体を遠距離から撃つ。", ab: ["怪獣使いの誇り", "HPが半分以下になると、怪獣使いの誇りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ダイナゼノン", aliases: ["ダイナゼノン", "Dynazenon", "合体竜王ダイナゼノン"], epithet: "合体竜王", classId: "monster", elementId: "metal", subElementId: "dragon", hp: 220, atk: 38, spd: 27, form: "robot", species: "gmdynazenon", s1: ["ダイナバスター", 285, "flame"], d1: "合体竜王の火力で敵1体を遠距離から撃ち抜く。クールタイム2ターン。", s2: ["合体竜王の咆哮", 105, "dragon"], d2: "合体竜王の咆哮で敵全体を遠距離から攻撃する。", ab: ["合体の絆", "味方全員が立っている間、合体の絆でこうげきが1.2倍になる。"] },
  { name: "ダイナレックス", aliases: ["ダイナレックス", "Dynarex"], epithet: "単体の竜王", classId: "monster", elementId: "metal", subElementId: "flame", hp: 200, atk: 36, spd: 20, form: "golem", species: "gmdynarex", s1: ["レックスバイト", 270, "flame"], d1: "巨大な顎で敵1体を噛み砕く。", s2: ["炎の翼", 100, "flame"], d2: "炎の翼の衝撃で敵全体を攻撃する。中確率でやけど状態にする。", ab: ["竜の体躯", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "ゴルドバーン", aliases: ["ゴルドバーン", "Goldburn"], epithet: "黄金の竜", classId: "monster", elementId: "light", subElementId: "metal", hp: 150, atk: 27, spd: 32, form: "dragon", species: "gmgoldburn", s1: ["金の爪", 225, "light"], d1: "黄金の爪で敵1体を引っ掻く。", s2: ["黄金のブレス", 150, "light"], d2: "黄金のブレスで敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["黄金の加護", "ターン終了時に、黄金の加護で最大HPの10%を回復する。"] },
  { name: "ジュウガ", aliases: ["ジュウガ", "Juuga"], epithet: "怪獣優生思想の幹部", classId: "mage", elementId: "horror", subElementId: "dark", hp: 155, atk: 29, spd: 26, form: "humanoid", species: "gmjuuga", s1: ["怪獣優生の刃", 235, "horror"], d1: "思想を込めた刃で敵1体を斬る。", s2: ["思想の扇動", 150, "horror"], d2: "思想の扇動で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["優生思想の意地", "HPが半分以下になると、優生思想の意地でこうげきが1.3倍になる。"] },
  { name: "オニジャ", aliases: ["オニジャ", "Onija"], epithet: "暴走の怪獣使い", classId: "monster", elementId: "battle", subElementId: "flame", hp: 175, atk: 32, spd: 23, form: "beast", species: "gmonija", s1: ["鬼の豪腕", 250, "battle"], d1: "鬼の豪腕で敵1体を殴り飛ばす。", s2: ["暴走の火球", 150, "flame"], d2: "暴走の火球で敵1体を遠距離から焼く。中確率でやけど状態にする。", ab: ["暴走の力", "HPが1/3以下になると、暴走の力でこうげきが1.5倍になる。"] },
  { name: "ムジナ", aliases: ["ムジナ", "Mujina"], epithet: "虚無の怪獣使い", classId: "assassin", elementId: "faker", subElementId: "wind", hp: 148, atk: 28, spd: 33, form: "humanoid", species: "gmmujina", s1: ["無慈悲な一撃", 240, "faker"], d1: "無慈悲な一撃で敵1体を斬る。", s2: ["虚無の囁き", 150, "faker"], d2: "虚無の囁きで敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["虚無の足捌き", "HPが半分以下になると、虚無の足捌きで、すばやさが1.5倍になる。"] },
  { name: "シズマ", aliases: ["シズマ", "Sizumu"], epithet: "静寂の怪獣使い", classId: "mage", elementId: "dark", subElementId: "horror", hp: 150, atk: 30, spd: 28, form: "humanoid", species: "gmsizumu", s1: ["静寂の刃", 245, "dark"], d1: "静寂の刃で敵1体を斬る。", s2: ["世界の終わりの視線", 150, "dark"], d2: "世界の終わりの視線で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["静寂の守り", "HPが半分以下になると、静寂の守りでぼうぎょが上がって受けるダメージを25%減らす。"] }
];
export var GM_SPLR_NAMES = new Set(["グリッドマン", "アレクシス・ケリヴ", "ダイナゼノン"]);
export function generateGMBatchCard(name) {
  const def = GM_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return GM_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of GM_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var UD_DEFS = [
  { name: "福来あざみ", aliases: ["福来あざみ", "あざみ", "Azami Fukurai", "Fukurai Azami"], epithet: "念視の調査員", classId: "priest", elementId: "light", subElementId: "normal", hp: 155, atk: 27, spd: 29, form: "humanoid", species: "udazami", s1: ["念視の眼差し", 225, "light"], d1: "メガネ越しに残留した念を読み、敵1体を遠距離から暴く。中確率で混乱状態にする。", s2: ["伝説の解体", 240, "light"], d2: "伝説の核に触れて解体し、敵1体にダメージを与え、与えたダメージの半分を吸収する。", ab: ["念視のメガネ", "特別なメガネで全てを見通すため、状態異常を受けない。"] },
  { name: "止木廻", aliases: ["止木廻", "廻", "めぐる", "Meguru Todoki", "Todoki Meguru", "センター長"], epithet: "解体センターの長", classId: "mage", elementId: "dark", subElementId: "faker", hp: 200, atk: 36, spd: 24, form: "humanoid", species: "udmeguru", s1: ["解体の推理", 250, "dark"], d1: "全ての伝説を解体する推理で敵1体を遠距離から追い詰める。中確率で自分のこうげきが1段階上がる。", s2: ["伝説の蘇生", 0, "light"], d2: "解体した伝説を再構成し、倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["解体の切り札", "一度だけ、HPが0になるダメージを受けても解体の切り札でHP半分で復活する。"] },
  { name: "ジャスミン", aliases: ["ジャスミン", "Jasmine"], epithet: "謎多きエージェント", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 160, atk: 32, spd: 34, form: "humanoid", species: "udjasmine", s1: ["エージェントの格闘", 250, "battle"], d1: "鍛え抜かれた格闘術で敵1体を叩き伏せる。", s2: ["華麗な身のこなし", 150, "wind"], d2: "華麗な身のこなしで敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["反撃の身捌き", "近距離攻撃を受けて生き残ると、反撃で相手に最大HPの1/8のダメージを与える。"] },
  { name: "富入", aliases: ["富入", "とみにゅう", "Tomiiri"], epithet: "伝説を追う刑事", classId: "knight", elementId: "normal", subElementId: "battle", hp: 175, atk: 30, spd: 23, form: "humanoid", species: "udtomiiri", s1: ["刑事の取り調べ", 235, "normal"], d1: "執念の取り調べで敵1体を追い詰める。中確率で混乱状態にする。", s2: ["警察の包囲網", 100, "normal"], d2: "包囲網で敵全体を遠距離から包囲する。中確率で恐怖状態にする。", ab: ["刑事の勘", "HPが半分以下になると、刑事の勘でこうげきが1.3倍になる。"] },
  { name: "八尺様", aliases: ["八尺様", "はっしゃくさま", "Hasshaku-sama"], epithet: "ぽぽぽと笑う長身の女", classId: "monster", elementId: "horror", subElementId: "dark", hp: 215, atk: 37, spd: 22, form: "ghost", species: "udhasshaku", s1: ["ぽぽぽの笑い声", 270, "horror"], d1: "不気味な笑い声が敵1体を遠距離から蝕む。中確率で恐怖状態にする。クールタイム2ターン。", s2: ["呪いの言霊", 105, "horror"], d2: "呪いの言霊で敵全体を遠距離から呪う。中確率で恐怖状態にする。", ab: ["呪いの標的", "HPが1/3以下になると、呪いの標的への執念でこうげきが1.5倍になる。"] },
  { name: "きさらぎ駅", aliases: ["きさらぎ駅", "きさらぎえき", "Kisaragi Station"], epithet: "異世界へ続く無人駅", classId: "monster", elementId: "dark", subElementId: "horror", hp: 180, atk: 31, spd: 18, form: "ghost", species: "udkisaragi", s1: ["異界のホーム", 240, "dark"], d1: "異界のホームに敵1体を遠距離から引きずり込む。中確率で混乱状態にする。", s2: ["終電の闇", 100, "dark"], d2: "終電の闇が敵全体を遠距離から包む。", ab: ["異界の守り", "HPが半分以下になると、異界の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "コトリバコ", aliases: ["コトリバコ", "ことりばこ", "Kotoribako"], epithet: "開けてはならない呪箱", classId: "monster", elementId: "horror", subElementId: "dark", hp: 165, atk: 33, spd: 15, form: "golem", species: "udkotori", s1: ["呪箱の呪い", 245, "horror"], d1: "呪箱の呪いが敵1体を遠距離から蝕む。中確率で毒状態にする。", s2: ["呪いの吸収", 190, "dark"], d2: "敵1体の命を吸い取り、与えたダメージの半分を吸収する。", ab: ["呪物の体躯", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "猿夢", aliases: ["猿夢", "さるゆめ", "Saruyume"], epithet: "夢の電車の猿", classId: "monster", elementId: "horror", subElementId: "normal", hp: 150, atk: 28, spd: 30, form: "beast", species: "udsaruyume", s1: ["夢の電車", 230, "horror"], d1: "夢の電車が敵1体を遠距離から轢く。中確率で混乱状態にする。", s2: ["猿の悪夢", 100, "horror"], d2: "終わらない悪夢で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["終わらない夢", "ターン終了時に、終わらない夢の中で最大HPの10%を回復する。"] },
  { name: "テケテケ", aliases: ["テケテケ", "てけてけ", "Teketeke"], epithet: "上半身だけの疾走者", classId: "monster", elementId: "horror", subElementId: "wind", hp: 145, atk: 29, spd: 36, form: "ghost", species: "udteketeke", s1: ["テケテケの疾走", 235, "horror"], d1: "恐ろしい速さで這い寄り、敵1体に襲いかかる。", s2: ["鎌の閃き", 150, "horror"], d2: "背負った鎌の閃きで敵1体を惑わす。中確率で幻状態にする。", ab: ["疾走の怨念", "HPが半分以下になると、疾走の怨念で、すばやさが1.5倍になる。"] },
  { name: "口裂け女", aliases: ["口裂け女", "くちさけおんな", "Kuchisake-onna"], epithet: "私キレイ？", classId: "monster", elementId: "horror", subElementId: "battle", hp: 155, atk: 30, spd: 28, form: "humanoid", species: "udkuchisake", s1: ["私キレイ？", 230, "horror"], d1: "「私キレイ？」の問いかけが敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["ハサミの斬撃", 200, "battle"], d2: "大きなハサミで敵1体を斬りつける。", ab: ["美貌の執念", "HPが半分以下になると、美貌の執念でこうげきが1.3倍になる。"] },
  { name: "メリーさん", aliases: ["メリーさん", "めりーさん", "Mary-san"], epithet: "今あなたの後ろにいるの", classId: "monster", elementId: "horror", subElementId: "faker", hp: 148, atk: 27, spd: 27, form: "humanoid", species: "udmary", s1: ["メリーさんの電話", 225, "horror"], d1: "不気味な電話の声が敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["後ろからの囁き", 150, "faker"], d2: "背後からの囁きで敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["人形の再生", "ターン終了時に、人形の再生で最大HPの10%を回復する。"] },
  { name: "くねくね", aliases: ["くねくね", "Kunekune"], epithet: "見てはいけない白い影", classId: "monster", elementId: "horror", subElementId: "normal", hp: 152, atk: 26, spd: 25, form: "ghost", species: "udkunekune", s1: ["くねくねの視線", 220, "horror"], d1: "直視した者の精神を壊す視線で敵1体を遠距離から蝕む。中確率で混乱状態にする。", s2: ["白い影の揺らぎ", 150, "normal"], d2: "白い影の揺らぎで敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["正体不明の揺らぎ", "HPが半分以下になると、正体不明の揺らぎでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "高速ババア", aliases: ["高速ババア", "こうそくばばあ", "ターボババア"], epithet: "時速100キロの老婆", classId: "monster", elementId: "wind", subElementId: "horror", hp: 158, atk: 28, spd: 35, form: "humanoid", species: "udturbo", s1: ["高速の追走", 240, "wind"], d1: "時速100キロの疾走で敵1体に追いつき、体当たりする。", s2: ["婆の金切り声", 100, "wind"], d2: "甲高い金切り声で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["暴走の脚力", "HPが半分以下になると、暴走の脚力で、すばやさが1.5倍になる。"] },
  { name: "人面犬", aliases: ["人面犬", "じんめんけん", "Jinmenken"], epithet: "人面の野犬", classId: "monster", elementId: "normal", subElementId: "horror", hp: 160, atk: 29, spd: 26, form: "beast", species: "udjinmen", s1: ["人面の咆哮", 230, "normal"], d1: "人面の咆哮で敵1体を怯えさせる。中確率で恐怖状態にする。", s2: ["野犬の牙", 190, "normal"], d2: "野犬の牙で敵1体を噛み、与えたダメージの半分を吸収する。", ab: ["群れの絆", "味方全員が立っている間、群れの絆でこうげきが1.2倍になる。"] },
  { name: "赤い女", aliases: ["赤い女", "あかいおんな", "Akai Onna"], epithet: "赤い服の女", classId: "monster", elementId: "horror", subElementId: "flame", hp: 150, atk: 31, spd: 24, form: "ghost", species: "udakaionna", s1: ["赤い呪縛", 235, "flame"], d1: "赤い呪縛が敵1体を遠距離から縛る。中確率でやけど状態にする。", s2: ["血の霧", 100, "horror"], d2: "血の霧で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["赤の怨念", "HPが1/3以下になると、赤の怨念でこうげきが1.5倍になる。"] },
  { name: "トイレの花子さん", aliases: ["トイレの花子さん", "はなこさん"], epithet: "三番目の個室の少女", classId: "monster", elementId: "horror", subElementId: "water", hp: 142, atk: 25, spd: 26, form: "humanoid", species: "udhanako", s1: ["個室のノック", 215, "horror"], d1: "個室のノックの音が敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["花子の優しさ", 155, "light"], d2: "花子の優しさで味方1人のHPを回復する。", ab: ["個室の結界", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "異界エレベーター", aliases: ["異界エレベーター", "いかいえれべーたー", "異世界エレベーター"], epithet: "異世界へ運ぶ昇降機", classId: "monster", elementId: "dark", subElementId: "metal", hp: 170, atk: 30, spd: 17, form: "golem", species: "udelevator", s1: ["異界の扉", 240, "dark"], d1: "異界の扉が敵1体を遠距離から飲み込む。中確率で混乱状態にする。", s2: ["昇降の圧殺", 195, "metal"], d2: "昇降機の圧力で敵1体を押し潰す。", ab: ["鋼鉄の体躯", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "ドッペルゲンガー", aliases: ["ドッペルゲンガー", "Doppelganger"], epithet: "もう一人の自分", classId: "monster", elementId: "faker", subElementId: "dark", hp: 156, atk: 32, spd: 29, form: "humanoid", species: "uddoppel", s1: ["模倣の一撃", 245, "faker"], d1: "相手の動きを完璧に模倣した一撃で敵1体を打つ。", s2: ["影の吸収", 190, "dark"], d2: "影から敵1体を遠距離から蝕み、与えたダメージの半分を吸収する。", ab: ["最後の一人", "最後の1人になると、もう一人の自分が表に出てこうげきが1.5倍になる。"] }
];
export var UD_SPLR_NAMES = new Set(["止木廻", "八尺様"]);
export function generateUDCard(name) {
  const def = UD_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return UD_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of UD_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var EX_DEFS = [
  { name: "歩く男", aliases: ["歩く男", "あるくおとこ", "8番出口の主人公", "主人公（8番出口）", "The Walker"], epithet: "異変を探す歩行者", classId: "hero", elementId: "normal", subElementId: "brave", hp: 170, atk: 30, spd: 31, form: "humanoid", species: "exwalker", s1: ["異変の見極め", 245, "normal"], d1: "異変を見極める観察眼で敵1体の隙を突く。中確率で自分のすばやさが1段階上がる。", s2: ["一息の回復", 160, "light"], d2: "通路のベンチで一息つき、味方1人のHPを回復する。", ab: ["引き返す勇気", "異変を見つけたら引き返す。その判断でぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "すれ違うおじさん", aliases: ["すれ違うおじさん", "すれちがうおじさん", "通路のおじさん", "The Passing Man"], epithet: "無言ですれ違う男", classId: "trainer", elementId: "normal", subElementId: "horror", hp: 178, atk: 29, spd: 23, form: "humanoid", species: "exojisan", s1: ["おじさんの体当たり", 235, "normal"], d1: "無言のまま敵1体に体当たりする。", s2: ["すれ違いの凝視", 150, "horror"], d2: "すれ違いざまの凝視で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["すれ違いの反撃", "近距離攻撃を受けて生き残ると、反撃で相手に最大HPの1/8のダメージを与える。"] },
  { name: "振り返るおじさん", aliases: ["振り返るおじさん", "ふりかえるおじさん", "追ってくるおじさん"], epithet: "振り返って追ってくる男", classId: "monster", elementId: "horror", subElementId: "normal", hp: 172, atk: 33, spd: 27, form: "humanoid", species: "exturnojisan", s1: ["振り返りの一撃", 255, "horror"], d1: "不意に振り返り、敵1体に一撃を放つ。", s2: ["猛ダッシュの追走", 150, "horror"], d2: "猛ダッシュで敵1体を遠距離から追い詰める。中確率で恐怖状態にする。", ab: ["追いかける影", "最後の1人になると、追いかける影の執念でこうげきが1.5倍になる。"] },
  { name: "8番出口", aliases: ["8番出口", "はちばんでぐち", "Exit 8", "出口8番"], epithet: "辿り着けない出口", classId: "monster", elementId: "light", subElementId: "metal", hp: 215, atk: 36, spd: 20, form: "golem", species: "exexit8", s1: ["出口の光", 280, "light"], d1: "出口の標識の光で敵1体を遠距離から照らし撃つ。", s2: ["出口の蘇生", 0, "light"], d2: "出口の光が倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["終わらない通路", "ターン終了時に、終わらない通路の力で最大HPの10%を回復する。"] },
  { name: "地下通路", aliases: ["地下通路", "ちかつうろ", "無限通路", "The Underground Passage"], epithet: "ループする地下道", classId: "monster", elementId: "earth", subElementId: "dark", hp: 198, atk: 28, spd: 15, form: "golem", species: "extunnel", s1: ["通路の圧迫", 245, "earth"], d1: "狭まる通路の圧迫で敵1体を押し潰す。", s2: ["ループの波動", 105, "earth"], d2: "ループする空間の波動で敵全体を遠距離から攻撃する。", ab: ["ループする空間", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "笑うポスター", aliases: ["笑うポスター", "わらうぽすたー", "ポスターの女"], epithet: "微笑みが変わる広告", classId: "monster", elementId: "horror", subElementId: "faker", hp: 150, atk: 31, spd: 26, form: "ghost", species: "exposter", s1: ["ポスターの微笑み", 235, "horror"], d1: "変わりゆく微笑みで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["笑いの拡散", 100, "horror"], d2: "広がる笑い声で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["剥がれない笑顔", "一度だけ、HPが0になるダメージを受けても剥がれない笑顔でHP半分で復活する。"] },
  { name: "増えるつり革", aliases: ["増えるつり革", "ふえるつりかわ", "つり革"], epithet: "数が増えるつり革", classId: "monster", elementId: "metal", subElementId: "wind", hp: 162, atk: 28, spd: 24, form: "golem", species: "exstraps", s1: ["つり革の束縛", 240, "metal"], d1: "無数のつり革で敵1体を縛り上げる。中確率で麻痺状態にする。", s2: ["つり革の雨", 100, "metal"], d2: "降り注ぐつり革で敵全体を攻撃する。", ab: ["増殖する革", "HPが半分以下になると、増殖する革の重みでこうげきが1.3倍になる。"] },
  { name: "赤い蛍光灯", aliases: ["赤い蛍光灯", "あかいけいこうとう", "赤い光"], epithet: "赤く点滅する灯り", classId: "monster", elementId: "thunder", subElementId: "horror", hp: 155, atk: 32, spd: 26, form: "ghost", species: "exredlight", s1: ["赤光の点滅", 245, "thunder"], d1: "赤い点滅の光で敵1体を遠距離から撃つ。中確率で麻痺状態にする。", s2: ["赤い閃光", 105, "thunder"], d2: "赤い閃光で敵全体を遠距離から照らし攻撃する。", ab: ["点滅する恐怖", "HPが半分以下になると、点滅する恐怖で、すばやさが1.5倍になる。"] },
  { name: "現れるドア", aliases: ["現れるドア", "あらわれるどあ", "通路のドア"], epithet: "壁に現れる扉", classId: "monster", elementId: "dark", subElementId: "metal", hp: 182, atk: 30, spd: 17, form: "golem", species: "exdoor", s1: ["ドアの圧殺", 250, "dark"], d1: "現れたドアが敵1体を挟み潰す。", s2: ["開かずの扉", 150, "dark"], d2: "開かない扉の向こうの気配で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["開かずの守り", "HPが半分以下になると、開かずの守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "天井の顔", aliases: ["天井の顔", "てんじょうのかお", "通気口の顔"], epithet: "天井から覗く顔", classId: "monster", elementId: "horror", subElementId: "dark", hp: 168, atk: 34, spd: 21, form: "ghost", species: "exceilingface", s1: ["天井からの凝視", 270, "horror"], d1: "天井から覗く顔の凝視が敵1体を遠距離から蝕む。中確率で恐怖状態にする。クールタイム2ターン。", s2: ["顔の落下", 200, "horror"], d2: "天井から落ちてくる顔で敵1体を押し潰す。", ab: ["見下ろす恐怖", "HPが半分以下になると、見下ろす恐怖でこうげきが1.3倍になる。"] },
  { name: "床の顔", aliases: ["床の顔", "ゆかのかお", "タイルの顔"], epithet: "タイルに浮かぶ顔", classId: "monster", elementId: "horror", subElementId: "earth", hp: 170, atk: 30, spd: 19, form: "ghost", species: "exfloorface", s1: ["床からの手", 240, "horror"], d1: "床の顔から伸びる手が敵1体の足を掴む。", s2: ["タイルの波動", 100, "horror"], d2: "タイルの顔の波動で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["這い寄る顔", "ターン終了時に、這い寄る顔の力で最大HPの10%を回復する。"] },
  { name: "流れる赤い水", aliases: ["流れる赤い水", "ながれるあかいみず", "赤い水", "赤い液体"], epithet: "通路を流れる赤い水", classId: "monster", elementId: "water", subElementId: "horror", hp: 158, atk: 31, spd: 28, form: "serpent", species: "exredwater", s1: ["赤水の奔流", 250, "water"], d1: "赤い水の奔流で敵1体を遠距離から押し流す。中確率でやけど状態にする。", s2: ["赤い浸水", 105, "water"], d2: "赤い浸水で敵全体を遠距離から包む。", ab: ["尽きない源泉", "ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "変わる看板", aliases: ["変わる看板", "かわるかんばん", "禁煙の看板"], epithet: "文字が変わる案内板", classId: "monster", elementId: "faker", subElementId: "normal", hp: 152, atk: 27, spd: 24, form: "golem", species: "exsign", s1: ["看板の落下", 240, "normal"], d1: "落下する看板で敵1体を叩き潰す。", s2: ["文字の反転", 150, "faker"], d2: "反転する文字で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["反転する文字", "味方全員が立っている間、反転する文字の力でこうげきが1.2倍になる。"] },
  { name: "通気口の目", aliases: ["通気口の目", "つうきこうのめ", "ダクトの目"], epithet: "通気口から覗く目", classId: "monster", elementId: "horror", subElementId: "wind", hp: 146, atk: 29, spd: 29, form: "ghost", species: "exvent", s1: ["通気口の視線", 230, "horror"], d1: "通気口から覗く目の視線で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["風穴の悲鳴", 100, "wind"], d2: "通気口の悲鳴で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["覗き続ける目", "HPが半分以下になると、覗き続ける目で、すばやさが1.5倍になる。"] },
  { name: "監視カメラ", aliases: ["監視カメラ", "かんしかめら", "防犯カメラ"], epithet: "全てを見張る目", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 164, atk: 28, spd: 22, form: "robot", species: "excamera", s1: ["カメラの閃光", 240, "thunder"], d1: "監視カメラの閃光で敵1体を遠距離から撃つ。中確率で麻痺状態にする。", s2: ["監視の電波", 150, "metal"], d2: "監視の電波で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["常時監視", "全てを見張る目で、状態異常を受けない。"] },
  { name: "モザイクの顔", aliases: ["モザイクの顔", "もざいくのかお", "モザイクタイル"], epithet: "崩れるモザイクの顔", classId: "monster", elementId: "horror", subElementId: "faker", hp: 166, atk: 32, spd: 23, form: "ghost", species: "exmosaic", s1: ["モザイクの崩壊", 255, "horror"], d1: "崩壊するモザイクの破片で敵1体を切り刻む。中確率で混乱状態にする。", s2: ["顔の吸収", 190, "horror"], d2: "崩れた顔が敵1体を遠距離から蝕み、与えたダメージの半分を吸収する。", ab: ["崩れる輪郭", "HPが1/3以下になると、崩れる輪郭の怒りでこうげきが1.5倍になる。"] }
];
export var EX_SPLR_NAMES = new Set(["8番出口"]);
export function generateEXCard(name) {
  const def = EX_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return EX_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of EX_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MN_DEFS = [
  { name: "天野雪輝", aliases: ["天野雪輝", "あまのゆきてる", "雪輝", "ゆっきー", "Yukiteru Amano", "1st"], epithet: "無差別日記の持ち主", classId: "hero", elementId: "normal", subElementId: "brave", hp: 152, atk: 27, spd: 31, form: "humanoid", species: "mnyukiteru", s1: ["ダーツ投げ", 230, "normal"], d1: "未来日記で見た未来の通りに、敵1体へダーツを投げる。", s2: ["日記の先読み", 150, "normal"], d2: "日記で未来を先読みし、敵1体を遠距離から惑わす。中確率で自分のすばやさが1段階上がる。", ab: ["死相の回避", "HPが半分以下になると、死相を回避する動きで、すばやさが1.5倍になる。"] },
  { name: "我妻由乃", aliases: ["我妻由乃", "がさいゆの", "由乃", "Yuno Gasai", "2nd"], epithet: "雪輝日記の持ち主", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 168, atk: 34, spd: 33, form: "humanoid", species: "mnyuno", s1: ["斧の乱舞", 260, "dark"], d1: "愛用の斧で敵1体を滅多切りにする。", s2: ["雪輝への執着", 190, "lovely"], d2: "雪輝への執着が敵1体を遠距離から蝕み、与えたダメージの半分を吸収する。", ab: ["愛の狂気", "HPが1/3以下になると、愛の狂気でこうげきが1.5倍になる。"] },
  { name: "火山高夫", aliases: ["火山高夫", "ひやまたかお", "高夫", "Takao Hiyama", "3rd"], epithet: "殺人日記の持ち主", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 182, atk: 33, spd: 24, form: "humanoid", species: "mntakao", s1: ["殺戮のナイフ", 255, "dark"], d1: "殺人日記の予告通りに、敵1体をナイフで斬る。", s2: ["血の追跡", 150, "horror"], d2: "血の匂いで敵1体を遠距離から追い詰める。中確率で恐怖状態にする。", ab: ["殺意の昂り", "HPが半分以下になると、殺意の昂りでこうげきが1.3倍になる。"] },
  { name: "来須圭悟", aliases: ["来須圭悟", "くるすけいご", "圭悟", "Keigo Kurusu", "4th"], epithet: "捜査日記の持ち主", classId: "knight", elementId: "battle", subElementId: "normal", hp: 178, atk: 31, spd: 26, form: "humanoid", species: "mnkeigo", s1: ["拳銃の狙撃", 245, "battle"], d1: "捜査日記の情報通りに、敵1体を遠距離から狙撃する。", s2: ["捜査の包囲網", 105, "battle"], d2: "警察の包囲網で敵全体を遠距離から追い詰める。中確率で恐怖状態にする。", ab: ["警察の威信", "警察の威信で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "豊穣礼佑", aliases: ["豊穣礼佑", "ほうじょうれいすけ", "礼佑", "Reisuke Houjou", "5th"], epithet: "はいぱーびじょんの描き手", classId: "mage", elementId: "horror", subElementId: "wind", hp: 138, atk: 26, spd: 29, form: "humanoid", species: "mnreisuke", s1: ["毒のクレヨン", 235, "horror"], d1: "毒を塗ったクレヨンで敵1体を突く。中確率で毒状態にする。", s2: ["お絵かき爆弾", 150, "flame"], d2: "絵日記に描いた爆弾で敵1体を遠距離から爆破する。中確率でやけど状態にする。", ab: ["逃げ足の天才", "HPが半分以下になると、逃げ足の天才ぶりで、すばやさが1.5倍になる。"] },
  { name: "春日野椿", aliases: ["春日野椿", "かすがのつばき", "椿", "Tsubaki Kasugano", "6th"], epithet: "千里眼日記の巫女", classId: "priest", elementId: "faker", subElementId: "light", hp: 148, atk: 28, spd: 22, form: "humanoid", species: "mntsubaki", s1: ["千里眼の呪縛", 240, "faker"], d1: "千里眼の呪縛で敵1体を遠距離から縛る。中確率で混乱状態にする。", s2: ["御神体の回復", 165, "light"], d2: "御神体の力で味方1人のHPを回復する。", ab: ["信者たちの加護", "味方全員が立っている間、信者たちの加護でこうげきが1.2倍になる。"] },
  { name: "戦場マルコ", aliases: ["戦場マルコ", "いくさばまるこ", "マルコ", "Marco Ikusaba", "7th"], epithet: "喧嘩日記の喧嘩屋", classId: "hero", elementId: "battle", subElementId: "brave", hp: 192, atk: 35, spd: 27, form: "humanoid", species: "mnmarco", s1: ["喧嘩キック", 265, "battle"], d1: "喧嘩日記で読んだ動きで、敵1体に渾身のキックを叩き込む。", s2: ["男気の挑発", 150, "battle"], d2: "男気の挑発で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["喧嘩屋の意地", "最後の1人になると、喧嘩屋の意地でこうげきが1.5倍になる。"] },
  { name: "美神愛", aliases: ["美神愛", "みかみあい", "愛（未来日記）", "Ai Mikami"], epithet: "喧嘩日記の相方", classId: "assassin", elementId: "lovely", subElementId: "battle", hp: 158, atk: 30, spd: 32, form: "humanoid", species: "mnai", s1: ["投げナイフ", 240, "lovely"], d1: "紙の札と共に、敵1体へナイフを遠距離から投げる。", s2: ["愛の回復", 160, "light"], d2: "相方への想いで味方1人のHPを回復する。", ab: ["相方への想い", "ターン終了時に、相方への想いで最大HPの10%を回復する。"] },
  { name: "上下かまど", aliases: ["上下かまど", "うえしたかまど", "かまど", "Kamado Ueshita", "8th"], epithet: "増殖日記の母", classId: "priest", elementId: "normal", subElementId: "lovely", hp: 172, atk: 25, spd: 20, form: "humanoid", species: "mnkamado", s1: ["増殖の号令", 230, "normal"], d1: "増殖日記で繋がる子供たちと共に、敵1体を攻める。", s2: ["みんなの回復歌", 150, "light"], d2: "孤児院のみんなの歌声で味方全員のHPを回復する。", ab: ["孤児院の母", "HPが半分以下になると、孤児院の母の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "雨宮みねね", aliases: ["雨宮みねね", "うりゅうみねね", "みねね", "Minene Uryu", "9th"], epithet: "逃亡日記の爆弾魔", classId: "assassin", elementId: "flame", subElementId: "dark", hp: 164, atk: 32, spd: 34, form: "humanoid", species: "mnminene", s1: ["爆弾の投擲", 255, "flame"], d1: "仕掛けた爆弾で敵1体を遠距離から爆破する。中確率でやけど状態にする。", s2: ["逃亡の煙幕", 105, "wind"], d2: "逃亡の煙幕で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["逃亡者の勘", "HPが半分以下になると、逃亡者の勘で、すばやさが1.5倍になる。"] },
  { name: "月島狩人", aliases: ["月島狩人", "つきしまかりと", "狩人（未来日記）", "Karito Tsukishima", "10th"], epithet: "飼育日記の飼い主", classId: "trainer", elementId: "earth", subElementId: "dark", hp: 176, atk: 29, spd: 23, form: "humanoid", species: "mnkarito", s1: ["猟犬の牙", 245, "battle"], d1: "飼い犬の牙で敵1体を噛み裂き、与えたダメージの半分を吸収する。", s2: ["飼育の鞭打ち", 150, "dark"], d2: "飼育の鞭で敵1体を遠距離から打つ。中確率で恐怖状態にする。", ab: ["犬たちの絆", "HPが半分以下になると、犬たちの絆でこうげきが1.3倍になる。"] },
  { name: "ジョン・バックス", aliases: ["ジョン・バックス", "ジョンバックス", "John Balks", "11th", "桜見市長"], epithet: "桜見市の市長", classId: "trainer", elementId: "faker", subElementId: "dark", hp: 188, atk: 33, spd: 21, form: "humanoid", species: "mnjohn", s1: ["ウォッチャーの眼光", 260, "faker"], d1: "全所有者を監視する眼光で敵1体を遠距離から射抜く。", s2: ["未来改変の蘇生", 0, "light"], d2: "未来を改変し、倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["市長の野望", "HPが1/3以下になると、市長の野望でこうげきが1.5倍になる。"] },
  { name: "平坂黄泉", aliases: ["平坂黄泉", "ひらさかよもつ", "黄泉", "Yomotsu Hirasaka", "12th"], epithet: "正義日記の盲目の剣士", classId: "knight", elementId: "brave", subElementId: "horror", hp: 180, atk: 32, spd: 25, form: "humanoid", species: "mnyomotsu", s1: ["正義の杖", 250, "brave"], d1: "正義の杖で敵1体を打ち据える。", s2: ["正義の宣告", 150, "light"], d2: "正義の宣告で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["盲目の正義", "目が見えない代わりに研ぎ澄まされた正義の心で、状態異常を受けない。"] },
  { name: "秋瀬或", aliases: ["秋瀬或", "あきせある", "或", "Aru Akise"], epithet: "天才探偵", classId: "ranger", elementId: "normal", subElementId: "faker", hp: 156, atk: 29, spd: 30, form: "humanoid", species: "mnakise", s1: ["探偵の推理", 240, "normal"], d1: "探偵の推理で敵1体の隙を遠距離から突く。中確率で混乱状態にする。", s2: ["真実の摘発", 150, "faker"], d2: "隠された真実を摘発し、敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["探偵の洞察", "探偵の洞察で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "デウス・エクス・マキナ", aliases: ["デウス・エクス・マキナ", "デウス", "Deus Ex Machina", "時空王"], epithet: "時空王", classId: "mage", elementId: "light", subElementId: "dark", hp: 228, atk: 38, spd: 26, form: "golem", species: "mndeus", s1: ["時空の裁き", 285, "light"], d1: "時空王の裁きで敵1体を遠距離から断罪する。クールタイム2ターン。", s2: ["因果の波動", 105, "dark"], d2: "因果律の波動で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["時空の再生", "ターン終了時に、時空の再生で最大HPの10%を回復する。"] },
  { name: "ムルムル", aliases: ["ムルムル", "むるむる", "Murumuru", "Muru Muru"], epithet: "デウスの従者", classId: "monster", elementId: "horror", subElementId: "faker", hp: 144, atk: 28, spd: 29, form: "ghost", species: "mnmurumuru", s1: ["従者の一撃", 235, "horror"], d1: "神の従者の力で敵1体を打つ。", s2: ["神の悪戯", 150, "faker"], d2: "神の悪戯で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["未来の書き換え", "一度だけ、HPが0になるダメージを受けても未来を書き換えてHP半分で復活する。"] }
];
export var MN_SPLR_NAMES = new Set(["デウス・エクス・マキナ"]);
export function generateMNCard(name) {
  const def = MN_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return MN_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of MN_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var TN_DEFS = [
  { name: "リグルド", aliases: ["リグルド", "りぐるど", "Rigurd"], epithet: "村を治める長", classId: "trainer", elementId: "earth", subElementId: "normal", hp: 176, atk: 26, spd: 21, form: "humanoid", species: "tnrigurd", s1: ["治世の鉄拳", 235, "earth"], d1: "村を治める長の鉄拳で敵1体を殴りつける。", s2: ["村の回復薬", 160, "light"], d2: "村の回復薬で味方1人のHPを回復する。", ab: ["村の絆", "味方全員が立っている間、村の絆でこうげきが1.2倍になる。"] },
  { name: "ガビル", aliases: ["ガビル", "がびる", "Gabiru"], epithet: "蜥蜴人の若頭", classId: "swordsman", elementId: "water", subElementId: "wind", hp: 168, atk: 31, spd: 29, form: "humanoid", species: "tngabiru", s1: ["渦槍・水流破", 250, "water"], d1: "渦巻く水流をまとった槍で敵1体を遠距離から突く。", s2: ["調子乗りの一撃", 170, "battle"], d2: "調子に乗った一撃で敵1体を斬る。中確率で自分のこうげきが1段階上がる。", ab: ["若頭の威厳", "HPが半分以下になると、若頭の意地でこうげきが1.3倍になる。"] },
  { name: "ゲルド", aliases: ["ゲルド", "げるど", "Gerudo"], epithet: "盾のオーク", classId: "knight", elementId: "earth", subElementId: "battle", hp: 196, atk: 30, spd: 18, form: "humanoid", species: "tngerudo", s1: ["盾の猛攻", 240, "earth"], d1: "巨大な盾ごと体当たりし、敵1体を押し潰す。", s2: ["猪突の突進", 105, "earth"], d2: "猪突猛進の突進で敵全体に体当たりする。", ab: ["鉄壁の反撃", "近距離攻撃を受けて生き残ると、鉄壁の反撃で相手の最大HPの1/8のダメージを与える。"] },
  { name: "クロベエ", aliases: ["クロベエ", "くろべえ", "Kurobee"], epithet: "鬼人の刀鍛冶", classId: "trainer", elementId: "flame", subElementId: "metal", hp: 158, atk: 28, spd: 22, form: "humanoid", species: "tnkurobee", s1: ["炎の鍛錬槌", 240, "flame"], d1: "炎をまとった鍛錬槌で敵1体を打ち据える。中確率でやけど状態にする。", s2: ["熱風の鍛錬", 105, "flame"], d2: "鍛冶場の熱風を敵全体に浴びせる。中確率でやけど状態にする。", ab: ["鍛冶師の誇り", "鍛冶師の誇りで、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "カイジン", aliases: ["カイジン", "かいじん", "Kaijin"], epithet: "ドワーフの名工", classId: "trainer", elementId: "earth", subElementId: "metal", hp: 166, atk: 27, spd: 20, form: "humanoid", species: "tnkaijin", s1: ["名工の槌", 245, "earth"], d1: "名工の槌で敵1体を渾身の力で打つ。", s2: ["工房の回復薬", 160, "light"], d2: "工房の回復薬で味方1人のHPを回復する。", ab: ["職人の意地", "HPが半分以下になると、職人の意地でこうげきが1.3倍になる。"] },
  { name: "ソーカ", aliases: ["ソーカ", "そうか", "Soka"], epithet: "隠密の隊長", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 148, atk: 29, spd: 34, form: "humanoid", species: "tnsoka", s1: ["隠形の短刀", 245, "wind"], d1: "姿を消して近づき、短刀で敵1体を斬る。", s2: ["影縫いの糸", 150, "dark"], d2: "影縫いの糸で敵1体を遠距離から縫い止める。中確率で麻痺状態にする。", ab: ["疾風の隠密", "HPが半分以下になると、疾風の隠密で、すばやさが1.5倍になる。"] },
  { name: "ディアブロ", aliases: ["ディアブロ", "でぃあぶろ", "Diablo"], epithet: "黒の原初", classId: "mage", elementId: "dark", subElementId: "faker", hp: 196, atk: 36, spd: 30, form: "humanoid", species: "tndiablo", s1: ["終末の黒炎", 275, "dark"], d1: "終末を告げる黒炎で敵1体を遠距離から焼き尽くす。", s2: ["悪魔の吸収", 170, "dark"], d2: "悪魔の力で敵1体を遠距離から蝕み、与えたダメージの半分を吸収する。", ab: ["原初の威圧", "原初の威圧で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "シズエ・イザワ", aliases: ["シズエ・イザワ", "井沢静江", "いざわしずえ", "Shizue Izawa"], epithet: "爆炎の支配者", classId: "mage", elementId: "flame", subElementId: "light", hp: 170, atk: 32, spd: 27, form: "humanoid", species: "tnshizue", s1: ["爆炎の剣", 260, "flame"], d1: "爆炎をまとった剣で敵1体を斬る。中確率でやけど状態にする。", s2: ["仮面の炎弾", 150, "flame"], d2: "仮面の力で炎弾を放ち、敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["炎の加護", "ターン終了時に、炎の加護で最大HPの10%を回復する。"] },
  { name: "ヒナタ・サカグチ", aliases: ["ヒナタ・サカグチ", "さかぐちひなた", "Hinata Sakaguchi"], epithet: "聖人の剣", classId: "knight", elementId: "light", subElementId: "battle", hp: 182, atk: 34, spd: 31, form: "humanoid", species: "tnhinata", s1: ["聖霊の剣", 265, "light"], d1: "聖霊を宿した剣で敵1体を斬り裂く。", s2: ["崩壊の光弾", 150, "light"], d2: "崩壊の光弾で敵1体を遠距離から撃つ。中確率で混乱状態にする。", ab: ["聖人の威厳", "聖人の威厳で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "ラミリス", aliases: ["ラミリス", "らみりす", "Ramiris"], epithet: "迷宮の妖精女王", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 142, atk: 28, spd: 28, form: "humanoid", species: "tnramiris", s1: ["迷宮の悪戯", 235, "lovely"], d1: "迷宮の悪戯で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["妖精の回復歌", 150, "light"], d2: "妖精の歌声で味方全員のHPを回復する。", ab: ["迷宮の主", "一度だけ、HPが0になるダメージを受けても迷宮の力でHP半分で復活する。"] },
  { name: "ギィ・クリムゾン", aliases: ["ギィ・クリムゾン", "ギィ", "ぎぃ", "Guy Crimson"], epithet: "原初の赤", classId: "mage", elementId: "dark", subElementId: "flame", hp: 238, atk: 38, spd: 32, form: "humanoid", species: "tnguy", s1: ["原初の劫火", 290, "flame"], d1: "原初の劫火で敵1体を遠距離から焼き尽くす。クールタイム2ターン。", s2: ["冥府の炎弾", 105, "flame"], d2: "冥府の炎弾で敵全体を遠距離から焼く。中確率でやけど状態にする。", ab: ["紅の覇気", "HPが1/3以下になると、紅の覇気でこうげきが1.5倍になる。"] },
  { name: "レオン・クロムウェル", aliases: ["レオン・クロムウェル", "Leon Cromwell"], epithet: "白金の魔王", classId: "knight", elementId: "metal", subElementId: "light", hp: 188, atk: 33, spd: 28, form: "humanoid", species: "tnleon", s1: ["白金の剣", 260, "metal"], d1: "白金の剣で敵1体を斬り裂く。", s2: ["光子の斬撃", 150, "light"], d2: "光子の斬撃で敵1体を遠距離から斬る。中確率で麻痺状態にする。", ab: ["白金の守り", "HPが半分以下になると、白金の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ダグリュール", aliases: ["ダグリュール", "だぐりゅーる", "Dagruel"], epithet: "大地の巨人", classId: "monster", elementId: "earth", subElementId: "battle", hp: 210, atk: 35, spd: 19, form: "golem", species: "tndagruel", s1: ["巨人の拳", 270, "earth"], d1: "巨人の拳で敵1体を叩き潰す。", s2: ["大地の震撃", 105, "earth"], d2: "大地を揺るがす震撃で敵全体を揺さぶる。中確率で麻痺状態にする。", ab: ["大地の体躯", "大地の体躯で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "ヴェルザード", aliases: ["ヴェルザード", "べるざーど", "Velzard"], epithet: "白氷竜", classId: "monster", elementId: "ice", subElementId: "dragon", hp: 232, atk: 37, spd: 29, form: "dragon", species: "tnvelzard", s1: ["白氷の吐息", 280, "ice"], d1: "白氷の吐息で敵1体を遠距離から凍てつかせる。中確率で凍結状態にする。", s2: ["絶対零度の嵐", 105, "ice"], d2: "絶対零度の嵐で敵全体を遠距離から凍らせる。中確率で凍結状態にする。", ab: ["氷結の加護", "氷結の加護で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "ヴェルグリンド", aliases: ["ヴェルグリンド", "べるぐりんど", "Velgrynd"], epithet: "灼熱竜", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 205, atk: 36, spd: 30, form: "dragon", species: "tnvelgrynd", s1: ["灼熱の吐息", 275, "flame"], d1: "灼熱の吐息で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["紅蓮の翼撃", 240, "dragon"], d2: "紅蓮の翼で敵1体を薙ぎ払う。", ab: ["灼熱の闘志", "HPが半分以下になると、灼熱の闘志でこうげきが1.3倍になる。"] },
  { name: "ルミナス・バレンタイン", aliases: ["ルミナス・バレンタイン", "るみなす", "Luminous Valentine"], epithet: "夜薔薇の魔王", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 178, atk: 33, spd: 26, form: "humanoid", species: "tnluminous", s1: ["薔薇の棘鞭", 250, "dark"], d1: "夜薔薇の棘鞭で敵1体を打ち据える。", s2: ["血の吸収", 170, "dark"], d2: "敵1体の血を遠距離から吸い、与えたダメージの半分を吸収する。", ab: ["夜の女王", "HPが半分以下になると、夜の女王の脚さばきで、すばやさが1.5倍になる。"] },
  { name: "ユウキ・カグラザカ", aliases: ["ユウキ・カグラザカ", "かぐらざかゆうき", "Yuuki Kagurazaka"], epithet: "自由組合の総帥", classId: "mage", elementId: "faker", subElementId: "dark", hp: 172, atk: 31, spd: 29, form: "humanoid", species: "tnyuuki", s1: ["策略の短剣", 245, "faker"], d1: "策略めぐらせた短剣で敵1体の隙を突く。", s2: ["混沌の策謀", 150, "faker"], d2: "混沌の策謀で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["策士の読み", "策士の読みで、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "クレイマン", aliases: ["クレイマン", "くれいまん", "Clayman"], epithet: "人形傀儡師", classId: "mage", elementId: "horror", subElementId: "faker", hp: 160, atk: 29, spd: 24, form: "humanoid", species: "tnclayman", s1: ["傀儡の糸", 240, "horror"], d1: "傀儡の糸で敵1体を遠距離から操り締め上げる。中確率で混乱状態にする。", s2: ["人形劇の幕開け", 105, "horror"], d2: "人形劇の幕開けで敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["傀儡の守り", "HPが半分以下になると、傀儡の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "カリオン", aliases: ["カリオン", "かりおん", "Carrion"], epithet: "獣王", classId: "monster", elementId: "battle", subElementId: "earth", hp: 190, atk: 34, spd: 27, form: "beast", species: "tncarrion", s1: ["獣王の咆哮弾", 255, "battle"], d1: "獣王の咆哮弾で敵1体を遠距離から吹き飛ばす。", s2: ["百獣の爪", 240, "battle"], d2: "百獣の王の爪で敵1体を引き裂く。", ab: ["獣王の意地", "HPが半分以下になると、獣王の意地でこうげきが1.3倍になる。"] },
  { name: "フレイ", aliases: ["フレイ", "ふれい", "Frey"], epithet: "天空女王", classId: "monster", elementId: "wind", subElementId: "light", hp: 166, atk: 30, spd: 33, form: "bird", species: "tnfrey", s1: ["天空の羽撃", 250, "wind"], d1: "天空から急降下し、翼で敵1体を打つ。", s2: ["疾風の羽根", 150, "wind"], d2: "疾風の羽根を敵1体へ遠距離から放つ。中確率で幻状態にする。", ab: ["天空の疾風", "HPが半分以下になると、天空の疾風で、すばやさが1.5倍になる。"] },
  { name: "トレイニー", aliases: ["トレイニー", "とれいにー", "Treyni"], epithet: "森の管理者", classId: "priest", elementId: "wind", subElementId: "lovely", hp: 156, atk: 27, spd: 25, form: "humanoid", species: "tntreyni", s1: ["森の精霊撃", 240, "wind"], d1: "森の精霊の力で敵1体を遠距離から打つ。", s2: ["森の回復", 165, "light"], d2: "森の恵みで味方1人のHPを回復する。", ab: ["森の再生", "ターン終了時に、森の再生で最大HPの10%を回復する。"] },
  { name: "ベレッタ", aliases: ["ベレッタ", "べれった", "Beretta"], epithet: "黒の番人", classId: "monster", elementId: "dark", subElementId: "metal", hp: 180, atk: 31, spd: 26, form: "golem", species: "tnberetta", s1: ["黒の鉄拳", 255, "dark"], d1: "黒の鉄拳で敵1体を殴り潰す。", s2: ["黒の衝撃波", 105, "dark"], d2: "黒の衝撃波で敵全体を遠距離から揺さぶる。", ab: ["黒の守り", "黒の守りで、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "アダルマン", aliases: ["アダルマン", "あだるまん", "Adalman"], epithet: "不死の神官", classId: "priest", elementId: "horror", subElementId: "dark", hp: 168, atk: 30, spd: 23, form: "ghost", species: "tnadalman", s1: ["不死の呪詛", 245, "horror"], d1: "不死の呪詛で敵1体を遠距離から蝕む。中確率で毒状態にする。", s2: ["死者の蘇生", 0, "light"], d2: "死者を蘇らせ、倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["不死の執念", "一度だけ、HPが0になるダメージを受けても不死の執念でHP半分で復活する。"] },
  { name: "カバル", aliases: ["カバル", "かばる", "Cabal"], epithet: "盾の冒険者", classId: "knight", elementId: "earth", subElementId: "normal", hp: 174, atk: 28, spd: 22, form: "humanoid", species: "tncabal", s1: ["盾の猛打", 240, "earth"], d1: "盾の猛打で敵1体を殴りつける。", s2: ["冒険者の回復薬", 160, "light"], d2: "冒険者の回復薬で味方1人のHPを回復する。", ab: ["冒険者の絆", "味方全員が立っている間、冒険者の絆でこうげきが1.2倍になる。"] },
  { name: "ギド", aliases: ["ギド", "ぎど", "Gido"], epithet: "盗賊の冒険者", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 150, atk: 28, spd: 32, form: "humanoid", species: "tngido", s1: ["素早い短刀", 240, "battle"], d1: "素早い短刀で敵1体を斬る。", s2: ["煙幕の逃走", 105, "wind"], d2: "煙幕を張って敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["逃げ足の勘", "HPが半分以下になると、逃げ足の勘で、すばやさが1.5倍になる。"] },
  { name: "ミュウラン", aliases: ["ミュウラン", "みゅうらん", "Mjurran"], epithet: "魔女の心臓", classId: "mage", elementId: "horror", subElementId: "dark", hp: 152, atk: 29, spd: 26, form: "humanoid", species: "tnmjurran", s1: ["魔女の呪縛", 245, "horror"], d1: "魔女の呪縛で敵1体を遠距離から縛る。中確率で混乱状態にする。", s2: ["心臓の鼓動", 150, "dark"], d2: "人工心臓の鼓動で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["魔女の再生", "ターン終了時に、魔女の再生で最大HPの10%を回復する。"] }
];
export var TN_SPLR_NAMES = new Set(["ギィ・クリムゾン", "ヴェルザード"]);
export function generateTNCard(name) {
  const def = TN_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return TN_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of TN_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var KJ_DEFS = [
  { name: "伊藤開司", aliases: ["伊藤開司", "いとうかいじ", "カイジ", "Kaiji Ito", "Kaiji"], epithet: "絶望からの逆転者", classId: "hero", elementId: "brave", subElementId: "battle", hp: 172, atk: 32, spd: 28, form: "humanoid", species: "kjkaiji", s1: ["逆転の一手", 260, "brave"], d1: "追い詰められた末にひらめく逆転の一手で、敵1体を打ち破る。", s2: ["圧倒的閃き", 150, "faker"], d2: "圧倒的な閃きで敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["土壇場の閃き", "HPが1/3以下になると、土壇場の閃きでこうげきが1.5倍になる。"] },
  { name: "利根川幸雄", aliases: ["利根川幸雄", "とねがわゆきお", "利根川", "Yukio Tonegawa"], epithet: "帝愛グループの代弁者", classId: "trainer", elementId: "dark", subElementId: "faker", hp: 185, atk: 33, spd: 24, form: "humanoid", species: "kjtonegawa", s1: ["焼き土下座の鉄板", 270, "dark"], d1: "灼けた鉄板への土下座を強いる一撃で敵1体を焼く。中確率でやけど状態にする。", s2: ["甘い言葉の罠", 150, "faker"], d2: "甘い言葉の罠で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["冷徹な采配", "冷徹な采配で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "兵藤和尊", aliases: ["兵藤和尊", "ひょうどうかずたか", "兵藤会長", "Kazutaka Hyodo"], epithet: "帝愛グループ会長", classId: "mage", elementId: "dark", subElementId: "horror", hp: 245, atk: 38, spd: 26, form: "humanoid", species: "kjhyodo", s1: ["帝愛の裁き", 290, "dark"], d1: "帝愛の絶対権力で敵1体を遠距離から断罪する。クールタイム2ターン。", s2: ["金の波動", 105, "dark"], d2: "札束の波動で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["絶対権力", "HPが1/3以下になると、絶対権力の重圧でこうげきが1.5倍になる。"] },
  { name: "兵藤和也", aliases: ["兵藤和也", "ひょうどうかずや", "和也", "Kazuya Hyodo"], epithet: "帝愛の若き後継者", classId: "mage", elementId: "faker", subElementId: "dark", hp: 232, atk: 37, spd: 29, form: "humanoid", species: "kjkazuya", s1: ["ワンポーカーの読み", 280, "faker"], d1: "ワンポーカーの読みで敵1体の心を遠距離から射抜く。", s2: ["救出のゲーム", 0, "light"], d2: "救出のゲームで、倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["帝愛の後継者", "一度だけ、HPが0になるダメージを受けても後継者の執念でHP半分で復活する。"] },
  { name: "遠藤勇次", aliases: ["遠藤勇次", "えんどうゆうじ", "遠藤", "Yuji Endo"], epithet: "遠藤金融の男", classId: "trainer", elementId: "battle", subElementId: "normal", hp: 178, atk: 30, spd: 25, form: "humanoid", species: "kjendo", s1: ["借金取りの鉄拳", 245, "battle"], d1: "借金取りの鉄拳で敵1体を殴りつける。", s2: ["取り立ての脅し", 150, "battle"], d2: "取り立ての脅しで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["取り立て屋の意地", "HPが半分以下になると、取り立て屋の意地でこうげきが1.3倍になる。"] },
  { name: "大槻班長", aliases: ["大槻班長", "おおつきはんちょう", "大槻", "班長（カイジ）", "Otsuki"], epithet: "地下チンチロの班長", classId: "trainer", elementId: "faker", subElementId: "earth", hp: 180, atk: 29, spd: 20, form: "humanoid", species: "kjotsuki", s1: ["イカサマダイス", 250, "faker"], d1: "仕掛けたイカサマダイスで敵1体を翻弄し打ち倒す。", s2: ["チンチロの采配", 105, "faker"], d2: "チンチロの采配で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["地下の支配者", "味方全員が立っている間、地下の支配者の采配でこうげきが1.2倍になる。"] },
  { name: "一条聖也", aliases: ["一条聖也", "いちじょうせいや", "一条", "Seiya Ichijo"], epithet: "沼を守る男", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 176, atk: 34, spd: 30, form: "humanoid", species: "kjichijo", s1: ["出世への執念", 265, "dark"], d1: "出世への執念を込めた一撃で敵1体を斬る。", s2: ["沼の遠隔操作", 150, "metal"], d2: "沼を遠隔操作し、敵1体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["成り上がりの執念", "HPが半分以下になると、成り上がりの執念で、すばやさが1.5倍になる。"] },
  { name: "村岡卓", aliases: ["村岡卓", "むらおかたく", "村岡", "Taku Muraoka"], epithet: "裏社会の雀ゴロ", classId: "mage", elementId: "horror", subElementId: "faker", hp: 168, atk: 31, spd: 23, form: "humanoid", species: "kjmuraoka", s1: ["17歩の罠", 255, "horror"], d1: "17歩に仕掛けた罠で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["麻雀の読み合い", 150, "faker"], d2: "麻雀の読み合いで敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["小悪党の勘", "小悪党の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "黒崎義裕", aliases: ["黒崎義裕", "くろさきよしひろ", "Yoshihiro Kurosaki"], epithet: "帝愛の黒服幹部", classId: "knight", elementId: "normal", subElementId: "battle", hp: 182, atk: 31, spd: 27, form: "humanoid", species: "kjukurosaki", s1: ["懐刀の制圧", 250, "normal"], d1: "会長の懐刀として敵1体を制圧する。", s2: ["帝愛の監視", 150, "normal"], d2: "帝愛の監視の目で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["会長の懐刀", "HPが半分以下になると、懐刀の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "佐原誠", aliases: ["佐原誠", "さはらまこと", "佐原", "Makoto Sahara"], epithet: "カイジの親友", classId: "hero", elementId: "brave", subElementId: "normal", hp: 158, atk: 28, spd: 30, form: "humanoid", species: "kjsahara", s1: ["友情の一撃", 240, "brave"], d1: "友情を込めた一撃で敵1体を殴る。", s2: ["希望の鉄骨渡り", 150, "brave"], d2: "希望を信じて渡る鉄骨の勇気で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["友を想う心", "ターン終了時に、友を想う心で最大HPの10%を回復する。"] },
  { name: "安藤守", aliases: ["安藤守", "あんどうまもる", "安藤", "Mamoru Ando"], epithet: "星を売った男", classId: "trainer", elementId: "normal", subElementId: "faker", hp: 160, atk: 27, spd: 24, form: "humanoid", species: "kjando", s1: ["裏切りの平手", 235, "normal"], d1: "裏切りの平手で敵1体を打ち据える。", s2: ["保身の言い訳", 150, "faker"], d2: "保身の言い訳で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["保身の勘", "HPが半分以下になると、保身の勘で、すばやさが1.5倍になる。"] },
  { name: "古畑健", aliases: ["古畑健", "ふるはたけん", "古畑", "Ken Furuhata"], epithet: "借金の連帯保証人", classId: "trainer", elementId: "earth", subElementId: "normal", hp: 162, atk: 26, spd: 22, form: "humanoid", species: "kjfuruhata", s1: ["連帯保証の重圧", 230, "earth"], d1: "連帯保証の重圧で敵1体を押し潰す。", s2: ["泣き落としの懇願", 150, "faker"], d2: "泣き落としの懇願で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["自堕落な日常", "自堕落な日常の鈍さで、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "三好智広", aliases: ["三好智広", "みよしともひろ", "三好", "Tomohiro Miyoshi"], epithet: "45組の一員", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 156, atk: 29, spd: 32, form: "humanoid", species: "kjmiyoshi", s1: ["45組の連携", 245, "wind"], d1: "45組の連携で敵1体を素早く斬る。", s2: ["すり替えの手際", 150, "wind"], d2: "ペリカすり替えの手際で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["連携の絆", "味方全員が立っている間、連携の絆でこうげきが1.2倍になる。"] },
  { name: "前田（カイジ）", aliases: ["前田（カイジ）", "カイジの前田", "45組の前田", "Maeda (Kaiji)"], epithet: "45組の仲間", classId: "trainer", elementId: "normal", subElementId: "earth", hp: 164, atk: 27, spd: 23, form: "humanoid", species: "kjmaeda", s1: ["45組の体当たり", 240, "normal"], d1: "45組の仲間と共に敵1体へ体当たりする。", s2: ["地下の声援", 160, "light"], d2: "地下の仲間の声援で味方1人のHPを回復する。", ab: ["仲間思い", "ターン終了時に、仲間思いの心で最大HPの10%を回復する。"] },
  { name: "石田光司", aliases: ["石田光司", "いしだこうじ", "石田", "Koji Ishida"], epithet: "家族思いの労働者", classId: "trainer", elementId: "earth", subElementId: "brave", hp: 166, atk: 28, spd: 21, form: "humanoid", species: "kjishida", s1: ["家族への想い", 245, "earth"], d1: "家族への想いを込めた一撃で敵1体を打つ。", s2: ["鉄骨の勇気", 150, "brave"], d2: "鉄骨を渡る勇気で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["家族思いの父", "一度だけ、HPが0になるダメージを受けても家族への想いでHP半分で復活する。"] },
  { name: "坂崎孝太郎", aliases: ["坂崎孝太郎", "さかざきこうたろう", "坂崎", "Kotaro Sakazaki"], epithet: "沼を落とした漢", classId: "hero", elementId: "battle", subElementId: "brave", hp: 184, atk: 33, spd: 26, form: "humanoid", species: "kjsakazaki", s1: ["漢の拳", 260, "battle"], d1: "漢の拳で敵1体を殴り倒す。", s2: ["沼攻略の采配", 150, "battle"], d2: "沼攻略の采配で敵1体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["漢の意地", "HPが半分以下になると、漢の意地でこうげきが1.3倍になる。"] },
  { name: "船井譲次", aliases: ["船井譲次", "ふないじょうじ", "船井", "Joji Funai"], epithet: "Eカードの対戦者", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 154, atk: 28, spd: 28, form: "humanoid", species: "kjfunai", s1: ["Eカードの読み", 250, "faker"], d1: "Eカードの読みで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["星の吸収", 170, "dark"], d2: "星を賭けた駆け引きで敵1体を遠距離から蝕み、与えたダメージの半分を吸収する。", ab: ["駆け引きの勘", "HPが半分以下になると、駆け引きの勘で、すばやさが1.5倍になる。"] },
  { name: "沼川拓也", aliases: ["沼川拓也", "ぬまかわたくや", "沼川", "Takuya Numakawa"], epithet: "地下の労働者", classId: "trainer", elementId: "water", subElementId: "wind", hp: 158, atk: 26, spd: 25, form: "humanoid", species: "kjnumakawa", s1: ["地下の水仕事", 230, "water"], d1: "地下の水仕事で鍛えた腕で敵1体を打つ。", s2: ["監視の眼差し", 150, "wind"], d2: "監視の眼差しで敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["地下の順応", "地下の順応で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "帝愛の黒服", aliases: ["帝愛の黒服", "ていあいのくろふく", "黒服", "帝愛黒服"], epithet: "帝愛の黒服", classId: "knight", elementId: "dark", subElementId: "normal", hp: 170, atk: 29, spd: 26, form: "humanoid", species: "kjkurofuku", s1: ["無言の制圧", 245, "dark"], d1: "無言のまま敵1体を制圧する。", s2: ["集団の威圧", 105, "dark"], d2: "黒服集団の威圧で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["帝愛の忠誠", "帝愛への忠誠で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "沼", aliases: ["沼", "ぬま", "パチンコの沼", "帝愛カジノの沼", "Numa"], epithet: "帝愛カジノの魔物", classId: "monster", elementId: "metal", subElementId: "dark", hp: 200, atk: 30, spd: 12, form: "golem", species: "kjnuma", s1: ["釘の反撃", 255, "metal"], d1: "無数の釘と鉄球で敵1体を押し返す。", s2: ["鉄球の迷宮", 105, "metal"], d2: "鉄球の迷宮で敵全体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["鉄壁の反撃", "近距離攻撃を受けて生き残ると、鉄壁の反撃で相手に最大HPの1/8のダメージを与える。"] },
  { name: "チャン", aliases: ["チャン", "ちゃん", "Chang"], epithet: "24億の脱出者", classId: "hero", elementId: "brave", subElementId: "wind", hp: 160, atk: 29, spd: 29, form: "humanoid", species: "kjchan", s1: ["脱出への一撃", 245, "brave"], d1: "脱出への執念の一撃で敵1体を打つ。", s2: ["連携の奇襲", 150, "wind"], d2: "仲間との連携の奇襲で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["脱出への執念", "HPが半分以下になると、脱出への執念でこうげきが1.3倍になる。"] },
  { name: "マリオ（カイジ）", aliases: ["マリオ（カイジ）", "カイジのマリオ", "Mario (Kaiji)"], epithet: "陽気な脱出者", classId: "hero", elementId: "lovely", subElementId: "brave", hp: 158, atk: 27, spd: 27, form: "humanoid", species: "kjmario", s1: ["陽気な一撃", 235, "lovely"], d1: "陽気な笑顔の一撃で敵1体を殴る。", s2: ["仲間の回復歌", 150, "light"], d2: "陽気な歌声で味方全員のHPを回復する。", ab: ["陽気な心", "ターン終了時に、陽気な心で最大HPの10%を回復する。"] },
  { name: "光山富士夫", aliases: ["光山富士夫", "みつやまふじお", "光山", "Fujio Mitsuyama"], epithet: "和也の側近", classId: "trainer", elementId: "dark", subElementId: "normal", hp: 174, atk: 30, spd: 25, form: "humanoid", species: "kjmitsuyama", s1: ["進行役の制圧", 245, "dark"], d1: "ゲームの進行役として敵1体を制圧する。", s2: ["冷静な監視", 150, "normal"], d2: "冷静な監視の目で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["帝愛の忠誠", "帝愛への忠誠で、ぼうぎょが上がって受けるダメージを15%減らす。"] }
];
export var KJ_SPLR_NAMES = new Set(["兵藤和尊", "兵藤和也"]);
export function generateKJCard(name) {
  const def = KJ_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return KJ_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of KJ_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var GT_DEFS = [
  { name: "坂田銀時", aliases: ["坂田銀時", "さかたぎんとき", "銀時", "銀さん", "Gintoki Sakata", "Gintoki"], epithet: "白夜叉", classId: "hero", elementId: "brave", subElementId: "battle", hp: 190, atk: 34, spd: 29, form: "humanoid", species: "gtgintoki", s1: ["洞爺湖の一閃", 270, "brave"], d1: "洞爺湖の木刀で敵1体を斬る。30%の確率で自分のこうげきが1段階上がる。", s2: ["糖分補給の回復", 160, "light"], d2: "イチゴミルクの糖分で味方1人のHPを回復する。", ab: ["白夜叉の本気", "HPが1/3以下になると、白夜叉の本気でこうげきが1.5倍になる。"] },
  { name: "志村新八", aliases: ["志村新八", "しむらしんぱち", "新八", "Shinpachi Shimura", "Shinpachi"], epithet: "万事屋のツッコミ", classId: "trainer", elementId: "normal", subElementId: "wind", hp: 158, atk: 27, spd: 28, form: "humanoid", species: "gtshinpachi", s1: ["木刀の突き", 235, "normal"], d1: "木刀で敵1体を突く。", s2: ["ツッコミの連打", 150, "wind"], d2: "鋭いツッコミで敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["影の薄さ", "影の薄さで攻撃がかすり、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "神楽（銀魂）", aliases: ["神楽（銀魂）", "銀魂の神楽", "かぐら（銀魂）", "Kagura (Gintama)"], epithet: "夜兎の少女", classId: "hero", elementId: "battle", subElementId: "flame", hp: 182, atk: 35, spd: 30, form: "humanoid", species: "gtkagura", s1: ["傘の連打", 265, "battle"], d1: "番傘で敵1体を連打する。", s2: ["傘の連射", 150, "battle"], d2: "番傘の銃撃で敵1体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["夜兎の血", "HPが半分以下になると、夜兎の血が騒ぎこうげきが1.3倍になる。"] },
  { name: "定春", aliases: ["定春", "さだはる", "Sadaharu"], epithet: "万事屋の神犬", classId: "monster", elementId: "lovely", subElementId: "earth", hp: 200, atk: 30, spd: 18, form: "beast", species: "gtsadaharu", s1: ["神犬の噛みつき", 250, "lovely"], d1: "巨大な神犬の牙で敵1体に噛みつく。", s2: ["もふもふの癒し", 150, "light"], d2: "もふもふの毛並みで味方1人のHPを回復する。", ab: ["もふもふの再生", "ターン終了時に、もふもふの再生力で最大HPの10%を回復する。"] },
  { name: "近藤勲", aliases: ["近藤勲", "こんどういさお", "近藤", "近藤局長", "Isao Kondo"], epithet: "真選組局長", classId: "knight", elementId: "battle", subElementId: "normal", hp: 186, atk: 33, spd: 24, form: "humanoid", species: "gtkondo", s1: ["局長の鉄拳", 260, "battle"], d1: "局長の鉄拳で敵1体を殴り倒す。", s2: ["真選組の号令", 105, "battle"], d2: "真選組の号令で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["局長の意地", "HPが半分以下になると、局長の意地でこうげきが1.3倍になる。"] },
  { name: "土方十四郎", aliases: ["土方十四郎", "ひじかたとうしろう", "土方", "マヨラー", "Toshiro Hijikata"], epithet: "鬼の副長", classId: "knight", elementId: "battle", subElementId: "dark", hp: 180, atk: 34, spd: 27, form: "humanoid", species: "gthijikata", s1: ["副長の斬撃", 265, "battle"], d1: "鬼の副長の太刀で敵1体を斬る。", s2: ["マヨネーズの回復", 160, "light"], d2: "マヨネーズたっぷりの食事で味方1人のHPを回復する。", ab: ["副長の守り", "HPが半分以下になると、副長の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "沖田総悟", aliases: ["沖田総悟", "おきたそうご", "沖田", "Sougo Okita"], epithet: "ドSの剣士", classId: "assassin", elementId: "battle", subElementId: "flame", hp: 168, atk: 34, spd: 33, form: "humanoid", species: "gtokita", s1: ["ドSの斬撃", 260, "battle"], d1: "ドSな笑みで敵1体を斬る。", s2: ["バズーカの砲撃", 150, "flame"], d2: "バズーカの砲撃で敵1体を遠距離から焼く。中確率でやけど状態にする。", ab: ["ドSの疾走", "HPが半分以下になると、ドSの疾走で、すばやさが1.5倍になる。"] },
  { name: "山崎退", aliases: ["山崎退", "やまざきさがる", "山崎", "Sagaru Yamazaki"], epithet: "監察の忍び", classId: "assassin", elementId: "wind", subElementId: "normal", hp: 156, atk: 28, spd: 31, form: "humanoid", species: "gtyamazaki", s1: ["バドミントンのスマッシュ", 240, "wind"], d1: "バドミントンのスマッシュで敵1体を打ち抜く。", s2: ["あんぱんの回復", 155, "light"], d2: "好物のあんぱんで味方1人のHPを回復する。", ab: ["地味な耐久", "地味な耐久力で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "桂小太郎", aliases: ["桂小太郎", "かつらこたろう", "桂", "ヅラ", "Kotaro Katsura"], epithet: "狂乱の貴公子", classId: "hero", elementId: "wind", subElementId: "brave", hp: 172, atk: 31, spd: 29, form: "humanoid", species: "gtkatsura", s1: ["攘夷の斬撃", 255, "wind"], d1: "攘夷の志を込めた太刀で敵1体を斬る。", s2: ["ヅラの爆弾投げ", 150, "flame"], d2: "爆弾を投げ、敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["攘夷の絆", "味方全員が立っている間、攘夷の絆でこうげきが1.2倍になる。"] },
  { name: "エリザベス（銀魂）", aliases: ["エリザベス（銀魂）", "銀魂のエリザベス", "Elizabeth (Gintama)"], epithet: "謎の白い生物", classId: "monster", elementId: "normal", subElementId: "faker", hp: 188, atk: 29, spd: 20, form: "golem", species: "gtelizabeth", s1: ["プラカードの殴打", 245, "normal"], d1: "プラカードで敵1体を殴り倒す。", s2: ["謎の回復歌", 150, "light"], d2: "謎の歌声で味方全員のHPを回復する。", ab: ["謎の耐久", "謎の耐久力で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "高杉晋助", aliases: ["高杉晋助", "たかすぎしんすけ", "高杉", "Shinsuke Takasugi"], epithet: "攘夷の志士", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 178, atk: 35, spd: 30, form: "humanoid", species: "gttakasugi", s1: ["鬼兵隊の斬撃", 270, "dark"], d1: "鬼兵隊を率いる太刀で敵1体を斬る。", s2: ["煙管の煙幕", 150, "faker"], d2: "煙管の煙幕で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["攘夷の執念", "HPが半分以下になると、攘夷の執念でこうげきが1.3倍になる。"] },
  { name: "坂本辰馬", aliases: ["坂本辰馬", "さかもとたつま", "坂本", "Tatsuma Sakamoto"], epithet: "快援隊隊長", classId: "trainer", elementId: "water", subElementId: "wind", hp: 170, atk: 30, spd: 26, form: "humanoid", species: "gtsakamoto", s1: ["快援隊の拳", 245, "water"], d1: "豪快な笑いと共に敵1体を殴る。", s2: ["商船の砲撃", 105, "water"], d2: "商船の砲撃で敵全体を遠距離から攻撃する。", ab: ["快援隊の絆", "味方全員が立っている間、快援隊の絆でこうげきが1.2倍になる。"] },
  { name: "陸奥", aliases: ["陸奥", "むつ", "銀魂の陸奥", "Mutsu"], epithet: "快援隊副官", classId: "trainer", elementId: "water", subElementId: "metal", hp: 162, atk: 29, spd: 28, form: "humanoid", species: "gtmutsu", s1: ["副官の鉄拳", 250, "water"], d1: "副官の鉄拳で敵1体を殴る。", s2: ["交易の回復薬", 160, "light"], d2: "交易で得た回復薬で味方1人のHPを回復する。", ab: ["商人の勘", "商人の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "神威", aliases: ["神威", "かむい", "Kamui"], epithet: "夜兎の戦闘狂", classId: "monster", elementId: "battle", subElementId: "flame", hp: 196, atk: 36, spd: 34, form: "humanoid", species: "gtkamui", s1: ["夜兎の傘撃", 280, "battle"], d1: "夜兎の怪力を込めた番傘で敵1体を打ち倒す。", s2: ["傘の連射", 150, "flame"], d2: "番傘の連射で敵1体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["戦闘狂の血", "HPが半分以下になると、戦闘狂の血でこうげきが1.3倍になる。"] },
  { name: "阿伏兎", aliases: ["阿伏兎", "あぶと", "Abuto"], epithet: "第七師団副師団長", classId: "monster", elementId: "battle", subElementId: "dark", hp: 192, atk: 33, spd: 27, form: "humanoid", species: "gtabuto", s1: ["副師団長の傘撃", 260, "battle"], d1: "歴戦の番傘で敵1体を打ち倒す。", s2: ["歴戦の吸収", 170, "dark"], d2: "歴戦の技で敵1体を遠距離から蝕み、与えたダメージの半分を吸収する。", ab: ["鉄壁の反撃", "近距離攻撃を受けて生き残ると、鉄壁の反撃で相手に最大HPの1/8のダメージを与える。"] },
  { name: "吉田松陽", aliases: ["吉田松陽", "よしだしょうよう", "松陽", "Shoyo Yoshida"], epithet: "村塾の師", classId: "hero", elementId: "brave", subElementId: "light", hp: 176, atk: 32, spd: 26, form: "humanoid", species: "gtshoyo", s1: ["師の木刀", 250, "brave"], d1: "師の木刀で敵1体を打ち据える。", s2: ["弟子の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["弟子への想い", "一度だけ、HPが0になるダメージを受けても弟子への想いでHP半分で復活する。"] },
  { name: "虚", aliases: ["虚", "うつろ", "Utsuro"], epithet: "不死の化身", classId: "mage", elementId: "horror", subElementId: "dark", hp: 250, atk: 38, spd: 30, form: "humanoid", species: "gtutsuro", s1: ["不死の裁き", 290, "horror"], d1: "不死の力で敵1体を遠距離から断罪する。クールタイム2ターン。", s2: ["絶望の波動", 105, "horror"], d2: "絶望の波動で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["不死の渇望", "HPが1/3以下になると、不死の渇望でこうげきが1.5倍になる。"] },
  { name: "志村妙", aliases: ["志村妙", "しむらたえ", "妙", "お妙", "Tae Shimura"], epithet: "道場の跡取り", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 166, atk: 31, spd: 27, form: "humanoid", species: "gttae", s1: ["怒りの鉄拳", 255, "lovely"], d1: "笑顔のまま敵1体を殴り倒す。", s2: ["卵焼きの回復", 150, "light"], d2: "手作りの卵焼きで味方1人のHPを回復する。", ab: ["姉の怒り", "HPが半分以下になると、姉の怒りでこうげきが1.3倍になる。"] },
  { name: "猿飛あやめ", aliases: ["猿飛あやめ", "さるとびあやめ", "さっちゃん", "Ayame Sarutobi"], epithet: "元御庭番のくノ一", classId: "assassin", elementId: "faker", subElementId: "wind", hp: 158, atk: 30, spd: 34, form: "humanoid", species: "gtsarutobi", s1: ["苦無の連投", 250, "faker"], d1: "苦無を連投し、敵1体を遠距離から射抜く。", s2: ["納豆の回復", 150, "light"], d2: "大好物の納豆で味方1人のHPを回復する。", ab: ["くノ一の疾走", "HPが半分以下になると、くノ一の疾走で、すばやさが1.5倍になる。"] },
  { name: "月詠", aliases: ["月詠", "つくよ", "Tsukuyo"], epithet: "死神太夫", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 170, atk: 32, spd: 31, form: "humanoid", species: "gttsukuyo", s1: ["太夫の苦無", 255, "dark"], d1: "太夫の苦無で敵1体を遠距離から射抜く。", s2: ["吉原の威圧", 105, "dark"], d2: "吉原の用心棒の威圧で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["死神の勘", "死神の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "柳生九兵衛", aliases: ["柳生九兵衛", "やぎゅうきゅうべえ", "九兵衛", "Kyubei Yagyu"], epithet: "柳生の剣士", classId: "knight", elementId: "brave", subElementId: "battle", hp: 174, atk: 33, spd: 29, form: "humanoid", species: "gtkyubei", s1: ["柳生の太刀", 265, "brave"], d1: "柳生流の太刀で敵1体を斬る。", s2: ["道場の回復稽古", 155, "light"], d2: "道場の稽古で味方1人のHPを回復する。", ab: ["柳生の守り", "HPが半分以下になると、柳生の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "東城歩", aliases: ["東城歩", "とうじょうあゆむ", "東城", "Ayumu Tojo"], epithet: "忠実な従者", classId: "trainer", elementId: "normal", subElementId: "battle", hp: 172, atk: 30, spd: 25, form: "humanoid", species: "gttojo", s1: ["従者の鉄拳", 245, "normal"], d1: "従者の鉄拳で敵1体を殴る。", s2: ["メイドの回復給仕", 150, "light"], d2: "メイドの給仕で味方全員のHPを回復する。", ab: ["従者の忠誠", "従者への忠誠で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "長谷川泰三", aliases: ["長谷川泰三", "はせがわたいぞう", "長谷川", "マダオ", "Taizo Hasegawa"], epithet: "まるでダメなオッサン", classId: "trainer", elementId: "normal", subElementId: "earth", hp: 160, atk: 26, spd: 22, form: "humanoid", species: "gthasegawa", s1: ["マダオの拳", 230, "normal"], d1: "ダメなりに渾身の拳で敵1体を殴る。", s2: ["ダンボールの回復", 150, "light"], d2: "ダンボールハウスで休み、味方1人のHPを回復する。", ab: ["マダオの意地", "HPが半分以下になると、マダオの意地でこうげきが1.3倍になる。"] },
  { name: "お登勢", aliases: ["お登勢", "おとせ", "寺田綾乃", "Otose"], epithet: "スナックの女将", classId: "trainer", elementId: "earth", subElementId: "normal", hp: 168, atk: 28, spd: 21, form: "humanoid", species: "gtotose", s1: ["女将の平手", 240, "earth"], d1: "女将の平手で敵1体を打ち据える。", s2: ["スナックの回復膳", 150, "light"], d2: "スナックの手料理で味方全員のHPを回復する。", ab: ["酒場の母の心", "ターン終了時に、酒場の母の心で最大HPの10%を回復する。"] },
  { name: "キャサリン", aliases: ["キャサリン", "銀魂のキャサリン", "Catherine"], epithet: "スナックの店員", classId: "trainer", elementId: "lovely", subElementId: "wind", hp: 156, atk: 27, spd: 29, form: "humanoid", species: "gtcatherine", s1: ["店員の連打", 235, "lovely"], d1: "店員の連打で敵1体を殴る。", s2: ["早食いの回復", 150, "light"], d2: "早食いの勢いで味方1人のHPを回復する。", ab: ["猫耳の疾走", "HPが半分以下になると、猫耳の疾走で、すばやさが1.5倍になる。"] },
  { name: "たま（銀魂）", aliases: ["たま（銀魂）", "たま", "銀魂のたま", "Tama"], epithet: "メイドロボ", classId: "trainer", elementId: "metal", subElementId: "light", hp: 164, atk: 28, spd: 24, form: "robot", species: "gttama", s1: ["メイドの掃除撃", 240, "metal"], d1: "掃除道具で敵1体を打ち据える。", s2: ["修理の回復", 160, "light"], d2: "修理の技術で味方1人のHPを回復する。", ab: ["自己修復", "ターン終了時に、自己修復で最大HPの10%を回復する。"] },
  { name: "平賀源外", aliases: ["平賀源外", "ひらがげんがい", "源外", "Gengai Hiraga"], epithet: "江戸の発明家", classId: "trainer", elementId: "metal", subElementId: "thunder", hp: 158, atk: 27, spd: 23, form: "humanoid", species: "gtgengai", s1: ["発明の雷撃", 245, "thunder"], d1: "発明の雷撃で敵1体を遠距離から痺れさせる。中確率で麻痺状態にする。", s2: ["修理道具の回復", 155, "light"], d2: "修理道具で味方1人のHPを回復する。", ab: ["発明家の勘", "発明家の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "ハタ皇子", aliases: ["ハタ皇子", "はたおうじ", "Prince Hata"], epithet: "珍獣皇子", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 150, atk: 26, spd: 24, form: "humanoid", species: "gthata", s1: ["珍獣の突進", 230, "lovely"], d1: "連れた珍獣と共に敵1体へ突進する。", s2: ["皇子の回復歌", 150, "light"], d2: "皇子の歌声で味方全員のHPを回復する。", ab: ["皇子の絆", "味方全員が立っている間、皇子の絆でこうげきが1.2倍になる。"] },
  { name: "今井信女", aliases: ["今井信女", "いまいのぶめ", "信女", "Nobume Imai"], epithet: "見廻組の剣士", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 172, atk: 33, spd: 32, form: "humanoid", species: "gtnobume", s1: ["見廻組の斬撃", 265, "dark"], d1: "見廻組の太刀で敵1体を斬る。", s2: ["ドーナツの回復", 150, "light"], d2: "好物のドーナツで味方1人のHPを回復する。", ab: ["暗殺者の疾走", "HPが半分以下になると、暗殺者の疾走で、すばやさが1.5倍になる。"] },
  { name: "佐々木異三郎", aliases: ["佐々木異三郎", "ささきいさぶろう", "異三郎", "Isaburo Sasaki"], epithet: "見廻組局長", classId: "knight", elementId: "faker", subElementId: "dark", hp: 176, atk: 32, spd: 28, form: "humanoid", species: "gtisaburo", s1: ["局長の制圧", 255, "faker"], d1: "エリート局長の太刀で敵1体を制圧する。", s2: ["携帯の威圧", 105, "faker"], d2: "携帯メール攻勢の威圧で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["エリートの読み", "エリートの読みで、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "松平片栗虎", aliases: ["松平片栗虎", "まつだいらかたくりこ", "松平", "Katakuriko Matsudaira"], epithet: "警察庁長官", classId: "trainer", elementId: "battle", subElementId: "normal", hp: 180, atk: 31, spd: 23, form: "humanoid", species: "gtmatsudaira", s1: ["長官の鉄拳", 250, "battle"], d1: "長官の鉄拳で敵1体を殴る。", s2: ["破天荒の号令", 105, "battle"], d2: "破天荒な号令で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["警察の威信", "警察の威信で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "徳川茂茂", aliases: ["徳川茂茂", "とくがわしげしげ", "茂茂", "将軍（銀魂）", "Shigeshige Tokugawa"], epithet: "江戸幕府将軍", classId: "knight", elementId: "brave", subElementId: "normal", hp: 182, atk: 30, spd: 22, form: "humanoid", species: "gtshigeshige", s1: ["将軍の太刀", 250, "brave"], d1: "将軍の太刀で敵1体を斬る。", s2: ["将軍の回復宴", 150, "light"], d2: "将軍の宴のもてなしで味方全員のHPを回復する。", ab: ["将軍の加護", "将軍の加護で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "服部全蔵", aliases: ["服部全蔵", "はっとりぜんぞう", "全蔵", "Zenzou Hattori"], epithet: "御庭番の忍者", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 166, atk: 31, spd: 33, form: "humanoid", species: "gtzenzo", s1: ["手裏剣の連投", 250, "wind"], d1: "手裏剣を連投し、敵1体を遠距離から射抜く。", s2: ["忍びの煙幕", 150, "dark"], d2: "忍びの煙幕で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["忍びの疾走", "HPが半分以下になると、忍びの疾走で、すばやさが1.5倍になる。"] },
  { name: "河上万斉", aliases: ["河上万斉", "かわかみばんさい", "万斉", "Bansai Kawakami"], epithet: "鬼兵隊の参謀", classId: "mage", elementId: "faker", subElementId: "thunder", hp: 168, atk: 30, spd: 27, form: "humanoid", species: "gtbansai", s1: ["三味線の音撃", 245, "faker"], d1: "三味線の音撃で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["音楽の威圧", 105, "faker"], d2: "音楽の威圧で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["参謀の読み", "参謀の読みで、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "武市変平太", aliases: ["武市変平太", "たけちへんぺいた", "変平太", "Henpeita Takechi"], epithet: "鬼兵隊の軍師", classId: "trainer", elementId: "faker", subElementId: "normal", hp: 160, atk: 28, spd: 24, form: "humanoid", species: "gthenpeita", s1: ["軍師の扇撃", 240, "faker"], d1: "軍師の扇で敵1体を打ち据える。", s2: ["策略の回復薬", 155, "light"], d2: "策略の回復薬で味方1人のHPを回復する。", ab: ["軍師の勘", "軍師の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "来島また子", aliases: ["来島また子", "きじままたこ", "また子", "Matako Kijima"], epithet: "紅い弾丸", classId: "assassin", elementId: "flame", subElementId: "battle", hp: 162, atk: 31, spd: 32, form: "humanoid", species: "gtmatako", s1: ["二丁拳銃の連射", 255, "flame"], d1: "二丁拳銃の連射で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["弾丸の嵐", 105, "flame"], d2: "弾丸の嵐で敵全体を遠距離から攻撃する。", ab: ["紅の疾走", "HPが半分以下になると、紅の疾走で、すばやさが1.5倍になる。"] }
];
export var GT_SPLR_NAMES = new Set(["坂田銀時", "虚"]);
export function generateGTCard(name) {
  const def = GT_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return GT_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of GT_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var AC_DEFS = [
  { name: "たぬきち", aliases: ["たぬきち", "Tom Nook", "たぬきち（どうぶつの森）"], epithet: "無人島開発の社長", classId: "trainer", elementId: "earth", subElementId: "normal", hp: 240, atk: 37, spd: 24, form: "humanoid", species: "actanukichi", s1: ["ベルの大請求", 290, "earth"], d1: "ベルの請求書を叩きつけ、敵1体を圧倒する。クールタイム2ターン。", s2: ["島づくりの号令", 105, "earth"], d2: "島づくりの号令で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["島の支配人", "HPが1/3以下になると、島の支配人の意地でこうげきが1.5倍になる。"] },
  { name: "しずえ", aliases: ["しずえ", "Isabelle", "しずえ（どうぶつの森）"], epithet: "案内所の秘書", classId: "trainer", elementId: "lovely", subElementId: "light", hp: 225, atk: 35, spd: 30, form: "humanoid", species: "acshizue", s1: ["書類の束で一撃", 270, "lovely"], d1: "分厚い書類の束で敵1体を打ち据える。", s2: ["案内所の回復スマイル", 160, "light"], d2: "案内所の笑顔で味方1人のHPを回復する。", ab: ["役場の守り手", "HPが半分以下になると、役場の守り手の心構えでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "まめきち", aliases: ["まめきち", "Timmy", "まめきち（どうぶつの森）"], epithet: "商店の双子兄", classId: "trainer", elementId: "normal", subElementId: "earth", hp: 156, atk: 27, spd: 29, form: "humanoid", species: "acmamekichi", s1: ["商品の陳列タックル", 235, "normal"], d1: "商品を抱えて敵1体へタックルする。", s2: ["お買い得の回復セール", 150, "light"], d2: "お買い得セールで味方1人のHPを回復する。", ab: ["商店の勘", "商店の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "つぶきち", aliases: ["つぶきち", "Tommy", "つぶきち（どうぶつの森）"], epithet: "商店の双子弟", classId: "trainer", elementId: "normal", subElementId: "wind", hp: 154, atk: 26, spd: 30, form: "humanoid", species: "actsubukichi", s1: ["レジ打ちの連打", 230, "normal"], d1: "素早いレジ打ちで敵1体を連打する。", s2: ["双子の回復声援", 150, "light"], d2: "双子の声援で味方1人のHPを回復する。", ab: ["素早い接客", "HPが半分以下になると、素早い接客で、すばやさが1.5倍になる。"] },
  { name: "とたけけ", aliases: ["とたけけ", "K.K. Slider", "とたけけ（どうぶつの森）"], epithet: "流れのミュージシャン", classId: "mage", elementId: "normal", subElementId: "light", hp: 172, atk: 31, spd: 27, form: "humanoid", species: "actotakeke", s1: ["ライブのギター", 265, "normal"], d1: "ギターの演奏で敵1体を打ち据える。30%の確率で自分のこうげきが1段階上がる。", s2: ["リクエストの回復ソング", 150, "light"], d2: "リクエストの歌で味方全員のHPを回復する。", ab: ["ライブの絆", "味方全員が立っている間、ライブの絆でこうげきが1.2倍になる。"] },
  { name: "フータ", aliases: ["フータ", "ふーた", "Blathers"], epithet: "博物館の館長", classId: "trainer", elementId: "earth", subElementId: "dark", hp: 168, atk: 29, spd: 20, form: "bird", species: "acfuta", s1: ["化石の鑑定撃", 245, "earth"], d1: "化石の鑑定で鍛えた翼で敵1体を打つ。", s2: ["夜更かしの眼差し", 150, "dark"], d2: "夜更かしの眼差しで敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["博物館の知恵", "博物館の知恵で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "フーコ", aliases: ["フーコ", "ふーこ", "Celeste"], epithet: "星空の案内人", classId: "mage", elementId: "dark", subElementId: "light", hp: 158, atk: 28, spd: 26, form: "bird", species: "acfuko", s1: ["流星の観測", 250, "dark"], d1: "流星の光を集め、敵1体を遠距離から撃つ。", s2: ["星空の回復祈り", 155, "light"], d2: "星空への祈りで味方1人のHPを回復する。", ab: ["星読みの勘", "星読みの勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "つねきち", aliases: ["つねきち", "Redd", "つねきち（どうぶつの森）"], epithet: "いんちき画商", classId: "trainer", elementId: "faker", subElementId: "dark", hp: 170, atk: 30, spd: 28, form: "humanoid", species: "actsunekichi", s1: ["贋作の叩き売り", 255, "faker"], d1: "贋作の壺で敵1体を打ち据える。", s2: ["いんちき商法の煙幕", 150, "faker"], d2: "いんちき商法の煙幕で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["いんちき商人の勘", "いんちき商人の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "あさみ", aliases: ["あさみ", "Sable", "あさみ（どうぶつの森）"], epithet: "エイブルシスターズの長女", classId: "trainer", elementId: "lovely", subElementId: "earth", hp: 160, atk: 27, spd: 22, form: "humanoid", species: "acasami", s1: ["裁縫ばさみの一閃", 240, "lovely"], d1: "裁縫ばさみで敵1体を斬る。", s2: ["姉の回復手当て", 150, "light"], d2: "姉の手当てで味方1人のHPを回復する。", ab: ["姉の心", "ターン終了時に、姉の心で最大HPの10%を回復する。"] },
  { name: "きぬよ", aliases: ["きぬよ", "Mabel", "きぬよ（どうぶつの森）"], epithet: "エイブルシスターズの次女", classId: "trainer", elementId: "lovely", subElementId: "wind", hp: 156, atk: 28, spd: 31, form: "humanoid", species: "ackinuyo", s1: ["ハサミの連打", 245, "lovely"], d1: "裁ちばさみで敵1体を連打する。", s2: ["仕立ての回復", 150, "light"], d2: "仕立ての休憩で味方1人のHPを回復する。", ab: ["妹の疾走", "HPが半分以下になると、妹の疾走で、すばやさが1.5倍になる。"] },
  { name: "ケイト（どうぶつの森）", aliases: ["ケイト（どうぶつの森）", "どうぶつの森のケイト", "ケイト（あつ森）", "Label"], epithet: "エイブルシスターズの三女", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 162, atk: 29, spd: 27, form: "humanoid", species: "ackeito", s1: ["ブランドの威圧", 250, "lovely"], d1: "高級ブランドの圧で敵1体を打ち据える。", s2: ["ファッションの回復ショー", 150, "light"], d2: "ファッションショーで味方全員のHPを回復する。", ab: ["デザイナーの絆", "味方全員が立っている間、デザイナーの絆でこうげきが1.2倍になる。"] },
  { name: "ローラン", aliases: ["ローラン", "Saharah", "ローラン（どうぶつの森）"], epithet: "砂漠の旅商人", classId: "trainer", elementId: "earth", subElementId: "wind", hp: 166, atk: 28, spd: 23, form: "humanoid", species: "acroran", s1: ["絨毯の丸め打ち", 240, "earth"], d1: "絨毯を丸めて敵1体を打ち据える。", s2: ["砂漠の回復オアシス", 155, "light"], d2: "オアシスの水で味方1人のHPを回復する。", ab: ["旅商人の勘", "旅商人の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "ウリ", aliases: ["ウリ", "うり", "Daisy Mae"], epithet: "カブ農家の孫娘", classId: "trainer", elementId: "earth", subElementId: "lovely", hp: 150, atk: 26, spd: 28, form: "humanoid", species: "acuri", s1: ["カブの投げ売り", 235, "earth"], d1: "カブを投げつけ、敵1体を打つ。", s2: ["カブ価の回復占い", 150, "light"], d2: "カブ価の占いで味方1人のHPを回復する。", ab: ["カブの執念", "HPが半分以下になると、カブへの執念でこうげきが1.3倍になる。"] },
  { name: "カブリバ", aliases: ["カブリバ", "かぶりば", "Joan"], epithet: "朝市のカブ売り", classId: "trainer", elementId: "earth", subElementId: "normal", hp: 176, atk: 29, spd: 16, form: "beast", species: "ackaburiba", s1: ["カブ畑の突進", 250, "earth"], d1: "カブ畑から敵1体へ突進する。", s2: ["日曜朝市の回復", 150, "light"], d2: "日曜朝市のにぎわいで味方全員のHPを回復する。", ab: ["朝市の絆", "味方全員が立っている間、朝市の絆でこうげきが1.2倍になる。"] },
  { name: "ジャスティン", aliases: ["ジャスティン", "Justin", "C.J.", "ジャスティン（どうぶつの森）"], epithet: "釣りの配信者", classId: "trainer", elementId: "water", subElementId: "wind", hp: 166, atk: 30, spd: 29, form: "humanoid", species: "acjustin", s1: ["釣り竿のキャスト", 250, "water"], d1: "釣り竿をキャストし、敵1体を遠距離から打ち抜く。", s2: ["大物の吸収", 170, "water"], d2: "大物を釣り上げ、敵1体から与えたダメージの半分を吸収する。", ab: ["釣り人の勘", "釣り人の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "レックス（どうぶつの森）", aliases: ["レックス（どうぶつの森）", "どうぶつの森のレックス", "レックス（あつ森）", "Flick"], epithet: "ムシのハンター", classId: "assassin", elementId: "wind", subElementId: "thunder", hp: 164, atk: 31, spd: 32, form: "humanoid", species: "acrex", s1: ["虫あみの捕獲撃", 255, "wind"], d1: "虫あみで敵1体を捕らえ打つ。", s2: ["ムシの群れの襲撃", 105, "wind"], d2: "ムシの群れで敵全体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["ムシハンターの疾走", "HPが半分以下になると、ムシハンターの疾走で、すばやさが1.5倍になる。"] },
  { name: "ゆうたろう", aliases: ["ゆうたろう", "Wisp", "ゆうたろう（どうぶつの森）"], epithet: "たましいの案内人", classId: "mage", elementId: "horror", subElementId: "faker", hp: 158, atk: 29, spd: 25, form: "ghost", species: "acyutaro", s1: ["ゆらゆらの呪い", 250, "horror"], d1: "ゆらゆらと漂い、敵1体を呪いで打つ。", s2: ["おねがいの煙幕", 150, "horror"], d2: "おねがいの煙で敵1体を遠距離から惑わす。中確率で幻状態にする。", ab: ["たましいの再生", "ターン終了時に、たましいの力で最大HPの10%を回復する。"] },
  { name: "ラコスケ", aliases: ["ラコスケ", "らこすけ", "Pascal"], epithet: "海の哲学者", classId: "trainer", elementId: "water", subElementId: "normal", hp: 170, atk: 30, spd: 21, form: "beast", species: "acrakosuke", s1: ["ホタテの献上", 245, "water"], d1: "ホタテを差し出しつつ敵1体を打つ。", s2: ["海の哲学の回復", 150, "light"], d2: "海の哲学で味方1人のHPを回復する。", ab: ["哲学者の境地", "HPが半分以下になると、哲学者の境地でこうげきが1.3倍になる。"] },
  { name: "ジョニー", aliases: ["ジョニー", "Gulliver", "ジョニー（どうぶつの森）"], epithet: "漂流の船乗り", classId: "trainer", elementId: "water", subElementId: "wind", hp: 162, atk: 28, spd: 24, form: "bird", species: "acjohnny", s1: ["漂流の体当たり", 240, "water"], d1: "漂流者の体当たりで敵1体を打つ。", s2: ["通信の回復コール", 155, "light"], d2: "通信機のコールで味方1人のHPを回復する。", ab: ["漂流者の意地", "HPが半分以下になると、漂流者の意地でこうげきが1.3倍になる。"] },
  { name: "かっぺい", aliases: ["かっぺい", "Kapp'n", "かっぺい（どうぶつの森）"], epithet: "島渡しの船頭", classId: "trainer", elementId: "water", subElementId: "earth", hp: 174, atk: 30, spd: 22, form: "beast", species: "ackappei", s1: ["船の櫂撃ち", 250, "water"], d1: "船の櫂で敵1体を打ち据える。", s2: ["島唄の回復", 150, "light"], d2: "島唄で味方全員のHPを回復する。", ab: ["亀の反撃", "近距離攻撃を受けて生き残ると、亀の反撃で相手に最大HPの1/8のダメージを与える。"] },
  { name: "リセットさん", aliases: ["リセットさん", "Resetti", "リセットさん（どうぶつの森）"], epithet: "監視所の説教番", classId: "knight", elementId: "earth", subElementId: "battle", hp: 180, atk: 32, spd: 23, form: "beast", species: "acreset", s1: ["ツルハシの説教撃", 260, "earth"], d1: "ツルハシと説教で敵1体を打ち据える。", s2: ["リセット監視の威圧", 105, "earth"], d2: "監視の威圧で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["説教の意地", "HPが半分以下になると、説教の意地でこうげきが1.3倍になる。"] },
  { name: "ハッケミィ", aliases: ["ハッケミィ", "Katrina", "ハッケミィ（どうぶつの森）"], epithet: "運命の占い師", classId: "mage", elementId: "horror", subElementId: "faker", hp: 160, atk: 30, spd: 27, form: "humanoid", species: "achakkemii", s1: ["占いの水晶撃", 250, "horror"], d1: "占いの水晶で敵1体を打ち据える。", s2: ["運命の煙幕", 150, "faker"], d2: "運命の煙で敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["占い師の勘", "占い師の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "シャンク", aliases: ["シャンク", "Kicks", "シャンク（どうぶつの森）"], epithet: "靴屋の店主", classId: "assassin", elementId: "wind", subElementId: "normal", hp: 158, atk: 28, spd: 33, form: "humanoid", species: "acshank", s1: ["靴磨きの蹴り", 240, "wind"], d1: "磨き上げた靴で敵1体を蹴る。", s2: ["おしゃれの回復コーデ", 150, "light"], d2: "おしゃれなコーデで味方1人のHPを回復する。", ab: ["靴屋の疾走", "HPが半分以下になると、靴屋の疾走で、すばやさが1.5倍になる。"] },
  { name: "グレース", aliases: ["グレース", "Gracie", "グレース（どうぶつの森）"], epithet: "カリスマデザイナー", classId: "mage", elementId: "lovely", subElementId: "metal", hp: 168, atk: 30, spd: 26, form: "humanoid", species: "acgrace", s1: ["高級ブランドの圧", 255, "lovely"], d1: "高級ブランドの圧で敵1体を打ち据える。", s2: ["品定めの威圧", 105, "lovely"], d2: "品定めの威圧で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["カリスマの威厳", "カリスマの威厳で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "ゆめみ", aliases: ["ゆめみ", "Luna", "ゆめみ（どうぶつの森）"], epithet: "夢の案内人", classId: "mage", elementId: "dark", subElementId: "light", hp: 156, atk: 27, spd: 24, form: "humanoid", species: "acyumemi", s1: ["夢の世界の誘い", 245, "dark"], d1: "夢の世界へ誘い、敵1体を打つ。", s2: ["夢見の回復ベッド", 150, "light"], d2: "夢見のベッドで味方1人のHPを回復する。", ab: ["夢の再生", "ターン終了時に、夢の力で最大HPの10%を回復する。"] },
  { name: "ハニワくん", aliases: ["ハニワくん", "はにわくん", "Lloid"], epithet: "工事現場の助っ人", classId: "trainer", elementId: "earth", subElementId: "metal", hp: 172, atk: 28, spd: 18, form: "golem", species: "achaniwa", s1: ["ハニワの体当たり", 245, "earth"], d1: "ハニワの体で敵1体へ体当たりする。", s2: ["工事の回復看板", 150, "light"], d2: "工事の看板で味方1人のHPを回復する。", ab: ["ハニワの守り", "HPが半分以下になると、ハニワの守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "カイゾー", aliases: ["カイゾー", "Cyrus", "カイゾー（どうぶつの森）"], epithet: "リメイク職人", classId: "trainer", elementId: "metal", subElementId: "flame", hp: 166, atk: 30, spd: 25, form: "humanoid", species: "ackaizo", s1: ["リメイクの金槌", 255, "metal"], d1: "リメイクの金槌で敵1体を打ち据える。", s2: ["炎の鍛冶撃", 150, "flame"], d2: "鍛冶の炎で敵1体を遠距離から焼く。中確率でやけど状態にする。", ab: ["職人の意地", "HPが半分以下になると、職人の意地でこうげきが1.3倍になる。"] },
  { name: "リサ", aliases: ["リサ", "Reese", "リサ（どうぶつの森）"], epithet: "リサイクルショップの妻", classId: "trainer", elementId: "lovely", subElementId: "light", hp: 164, atk: 28, spd: 26, form: "humanoid", species: "acrisa", s1: ["受付の笑顔撃", 240, "lovely"], d1: "受付の笑顔で敵1体を打ち据える。", s2: ["夫婦の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["妻の心", "ターン終了時に、妻の心で最大HPの10%を回復する。"] },
  { name: "ぺりお", aliases: ["ぺりお", "Pete", "ぺりお（どうぶつの森）"], epithet: "郵便配達員", classId: "assassin", elementId: "wind", subElementId: "light", hp: 158, atk: 27, spd: 34, form: "bird", species: "acperio", s1: ["郵便の急配撃", 245, "wind"], d1: "郵便を急配しながら敵1体を遠距離から打ち抜く。", s2: ["配達の回復レター", 150, "light"], d2: "配達の手紙で味方1人のHPを回復する。", ab: ["配達員の疾走", "HPが半分以下になると、配達員の疾走で、すばやさが1.5倍になる。"] },
  { name: "ジュン", aliases: ["ジュン", "じゅん", "Marshal", "ジュン（どうぶつの森）"], epithet: "人気者のリス", classId: "hero", elementId: "normal", subElementId: "battle", hp: 168, atk: 32, spd: 31, form: "humanoid", species: "acjun", s1: ["完璧な一撃", 265, "normal"], d1: "完璧な一撃で敵1体を打ち据える。", s2: ["人気者の回復ファンサービス", 155, "light"], d2: "ファンサービスで味方1人のHPを回復する。", ab: ["人気者の意地", "HPが半分以下になると、人気者の意地でこうげきが1.3倍になる。"] },
  { name: "ミッチェル", aliases: ["ミッチェル", "Sasha", "ミッチェル（どうぶつの森）"], epithet: "星を目指すウサギ", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 160, atk: 29, spd: 30, form: "humanoid", species: "acmitchell", s1: ["星屑のタックル", 250, "lovely"], d1: "星屑をまとい敵1体へタックルする。", s2: ["宇宙の回復シグナル", 150, "light"], d2: "宇宙からのシグナルで味方1人のHPを回復する。", ab: ["宇宙飛行士の疾走", "HPが半分以下になると、宇宙飛行士の疾走で、すばやさが1.5倍になる。"] },
  { name: "ちゃちゃまる", aliases: ["ちゃちゃまる", "Dom", "ちゃちゃまる（どうぶつの森）"], epithet: "筋トレ好きのヒツジ", classId: "hero", elementId: "flame", subElementId: "battle", hp: 176, atk: 33, spd: 28, form: "humanoid", species: "acchachamaru", s1: ["筋トレの突進", 265, "flame"], d1: "筋トレで鍛えた体で敵1体へ突進する。", s2: ["プロテインの回復", 160, "light"], d2: "プロテインで味方1人のHPを回復する。", ab: ["筋肉の意地", "HPが半分以下になると、筋肉の意地でこうげきが1.3倍になる。"] },
  { name: "レム（どうぶつの森）", aliases: ["レム（どうぶつの森）", "どうぶつの森のレム", "レム（あつ森）", "Sherb"], epithet: "のんびりヤギ", classId: "trainer", elementId: "ice", subElementId: "water", hp: 158, atk: 28, spd: 29, form: "humanoid", species: "acrem", s1: ["のんびり頭突き", 240, "ice"], d1: "のんびりと敵1体へ頭突きする。", s2: ["雪の回復ふとん", 150, "light"], d2: "ふかふかの布団で味方1人のHPを回復する。", ab: ["のんびり再生", "ターン終了時に、のんびりした回復力で最大HPの10%を回復する。"] },
  { name: "モニカ（どうぶつの森）", aliases: ["モニカ（どうぶつの森）", "どうぶつの森のモニカ", "モニカ（あつ森）", "Audie"], epithet: "ポップスターのオオカミ", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 162, atk: 30, spd: 32, form: "humanoid", species: "acmonika", s1: ["ポップスターの遠吠え", 250, "flame"], d1: "遠吠えで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["ライブの回復アンコール", 150, "light"], d2: "アンコールの歌で味方全員のHPを回復する。", ab: ["ポップスターの疾走", "HPが半分以下になると、ポップスターの疾走で、すばやさが1.5倍になる。"] },
  { name: "ジャック（どうぶつの森）", aliases: ["ジャック（どうぶつの森）", "どうぶつの森のジャック", "ジャック（あつ森）", "Raymond"], epithet: "眼鏡の紳士ネコ", classId: "knight", elementId: "dark", subElementId: "normal", hp: 170, atk: 31, spd: 28, form: "humanoid", species: "acjack", s1: ["眼鏡の眼光撃", 260, "dark"], d1: "眼鏡の奥の眼光で敵1体を打ち据える。", s2: ["読書の回復タイム", 150, "light"], d2: "読書の合間の休憩で味方1人のHPを回復する。", ab: ["不屈の紳士", "一度だけ、HPが0になるダメージを受けても紳士の意地でHP半分で復活する。"] },
  { name: "みすず", aliases: ["みすず", "Judy", "みすず（どうぶつの森）"], epithet: "パステルの歌姫", classId: "mage", elementId: "ice", subElementId: "lovely", hp: 164, atk: 30, spd: 29, form: "humanoid", species: "acmisuzu", s1: ["パステルの一撃", 255, "ice"], d1: "パステルの輝きで敵1体を打ち据える。", s2: ["雪玉の回復シャワー", 150, "light"], d2: "雪玉のシャワーで味方1人のHPを回復する。", ab: ["歌姫の本気", "HPが1/3以下になると、歌姫の本気でこうげきが1.5倍になる。"] }
];
export var AC_SPLR_NAMES = new Set(["たぬきち", "しずえ"]);
export function generateACCard(name) {
  const def = AC_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return AC_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of AC_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SM_DEFS = [
  { name: "月野うさぎ", aliases: ["月野うさぎ", "セーラームーン", "Sailor Moon", "Usagi Tsukino", "プリンセス・セレニティ", "月野うさぎ（セーラームーン）"], epithet: "月のプリンセス", classId: "hero", elementId: "light", subElementId: "lovely", hp: 235, atk: 36, spd: 26, form: "humanoid", species: "smusagi", s1: ["ムーン・プリズム・パワー", 290, "light"], d1: "銀水晶の力を解放し、敵1体を聖なる光で包む。クールタイム2ターン。", s2: ["ムーン・ティアラ・アクション", 240, "light"], d2: "ティアラを投げつけ、敵1体を遠距離から撃ち抜く。", ab: ["銀水晶の加護", "一度だけ、HPが0になるダメージを受けても銀水晶の加護でHP半分で復活する。"] },
  { name: "水野亜美", aliases: ["水野亜美", "亜美", "セーラーマーキュリー", "Sailor Mercury", "Ami Mizuno", "あみちゃん"], epithet: "水の頭脳戦士", classId: "mage", elementId: "water", subElementId: "ice", hp: 168, atk: 29, spd: 27, form: "humanoid", species: "smami", s1: ["シャボン・スプレー", 170, "water"], d1: "泡の霧で視界を奪い、敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["マーキュリー・アクア・ミスト", 250, "water"], d2: "水の霧を集めて敵1体を遠距離から撃ち抜く。", ab: ["冷静な判断", "冷静な判断で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "火野レイ", aliases: ["火野レイ", "セーラーマーズ", "Sailor Mars", "Rei Hino", "レイちゃん"], epithet: "炎の巫女戦士", classId: "priest", elementId: "flame", subElementId: "horror", hp: 172, atk: 31, spd: 26, form: "humanoid", species: "smrei", s1: ["ファイヤー・ソウル", 250, "flame"], d1: "炎の魂を放ち、敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["悪霊退散", 190, "horror"], d2: "お札を貼り付け、敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["巫女の意地", "HPが半分以下になると、巫女の意地でこうげきが1.3倍になる。"] },
  { name: "木野まこと", aliases: ["木野まこと", "まこと", "セーラージュピター", "Sailor Jupiter", "Makoto Kino", "まこちゃん"], epithet: "雷の力戦士", classId: "hero", elementId: "thunder", subElementId: "wind", hp: 190, atk: 34, spd: 25, form: "humanoid", species: "smmakoto", s1: ["シュープリーム・サンダー", 260, "thunder"], d1: "雷を呼び寄せ、敵1体を遠距離から撃ち抜く。中確率で麻痺状態にする。", s2: ["ジュピター・オーク・エボリューション", 105, "thunder"], d2: "木の葉の渦で敵全体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["怪力の意地", "HPが半分以下になると、怪力の意地でこうげきが1.3倍になる。"] },
  { name: "愛野美奈子", aliases: ["愛野美奈子", "美奈子", "セーラーヴィーナス", "Sailor Venus", "Minako Aino", "みなこ"], epithet: "愛の美戦士", classId: "hero", elementId: "lovely", subElementId: "light", hp: 176, atk: 31, spd: 29, form: "humanoid", species: "smminako", s1: ["クレッセント・ビーム", 250, "lovely"], d1: "三日月のビームで敵1体を遠距離から撃ち抜く。", s2: ["ヴィーナス・ラブ・アンド・ビューティ・ショック", 230, "lovely"], d2: "愛の鎖を放ち、敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["アイドルの疾走", "HPが半分以下になると、アイドルの疾走で、すばやさが1.5倍になる。"] },
  { name: "ちびうさ", aliases: ["ちびうさ", "セーラーちびムーン", "Sailor Chibi Moon", "Chibiusa", "スモール・レディ", "ちびうさ（セーラームーン）"], epithet: "未来の小さな戦士", classId: "mage", elementId: "lovely", subElementId: "light", hp: 158, atk: 28, spd: 28, form: "humanoid", species: "smchibiusa", s1: ["ピンク・シュガー・ハート・アタック", 235, "lovely"], d1: "ハートの杖で敵1体を遠距離から撃ち抜く。", s2: ["ルナPの回復ボール", 150, "light"], d2: "ルナPの力で味方1人のHPを回復する。", ab: ["月の再生", "ターン終了時に、月の力で最大HPの10%を回復する。"] },
  { name: "天王はるか", aliases: ["天王はるか", "はるか", "セーラーウラヌス", "Sailor Uranus", "Haruka Tenoh"], epithet: "天空の疾風戦士", classId: "hero", elementId: "wind", subElementId: "earth", hp: 188, atk: 34, spd: 31, form: "humanoid", species: "smharuka", s1: ["スペース・ソード・ブラスター", 260, "wind"], d1: "宇宙の剣で敵1体を斬りつける。", s2: ["ワールド・シェイキング", 105, "earth"], d2: "大地を揺るがし、敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["風の疾走", "HPが半分以下になると、風の疾走で、すばやさが1.5倍になる。"] },
  { name: "海王みちる", aliases: ["海王みちる", "みちる", "セーラーネプチューン", "Sailor Neptune", "Michiru Kaioh"], epithet: "深海の優雅な戦士", classId: "mage", elementId: "water", subElementId: "ice", hp: 170, atk: 30, spd: 27, form: "humanoid", species: "smmichiru", s1: ["ディープ・サブマージ", 255, "water"], d1: "深海の水流で敵1体を遠距離から凍てつかせる。中確率で凍結状態にする。", s2: ["海の回復ミラー", 155, "light"], d2: "深海の鏡の光で味方1人のHPを回復する。", ab: ["深海の勘", "深海の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "冥王せつな", aliases: ["冥王せつな", "せつな", "セーラープルート", "Sailor Pluto", "Setsuna Meioh"], epithet: "時空の番人", classId: "mage", elementId: "dark", subElementId: "light", hp: 178, atk: 31, spd: 24, form: "humanoid", species: "smsetsuna", s1: ["デッド・スクリーム", 250, "dark"], d1: "死の叫びを放ち、敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["ガーネットの回復オーブ", 150, "light"], d2: "ガーネット・オーブの光で味方1人のHPを回復する。", ab: ["時空の守り", "HPが半分以下になると、時空の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "土萠ほたる", aliases: ["土萠ほたる", "ほたる", "セーラーサターン", "Sailor Saturn", "Hotaru Tomoe"], epithet: "沈黙の破滅戦士", classId: "mage", elementId: "horror", subElementId: "dark", hp: 166, atk: 32, spd: 23, form: "humanoid", species: "smhotaru", s1: ["サイレンス・グレイブ", 265, "horror"], d1: "沈黙の鎌で敵1体を斬りつける。", s2: ["蛍の回復の光", 160, "light"], d2: "蛍の優しい光で味方1人のHPを回復する。", ab: ["破滅の昂り", "HPが1/3以下になると、破滅の昂りでこうげきが1.5倍になる。"] },
  { name: "地場衛", aliases: ["地場衛", "タキシード仮面", "Tuxedo Mask", "Mamoru Chiba", "エンディミオン", "ちばまもる"], epithet: "薔薇の騎士", classId: "knight", elementId: "earth", subElementId: "brave", hp: 186, atk: 33, spd: 28, form: "humanoid", species: "smmamoru", s1: ["薔薇の投擲", 240, "earth"], d1: "薔薇を投げつけ、敵1体を遠距離から撃ち抜く。", s2: ["タキシード・ラ・スモーキング・ボンバー", 105, "earth"], d2: "衝撃波で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["薔薇の反撃", "近距離攻撃を受けて生き残ると、薔薇の反撃で相手に最大HPの1/8のダメージを与える。"] },
  { name: "ルナ（セーラームーン）", aliases: ["ルナ（セーラームーン）", "セーラームーンのルナ", "Luna (Sailor Moon)", "月の黒猫"], epithet: "月の導き猫", classId: "mage", elementId: "dark", subElementId: "light", hp: 138, atk: 25, spd: 30, form: "cat", species: "smluna", s1: ["ひっかき連打", 225, "dark"], d1: "鋭い爪で敵1体を連打する。", s2: ["月の導きの回復", 155, "light"], d2: "月の導きで味方1人のHPを回復する。", ab: ["猫の疾走", "HPが半分以下になると、猫の疾走で、すばやさが1.5倍になる。"] },
  { name: "アルテミス", aliases: ["アルテミス", "Artemis", "白猫アルテミス"], epithet: "白き導き猫", classId: "trainer", elementId: "light", subElementId: "wind", hp: 136, atk: 24, spd: 29, form: "cat", species: "smartemis", s1: ["爪の連撃", 220, "light"], d1: "白い爪で敵1体を連撃する。", s2: ["白猫の回復サポート", 150, "light"], d2: "白猫のサポートで味方1人のHPを回復する。", ab: ["白猫の絆", "味方全員が立っている間、白猫の絆でこうげきが1.2倍になる。"] },
  { name: "ダイアナ", aliases: ["ダイアナ", "Diana", "ダイアナ（セーラームーン）"], epithet: "未来の子猫", classId: "trainer", elementId: "lovely", subElementId: "light", hp: 128, atk: 22, spd: 31, form: "cat", species: "smdiana", s1: ["子猫のじゃれつき", 215, "lovely"], d1: "子猫のじゃれつきで敵1体を惑わす。中確率で幻状態にする。", s2: ["鈴の回復コール", 150, "light"], d2: "鈴の音で味方1人のHPを回復する。", ab: ["子猫の再生", "ターン終了時に、子猫の回復力で最大HPの10%を回復する。"] },
  { name: "クイーン・セレニティ", aliases: ["クイーン・セレニティ", "Queen Serenity", "セレニティ", "月の女王セレニティ"], epithet: "シルバー・ミレニアムの女王", classId: "mage", elementId: "light", subElementId: "lovely", hp: 196, atk: 33, spd: 22, form: "humanoid", species: "smserenity", s1: ["ムーン・ライト・ジャッジメント", 255, "light"], d1: "月の裁きの光で敵1体を遠距離から撃ち抜く。", s2: ["月の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["女王の威厳", "女王の威厳で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "火球皇女", aliases: ["火球皇女", "プリンセス火球", "Princess Kakyuu", "カキュウ", "セーラーカキュウ"], epithet: "金木星の皇女", classId: "mage", elementId: "flame", subElementId: "light", hp: 180, atk: 31, spd: 24, form: "humanoid", species: "smkakyuu", s1: ["火球の炎弾", 250, "flame"], d1: "火球の炎弾で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["皇女の回復香", 155, "light"], d2: "皇女の香炉の煙で味方1人のHPを回復する。", ab: ["皇女の意地", "HPが半分以下になると、皇女の意地でこうげきが1.3倍になる。"] },
  { name: "星野光", aliases: ["星野光", "セーラースターファイター", "Sailor Star Fighter", "Seiya Kou", "スリーライツの星野"], epithet: "流れ星のリーダー", classId: "hero", elementId: "dark", subElementId: "light", hp: 174, atk: 32, spd: 30, form: "humanoid", species: "smseiya", s1: ["スター・シリアス・レーザー", 255, "dark"], d1: "星のレーザーで敵1体を遠距離から撃ち抜く。30%の確率で自分のこうげきが1段階上がる。", s2: ["流れ星の回復ライト", 150, "light"], d2: "流れ星の光で味方1人のHPを回復する。", ab: ["スターの疾走", "HPが半分以下になると、スターの疾走で、すばやさが1.5倍になる。"] },
  { name: "大気光", aliases: ["大気光", "セーラースターメイカー", "Sailor Star Maker", "Taiki Kou", "スリーライツの大気"], epithet: "星の詩人", classId: "mage", elementId: "dark", subElementId: "water", hp: 168, atk: 30, spd: 26, form: "humanoid", species: "smtaiki", s1: ["スター・センシティブ・インフェルノ", 105, "dark"], d1: "星の炎で敵全体を遠距離から焼く。中確率でやけど状態にする。", s2: ["詩人の回復バラード", 150, "light"], d2: "詩人のバラードで味方1人のHPを回復する。", ab: ["詩人の勘", "詩人の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "夜天光", aliases: ["夜天光", "セーラースターヒーラー", "Sailor Star Healer", "Yaten Kou", "スリーライツの夜天"], epithet: "星のモデル", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 162, atk: 29, spd: 32, form: "humanoid", species: "smyaten", s1: ["スター・ジェントル・ユータス", 240, "dark"], d1: "星の子宮の力で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["星屑の回復シャワー", 150, "light"], d2: "星屑のシャワーで味方1人のHPを回復する。", ab: ["モデルの疾走", "HPが半分以下になると、モデルの疾走で、すばやさが1.5倍になる。"] },
  { name: "ちびちび", aliases: ["ちびちび", "セーラーちびちびムーン", "Chibi Chibi", "ちびちびムーン"], epithet: "謎の小さな子", classId: "mage", elementId: "lovely", subElementId: "light", hp: 140, atk: 26, spd: 27, form: "humanoid", species: "smchibichibi", s1: ["星の欠片の光", 230, "lovely"], d1: "星の欠片の光で敵1体を遠距離から撃ち抜く。", s2: ["ハートの回復お菓子", 150, "light"], d2: "ハートのお菓子で味方全員のHPを回復する。", ab: ["希望の光", "一度だけ、HPが0になるダメージを受けても希望の光でHP半分で復活する。"] },
  { name: "クイン・ベリル", aliases: ["クイン・ベリル", "ベリル", "Queen Beryl", "ベリル女王"], epithet: "ダーク・キングダムの女王", classId: "mage", elementId: "dark", subElementId: "horror", hp: 200, atk: 34, spd: 24, form: "humanoid", species: "smberyl", s1: ["闇の女王の雷撃", 260, "dark"], d1: "闇の雷で敵1体を遠距離から撃ち抜く。中確率で麻痺状態にする。", s2: ["闇の波動", 105, "dark"], d2: "闇の波動で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["女王の守り", "HPが半分以下になると、女王の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ジェダイト", aliases: ["ジェダイト", "Jadeite", "四天王ジェダイト"], epithet: "四天王の先鋒", classId: "knight", elementId: "dark", subElementId: "flame", hp: 172, atk: 30, spd: 26, form: "humanoid", species: "smjadeite", s1: ["念力の拘束", 235, "dark"], d1: "念力で敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["エナジーの吸収", 170, "dark"], d2: "敵1体から与えたダメージの半分を吸収する。", ab: ["四天王の意地", "HPが半分以下になると、四天王の意地でこうげきが1.3倍になる。"] },
  { name: "ネフライト", aliases: ["ネフライト", "Nephrite", "四天王ネフライト"], epithet: "星を読む四天王", classId: "mage", elementId: "dark", subElementId: "thunder", hp: 176, atk: 31, spd: 25, form: "humanoid", species: "smnephrite", s1: ["星の導きの雷", 250, "dark"], d1: "星の導きの雷で敵1体を遠距離から撃ち抜く。", s2: ["星読みの回復予知", 150, "light"], d2: "星読みの予知で味方1人のHPを回復する。", ab: ["星の勘", "星の勘で、ぼうぎょが上がって受けるダメージを15%減らす。"] },
  { name: "ゾイサイト", aliases: ["ゾイサイト", "Zoisite", "四天王ゾイサイト"], epithet: "美しき四天王", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 166, atk: 30, spd: 30, form: "humanoid", species: "smzoisite", s1: ["桜の花吹雪", 240, "dark"], d1: "桜の花吹雪で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["美しさの回復ポーズ", 150, "light"], d2: "美しいポーズで味方1人のHPを回復する。", ab: ["美しき疾走", "HPが半分以下になると、美しき疾走で、すばやさが1.5倍になる。"] },
  { name: "クンツァイト", aliases: ["クンツァイト", "Kunzite", "四天王クンツァイト"], epithet: "四天王の長", classId: "knight", elementId: "dark", subElementId: "ice", hp: 192, atk: 34, spd: 26, form: "humanoid", species: "smkunzite", s1: ["闇の剣の連撃", 265, "dark"], d1: "闇の剣で敵1体を連撃する。", s2: ["極寒の闇弾", 180, "dark"], d2: "極寒の闇弾で敵1体を遠距離から凍てつかせる。中確率で凍結状態にする。", ab: ["四天王の守り", "HPが半分以下になると、四天王の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "プリンス・デマンド", aliases: ["プリンス・デマンド", "デマンド", "Prince Demande", "ディマンド", "デマンド王子"], epithet: "ブラック・ムーンの王子", classId: "mage", elementId: "dark", subElementId: "faker", hp: 194, atk: 33, spd: 27, form: "humanoid", species: "smdemand", s1: ["邪眼の催眠光", 245, "dark"], d1: "邪眼の光で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["王子の回復タクト", 150, "light"], d2: "王子のタクトで味方1人のHPを回復する。", ab: ["王子の執念", "HPが1/3以下になると、王子の執念でこうげきが1.5倍になる。"] },
  { name: "サフィール", aliases: ["サフィール", "Saphir", "サファイア", "サフィール王子"], epithet: "憂いの王子", classId: "mage", elementId: "dark", subElementId: "ice", hp: 170, atk: 29, spd: 25, form: "humanoid", species: "smsaphir", s1: ["憂いの氷弾", 240, "dark"], d1: "憂いの氷弾で敵1体を遠距離から凍てつかせる。中確率で凍結状態にする。", s2: ["兄への回復想い", 150, "light"], d2: "兄への想いで味方1人のHPを回復する。", ab: ["憂いの再生", "ターン終了時に、憂いの心で最大HPの10%を回復する。"] },
  { name: "エスメロード", aliases: ["エスメロード", "Esmeraude", "エスメラルド", "翠のエスメロード"], epithet: "翠の貴婦人", classId: "mage", elementId: "dark", subElementId: "wind", hp: 168, atk: 30, spd: 26, form: "humanoid", species: "smesmeraude", s1: ["翠の扇の突風", 245, "dark"], d1: "翠の扇の突風で敵1体を遠距離から吹き飛ばす。", s2: ["貴婦人の回復エレガンス", 150, "light"], d2: "貴婦人のエレガンスで味方1人のHPを回復する。", ab: ["貴婦人の意地", "HPが半分以下になると、貴婦人の意地でこうげきが1.3倍になる。"] },
  { name: "ルベウス", aliases: ["ルベウス", "Rubeus", "紅のルベウス"], epithet: "紅の戦士", classId: "hero", elementId: "flame", subElementId: "dark", hp: 182, atk: 32, spd: 28, form: "humanoid", species: "smrubeus", s1: ["紅の炎弾", 250, "flame"], d1: "紅の炎弾で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["紅の回復オーラ", 150, "light"], d2: "紅のオーラで味方1人のHPを回復する。", ab: ["紅の意地", "HPが半分以下になると、紅の意地でこうげきが1.3倍になる。"] },
  { name: "ブラック・レディ", aliases: ["ブラック・レディ", "Black Lady", "ブラックレディ"], epithet: "闇に堕ちた姫", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 184, atk: 33, spd: 27, form: "humanoid", species: "smblacklady", s1: ["ルナPの闇変形", 255, "dark"], d1: "ルナPを闇の武器に変え、敵1体を遠距離から撃ち抜く。", s2: ["闇の回復ドレス", 150, "dark"], d2: "闇のドレスの力で味方1人のHPを回復する。", ab: ["闇の昂り", "HPが1/3以下になると、闇の昂りでこうげきが1.5倍になる。"] },
  { name: "ワイズマン", aliases: ["ワイズマン", "デス・ファントム", "Wiseman", "Death Phantom"], epithet: "死の使者", classId: "mage", elementId: "dark", subElementId: "horror", hp: 210, atk: 35, spd: 21, form: "ghost", species: "smwiseman", s1: ["デス・ファントムの裁き", 285, "dark"], d1: "死の裁きで敵1体を闇に葬る。クールタイム2ターン。", s2: ["邪悪な水晶の波動", 105, "dark"], d2: "邪悪な水晶の波動で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["死の再生", "ターン終了時に、死の力で最大HPの10%を回復する。"] },
  { name: "カオリナイト", aliases: ["カオリナイト", "Kaolinite", "カオリ", "カオリナイト（セーラームーン）"], epithet: "デス・バスターズの女幹部", classId: "mage", elementId: "horror", subElementId: "dark", hp: 174, atk: 31, spd: 25, form: "humanoid", species: "smkaolinite", s1: ["ダイモーンの卵の投擲", 245, "horror"], d1: "ダイモーンの卵を投げつけ、敵1体を遠距離から撃ち抜く。", s2: ["女幹部の回復実験", 150, "light"], d2: "女幹部の実験薬で味方1人のHPを回復する。", ab: ["幹部の意地", "HPが半分以下になると、幹部の意地でこうげきが1.3倍になる。"] },
  { name: "セーラーギャラクシア", aliases: ["セーラーギャラクシア", "ギャラクシア", "Sailor Galaxia", "Galaxia"], epithet: "銀河の支配者", classId: "mage", elementId: "light", subElementId: "dark", hp: 220, atk: 37, spd: 29, form: "humanoid", species: "smgalaxia", s1: ["ギャラクティカ・インフレーション", 280, "light"], d1: "銀河の力を膨張させ、敵1体を撃ち抜く。クールタイム2ターン。", s2: ["スターシードの吸収", 180, "dark"], d2: "敵1体のスターシードを奪い、与えたダメージの半分を吸収する。", ab: ["銀河の覇気", "HPが1/3以下になると、銀河の覇気でこうげきが1.5倍になる。"] },
  { name: "エイル", aliases: ["エイル", "Ail", "エイル（セーラームーン）", "魔界樹のエイル"], epithet: "魔界樹の兄", classId: "mage", elementId: "wind", subElementId: "dark", hp: 164, atk: 29, spd: 27, form: "humanoid", species: "smeil", s1: ["魔界樹の蔦撃ち", 240, "wind"], d1: "魔界樹の蔦で敵1体を遠距離から打ち据える。", s2: ["笛の回復メロディ", 150, "light"], d2: "笛のメロディで味方1人のHPを回復する。", ab: ["異星の疾走", "HPが半分以下になると、異星の疾走で、すばやさが1.5倍になる。"] },
  { name: "アン（セーラームーン）", aliases: ["アン（セーラームーン）", "魔界樹のアン", "An", "アン（魔界樹）"], epithet: "魔界樹の妹", classId: "mage", elementId: "lovely", subElementId: "dark", hp: 160, atk: 28, spd: 28, form: "humanoid", species: "smann", s1: ["カーディアンの召喚", 235, "lovely"], d1: "カーディアンを召喚し、敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["妹の回復ハーブ", 150, "light"], d2: "妹のハーブで味方1人のHPを回復する。", ab: ["魔界樹の再生", "ターン終了時に、魔界樹の力で最大HPの10%を回復する。"] },
  { name: "ネヘレニア", aliases: ["ネヘレニア", "Queen Nehelenia", "ネヘレニア女王", "死の月の女王"], epithet: "死の月の女王", classId: "mage", elementId: "dark", subElementId: "horror", hp: 198, atk: 34, spd: 23, form: "humanoid", species: "smnehelenia", s1: ["悪夢の鏡の光", 255, "dark"], d1: "悪夢の鏡の光で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["悪夢の回復宴", 150, "light"], d2: "悪夢の宴で味方1人のHPを回復する。", ab: ["悪夢の守り", "HPが半分以下になると、悪夢の守りでぼうぎょが上がって受けるダメージを25%減らす。"] }
];
export var SM_SPLR_NAMES = new Set(["月野うさぎ", "ワイズマン", "セーラーギャラクシア"]);
export function generateSMCard(name) {
  const def = SM_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return SM_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of SM_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var NB_DEFS = [
  { name: "鵺野鳴介", aliases: ["鵺野鳴介", "ぬ〜べ〜", "ぬーべー", "地獄先生ぬ〜べ〜", "Nube", "Meisuke Nueno", "鵺野先生"], epithet: "鬼の手を宿す熱血教師", classId: "hero", elementId: "light", subElementId: "brave", hp: 240, atk: 37, spd: 27, form: "humanoid", species: "nbnuube", s1: ["鬼の手・解放", 290, "light"], d1: "封印されし鬼の手を解放し、敵1体を霊力の爪で切り裂く。クールタイム2ターン。", s2: ["白衣観音経", 240, "light"], d2: "白衣観音経の力を放ち、敵1体を遠距離から撃ち抜く。", ab: ["生徒を守る心", "一度だけ、HPが0になるダメージを受けても生徒を守る心でHP半分で復活する。"] },
  { name: "玉藻京介", aliases: ["玉藻京介", "玉藻", "Tamamo Kyosuke", "妖狐玉藻", "玉藻先生"], epithet: "四百年生きる妖狐", classId: "mage", elementId: "flame", subElementId: "faker", hp: 225, atk: 36, spd: 30, form: "humanoid", species: "nbtamamo", s1: ["妖狐の炎", 260, "flame"], d1: "妖狐の狐火で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["人化の術の回復", 155, "light"], d2: "妖力と医術で味方1人のHPを回復する。", ab: ["妖狐の再生", "ターン終了時に、妖狐の妖力で最大HPの10%を回復する。"] },
  { name: "ゆきめ", aliases: ["ゆきめ", "雪女ゆきめ", "Yukime", "雪ん子ゆきめ"], epithet: "一途な雪女", classId: "mage", elementId: "ice", subElementId: "water", hp: 172, atk: 30, spd: 26, form: "humanoid", species: "nbyukime", s1: ["吹雪の舞", 250, "ice"], d1: "吹雪を巻き起こし、敵1体を遠距離から凍てつかせる。中確率で凍結状態にする。", s2: ["氷柱の連弾", 225, "ice"], d2: "鋭い氷柱を連射し、敵1体を撃ち抜く。", ab: ["雪女の意地", "HPが半分以下になると、雪女の意地でこうげきが1.3倍になる。"] },
  { name: "葉月いずな", aliases: ["葉月いずな", "いずな", "Izuna Hazuki", "霊媒師いずな", "イタコのいずな"], epithet: "見習いイタコの少女", classId: "priest", elementId: "horror", subElementId: "faker", hp: 160, atk: 29, spd: 31, form: "humanoid", species: "nbizuna", s1: ["管狐の襲撃", 235, "horror"], d1: "管狐を放ち、敵1体を襲わせる。", s2: ["降霊の回復札", 150, "light"], d2: "霊札の力で味方1人のHPを回復する。", ab: ["イタコの疾走", "HPが半分以下になると、イタコの疾走で、すばやさが1.5倍になる。"] },
  { name: "立野広", aliases: ["立野広", "広", "Hiroshi Tateno", "立野広（ぬ〜べ〜）"], epithet: "勇気あるクラスの中心", classId: "hero", elementId: "brave", subElementId: "normal", hp: 168, atk: 30, spd: 29, form: "humanoid", species: "nbhiro", s1: ["勇気の突撃", 245, "brave"], d1: "勇気を振り絞り、敵1体に真っ向から突撃する。", s2: ["サッカーボールの強打", 190, "normal"], d2: "サッカーボールを遠距離から蹴り込み、敵1体を惑わす。中確率で幻状態にする。", ab: ["勇気の意地", "HPが半分以下になると、勇気の意地でこうげきが1.3倍になる。"] },
  { name: "細川美樹", aliases: ["細川美樹", "美樹", "Miki Hosokawa", "細川美樹（ぬ〜べ〜）"], epithet: "噂好きのムードメーカー", classId: "trainer", elementId: "lovely", subElementId: "normal", hp: 150, atk: 26, spd: 30, form: "humanoid", species: "nbmiki", s1: ["学校一の噂話", 215, "lovely"], d1: "凄い噂を広め、敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["応援の回復コール", 150, "light"], d2: "元気な応援で味方1人のHPを回復する。", ab: ["噂の疾走", "HPが半分以下になると、噂の疾走で、すばやさが1.5倍になる。"] },
  { name: "稲葉郷子", aliases: ["稲葉郷子", "郷子", "Kyoko Inaba", "稲葉郷子（ぬ〜べ〜）"], epithet: "勝ち気なスポーツ少女", classId: "hero", elementId: "battle", subElementId: "wind", hp: 165, atk: 31, spd: 30, form: "humanoid", species: "nbkyoko", s1: ["バットのフルスイング", 250, "battle"], d1: "バットを思い切り振り抜き、敵1体を叩き伏せる。", s2: ["疾風の連打", 200, "wind"], d2: "素早い連打で敵1体を打ち据える。", ab: ["勝ち気な意地", "HPが半分以下になると、勝ち気な意地でこうげきが1.3倍になる。"] },
  { name: "栗田まこと", aliases: ["栗田まこと", "まこと", "Makoto Kurita", "栗田まこと（ぬ〜べ〜）"], epithet: "臆病な優しい少年", classId: "trainer", elementId: "normal", subElementId: "horror", hp: 140, atk: 24, spd: 24, form: "humanoid", species: "nbmakoto", s1: ["怯えの悲鳴", 200, "horror"], d1: "恐怖の悲鳴で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["守りの回復お守り", 150, "light"], d2: "お守りの力で味方1人のHPを回復する。", ab: ["臆病な守り", "HPが半分以下になると、臆病な守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "山口晶", aliases: ["山口晶", "晶", "Akira Yamaguchi", "山口晶（ぬ〜べ〜）"], epithet: "冷静な少年画家", classId: "mage", elementId: "earth", subElementId: "normal", hp: 158, atk: 28, spd: 27, form: "humanoid", species: "nbakira", s1: ["絵筆の斬撃", 230, "earth"], d1: "大きな絵筆で敵1体を斬りつける。", s2: ["写生の回復スケッチ", 150, "light"], d2: "優しい写生の力で味方1人のHPを回復する。", ab: ["画家の守り", "HPが半分以下になると、画家の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "高橋律子", aliases: ["高橋律子", "律子", "律子先生", "Ritsuko Takahashi"], epithet: "童守小のマドンナ先生", classId: "priest", elementId: "light", subElementId: "lovely", hp: 170, atk: 28, spd: 24, form: "humanoid", species: "nbritsuko", s1: ["教科書の裁き", 225, "light"], d1: "分厚い教科書で敵1体を叩き伏せる。", s2: ["先生の回復の言葉", 160, "light"], d2: "優しい言葉で味方1人のHPを回復する。", ab: ["先生の守り", "HPが半分以下になると、先生の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "覇鬼", aliases: ["覇鬼", "ばき", "Baki", "鬼の手の覇鬼"], epithet: "鬼の手に封じられし鬼", classId: "monster", elementId: "dark", subElementId: "flame", hp: 215, atk: 36, spd: 22, form: "golem", species: "nbbaki", s1: ["鬼の爪の蹂躙", 275, "dark"], d1: "巨大な鬼の爪で敵1体を蹂躙する。", s2: ["地獄の炎弾", 105, "flame"], d2: "地獄の炎で敵全体を遠距離から焼く。中確率でやけど状態にする。", ab: ["鬼の手の暴走", "HPが1/3以下になると、鬼の手の暴走でこうげきが1.5倍になる。"] },
  { name: "絶鬼", aliases: ["絶鬼", "ぜっき", "Zekki", "覇鬼の兄"], epithet: "覇鬼の兄たる最強の鬼", classId: "monster", elementId: "dark", subElementId: "ice", hp: 205, atk: 34, spd: 20, form: "golem", species: "nbzekki", s1: ["凍てつく鬼爪", 265, "dark"], d1: "冷気を帯びた鬼爪で敵1体を斬り裂く。中確率で凍結状態にする。", s2: ["吹雪の咆哮", 105, "ice"], d2: "吹雪の咆哮で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["鬼の守り", "HPが半分以下になると、鬼の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "眠鬼", aliases: ["眠鬼", "みんき", "Minki", "鬼の妹"], epithet: "眠りを愛する鬼の妹", classId: "monster", elementId: "horror", subElementId: "lovely", hp: 150, atk: 27, spd: 21, form: "humanoid", species: "nbminki", s1: ["夢喰いの眠り", 230, "horror"], d1: "夢の力で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["夢の回復まくら", 150, "light"], d2: "安らかな夢で味方1人のHPを回復する。", ab: ["夢の再生", "ターン終了時に、夢の力で最大HPの10%を回復する。"] },
  { name: "麒麟", aliases: ["麒麟", "きりん", "Kirin", "聖獣麒麟"], epithet: "泰平に現れる聖獣", classId: "monster", elementId: "light", subElementId: "wind", hp: 200, atk: 33, spd: 28, form: "beast", species: "nbkirin", s1: ["聖獣の角撃", 260, "light"], d1: "聖なる角で敵1体を突き上げる。", s2: ["麒麟の回復の息吹", 160, "light"], d2: "聖獣の息吹で味方1人のHPを回復する。", ab: ["聖獣の加護", "一度だけ、HPが0になるダメージを受けても聖獣の加護でHP半分で復活する。"] },
  { name: "鵺野美奈子", aliases: ["鵺野美奈子", "美奈子先生", "美奈子", "Minako", "ぬ〜べ〜の恩師"], epithet: "命を懸けた恩師", classId: "priest", elementId: "light", subElementId: "horror", hp: 180, atk: 30, spd: 23, form: "ghost", species: "nbminako", s1: ["封印の経文", 250, "light"], d1: "封印の経文を唱え、敵1体を遠距離から撃ち抜く。", s2: ["恩師の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["恩師の加護", "一度だけ、HPが0になるダメージを受けても恩師の加護でHP半分で復活する。"] },
  { name: "ざしきわらし", aliases: ["ざしきわらし", "座敷童子", "Zashiki-warashi", "座敷わらし"], epithet: "福を呼ぶ座敷の子", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 135, atk: 23, spd: 29, form: "humanoid", species: "nbzashiki", s1: ["小判の投擲", 215, "earth"], d1: "黄金の小判を投げつけ、敵1体を遠距離から撃ち抜く。", s2: ["福の回復お年玉", 150, "light"], d2: "福のお年玉で味方1人のHPを回復する。", ab: ["福の再生", "ターン終了時に、福の力で最大HPの10%を回復する。"] },
  { name: "てけてけ（ぬ〜べ〜）", aliases: ["てけてけ（ぬ〜べ〜）", "テケテケ（ぬ〜べ〜）", "ぬ〜べ〜のてけてけ"], epithet: "線路を這う学校の怪談", classId: "monster", elementId: "horror", subElementId: "dark", hp: 165, atk: 31, spd: 33, form: "ghost", species: "nbteketeke", s1: ["這い寄る爪撃", 255, "horror"], d1: "恐ろしい速さで這い寄り、敵1体を爪で斬りつける。", s2: ["線路の恐怖の声", 180, "horror"], d2: "線路に響く声で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["線路の疾走", "HPが半分以下になると、線路の疾走で、すばやさが1.5倍になる。"] },
  { name: "口裂け女（ぬ〜べ〜）", aliases: ["口裂け女（ぬ〜べ〜）", "ぬ〜べ〜の口裂け女", "裂け女（ぬ〜べ〜）"], epithet: "ハサミを持つ都市伝説", classId: "monster", elementId: "horror", subElementId: "dark", hp: 170, atk: 30, spd: 27, form: "humanoid", species: "nbkuchisake", s1: ["ハサミの斬撃", 250, "horror"], d1: "大きなハサミで敵1体を斬りつける。", s2: ["美しさの恐怖の問い", 190, "horror"], d2: "恐ろしい問いかけで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["恐怖の意地", "HPが半分以下になると、恐怖の意地でこうげきが1.3倍になる。"] },
  { name: "人体模型", aliases: ["人体模型", "理科室の人体模型", "人体模型（ぬ〜べ〜）"], epithet: "夜の理科室を歩く模型", classId: "monster", elementId: "horror", subElementId: "earth", hp: 175, atk: 29, spd: 18, form: "golem", species: "nbmodel", s1: ["骨格の締め付け", 240, "horror"], d1: "骨と筋肉の腕で敵1体を締め付ける。中確率で麻痺状態にする。", s2: ["筋肉の連打", 200, "earth"], d2: "剥き出しの筋肉で敵1体を連打する。", ab: ["模型の守り", "HPが半分以下になると、模型の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "メリーさん（ぬ〜べ〜）", aliases: ["メリーさん（ぬ〜べ〜）", "ぬ〜べ〜のメリーさん", "人形メリー（ぬ〜べ〜）"], epithet: "電話をかける人形", classId: "monster", elementId: "horror", subElementId: "lovely", hp: 160, atk: 29, spd: 25, form: "humanoid", species: "nbmary", s1: ["電話の呼び声", 235, "horror"], d1: "不気味な電話の声で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["人形の回復ドレス", 150, "light"], d2: "人形のドレスの力で味方1人のHPを回復する。", ab: ["人形の再生", "ターン終了時に、人形の力で最大HPの10%を回復する。"] },
  { name: "まくら返し", aliases: ["まくら返し", "枕返し", "Makura-gaeshi"], epithet: "枕を返す悪戯妖怪", classId: "monster", elementId: "horror", subElementId: "wind", hp: 130, atk: 22, spd: 30, form: "humanoid", species: "nbmakura", s1: ["枕の投擲", 210, "horror"], d1: "枕を投げつけ、敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["眠りの回復まくら", 150, "light"], d2: "心地よい眠りで味方1人のHPを回復する。", ab: ["悪戯の疾走", "HPが半分以下になると、悪戯の疾走で、すばやさが1.5倍になる。"] },
  { name: "二口女", aliases: ["二口女", "ふたくちおんな", "Futakuchi-onna"], epithet: "後頭部に口を持つ女", classId: "monster", elementId: "horror", subElementId: "dark", hp: 155, atk: 28, spd: 24, form: "humanoid", species: "nbfutakuchi", s1: ["髪の捕食", 240, "horror"], d1: "髪を伸ばして敵1体を捕らえ、与えたダメージの半分を吸収する。", s2: ["飢えの悲鳴", 180, "horror"], d2: "二つ目の口の悲鳴で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["飢えの意地", "HPが半分以下になると、飢えの意地でこうげきが1.3倍になる。"] },
  { name: "二宮金次郎像", aliases: ["二宮金次郎像", "金次郎像", "二宮金次郎", "Kinjiro Ninomiya"], epithet: "夜歩く学校の銅像", classId: "monster", elementId: "earth", subElementId: "horror", hp: 185, atk: 30, spd: 17, form: "golem", species: "nbkinjiro", s1: ["薪割りの一撃", 245, "earth"], d1: "薪の束を担いだ銅像が敵1体を叩き伏せる。", s2: ["読書の回復の教え", 150, "light"], d2: "勤勉の教えで味方1人のHPを回復する。", ab: ["銅像の守り", "HPが半分以下になると、銅像の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "からかさ小僧", aliases: ["からかさ小僧", "唐傘小僧", "傘お化け", "Karakasa-kozo"], epithet: "一本足の傘お化け", classId: "monster", elementId: "wind", subElementId: "water", hp: 145, atk: 26, spd: 31, form: "golem", species: "nbkarakasa", s1: ["舌のビンタ", 225, "wind"], d1: "長い舌で敵1体を叩く。", s2: ["雨の回復シャワー", 150, "light"], d2: "恵みの雨で味方1人のHPを回復する。", ab: ["傘の疾走", "HPが半分以下になると、傘の疾走で、すばやさが1.5倍になる。"] },
  { name: "一反木綿", aliases: ["一反木綿", "いったんもめん", "Ittan-momen"], epithet: "夜空を舞う布の妖怪", classId: "monster", elementId: "wind", subElementId: "horror", hp: 150, atk: 27, spd: 32, form: "ghost", species: "nbittan", s1: ["布の巻き付き", 235, "wind"], d1: "長い布で敵1体に巻き付く。中確率で麻痺状態にする。", s2: ["夜風の回復の羽ばたき", 150, "light"], d2: "夜風の羽ばたきで味方1人のHPを回復する。", ab: ["布の守り", "HPが半分以下になると、布の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "河童", aliases: ["河童", "かっぱ", "Kappa", "川の河童"], epithet: "頭の皿が命の川妖怪", classId: "monster", elementId: "water", subElementId: "earth", hp: 160, atk: 29, spd: 27, form: "beast", species: "nbkappa", s1: ["頭皿の水弾", 240, "water"], d1: "頭の皿の水を放ち、敵1体を遠距離から撃ち抜く。", s2: ["胡瓜の回復", 150, "light"], d2: "大好物の胡瓜で味方1人のHPを回復する。", ab: ["河童の守り", "HPが半分以下になると、河童の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "猫又", aliases: ["猫又", "ねこまた", "Nekomata", "二尾の猫妖怪"], epithet: "尾の分かれた老猫", classId: "monster", elementId: "horror", subElementId: "flame", hp: 155, atk: 29, spd: 32, form: "cat", species: "nbnekomata", s1: ["猫又の爪連撃", 245, "horror"], d1: "二本の尾を振り、敵1体を爪で連撃する。", s2: ["踊りの回復三味線", 150, "light"], d2: "三味線の踊りで味方1人のHPを回復する。", ab: ["猫又の疾走", "HPが半分以下になると、猫又の疾走で、すばやさが1.5倍になる。"] },
  { name: "モスマン", aliases: ["モスマン", "Mothman", "蛾男"], epithet: "赤い目の翼人", classId: "monster", elementId: "horror", subElementId: "wind", hp: 170, atk: 31, spd: 33, form: "bird", species: "nbmothman", s1: ["赤い目の威圧", 240, "horror"], d1: "赤く光る目で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["羽ばたきの突風", 200, "wind"], d2: "巨大な翼の突風で敵1体を吹き飛ばす。", ab: ["モスマンの疾走", "HPが半分以下になると、モスマンの疾走で、すばやさが1.5倍になる。"] },
  { name: "化け狸", aliases: ["化け狸", "ばけだぬき", "Bake-danuki", "狸の妖怪"], epithet: "葉っぱで化ける狸", classId: "monster", elementId: "earth", subElementId: "faker", hp: 165, atk: 28, spd: 26, form: "beast", species: "nbtanuki", s1: ["葉っぱの幻術", 235, "faker"], d1: "葉っぱの幻術で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["狸の回復の酒盛り", 150, "light"], d2: "楽しい酒盛りで味方1人のHPを回復する。", ab: ["化け狸の意地", "HPが半分以下になると、化け狸の意地でこうげきが1.3倍になる。"] },
  { name: "九尾の狐", aliases: ["九尾の狐", "九尾", "きゅうび", "Kyubi", "九尾狐"], epithet: "九本の尾を持つ大妖狐", classId: "monster", elementId: "flame", subElementId: "light", hp: 205, atk: 34, spd: 29, form: "beast", species: "nbkyubi", s1: ["九尾の狐火", 260, "flame"], d1: "九尾の狐火で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["月下の回復の舞", 155, "light"], d2: "月下の舞で味方1人のHPを回復する。", ab: ["九尾の再生", "ターン終了時に、九尾の妖力で最大HPの10%を回復する。"] }
];
export var NB_SPLR_NAMES = new Set(["鵺野鳴介", "玉藻京介", "覇鬼"]);
export function generateNBCard(name) {
  const def = NB_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return NB_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of NB_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var DA_DEFS = [
  { name: "ラーハルト", aliases: ["ラーハルト", "Larhart", "竜騎衆ラーハルト", "陸戦騎ラーハルト"], epithet: "竜騎衆最強の槍使い", classId: "hero", elementId: "dragon", subElementId: "battle", hp: 185, atk: 34, spd: 33, form: "humanoid", species: "dalarhart", s1: ["天空の槍撃", 270, "dragon"], d1: "作中最速の槍で敵1体を突き抜ける。", s2: ["疾風の連槍", 230, "battle"], d2: "残像を生む速さで敵1体を連続で突く。", ab: ["最速の疾走", "HPが半分以下になると、最速の疾走で、すばやさが1.5倍になる。"] },
  { name: "ボラホーン", aliases: ["ボラホーン", "Borahorn", "海戦騎ボラホーン"], epithet: "竜騎衆の海戦騎", classId: "monster", elementId: "water", subElementId: "dragon", hp: 190, atk: 33, spd: 20, form: "beast", species: "daborahorn", s1: ["海竜の突撃", 250, "water"], d1: "海竜の力で敵1体に突撃する。", s2: ["大渦の渦巻き", 105, "water"], d2: "大渦を起こし、敵全体を遠距離から巻き込む。", ab: ["深海の守り", "HPが半分以下になると、深海の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ガルダンディー", aliases: ["ガルダンディー", "Galdandy", "空戦騎ガルダンディー"], epithet: "竜騎衆の空戦騎", classId: "monster", elementId: "wind", subElementId: "dragon", hp: 175, atk: 32, spd: 31, form: "bird", species: "dagaldandy", s1: ["天空の爪撃", 250, "wind"], d1: "空から急降下し、敵1体を爪で斬る。", s2: ["竜巻の翼", 240, "wind"], d2: "竜巻の翼で敵1体を遠距離から吹き飛ばす。中確率で麻痺状態にする。", ab: ["空駆ける疾走", "HPが半分以下になると、空駆ける疾走で、すばやさが1.5倍になる。"] },
  { name: "ブラス", aliases: ["ブラス", "Brass", "ブラスじいさん", "ダイの育ての親"], epithet: "ダイを育てた優しい鬼", classId: "priest", elementId: "normal", subElementId: "earth", hp: 150, atk: 24, spd: 20, form: "humanoid", species: "dabrass", s1: ["じいさんの説教", 200, "normal"], d1: "長い説教で敵1体を惑わす。中確率で混乱状態にする。", s2: ["じいさんの回復まじない", 150, "light"], d2: "まじないで味方1人のHPを回復する。", ab: ["長生きの再生", "ターン終了時に、長生きの力で最大HPの10%を回復する。"] },
  { name: "バルトス", aliases: ["バルトス", "Bartos", "地獄の騎士バルトス"], epithet: "地獄門を守る骸骨騎士", classId: "monster", elementId: "dark", subElementId: "battle", hp: 180, atk: 32, spd: 22, form: "golem", species: "dabartos", s1: ["骸骨騎士の剣", 255, "dark"], d1: "六本の剣で敵1体を斬りつける。", s2: ["地獄の突き", 230, "dark"], d2: "地獄の騎士の突きで敵1体を貫く。", ab: ["騎士の意地", "HPが半分以下になると、騎士の意地でこうげきが1.3倍になる。"] },
  { name: "キギロ", aliases: ["キギロ", "Kigiro"], epithet: "バルトスの腹心", classId: "monster", elementId: "dark", subElementId: "faker", hp: 160, atk: 28, spd: 26, form: "humanoid", species: "dakigiro", s1: ["奸計の突き", 230, "dark"], d1: "奸計めぐらせた突きで敵1体を刺す。", s2: ["命の吸収", 235, "dark"], d2: "敵1体を斬り、与えたダメージの半分を吸収する。", ab: ["参謀の守り", "HPが半分以下になると、参謀の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ガンガディア", aliases: ["ガンガディア", "Gangadia"], epithet: "怪力の魔軍士官", classId: "monster", elementId: "battle", subElementId: "earth", hp: 185, atk: 33, spd: 18, form: "golem", species: "dagangadia", s1: ["怪力の棍棒", 255, "battle"], d1: "巨大な棍棒で敵1体を叩き潰す。", s2: ["大地の踏み潰し", 240, "earth"], d2: "大地を踏み鳴らし、敵1体を潰す。", ab: ["怪力の守り", "HPが半分以下になると、怪力の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "マトリフ", aliases: ["マトリフ", "Matoriv", "大魔道士マトリフ"], epithet: "伝説の大魔道士", classId: "mage", elementId: "flame", subElementId: "wind", hp: 165, atk: 33, spd: 25, form: "humanoid", species: "damatoriv", s1: ["メラゾーマの極み", 270, "flame"], d1: "極めたメラゾーマで敵1体を遠距離から焼く。", s2: ["バギクロスの極み", 250, "wind"], d2: "極めたバギクロスで敵1体を遠距離から斬る。", ab: ["大魔道士の意地", "HPが半分以下になると、大魔道士の意地でこうげきが1.3倍になる。"] },
  { name: "ロカ", aliases: ["ロカ", "Roka", "戦士ロカ"], epithet: "マァムの父たる戦士", classId: "hero", elementId: "battle", subElementId: "normal", hp: 170, atk: 30, spd: 24, form: "humanoid", species: "daroka", s1: ["戦士の剣撃", 245, "battle"], d1: "戦士の剣で敵1体を斬る。", s2: ["守りの構え撃", 210, "battle"], d2: "家族を守る構えから敵1体を斬る。", ab: ["父の守り", "HPが半分以下になると、父の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "レイラ", aliases: ["レイラ", "Leila", "僧侶レイラ"], epithet: "戦う僧侶", classId: "priest", elementId: "light", subElementId: "battle", hp: 165, atk: 29, spd: 27, form: "humanoid", species: "daleila", s1: ["僧侶の杖撃", 235, "light"], d1: "僧侶の杖で敵1体を打つ。", s2: ["ザオリク", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["僧侶の守り", "HPが半分以下になると、僧侶の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ジャンク", aliases: ["ジャンク", "Jank", "商人ジャンク", "ポップの父"], epithet: "旅の商人", classId: "trainer", elementId: "normal", subElementId: "earth", hp: 150, atk: 25, spd: 22, form: "humanoid", species: "dajank", s1: ["商人の棍棒", 215, "normal"], d1: "護身の棍棒で敵1体を打つ。", s2: ["投げ売りの石弾", 200, "normal"], d2: "石弾を投げ、敵1体を遠距離から撃つ。", ab: ["商人の意地", "HPが半分以下になると、商人の意地でこうげきが1.3倍になる。"] },
  { name: "ステイヌ", aliases: ["ステイヌ", "Stein", "ポップの母"], epithet: "ポップの優しい母", classId: "trainer", elementId: "normal", subElementId: "lovely", hp: 145, atk: 23, spd: 23, form: "humanoid", species: "dasteinu", s1: ["母の平手打ち", 205, "normal"], d1: "愛ある平手打ちで敵1体を打つ。", s2: ["母の回復の手料理", 150, "light"], d2: "手料理で味方1人のHPを回復する。", ab: ["母の守り", "HPが半分以下になると、母の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "メルル", aliases: ["メルル", "Merle", "占い師メルル"], epithet: "運命を見る占い師", classId: "mage", elementId: "lovely", subElementId: "light", hp: 140, atk: 25, spd: 27, form: "humanoid", species: "damerle", s1: ["占いの水晶撃", 215, "lovely"], d1: "水晶の光で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["癒しの占い回復", 150, "light"], d2: "占いの力で味方1人のHPを回復する。", ab: ["占いの疾走", "HPが半分以下になると、占いの疾走で、すばやさが1.5倍になる。"] },
  { name: "ノヴァ", aliases: ["ノヴァ", "Nova", "北の勇者ノヴァ"], epithet: "北の勇者", classId: "hero", elementId: "ice", subElementId: "battle", hp: 170, atk: 31, spd: 29, form: "humanoid", species: "danova", s1: ["オーロラブレード", 255, "ice"], d1: "オーロラの剣で敵1体を斬る。", s2: ["氷結の連撃", 225, "ice"], d2: "氷の剣で敵1体を連撃する。", ab: ["北の勇者の意地", "HPが半分以下になると、北の勇者の意地でこうげきが1.3倍になる。"] },
  { name: "ロン・ベルク", aliases: ["ロン・ベルク", "Lon Beruk", "伝説の武器職人"], epithet: "伝説の武器職人", classId: "trainer", elementId: "metal", subElementId: "flame", hp: 175, atk: 30, spd: 18, form: "humanoid", species: "dalonberuk", s1: ["鍛冶の鉄槌", 240, "metal"], d1: "鍛冶の鉄槌で敵1体を叩く。", s2: ["鍛冶場の炎弾", 235, "flame"], d2: "鍛冶場の炎で敵1体を遠距離から焼く。", ab: ["職人の守り", "HPが半分以下になると、職人の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "チウ", aliases: ["チウ", "Chiu", "鼠のチウ"], epithet: "武闘家を目指す鼠", classId: "priest", elementId: "earth", subElementId: "normal", hp: 135, atk: 23, spd: 32, form: "beast", species: "dachiu", s1: ["鼠の体当たり", 205, "earth"], d1: "小さな体で敵1体に体当たりする。", s2: ["仲間の回復笛", 150, "light"], d2: "笛の音で味方1人のHPを回復する。", ab: ["鼠の疾走", "HPが半分以下になると、鼠の疾走で、すばやさが1.5倍になる。"] },
  { name: "ヒム", aliases: ["ヒム", "Hym", "ポーンのヒム"], epithet: "忠義のポーン", classId: "monster", elementId: "metal", subElementId: "normal", hp: 195, atk: 34, spd: 24, form: "golem", species: "dahym", s1: ["剛拳の連打", 260, "metal"], d1: "オリハルコンの拳で敵1体を連打する。", s2: ["ポーンの突進", 235, "metal"], d2: "金属の体で敵1体に突進する。", ab: ["オリハルコンの守り", "HPが半分以下になると、オリハルコンの守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "シグマ（ダイの大冒険）", aliases: ["シグマ（ダイの大冒険）", "シグマ（ダイ）", "ルークのシグマ", "Sigma (Dai)"], epithet: "冷静なルーク", classId: "monster", elementId: "metal", subElementId: "dark", hp: 185, atk: 32, spd: 26, form: "golem", species: "dasigma", s1: ["ルークの長槍", 250, "metal"], d1: "長い槍で敵1体を突く。", s2: ["シャハルの鏡の反射", 230, "dark"], d2: "鏡で光を反射し、敵1体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["ルークの意地", "HPが半分以下になると、ルークの意地でこうげきが1.3倍になる。"] },
  { name: "アルビナス", aliases: ["アルビナス", "Albinass", "クイーンのアルビナス"], epithet: "高潔なクイーン", classId: "monster", elementId: "light", subElementId: "metal", hp: 180, atk: 33, spd: 28, form: "humanoid", species: "daalbinass", s1: ["クイーンの光弾", 255, "light"], d1: "光の弾で敵1体を遠距離から撃ち抜く。", s2: ["女王の裁き", 240, "light"], d2: "女王の剣で敵1体を裁く。", ab: ["女王の意地", "HPが半分以下になると、女王の意地でこうげきが1.3倍になる。"] },
  { name: "フェンブレン", aliases: ["フェンブレン", "Fenbren", "ナイトのフェンブレン"], epithet: "俊敏なナイト", classId: "monster", elementId: "dark", subElementId: "metal", hp: 185, atk: 33, spd: 30, form: "golem", species: "dafenbren", s1: ["ナイトの斬撃", 255, "dark"], d1: "馬頭の騎士の剣で敵1体を斬る。", s2: ["影の突撃", 230, "dark"], d2: "影のように駆け、敵1体に突撃する。", ab: ["ナイトの疾走", "HPが半分以下になると、ナイトの疾走で、すばやさが1.5倍になる。"] },
  { name: "マキシム", aliases: ["マキシム", "Maximum", "キングのマキシム"], epithet: "威厳のキング", classId: "monster", elementId: "metal", subElementId: "light", hp: 198, atk: 34, spd: 21, form: "golem", species: "damaximum", s1: ["キングの剛剣", 265, "metal"], d1: "王の巨剣で敵1体を斬る。", s2: ["王の威圧", 190, "metal"], d2: "王の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["王の守り", "HPが半分以下になると、王の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ブロック", aliases: ["ブロック", "Block", "ビショップのブロック"], epithet: "癒しのビショップ", classId: "monster", elementId: "metal", subElementId: "horror", hp: 180, atk: 30, spd: 23, form: "golem", species: "dablock", s1: ["ビショップの杖撃", 240, "metal"], d1: "司教の杖で敵1体を打つ。", s2: ["ビショップの回復", 155, "light"], d2: "癒しの力で味方1人のHPを回復する。", ab: ["盾の守り", "HPが半分以下になると、盾の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ソアラ", aliases: ["ソアラ", "Soala", "ダイの母ソアラ"], epithet: "ダイの母", classId: "priest", elementId: "light", subElementId: "lovely", hp: 145, atk: 24, spd: 25, form: "humanoid", species: "dasoala", s1: ["愛の光弾", 220, "light"], d1: "愛の光で敵1体を遠距離から撃つ。", s2: ["母の回復の祈り", 160, "light"], d2: "祈りで味方1人のHPを回復する。", ab: ["母の愛", "一度だけ、HPが0になるダメージを受けても母の愛でHP半分で復活する。"] },
  { name: "ザムザ", aliases: ["ザムザ", "Zamza", "魔導師ザムザ"], epithet: "超魔生物の研究者", classId: "mage", elementId: "dark", subElementId: "faker", hp: 160, atk: 29, spd: 24, form: "humanoid", species: "dazamza", s1: ["魔導の炎弾", 240, "flame"], d1: "魔導の炎で敵1体を遠距離から焼く。", s2: ["超魔の変異撃", 235, "dark"], d2: "変異した腕で敵1体を打つ。中確率で毒状態にする。", ab: ["魔導師の意地", "HPが半分以下になると、魔導師の意地でこうげきが1.3倍になる。"] },
  { name: "アポロ", aliases: ["アポロ", "Apollo", "賢者アポロ", "パプニカの賢者アポロ"], epithet: "パプニカ三賢者の長", classId: "mage", elementId: "light", subElementId: "wind", hp: 160, atk: 28, spd: 24, form: "humanoid", species: "daapollo", s1: ["賢者の光弾", 240, "light"], d1: "賢者の光で敵1体を遠距離から撃つ。", s2: ["癒しの回復光", 150, "light"], d2: "回復の光で味方1人のHPを回復する。", ab: ["賢者の守り", "HPが半分以下になると、賢者の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "マリン（ダイの大冒険）", aliases: ["マリン（ダイの大冒険）", "Marin", "賢者マリン", "パプニカの賢者マリン"], epithet: "パプニカ三賢者の一人", classId: "mage", elementId: "water", subElementId: "ice", hp: 155, atk: 28, spd: 26, form: "humanoid", species: "damarin", s1: ["ヒャダイン", 245, "ice"], d1: "氷の呪文で敵1体を遠距離から凍らせる。", s2: ["水流の渦撃", 105, "water"], d2: "水流の渦で敵全体を遠距離から巻き込む。", ab: ["賢者の意地", "HPが半分以下になると、賢者の意地でこうげきが1.3倍になる。"] },
  { name: "エイミ", aliases: ["エイミ", "Amy", "賢者エイミ", "パプニカの賢者エイミ"], epithet: "パプニカ三賢者の一人", classId: "mage", elementId: "flame", subElementId: "light", hp: 150, atk: 27, spd: 25, form: "humanoid", species: "daamy", s1: ["イオラ", 240, "light"], d1: "爆発の呪文で敵1体を遠距離から撃つ。", s2: ["炎の回復の灯", 150, "light"], d2: "温かな灯で味方1人のHPを回復する。", ab: ["賢者の疾走", "HPが半分以下になると、賢者の疾走で、すばやさが1.5倍になる。"] },
  { name: "パプニカ国王", aliases: ["パプニカ国王", "パプニカ王", "レオナの父"], epithet: "パプニカの王", classId: "hero", elementId: "battle", subElementId: "light", hp: 165, atk: 27, spd: 20, form: "humanoid", species: "daking", s1: ["王の剣撃", 225, "battle"], d1: "王の剣で敵1体を斬る。", s2: ["王家の回復の宝玉", 150, "light"], d2: "王家の宝玉で味方1人のHPを回復する。", ab: ["国王の守り", "HPが半分以下になると、国王の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ロモス王", aliases: ["ロモス王", "ロモス国王", "King Romos"], epithet: "豪快なロモスの王", classId: "hero", elementId: "battle", subElementId: "normal", hp: 175, atk: 28, spd: 18, form: "humanoid", species: "daromos", s1: ["ロモス王の体当たり", 230, "battle"], d1: "巨体で敵1体に体当たりする。", s2: ["豪快な笑撃", 200, "normal"], d2: "豪快な笑いで敵1体を惑わす。中確率で混乱状態にする。", ab: ["王の守り", "HPが半分以下になると、王の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "テラン王", aliases: ["テラン王", "テラン国王", "フォルケン", "Volken"], epithet: "地底王国の賢王", classId: "mage", elementId: "light", subElementId: "earth", hp: 160, atk: 27, spd: 21, form: "humanoid", species: "dateran", s1: ["賢王の杖撃", 230, "light"], d1: "賢王の杖で敵1体を打つ。", s2: ["テランの回復の秘法", 155, "light"], d2: "秘法で味方1人のHPを回復する。", ab: ["賢王の守り", "HPが半分以下になると、賢王の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "バダック", aliases: ["バダック", "Badakku", "Baduck", "近衛隊長バダック"], epithet: "パプニカ近衛隊長", classId: "hero", elementId: "battle", subElementId: "metal", hp: 180, atk: 31, spd: 23, form: "humanoid", species: "dabadakku", s1: ["近衛の薙刀", 250, "battle"], d1: "近衛の薙刀で敵1体を斬る。", s2: ["守護の斬撃", 225, "battle"], d2: "王家を守る剣で敵1体を斬る。", ab: ["近衛の守り", "HPが半分以下になると、近衛の守りでぼうぎょが上がって受けるダメージを25%減らす。"] },
  { name: "ピロロ", aliases: ["ピロロ", "Piroro", "死神の相棒ピロロ"], epithet: "死神の小悪魔な相棒", classId: "monster", elementId: "horror", subElementId: "dark", hp: 130, atk: 22, spd: 30, form: "ghost", species: "dapiroro", s1: ["ピロロの悪戯弾", 200, "horror"], d1: "悪戯な弾で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["小さな鎌撃", 215, "horror"], d2: "小さな鎌で敵1体を斬る。", ab: ["小悪魔の疾走", "HPが半分以下になると、小悪魔の疾走で、すばやさが1.5倍になる。"] },
  { name: "竜魔人ダイ", aliases: ["竜魔人ダイ", "ダイ（竜魔人）", "竜魔人", "Dragonoid Dai"], epithet: "竜と人の力を併せ持つ勇者", classId: "hero", elementId: "dragon", subElementId: "dark", hp: 200, atk: 38, spd: 34, form: "humanoid", species: "dadragonoid", s1: ["ギガストラッシュ", 300, "dragon"], d1: "竜魔人の全力を込めた一撃で敵1体を斬る。クールタイム2ターン。", s2: ["竜魔人の咆哮", 105, "dragon"], d2: "竜の咆哮で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["竜魔人の怒り", "HPが1/3以下になると、竜魔人の怒りでこうげきが1.5倍になる。"] },
  { name: "冥竜王ヴェルザー", aliases: ["冥竜王ヴェルザー", "ヴェルザー", "Velther", "Velzar", "冥竜王"], epithet: "魔界を支配した冥竜王", classId: "monster", elementId: "dark", subElementId: "dragon", hp: 210, atk: 37, spd: 25, form: "dragon", species: "davelther", s1: ["冥竜のブレス", 280, "dark"], d1: "冥竜の炎で敵1体を遠距離から焼く。", s2: ["滅びの爪撃", 260, "dark"], d2: "滅びの爪で敵1体を斬り裂く。", ab: ["冥竜の威圧", "HPが1/3以下になると、冥竜の威圧でこうげきが1.5倍になる。"] }
];
export var DA_SPLR_NAMES = new Set(["竜魔人ダイ", "冥竜王ヴェルザー"]);
export function generateDACard(name) {
  const def = DA_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return DA_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of DA_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
