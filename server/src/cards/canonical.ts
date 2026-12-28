// @ts-nocheck
// 正規名解決
// カードデータ（作品別ファイル。旧 generate.ts L66086-L66120）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { ALIAS_CANONICAL } from "./alias-register";
import { DOT_PREFIX_EXTRA_NAMES } from "./dot-prefix-extra"; // nda-dot-prefix-v2 台帳外旧定義
import { isAmbiguousSummonName } from "../collisions"; // nda-collision-guard-v1

export var separatorFreeIndex = null;
export function separatorFreeKey(s) {
  return s.replace(/[・･·•\s　]/g, "");
}
export function buildSeparatorFreeIndex() {
  const index = {};
  const ambiguous = new Set;
  for (const [alias, canonical] of Object.entries(ALIAS_CANONICAL)) {
    const key = separatorFreeKey(alias);
    if (!key)
      continue;
    const prev = index[key];
    if (prev !== undefined && prev !== canonical)
      ambiguous.add(key);
    else
      index[key] = canonical;
  }
  for (const key of ambiguous)
    delete index[key];
  return index;
}
export var dotPrefixCache = null;
export function dotPrefixIndex() {
  if (dotPrefixCache)
    return dotPrefixCache;
  const index = {};
  const ambiguous = new Set;
  for (const [alias, canonical] of Object.entries(ALIAS_CANONICAL)) {
    // 正規名自体が「・」付きのカードだけ対象にする。自称・執事
    // のような説明別名や、逆順別名の後半（ストッキング等）を
    // 裸名として奪わないため。
    if (!canonical.includes("・"))
      continue;
    const canonicalParts = canonical.split("・");
    for (let source of [alias, canonical]) {
      // 「ハリー・ポッターのベラトリックス・レストレンジ」の
      // ように作品名側に・がある別名は、の より後ろだけを見る
      // （ハリー単体をベラトリックスに寄せない）。
      const firstDot = source.indexOf("・");
      const noAfterDot = firstDot >= 0 ? source.lastIndexOf("の") : -1;
      if (noAfterDot > firstDot)
        source = source.slice(noAfterDot + 1);
      const at = source.indexOf("・");
      if (at <= 0)
        continue;
      const prefix = source.slice(0, at);
      if (canonicalParts.slice(1).includes(prefix))
        continue;
      if (!prefix || prefix.includes("（") || prefix.includes("("))
        continue;
      if (isAmbiguousSummonName(prefix))
        continue;
      const prev = index[prefix];
      if (prev !== undefined && prev !== canonical)
        ambiguous.add(prefix);
      else
        index[prefix] = canonical;
    }
  }
  // nda-dot-prefix-v2: 台帳外旧定義の「・」付き名前も同じ規則で索引化。
  // 台帳分が既に寄せている裸名は台帳を優先し、台帳外同士で競合する
  // 裸名だけを寄せない（台帳分のカバーを消さない）。
  const extraIndex = {};
  const extraAmbiguous = new Set;
  for (const canonical of DOT_PREFIX_EXTRA_NAMES) {
    const at = canonical.indexOf("・");
    if (at <= 0)
      continue;
    const prefix = canonical.slice(0, at);
    if (canonical.split("・").slice(1).includes(prefix))
      continue;
    if (!prefix || prefix.includes("（") || prefix.includes("("))
      continue;
    if (isAmbiguousSummonName(prefix))
      continue;
    if (index[prefix] !== undefined || ambiguous.has(prefix))
      continue;
    const prev = extraIndex[prefix];
    if (prev !== undefined && prev !== canonical)
      extraAmbiguous.add(prefix);
    else
      extraIndex[prefix] = canonical;
  }
  for (const [prefix, canonical] of Object.entries(extraIndex)) {
    if (!extraAmbiguous.has(prefix))
      index[prefix] = canonical;
  }
  for (const key of ambiguous)
    delete index[key];
  // 既に別名として登録済みの裸名は、その登録先を優先する
  // （完全一致で先に解決されるため索引からは外す）。
  for (const key of Object.keys(index)) {
    if (ALIAS_CANONICAL[key] && ALIAS_CANONICAL[key] !== index[key])
      delete index[key];
  }
  dotPrefixCache = index;
  return index;
}
export function canonicalNameFor(rawName) {
  const name = rawName.trim();
  if (!name)
    return name;
  // nda-muku-ardyn-alias-v1 (2026-12-18): 直近固定の裸名は
  // 旧別名登録より先に解決する。ムクは別名登録で
  // ムク（ドラえもん）に寄ってポケモンのムクが出なかった。
  // 作品選択は collisions の候補（ムク／ムク（ドラえもん））
  // で行い、選んだ側の名前がそのままここへ来る。
  // アーデンイズニア（中点なし）は別名未登録で当たらなかった。
  // 進化の秘宝 (2026-12-18): 旧表記「進化の秘法」も
  // 同じアイテムに当たる。
  // nda-fixed-names-0354-v1: 直近固定は旧別名・AI判定より
  // 先に正規名へ。メタグラードンがメタグロスに寄った、
  // ジラーチ仕様が変わらない、の再発防止。
  if (["セーニャ（覚醒）","セーニャ(覚醒)","覚醒セーニャ","せーにゃ（かくせい）","目覚めしセーニャ","Serena (Awakened)"].includes(name))
    return "セーニャ（覚醒）"; // nda-senya-v1 覚醒は内部identityを分ける
  if (["セーニャ","せーにゃ","Serena","セーニャ（ドラクエ11）","ドラクエ11のセーニャ"].includes(name))
    return "セーニャ"; // nda-senya-v1
  if (name === "メタグラードン" || name === "メタ・グラードン" ||
      name === "めたぐらーどん" || name === "めた・ぐらーどん" ||
      name === "Meta Groudon")
    return "メタ・グラードン";
  if (name === "ジラーチ" || name === "じらーち" || name === "Jirachi")
    return "ジラーチ";
  if (name === "惣流・アスカ・ラングレー" || name === "惣流アスカ・ラングレー" ||
      name === "そうりゅうあすからんぐれー" || name === "惣流アスカ" || name === "そうりゅうあすか")
    return "惣流・アスカ・ラングレー"; // nda-asuka-two-v1
  if (name === "式波・アスカ・ラングレー" || name === "式波アスカ・ラングレー" ||
      name === "しきなみあすからんぐれー" || name === "式波アスカ" || name === "しきなみあすか")
    return "式波・アスカ・ラングレー";
  if (name === "ドラパルト" || name === "どらぱると" || name === "Dragapult")
    return "ドラパルト";
  if (name === "レジドラゴ" || name === "れじどらご" || name === "Regidrago")
    return "レジドラゴ";
  if (name === "ブリムオン" || name === "ぶりむおん" || name === "Hatterene")
    return "ブリムオン"; // nda-hatterene-photo-v1
  // nda-ogerpon-masks-v1: 4種は旧オーガポンより先に解決
  if (name === "オーガポン" || name === "おーがぽん" || name === "オーガポン（みどりのめん）" || name === "みどりのめんのオーガポン" || name === "Ogerpon")
    return "オーガポン";
  if (name === "オーガポン（いどのめん）" || name === "いどのめんのオーガポン" || name === "おーがぽん（いどのめん）")
    return "オーガポン（いどのめん）";
  if (name === "オーガポン（かまどのめん）" || name === "かまどのめんのオーガポン" || name === "おーがぽん（かまどのめん）")
    return "オーガポン（かまどのめん）";
  if (name === "オーガポン（いしずえのめん）" || name === "いしずえのめんのオーガポン" || name === "おーがぽん（いしずえのめん）")
    return "オーガポン（いしずえのめん）";
  // nda-all-20261219b
  if (["フランキー将軍","ふらんきーしょうぐん"].includes(name)) return "フランキー将軍（フランキーしょうぐん）";
  if (["フランキー","ふらんきー","フランキー（ONE PIECE）"].includes(name)) return "フランキー";
  if (["エヴァ初号機","初号機","しょごうき","エヴァンゲリオン初号機"].includes(name)) return "エヴァンゲリオン初号機（しょごうき）";
  if (["ダストダス","だすとだす"].includes(name)) return "ダストダス";
  if (["ミルホッグ","みるほっぐ"].includes(name)) return "ミルホッグ";
  if (["パズドラのヴァルキリー","ヴァルキリー（パズドラ）"].includes(name)) return "ヴァルキリー（パズル＆ドラゴンズ）";
  if (["アロエ","あろえ","アロエ（ポケットモンスター）"].includes(name)) return "アロエ";
  // nda-usapyon-reflect-v1: USAピョン3形態は旧定義・
  // 別名登録・AI判定より先に正規名へ寄せる。裸の
  // 「ベイダー」「エンペラー」は別キャラの可能性があるため対象外。
  if (["USAピョン", "USAピョン（妖怪ウォッチ）", "妖怪ウォッチのUSAピョン", "うさぴょん", "Usapyon"].includes(name))
    return "USAピョン";
  if (["USAピョン（ベイダーモード）", "ベイダーモードのUSAピョン", "うさぴょん（べいだーもーど）"].includes(name))
    return "USAピョン（ベイダーモード）";
  if (["USAピョン（エンペラーモード）", "エンペラーモードのUSAピョン", "うさぴょん（えんぺらーもーど）"].includes(name))
    return "USAピョン（エンペラーモード）";
  // nda-all-20261219e
  if (["ダークライ","だーくらい","Darkrai"].includes(name)) return "ダークライ";
  if (["ミミッキュ","みみっきゅ","Mimikyu"].includes(name)) return "ミミッキュ";
  if (["ミミッキュ（ばれたすがた）","ばれたすがたのミミッキュ"].includes(name)) return "ミミッキュ（ばれたすがた）";
  if (["ゴン＝フリークス","ゴンフリークス","ゴン（HUNTER×HUNTER）"].includes(name)) return "ゴン＝フリークス";
  if (["ゴンさん","ごんさん"].includes(name)) return "ゴンさん";
  if (["レイザー","れいざー","レイザー（HUNTER×HUNTER）","HUNTER×HUNTERのレイザー"].includes(name)) return "レイザー";
  if (["ウボォーギン","ウボォー","うぼぉーぎん","うぼぉー","ウヴォーギン"].includes(name)) return "ウヴォーギン";
  if (["マスキッパ","ますきっぱ","Carnivine"].includes(name)) return "マスキッパ";
  // nda-cardsA-20261219
  if (["カストロ","かすとろ","カストロ（HUNTER×HUNTER）","HUNTER×HUNTERのカストロ"].includes(name)) return "カストロ";
  if (["水篠旬","みずしのしゅん","ソン・ジヌ","そん・じぬ","ソンジヌ","そんじぬ"].includes(name)) return "水篠旬";
  if (["リムル＝テンペスト","リムル・テンペスト","リムル","りむる","りむる＝てんぺすと"].includes(name)) return "リムル＝テンペスト";
  if (["マチ＝コマチネ","マチ・コマチネ","マチ","まち","まち＝こまちね"].includes(name)) return "マチ＝コマチネ";
  if (["ウェーニバル","うぇーにばる"].includes(name)) return "ウェーニバル";
  if (["ダイケンキ","だいけんき","ダイケンキ（ヒスイのすがた）","ヒスイダイケンキ","だいけんき（ひすいのすがた）","ひすいだいけんき"].includes(name)) return "ダイケンキ"; // 2026-12-19訂正: 普通のダイケンキ
  if (["レオリオ＝パラディナイト","レオリオ・パラディナイト","レオリオ","れおりお","れおりお＝ぱらでぃないと"].includes(name)) return "レオリオ＝パラディナイト";
  if (["エドワード・ニューゲート","えどわーど・にゅーげーと","白ひげ","しろひげ"].includes(name)) return "エドワード・ニューゲート";
  // nda-ff20261219-v1: 作品名付き・別名を正規名へ寄せる
  // (所持済み召喚が保存失敗した原因の修正。ガウェイン/レイザー含む)。
  if (["ガウェイン（黙示録の四騎士）","黙示録の四騎士のガウェイン","ガウェイン（七つの大罪）","七つの大罪のガウェイン","がうぇいん（もくしろくのよんきし）","がうぇいん（ななつのたいざい）"].includes(name)) return "ガウェイン（黙示録の四騎士）";
  if (["ハンターハンターのレイザー"].includes(name)) return "レイザー";
  if (["ヴィンセント","う゛ぃんせんと","ゔぃんせんと","ヴィンセント・ヴァレンタイン"].includes(name)) return "ヴィンセント・ヴァレンタイン";
  if (["カオス（FINAL FANTASY VII）","カオス（FFVII）","FFVIIのカオス","FINAL FANTASY VIIのカオス","ヴィンセントのカオス"].includes(name)) return "カオス（FINAL FANTASY VII）";
  if (["シーモア最終異体","エストシーモア","シーモア・最終異体","最終異体シーモア","しーもあさいしゅういたい","えすとしーもあ"].includes(name)) return "シーモア・最終異体（さいしゅういたい）";
  if (["ユウナ","ゆうな","FFXのユウナ"].includes(name)) return "ユウナ";
  if (["シンのコケラ","ギィ","ぎぃ","しんのこけら"].includes(name)) return "シンのコケラ：ギィ";
  if (["アーロン（ONE PIECE）","ONE PIECEのアーロン","ワンピースのアーロン"].includes(name)) return "アーロン（ONE PIECE）";
  if (["アーロン（FINAL FANTASY X）","FINAL FANTASY Xのアーロン","FFXのアーロン","アーロン（FFX）"].includes(name)) return "アーロン（FINAL FANTASY X）";
  if (["セフィロス","せふぃろす"].includes(name)) return "セフィロス";
  if (["セーファ・セフィロス","セーファセフィロス","せーふぁ・せふぃろす","せーふぁせふぃろす"].includes(name)) return "セーファ・セフィロス";
  if (["シーモア","シーモア＝グアド","しーもあ"].includes(name)) return "シーモア＝グアド";
  if (["エボンジュ","えぼんじゅ","エボン＝ジュ"].includes(name)) return "エボン＝ジュ";
  if (name === "エンペラーチップ")
    return "エンペラーチップ";
  if (name === "進化の秘法" || name === "しんかのひほう")
    return "進化の秘宝";
  if (name === "ムク" || name === "むく")
    return "ムク";
  // ライアン＆ホイミン追加 (2026-12-18): 裸名ライアンは
  // 作品選択 (collisions) で分け、フォートナイト側は
  // 作品名付きで旧カードへ、DQ側はコンビカードへ。
  if (name === "フォートナイトのライアン" || name === "ライアン（フォートナイト）")
    return "ライアン（フォートナイト）";
  if (name === "アーデン" || name === "あーでん" ||
      name === "アーデンイズニア" || name === "あーでんいずにあ" ||
      name === "アーデン＝イズニア" || name === "アーデン=イズニア")
    return "アーデン・イズニア";
  // nda-collision-guard-v1: 同名候補の裸名は別名登録で
  // 別作品の正規名へ寄せない。候補選択で選んだ名前をそのまま使う。
  if (isAmbiguousSummonName(name))
    return name;
  const exact = ALIAS_CANONICAL[name];
  if (exact)
    return exact;
  // nda-dot-prefix-v1 (2026-12-28 未來指示): 「・」付き名前は
  // ・より前の名前だけでもヒットさせる。全カード共通で、
  // 別名台帳の「A・B」形式から A -> 正規名 の索引を作る。
  // A が同名候補台帳にある場合（候補表示が正）と、A に対応する
  // 正規名が複数ある場合は寄せず、既存の候補表示・解決を壊さない。
  // 完全一致の別名が既にある名前も上で先に解決済みのため奪わない。
  if (!name.includes("・")) {
    const viaPrefix = dotPrefixIndex()[name];
    if (viaPrefix)
      return viaPrefix;
  }
  if (!separatorFreeIndex)
    separatorFreeIndex = buildSeparatorFreeIndex();
  const viaStripped = separatorFreeIndex[separatorFreeKey(name)];
  if (viaStripped)
    return viaStripped;
  return name;
}
