// @ts-nocheck
// ポケモン・固定カード（続き）
// カードデータ（作品別ファイル。旧 generate.ts L49385-L50598）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import type { GeneratedCard } from "../card-core";

export const ADIGLETT_NAMES = ["アローラディグダ", "ディグダ（アローラ）", "Alolan Diglett"];
export const ADUGTRIO_NAMES = ["アローラダグトリオ", "ダグトリオ（アローラ）", "Alolan Dugtrio"];
export const MEOWTH_NAMES = ["ニャース", "にゃーす", "Meowth"];
export const MEOWTH_GMAX_NAMES = ["ニャース（キョダイマックス）", "にゃーす（きょだいまっくす）", "Gigantamax Meowth"];
export const PERSIAN_NAMES = ["ペルシアン", "Persian"];
export const AMEOWTH_NAMES = ["アローラニャース", "ニャース（アローラ）", "Alolan Meowth"];
export const APERSIAN_NAMES = ["アローラペルシアン", "ペルシアン（アローラ）", "Alolan Persian"];
export const PSYDUCK_NAMES = ["コダック", "Psyduck"];
export const GOLDUCK_NAMES = ["ゴルダック", "Golduck"];
export const MANKEY_NAMES = ["マンキー", "Mankey"];
export const PRIMEAPE_NAMES = ["オコリザル", "Primeape"];
export const GROWLITHE_NAMES = ["ガーディ", "Growlithe"];
export const HGROWLITHE_NAMES = ["ヒスイガーディ", "ガーディ（ヒスイ）", "Hisuian Growlithe"];
export const ARCANINE_NAMES = ["ウインディ", "Arcanine"];
export const HARCANINE_NAMES = ["ヒスイウインディ", "ウインディ（ヒスイ）", "Hisuian Arcanine"];
export const POLIWAG_NAMES = ["ニョロモ", "Poliwag"];
export const POLIWHIRL_NAMES = ["ニョロゾ", "Poliwhirl"];
export const POLIWRATH_NAMES = ["ニョロボン", "Poliwrath"];
export const ABRA_NAMES = ["ケーシィ", "Abra"];
export const KADABRA_NAMES = ["ユンゲラー", "Kadabra"];
export const ALAKAZAM_NAMES = ["フーディン", "Alakazam"];
export const MACHOP_NAMES = ["ワンリキー", "Machop"];
export const MACHOKE_NAMES = ["ゴーリキー", "Machoke"];
export const MACHAMP_NAMES = ["カイリキー", "かいりきー", "Machamp"];
export const MACHAMP_GMAX_NAMES = ["カイリキー（キョダイマックス）", "かいりきー（きょだいまっくす）", "Gigantamax Machamp"];
export const BELLSPROUT_NAMES = ["マダツボミ", "Bellsprout"];
export const WEEPINBELL_NAMES = ["ウツドン", "Weepinbell"];
export const VICTREEBEL_NAMES = ["ウツボット", "Victreebel"];
export const TENTACOOL_NAMES = ["メノクラゲ", "Tentacool"];
export const TENTACRUEL_NAMES = ["ドククラゲ", "Tentacruel"];
export const GEODUDE_NAMES = ["イシツブテ", "Geodude"];
export const AGEODUDE_NAMES = ["アローライシツブテ", "イシツブテ（アローラ）", "Alolan Geodude"];
export const GRAVELER_NAMES = ["ゴローン", "Graveler"];
export const AGRAVELER_NAMES = ["アローラゴローン", "ゴローン（アローラ）", "Alolan Graveler"];
export const GOLEM_NAMES = ["ゴローニャ", "Golem"];
export const AGOLEM_NAMES = ["アローラゴローニャ", "ゴローニャ（アローラ）", "Alolan Golem"];
export const PONYTA_NAMES = ["ポニータ", "Ponyta"];
export const RAPIDASH_NAMES = ["ギャロップ", "Rapidash"];
export const GPONYTA_NAMES = ["ガラルポニータ", "ポニータ（ガラル）", "Galarian Ponyta"];
export const GRAPIDASH_NAMES = ["ガラルギャロップ", "ギャロップ（ガラル）", "Galarian Rapidash"];
export const SLOWPOKE_NAMES = ["ヤドン", "Slowpoke"];
export const GSLOWPOKE_NAMES = ["ガラルヤドン", "ヤドン（ガラル）", "Galarian Slowpoke"];
export const SLOWBRO_NAMES = ["ヤドラン", "Slowbro"];
export const GSLOWBRO_NAMES = ["ガラルヤドラン", "ヤドラン（ガラル）", "Galarian Slowbro"];
export const MAGNEMITE_NAMES = ["コイル", "Magnemite"];
export const MAGNETON_NAMES = ["レアコイル", "Magneton"];
export const FARFETCHD_NAMES = ["カモネギ", "Farfetch'd"];
export const GFARFETCHD_NAMES = ["ガラルカモネギ", "カモネギ（ガラル）", "Galarian Farfetch'd"];
export const DODUO_NAMES = ["ドードー", "Doduo"];
export const DODRIO_NAMES = ["ドードリオ", "Dodrio"];
export const SEEL_NAMES = ["パウワウ", "Seel"];
export const DEWGONG_NAMES = ["ジュゴン", "Dewgong"];
export const GRIMER_NAMES = ["ベトベター", "Grimer"];
export const AGRIMER_NAMES = ["アローラベトベター", "ベトベター（アローラ）", "Alolan Grimer"];
export const MUK_NAMES = ["ベトベトン", "Muk"];
export const AMUK_NAMES = ["アローラベトベトン", "ベトベトン（アローラ）", "Alolan Muk"];
export const SHELLDER_NAMES = ["シェルダー", "Shellder"];
export const CLOYSTER_NAMES = ["パルシェン", "Cloyster"];
export const GASTLY_NAMES = ["ゴース", "Gastly"];
export const HAUNTER_NAMES = ["ゴースト", "Haunter"];
export const GENGAR_NAMES = ["ゲンガー", "げんがー", "Gengar"];
export const GENGAR_GMAX_NAMES = ["ゲンガー（キョダイマックス）", "げんがー（きょだいまっくす）", "Gigantamax Gengar"];
export const ONIX_NAMES = ["イワーク", "Onix"];
export const STEELIX_NAMES = ["ハガネール", "Steelix"];
export const DROWZEE_NAMES = ["スリープ", "Drowzee"];
export const HYPNO_NAMES = ["スリーパー", "Hypno"];
export const KRABBY_NAMES = ["クラブ", "Krabby"];
export const KINGLER_NAMES = ["キングラー", "きんぐらー", "Kingler"];
export const KINGLER_GMAX_NAMES = ["キングラー（キョダイマックス）", "きんぐらー（きょだいまっくす）", "Gigantamax Kingler"];
export const VOLTORB_NAMES = ["ビリリダマ", "Voltorb"];
export const HVOLTORB_NAMES = ["ヒスイビリリダマ", "ビリリダマ（ヒスイ）", "Hisuian Voltorb"];
export const ELECTRODE_NAMES = ["マルマイン", "Electrode"];
export const HELECTRODE_NAMES = ["ヒスイマルマイン", "マルマイン（ヒスイ）", "Hisuian Electrode"];
export const EXEGGCUTE_NAMES = ["タマタマ", "Exeggcute"];
export const EXEGGUTOR_NAMES = ["ナッシー", "Exeggutor"];
export const AEXEGGUTOR_NAMES = ["アローラナッシー", "ナッシー（アローラ）", "Alolan Exeggutor"];
export const CUBONE_NAMES = ["カラカラ", "Cubone"];
export const MAROWAK_NAMES = ["ガラガラ", "Marowak"];
export const AMAROWAK_NAMES = ["アローラガラガラ", "ガラガラ（アローラ）", "Alolan Marowak"];
export const HITMONLEE_NAMES = ["サワムラー", "Hitmonlee"];
export const HITMONCHAN_NAMES = ["エビワラー", "Hitmonchan"];
export const LICKITUNG_NAMES = ["ベロリンガ", "Lickitung"];
export const GWEEZING_NAMES = ["マタドガス（ガラルのすがた）", "ガラルマタドガス", "マタドガス（ガラル）", "Galarian Weezing"];
export const RHYHORN_NAMES = ["サイホーン", "Rhyhorn"];
export const RHYDON_NAMES = ["サイドン", "Rhydon"];
export const CHANSEY_NAMES = ["ラッキー", "Chansey"];
export const TANGELA_NAMES = ["モンジャラ", "Tangela"];
export const KANGASKHAN_NAMES = ["ガルーラ", "Kangaskhan"];
export const HORSEA_NAMES = ["タッツー", "Horsea"];
export const SEADRA_NAMES = ["シードラ", "Seadra"];
export const GOLDEEN_NAMES = ["トサキント", "Goldeen"];
export const SEAKING_NAMES = ["アズマオウ", "Seaking"];
export const STARYU_NAMES = ["ヒトデマン", "Staryu"];
export const STARMIE_NAMES = ["スターミー", "Starmie"];
export const MRMIME_NAMES = ["バリヤード", "Mr. Mime"];
export const GMRMIME_NAMES = ["ガラルバリヤード", "バリヤード（ガラル）", "Galarian Mr. Mime"];
export const SCYTHER_NAMES = ["ストライク", "Scyther"];
export const JYNX_NAMES = ["ルージュラ", "Jynx"];
export const ELECTABUZZ_NAMES = ["エレブー", "Electabuzz"];
export const MAGMAR_NAMES = ["ブーバー", "Magmar"];
export const PINSIR_NAMES = ["カイロス", "Pinsir"];
export const TAUROS_NAMES = ["ケンタロス", "Tauros"];
export const PTAUROSCOMBAT_NAMES = ["パルデアケンタロス（コンバット種）", "ケンタロス（コンバット種）", "Paldean Tauros Combat Breed"];
export const PTAUROSBLAZE_NAMES = ["パルデアケンタロス（ブレイズ種）", "ケンタロス（ブレイズ種）", "Paldean Tauros Blaze Breed"];
export const PTAUROSAQUA_NAMES = ["パルデアケンタロス（ウォーター種）", "ケンタロス（ウォーター種）", "Paldean Tauros Aqua Breed"];
export const MAGIKARP_NAMES = ["コイキング", "Magikarp"];
export const GYARADOS_NAMES = ["ギャラドス", "Gyarados"];
export const LAPRAS_NAMES = ["ラプラス", "らぷらす", "Lapras"];
export const LAPRAS_GMAX_NAMES = ["ラプラス（キョダイマックス）", "らぷらす（きょだいまっくす）", "Gigantamax Lapras"];
export const DITTO_NAMES = ["メタモン", "Ditto"];
export const EEVEE_NAMES = ["イーブイ", "いーぶい", "Eevee"];
export const EEVEE_GMAX_NAMES = ["イーブイ（キョダイマックス）", "いーぶい（きょだいまっくす）", "Gigantamax Eevee"];
export const VAPOREON_NAMES = ["シャワーズ", "Vaporeon"];
export const JOLTEON_NAMES = ["サンダース", "Jolteon"];
export const FLAREON_NAMES = ["ブースター", "Flareon"];
export const PORYGON_NAMES = ["ポリゴン", "Porygon"];
export const OMANYTE_NAMES = ["オムナイト", "Omanyte"];
export const OMASTAR_NAMES = ["オムスター", "Omastar"];
export const KABUTO_NAMES = ["カブト", "Kabuto"];
export const KABUTOPS_NAMES = ["カブトプス", "Kabutops"];
export const AERODACTYL_NAMES = ["プテラ", "Aerodactyl"];
export const SNORLAX_NAMES = ["カビゴン", "かびごん", "Snorlax"];
export const SNORLAX_GMAX_NAMES = ["カビゴン（キョダイマックス）", "かびごん（きょだいまっくす）", "Gigantamax Snorlax"];
export const ARTICUNO_NAMES = ["フリーザー", "Articuno"];
export const GARTICUNO_NAMES = ["ガラルフリーザー", "フリーザー（ガラル）", "Galarian Articuno"];
export const ZAPDOS_NAMES = ["サンダー", "Zapdos"];
export const GZAPDOS_NAMES = ["ガラルサンダー", "サンダー（ガラル）", "Galarian Zapdos"];
export const MOLTRES_NAMES = ["ファイヤー", "Moltres"];
export const GMOLTRES_NAMES = ["ガラルファイヤー", "ファイヤー（ガラル）", "Galarian Moltres"];
export const DRATINI_NAMES = ["ミニリュウ", "Dratini"];
export const DRAGONAIR_NAMES = ["ハクリュー", "Dragonair"];
export const DRAGONITE_NAMES = ["カイリュー", "Dragonite"];
export const MEWTWO_NAMES = ["ミュウツー", "Mewtwo"];
export const MEW_NAMES = ["ミュウ", "Mew"];
export const ARMOREDMEWTWO_NAMES = ["アーマードミュウツー", "Armored Mewtwo"];

// ライチュウ: Pikachu's evolved form — its cheek pouches hold
// far more electricity. エレキ, かみなりパンチ and the family's
// ultimate ボルテッカー.
export function raichuCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "雷鳴の進化形",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 150,
    atk: 27,
    intel: 30,
    def: 18,
    spd: 34,
    skill1Name: "かみなりパンチ",
    skill1Power: 210,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "ボルテッカー",
    skill2Power: 250,
    skill2Desc: null,
    skill2Element: "thunder",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "raichu",
      form: "beast",
      skin: "#f6a44a",
      hairStyle: 0,
      hair: "#3a2a1a",
      primary: "#f08a2e",
      secondary: "#f7f0e0",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#3a2c07", bgBottom: "#171002", pattern: "rays", effect: "bolts", effectColor: "#f6cf2e" },
  };
}

// ポッポ: the tiny bird of the meadows, first of the Pidgey
// line. ウィンド, かぜおこし and つばさでうつ.
export function pidgeyCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "野原の小さな翼",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 105,
    atk: 16,
    intel: 18,
    def: 12,
    spd: 22,
    skill1Name: "かぜおこし",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "つばさでうつ",
    skill2Power: 140,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "pidgey",
      form: "bird",
      skin: "#c89a6a",
      hairStyle: 0,
      hair: "#8a5f36",
      primary: "#a8763e",
      secondary: "#f2e3c2",
      accent: "#e88aa0",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#20242e",
    },
    scene: { bgTop: "#1d4e6e", bgBottom: "#081826", pattern: "rays", effect: "leaves", effectColor: "#ffe9a8" },
  };
}

// ピジョン: the Pidgey line's middle form — a red crest and a
// hunter's eye. ウィンド, エアカッター and つばめがえし.
export function pidgeottoCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "赤い冠羽の翼",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 130,
    atk: 21,
    intel: 22,
    def: 15,
    spd: 28,
    skill1Name: "エアカッター",
    skill1Power: 175,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "つばめがえし",
    skill2Power: 195,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "pidgeotto",
      form: "bird",
      skin: "#c89a6a",
      hairStyle: 0,
      hair: "#c22e2e",
      primary: "#a8763e",
      secondary: "#f2e3c2",
      accent: "#d23b3b",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#20242e",
    },
    scene: { bgTop: "#1d4e6e", bgBottom: "#081826", pattern: "rays", effect: "leaves", effectColor: "#ffe9a8" },
  };
}

// ピジョット: the line's final form — a flowing yellow-and-red
// crest, faster than the wind. ウィンド, ぼうふう and
// ブレイブバード.
export function pidgeotCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "空の王者たる翼",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 160,
    atk: 26,
    intel: 26,
    def: 18,
    spd: 36,
    skill1Name: "ぼうふう",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "ブレイブバード",
    skill2Power: 260,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "pidgeot",
      form: "bird",
      skin: "#c89a6a",
      hairStyle: 0,
      hair: "#f2c53d",
      primary: "#a8763e",
      secondary: "#f2e3c2",
      accent: "#d23b3b",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#20242e",
    },
    scene: { bgTop: "#1d4e6e", bgBottom: "#081826", pattern: "aurora", effect: "leaves", effectColor: "#ffe9a8" },
  };
}

// コラッタ: the quick-fanged rat of the meadows. ノーン,
// たいあたり and ひっさつまえば.
export function rattataCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "野原の素早き牙",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 100,
    atk: 18,
    intel: 12,
    def: 10,
    spd: 30,
    skill1Name: "たいあたり",
    skill1Power: 100,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "ひっさつまえば",
    skill2Power: 170,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "rattata",
      form: "beast",
      skin: "#9a7fc9",
      hairStyle: 0,
      hair: "#7a5fb0",
      primary: "#8a6fc0",
      secondary: "#f2ead8",
      accent: "#e88aa0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#c22e2e",
    },
    scene: { bgTop: "#3d3d4d", bgBottom: "#14141f", pattern: "grid", effect: "motes", effectColor: "#c8ccd8" },
  };
}

// ラッタ: Rattata's evolved form — fangs that can chew through
// anything. ノーン, ひっさつまえば and いかりのまえば.
export function raticateCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "巨大な牙の主",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 140,
    atk: 25,
    intel: 16,
    def: 16,
    spd: 30,
    skill1Name: "ひっさつまえば",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "いかりのまえば",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "raticate",
      form: "beast",
      skin: "#b07a3f",
      hairStyle: 0,
      hair: "#8a5a24",
      primary: "#a8763e",
      secondary: "#f2e3c2",
      accent: "#f4f6fb",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#3d3d4d", bgBottom: "#14141f", pattern: "grid", effect: "motes", effectColor: "#c8ccd8" },
  };
}

// キャタピー: the little caterpillar of the forest shade.
// ウィンド, いとをはく and むしくい.
export function caterpieCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "葉陰のいもむし",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 95,
    atk: 12,
    intel: 14,
    def: 10,
    spd: 12,
    skill1Name: "いとをはく",
    skill1Power: 70,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "むしくい",
    skill2Power: 130,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "caterpie",
      form: "serpent",
      skin: "#7ec94f",
      hairStyle: 0,
      hair: "#d23b3b",
      primary: "#63b23a",
      secondary: "#f2e3a0",
      accent: "#e23b3b",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// トランセル: the still cocoon — it barely moves, hardening
// itself while it waits to evolve. ウィンド, かたくなる
// (no damage) and たいあたり.
export function metapodCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "静かなる殻の眠り",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 120,
    atk: 10,
    intel: 12,
    def: 26,
    spd: 6,
    skill1Name: "かたくなる",
    skill1Power: 0,
    skill1Desc: "体を固くする。ダメージは与えない",
    skill1Element: "wind",
    skill2Name: "たいあたり",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "metapod",
      form: "golem",
      skin: "#63b23a",
      hairStyle: 0,
      hair: "#4a8a2a",
      primary: "#5da83a",
      secondary: "#4a8a2a",
      accent: "#f4f6fb",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "motes", effectColor: "#a8e063" },
  };
}

// バタフリー: the butterfly dancing over the flower garden.
// ウィンド with a ホーリー ねんりき, ぎんいろのかぜ.
export function butterfreeCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "花園を舞う蝶",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 135,
    atk: 20,
    intel: 28,
    def: 14,
    spd: 26,
    skill1Name: "ねんりき",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "ぎんいろのかぜ",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "butterfree",
      form: "bird",
      skin: "#9a7fd4",
      hairStyle: 0,
      hair: "#7a5fc0",
      primary: "#8a6fd0",
      secondary: "#f4f6fb",
      accent: "#e23b3b",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#c22e2e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "petals", effectColor: "#ff9ec7" },
  };
}

// バタフリー（キョダイマックス） (fixed SR, player
// spec 2026-12-17): ちょうちょポケモン, リーフ・サイコ,
// HP1300 (pinned), こうげき36, すばやさ38. Ability
// りんぷん: status ailments negated at 30%
// (statusImmune), round-end heals whole ally side
// 2% of max HP (battle.tsx). キョダイコワク 240
// 遠単 サイコ, 毒30%; ダイワーム 120 遠全 リーフ
// CT1, ねむけ30%. Also reached by item ダイキノコ
// on バタフリー (form in game.ts
// butterfreeGigantamaxForm, remaining HP carries
// over). Art embedded-art/butterfree-gigantamax-art.webp.
export function butterfreeGigantamaxCard(name: string): GeneratedCard {
  const base = butterfreeCard(name);
  return {
    ...base,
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
    appearance: { ...base.appearance, species: "butterfree-gigantamax" },
  };
}

// オニスズメ: the fierce little bird of the meadows — rougher
// and quicker to anger than ポッポ. ウィンド, つつく and
// ドリルくちばし.
export function spearowCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "荒野の荒くれ鳥",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 100,
    atk: 19,
    intel: 15,
    def: 11,
    spd: 24,
    skill1Name: "つつく",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "ドリルくちばし",
    skill2Power: 175,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "spearow",
      form: "bird",
      skin: "#c89a6a",
      hairStyle: 0,
      hair: "#8a5f36",
      primary: "#a8763e",
      secondary: "#f7f0e0",
      accent: "#e88aa0",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#20242e",
    },
    scene: { bgTop: "#1d4e6e", bgBottom: "#081826", pattern: "rays", effect: "leaves", effectColor: "#ffe9a8" },
  };
}

// オニドリル: the Spearow line's final form — a huge beak like
// a spear, feared across the skies. ウィンド, ドリルくちばし
// and つばめがえし.
export function fearowCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "大空の槍",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 140,
    atk: 27,
    intel: 20,
    def: 15,
    spd: 31,
    skill1Name: "ドリルくちばし",
    skill1Power: 215,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "つばめがえし",
    skill2Power: 185,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "fearow",
      form: "bird",
      skin: "#c89a6a",
      hairStyle: 0,
      hair: "#d23b3b",
      primary: "#a8763e",
      secondary: "#f7f0e0",
      accent: "#e23b3b",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#20242e",
    },
    scene: { bgTop: "#6e3a1d", bgBottom: "#1a0e08", pattern: "rays", effect: "motes", effectColor: "#ffb37a" },
  };
}

// ビードル: the little larva with a poison stinger on its head.
// ウィンド, どくばり (ダークネス) and いとをはく.
export function weedleCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "毒針の幼虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 90,
    atk: 13,
    intel: 13,
    def: 10,
    spd: 13,
    skill1Name: "どくばり",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "いとをはく",
    skill2Power: 70,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "weedle",
      form: "serpent",
      skin: "#d9b06a",
      hairStyle: 0,
      hair: "#f4f6fb",
      primary: "#c89a4a",
      secondary: "#f2e3c2",
      accent: "#e88aa0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// コクーン: the golden cocoon — it barely moves, hardening
// itself while it waits to evolve. ウィンド, かたくなる
// (no damage) and たいあたり.
export function kakunaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "静かなる黄金の殻",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 115,
    atk: 10,
    intel: 12,
    def: 25,
    spd: 5,
    skill1Name: "かたくなる",
    skill1Power: 0,
    skill1Desc: "体を固くする。ダメージは与えない",
    skill1Element: "wind",
    skill2Name: "たいあたり",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "kakuna",
      form: "golem",
      skin: "#e8c832",
      hairStyle: 0,
      hair: "#c9a227",
      primary: "#dcb82a",
      secondary: "#c9a227",
      accent: "#f4f6fb",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "motes", effectColor: "#f6cf2e" },
  };
}

// スピアー: the poison bee with twin lance stingers — the
// Weedle line's final form. ウィンド, ミサイルばり and
// ダブルニードル.
export function beedrillCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "毒針の狙撃手",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 135,
    atk: 29,
    intel: 20,
    def: 14,
    spd: 34,
    skill1Name: "ミサイルばり",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "ダブルニードル",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "beedrill",
      form: "bird",
      skin: "#f6cf2e",
      hairStyle: 0,
      hair: "#20242e",
      primary: "#eec21f",
      secondary: "#f4f6fb",
      accent: "#e23b3b",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#c22e2e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "petals", effectColor: "#f6cf2e" },
  };
}

// アーボ: the purple snake that slips through the grass at
// dusk. ダークネス, まきつく and どくばり.
export function ekansCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "草陰の忍び蛇",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 100,
    atk: 17,
    intel: 16,
    def: 12,
    spd: 19,
    skill1Name: "まきつく",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "どくばり",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "ekans",
      form: "serpent",
      skin: "#9a6ad4",
      hairStyle: 0,
      hair: "#7a4fb0",
      primary: "#8a5cc0",
      secondary: "#f2e3a0",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#2c1d4e", bgBottom: "#0d0819", pattern: "stars", effect: "motes", effectColor: "#b18cff" },
  };
}

// アーボック: the great cobra whose chest pattern freezes its
// prey with fear. ダークネス, かみくだく and どくどくのキバ.
export function arbokCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "脅しの腹模様",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 145,
    atk: 26,
    intel: 22,
    def: 17,
    spd: 24,
    skill1Name: "かみくだく",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "どくどくのキバ",
    skill2Power: 235,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "arbok",
      form: "serpent",
      skin: "#9a6ad4",
      hairStyle: 0,
      hair: "#7a4fb0",
      primary: "#8a5cc0",
      secondary: "#f2e3a0",
      accent: "#e23b3b",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#4e2c1d", bgBottom: "#190d08", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// ドガース: the floating poison-gas ball marked with a skull.
// ダークネス, スモッグ and ヘドロこうげき.
export function koffingCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "浮遊する毒ガス玉",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 115,
    atk: 18,
    intel: 20,
    def: 20,
    spd: 14,
    skill1Name: "スモッグ",
    skill1Power: 140,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "ヘドロこうげき",
    skill2Power: 180,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "koffing",
      form: "ghost",
      skin: "#9a6ad4",
      hairStyle: 0,
      hair: "#7a4fb0",
      primary: "#8a5cc0",
      secondary: "#f4f6fb",
      accent: "#b5e048",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2c3d1d", bgBottom: "#0d1408", pattern: "vortex", effect: "motes", effectColor: "#b5e048" },
  };
}

// マタドガス (user spec, 2026-12-08): SP, クリーピー,
// HP 320, ヘドロばくだん and ねっぷう, with the ability
// かがくへんかガス — while he stands on the field, every
// other card's ability is switched off (battle.tsx).
export function weezingCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "どくガスポケモン",
    classId: "monster",
    elementId: "creepy",
    rarity: "ultra",
    hp: 320,
    atk: 30,
    intel: 26,
    def: 24,
    spd: 20,
    skill1Name: "ヘドロばくだん",
    skill1Power: 170,
    skill1Desc: "毒の泥を放ち敵1体を攻撃する遠距離攻撃。30%で相手を毒状態にする。",
    skill1Element: "creepy",
    skill2Name: "ねっぷう",
    skill2Power: 100,
    skill2Desc: "熱い風を吹きつけて敵全体を攻撃する遠距離攻撃。30%で相手をやけど状態にする。",
    skill2Element: "fire",
    abilityName: "かがくへんかガス",
    abilityDesc: "このカードが場にいる間、ほかのカードのアビリティの効果がなくなる。",
    subElementId: null,
    appearance: {
      species: "weezing",
      form: "ghost",
      skin: "#9a6ad4",
      hairStyle: 0,
      hair: "#7a4fb0",
      primary: "#8a5cc0",
      secondary: "#f4f6fb",
      accent: "#b5e048",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2c3d1d", bgBottom: "#0d1408", pattern: "vortex", effect: "embers", effectColor: "#b5e048" },
  };
}

// サンド: the armored mouse that burrows through the desert
// sand. グラウンド (new element id "earth"), ひっかく and あなをほる.
export function sandshrewCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "砂漠の鎧ねずみ",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 110,
    atk: 20,
    intel: 18,
    def: 22,
    spd: 18,
    skill1Name: "ひっかく",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "あなをほる",
    skill2Power: 180,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "sandshrew",
      form: "beast",
      skin: "#e8c85a",
      hairStyle: 0,
      hair: "#c9a227",
      primary: "#d9b23a",
      secondary: "#f7f0e0",
      accent: "#8a6d1f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a3410", bgBottom: "#170f04", pattern: "rings", effect: "motes", effectColor: "#e8c85a" },
  };
}

// サンドパン: Sandshrew's evolution — a hedgehog of golden
// quills with digging claws. グラウンド, きりさく and じしん.
export function sandslashCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "棘鎧の砂戦士",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 150,
    atk: 28,
    intel: 24,
    def: 26,
    spd: 22,
    skill1Name: "きりさく",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "じしん",
    skill2Power: 130,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "sandslash",
      form: "beast",
      skin: "#e8c85a",
      hairStyle: 0,
      hair: "#c9a227",
      primary: "#d9b23a",
      secondary: "#f7f0e0",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a3410", bgBottom: "#170f04", pattern: "rings", effect: "embers", effectColor: "#e8c85a" },
  };
}

// ニドラン♀: the gentle blue poison-pin with the big ears.
// ダークネス (poison, like アーボ), どくばり and かみつく.
export function nidoranfCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "小さな毒の耳",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 100,
    atk: 16,
    intel: 18,
    def: 14,
    spd: 18,
    skill1Name: "どくばり",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "かみつく",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "nidoranf",
      form: "beast",
      skin: "#7ab8d9",
      hairStyle: 0,
      hair: "#4a90b8",
      primary: "#6aa8cc",
      secondary: "#eaf6fb",
      accent: "#2e8a7a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#1d3a4e", bgBottom: "#08141d", pattern: "stars", effect: "leaves", effectColor: "#7ab8d9" },
  };
}

// ニドラン♂: the purple poison-pin whose big ears catch every
// sound. ダークネス, つのでつく and にどげり.
export function nidoranmCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "大きな耳の毒角",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 100,
    atk: 17,
    intel: 17,
    def: 13,
    spd: 19,
    skill1Name: "つのでつく",
    skill1Power: 140,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "にどげり",
    skill2Power: 180,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "nidoranm",
      form: "beast",
      skin: "#c88ac0",
      hairStyle: 0,
      hair: "#9a5a94",
      primary: "#b06aa8",
      secondary: "#f2e3f0",
      accent: "#2e8a7a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#c22e2e",
    },
    scene: { bgTop: "#3d1d4e", bgBottom: "#130819", pattern: "stars", effect: "motes", effectColor: "#c88ac0" },
  };
}

// ニドリーノ: Nidoran♂'s evolution — bigger horn, hotter
// temper. ダークネス, どくづき and つのドリル.
export function nidorinoCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "猛毒の角",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 130,
    atk: 22,
    intel: 20,
    def: 16,
    spd: 24,
    skill1Name: "どくづき",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "つのドリル",
    skill2Power: 215,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "nidorino",
      form: "beast",
      skin: "#b06ab0",
      hairStyle: 0,
      hair: "#7a3a80",
      primary: "#9a4f9e",
      secondary: "#f2e3f0",
      accent: "#2e8a7a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#c22e2e",
    },
    scene: { bgTop: "#3d1d4e", bgBottom: "#130819", pattern: "stars", effect: "motes", effectColor: "#b06ab0" },
  };
}

// ニドリーナ: Nidoran♀'s evolution — gentle, and fiercely
// protective. ダークネス, かみくだく and どくどくのキバ.
export function nidorinaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "穏やかな毒の母",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 135,
    atk: 21,
    intel: 22,
    def: 18,
    spd: 22,
    skill1Name: "かみくだく",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "どくどくのキバ",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "nidorina",
      form: "beast",
      skin: "#7ab8d9",
      hairStyle: 0,
      hair: "#4a90b8",
      primary: "#6aa8cc",
      secondary: "#eaf6fb",
      accent: "#2e8a7a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#1d3a4e", bgBottom: "#08141d", pattern: "stars", effect: "petals", effectColor: "#7ab8d9" },
  };
}

// ニドクイン: the family's queen — poison and ground together
// (ダークネス with a グラウンド sub element). ばかぢから and
// だいちのちから.
export function nidoqueenCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "大地の女王",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 170,
    atk: 28,
    intel: 28,
    def: 24,
    spd: 20,
    skill1Name: "ばかぢから",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "だいちのちから",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: "earth",
    appearance: {
      species: "nidoqueen",
      form: "beast",
      skin: "#6aa8cc",
      hairStyle: 0,
      hair: "#4a90b8",
      primary: "#5a9ac4",
      secondary: "#f2ecd8",
      accent: "#2e8a7a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#27354e", bgBottom: "#0a0f1c", pattern: "rings", effect: "motes", effectColor: "#7ab8d9" },
  };
}
