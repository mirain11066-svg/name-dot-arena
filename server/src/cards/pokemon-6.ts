// @ts-nocheck
// ポケモン・固定カード
// カードデータ（作品別ファイル。旧 generate.ts L29000-L30193）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import type { GeneratedCard } from "../card-core";

export const TREECKO_NAMES = ["キモリ", "Treecko"];
export const GROVYLE_NAMES = ["ジュプトル", "Grovyle"];
export const SCEPTILE_NAMES = ["ジュカイン", "Sceptile"];
export const TORCHIC_NAMES = ["アチャモ", "Torchic"];
export const COMBUSKEN_NAMES = ["ワカシャモ", "Combusken"];
export const BLAZIKEN_NAMES = ["バシャーモ", "Blaziken"];
export const MUDKIP_NAMES = ["ミズゴロウ", "Mudkip"];
export const MARSHTOMP_NAMES = ["ヌマクロー", "Marshtomp"];
export const SWAMPERT_NAMES = ["ラグラージ", "Swampert"];
export const POOCHYENA_NAMES = ["ポチエナ", "Poochyena"];
export const MIGHTYENA_NAMES = ["グラエナ", "Mightyena"];
export const ZIGZAGOON_NAMES = ["ジグザグマ", "Zigzagoon"];
export const LINOONE_NAMES = ["マッスグマ", "Linoone"];
export const GZIGZAGOON_NAMES = ["ガラルジグザグマ", "ジグザグマ（ガラル）", "Galarian Zigzagoon"];
export const GLINOONE_NAMES = ["ガラルマッスグマ", "マッスグマ（ガラル）", "Galarian Linoone"];
export const OBSTAGOON_NAMES = ["タチフサグマ", "Obstagoon"];
export const WURMPLE_NAMES = ["ケムッソ", "Wurmple"];
export const SILCOON_NAMES = ["カラサリス", "Silcoon"];
export const BEAUTIFLY_NAMES = ["アゲハント", "Beautifly"];
export const CASCOON_NAMES = ["マユルド", "Cascoon"];
export const DUSTOX_NAMES = ["ドクケイル", "Dustox"];
export const LOTAD_NAMES = ["ハスボー", "Lotad"];
export const LOMBRE_NAMES = ["ハスブレロ", "Lombre"];
export const LUDICOLO_NAMES = ["ルンパッパ", "Ludicolo"];
export const SEEDOT_NAMES = ["タネボー", "Seedot"];
export const NUZLEAF_NAMES = ["コノハナ", "Nuzleaf"];
export const SHIFTRY_NAMES = ["ダーテング", "Shiftry"];
export const TAILLOW_NAMES = ["スバメ", "Taillow"];
export const SWELLOW_NAMES = ["オオスバメ", "Swellow"];
export const WINGULL_NAMES = ["キャモメ", "Wingull"];
export const PELIPPER_NAMES = ["ペリッパー", "Pelipper"];
export const RALTS_NAMES = ["ラルトス", "Ralts"];
export const KIRLIA_NAMES = ["キルリア", "Kirlia"];
export const GARDEVOIR_NAMES = ["サーナイト", "Gardevoir"];
export const GALLADE_NAMES = ["エルレイド", "Gallade"];
export const SURSKIT_NAMES = ["アメタマ", "Surskit"];
export const MASQUERAIN_NAMES = ["アメモース", "Masquerain"];
export const SHROOMISH_NAMES = ["キノココ", "Shroomish"];
export const BRELOOM_NAMES = ["キノガッサ", "Breloom"];
export const SLAKOTH_NAMES = ["ナマケロ", "Slakoth"];
export const VIGOROTH_NAMES = ["ヤルキモノ", "Vigoroth"];
export const SLAKING_NAMES = ["ケッキング", "Slaking"];
export const NINCADA_NAMES = ["ツチニン", "Nincada"];
export const NINJASK_NAMES = ["テッカニン", "Ninjask"];
export const SHEDINJA_NAMES = ["ヌケニン", "Shedinja"];
export const WHISMUR_NAMES = ["ゴニョニョ", "Whismur"];
export const LOUDRED_NAMES = ["ドゴーム", "Loudred"];
export const EXPLOUD_NAMES = ["バクオング", "Exploud"];
export const MAKUHITA_NAMES = ["マクノシタ", "Makuhita"];
export const HARIYAMA_NAMES = ["ハリテヤマ", "Hariyama"];
export const AZURILL_NAMES = ["ルリリ", "Azurill"];
export const NOSEPASS_NAMES = ["ノズパス", "Nosepass"];
export const PROBOPASS_NAMES = ["ダイノーズ", "Probopass"];
export const SKITTY_NAMES = ["エネコ", "Skitty"];
export const DELCATTY_NAMES = ["エネコロロ", "Delcatty"];
export const SABLEYE_NAMES = ["ヤミラミ", "Sableye"];
export const MAWILE_NAMES = ["クチート", "Mawile"];
export const ARON_NAMES = ["ココドラ", "Aron"];
export const LAIRON_NAMES = ["コドラ", "Lairon"];
export const AGGRON_NAMES = ["ボスゴドラ", "Aggron"];
export const MEDITITE_NAMES = ["アサナン", "Meditite"];
export const MEDICHAM_NAMES = ["チャーレム", "Medicham"];
export const ELECTRIKE_NAMES = ["ラクライ", "Electrike"];
export const MANECTRIC_NAMES = ["ライボルト", "Manectric"];
export const PLUSLE_NAMES = ["プラスル", "Plusle"];
export const MINUN_NAMES = ["マイナン", "Minun"];
export const VOLBEAT_NAMES = ["バルビート", "Volbeat"];
export const ILLUMISE_NAMES = ["イルミーゼ", "Illumise"];
export const ROSELIA_NAMES = ["ロゼリア", "Roselia"];
export const ROSERADE_NAMES = ["ロズレイド", "Roserade"];
export const GULPIN_NAMES = ["ゴクリン", "Gulpin"];
export const SWALOT_NAMES = ["マルノーム", "Swalot"];
export const CARVANHA_NAMES = ["キバニア", "Carvanha"];
export const SHARPEDO_NAMES = ["サメハダー", "Sharpedo"];
export const WAILMER_NAMES = ["ホエルコ", "Wailmer"];
export const WAILORD_NAMES = ["ホエルオー", "Wailord"];
export const NUMEL_NAMES = ["ドンメル", "Numel"];
export const CAMERUPT_NAMES = ["バクーダ", "Camerupt"];
export const TORKOAL_NAMES = ["コータス", "Torkoal"];
export const SPOINK_NAMES = ["バネブー", "Spoink"];
export const GRUMPIG_NAMES = ["ブーピッグ", "Grumpig"];
export const SPINDA_NAMES = ["パッチール", "Spinda"];
export const TRAPINCH_NAMES = ["ナックラー", "Trapinch"];
export const VIBRAVA_NAMES = ["ビブラーバ", "Vibrava"];
export const FLYGON_NAMES = ["フライゴン", "Flygon"];
export const CACNEA_NAMES = ["サボネア", "Cacnea"];
export const CACTURNE_NAMES = ["ノクタス", "Cacturne"];
export const SWABLU_NAMES = ["チルット", "Swablu"];
export const ALTARIA_NAMES = ["チルタリス", "Altaria"];
export const ZANGOOSE_NAMES = ["ザングース", "Zangoose"];
export const SEVIPER_NAMES = ["ハブネーク", "Seviper"];
export const LUNATONE_NAMES = ["ルナトーン", "Lunatone"];
export const SOLROCK_NAMES = ["ソルロック", "Solrock"];
export const BARBOACH_NAMES = ["ドジョッチ", "Barboach"];
export const WHISCASH_NAMES = ["ナマズン", "Whiscash"];
export const CORPHISH_NAMES = ["ヘイガニ", "Corphish"];
export const CRAWDAUNT_NAMES = ["シザリガー", "Crawdaunt"];
export const BALTOY_NAMES = ["ヤジロン", "Baltoy"];
export const CLAYDOL_NAMES = ["ネンドール", "Claydol"];
export const LILEEP_NAMES = ["リリーラ", "Lileep"];
export const CRADILY_NAMES = ["ユレイドル", "Cradily"];
export const ANORITH_NAMES = ["アノプス", "Anorith"];
export const ARMALDO_NAMES = ["アーマルド", "Armaldo"];
export const FEEBAS_NAMES = ["ヒンバス", "Feebas"];
export const MILOTIC_NAMES = ["ミロカロス", "Milotic"];
export const CASTFORM_NAMES = ["ポワルン", "Castform"];
export const KECLEON_NAMES = ["カクレオン", "Kecleon"];
export const SHUPPET_NAMES = ["カゲボウズ", "Shuppet"];
export const BANETTE_NAMES = ["ジュペッタ", "Banette"];
export const DUSKULL_NAMES = ["ヨマワル", "Duskull"];
export const DUSCLOPS_NAMES = ["サマヨール", "Dusclops"];
export const DUSKNOIR_NAMES = ["ヨノワール", "Dusknoir"];
export const TROPIUS_NAMES = ["トロピウス", "Tropius"];
export const CHIMECHO_NAMES = ["チリーン", "Chimecho"];
export const ABSOL_NAMES = ["アブソル", "Absol"];
export const WYNAUT_NAMES = ["ソーナノ", "Wynaut"];
export const SNORUNT_NAMES = ["ユキワラシ", "Snorunt"];
export const GLALIE_NAMES = ["オニゴーリ", "Glalie"];
export const FROSLASS_NAMES = ["ユキメノコ", "Froslass"];
export const SPHEAL_NAMES = ["タマザラシ", "Spheal"];
export const SEALEO_NAMES = ["トドグラー", "Sealeo"];
export const WALREIN_NAMES = ["トドゼルガ", "Walrein"];
export const CLAMPERL_NAMES = ["パールル", "Clamperl"];
export const HUNTAIL_NAMES = ["ハンテール", "Huntail"];
export const GOREBYSS_NAMES = ["サクラビス", "Gorebyss"];
export const RELICANTH_NAMES = ["ジーランス", "Relicanth"];
export const LUVDISC_NAMES = ["ラブカス", "Luvdisc"];
export const BAGON_NAMES = ["タツベイ", "Bagon"];
export const SHELGON_NAMES = ["コモルー", "Shelgon"];
export const SALAMENCE_NAMES = ["ボーマンダ", "Salamence"];
export const BELDUM_NAMES = ["ダンバル", "Beldum"];
export const METANG_NAMES = ["メタング", "Metang"];
export const REGIROCK_NAMES = ["レジロック", "Regirock"];
export const REGICE_NAMES = ["レジアイス", "Regice"];
export const REGISTEEL_NAMES = ["レジスチル", "Registeel"];
export const LATIAS_NAMES = ["ラティアス", "Latias"];
export const LATIOS_NAMES = ["ラティオス", "Latios"];
export const KYOGRE_NAMES = ["カイオーガ", "かいおーが", "Kyogre"];
export const GROUDON_NAMES = ["グラードン", "ぐらーどん", "Groudon"];
export const RAYQUAZA_NAMES = ["レックウザ", "Rayquaza"];
export const JIRACHI_NAMES = ["ジラーチ", "じらーち", "Jirachi"]; // nda-jirachi-fixed-v1
export const REGIELEKI_NAMES = ["レジエレキ", "れじえれき", "Regieleki"]; // nda-regieleki-fixed-v1
export const REGIDRAGO_NAMES = ["レジドラゴ", "れじどらご", "Regidrago"]; // nda-regidrago-fixed-v1
// オーガポン4種 (nda-ogerpon-masks-v1, 2026-12-19)
export const OGERPON_TEAL_NAMES = ["オーガポン", "おーがぽん", "オーガポン（みどりのめん）", "みどりのめんのオーガポン", "Ogerpon"];
export const OGERPON_WELLSPRING_NAMES = ["オーガポン（いどのめん）", "いどのめんのオーガポン", "おーがぽん（いどのめん）", "Ogerpon Wellspring Mask"];
export const OGERPON_HEARTHFLAME_NAMES = ["オーガポン（かまどのめん）", "かまどのめんのオーガポン", "おーがぽん（かまどのめん）", "Ogerpon Hearthflame Mask"];
export const OGERPON_CORNERSTONE_NAMES = ["オーガポン（いしずえのめん）", "いしずえのめんのオーガポン", "おーがぽん（いしずえのめん）", "Ogerpon Cornerstone Mask"];
export const DEOXYS_NAMES = ["デオキシス", "Deoxys"];


// キモリ (Treecko): element wind, はっぱカッター and でんこうせっか.
export function treeckoCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "森の素早き蜥蜴",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 110,
    atk: 19,
    intel: 20,
    def: 14,
    spd: 26,
    skill1Name: "はっぱカッター",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "でんこうせっか",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "treecko",
      form: "beast",
      skin: "#6abe30",
      hairStyle: 0,
      hair: "#57a324",
      primary: "#57a324",
      secondary: "#f7e08a",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// ジュプトル (Grovyle): element wind, リーフブレード and はっぱカッター.
export function grovyleCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "葉刃の戦士",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 140,
    atk: 25,
    intel: 24,
    def: 18,
    spd: 32,
    skill1Name: "リーフブレード",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "はっぱカッター",
    skill2Power: 170,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "grovyle",
      form: "beast",
      skin: "#5da32a",
      hairStyle: 0,
      hair: "#4c8c21",
      primary: "#4c8c21",
      secondary: "#f7e08a",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// ジュカイン (Sceptile): element wind, リーフストーム and リーフブレード.
export function sceptileCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "密林の王者",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 170,
    atk: 30,
    intel: 30,
    def: 22,
    spd: 36,
    skill1Name: "リーフストーム",
    skill1Power: 260,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "リーフブレード",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "sceptile",
      form: "beast",
      skin: "#4c8c21",
      hairStyle: 0,
      hair: "#3d7320",
      primary: "#3d7320",
      secondary: "#f7e08a",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// アチャモ (Torchic): element flame, ひのこ and つつく.
export function torchicCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "小さな火の雛",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 110,
    atk: 18,
    intel: 20,
    def: 13,
    spd: 16,
    skill1Name: "ひのこ",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "つつく",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "torchic",
      form: "bird",
      skin: "#f07f2e",
      hairStyle: 0,
      hair: "#e06a1e",
      primary: "#e06a1e",
      secondary: "#f7e08a",
      accent: "#e8b81e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// ワカシャモ (Combusken): element flame with a battle sub element, ほのおのパンチ and スカイアッパー.
export function combuskenCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "若き格闘鶏",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 140,
    atk: 26,
    intel: 24,
    def: 18,
    spd: 20,
    skill1Name: "ほのおのパンチ",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "スカイアッパー",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: "brave",
    appearance: {
      species: "combusken",
      form: "bird",
      skin: "#f0a83a",
      hairStyle: 0,
      hair: "#e8942a",
      primary: "#e8942a",
      secondary: "#c9452a",
      accent: "#f7e08a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// バシャーモ (Blaziken): element flame with a battle sub element, ブレイズキック and ブラストバーン.
export function blazikenCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "猛火の格闘家",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 170,
    atk: 34,
    intel: 28,
    def: 22,
    spd: 26,
    skill1Name: "ブレイズキック",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "ブラストバーン",
    skill2Power: 270,
    skill2Desc: null,
    skill2Element: "flame",
    abilityName: null,
    abilityDesc: null,
    subElementId: "brave",
    appearance: {
      species: "blaziken",
      form: "bird",
      skin: "#c9452a",
      hairStyle: 0,
      hair: "#a83222",
      primary: "#a83222",
      secondary: "#f7ecc8",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// ミズゴロウ (Mudkip): element water, みずでっぽう and たいあたり.
export function mudkipCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "沼地の子",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 115,
    atk: 19,
    intel: 18,
    def: 15,
    spd: 15,
    skill1Name: "みずでっぽう",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "たいあたり",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "mudkip",
      form: "beast",
      skin: "#4a90c4",
      hairStyle: 0,
      hair: "#3a74a8",
      primary: "#3a74a8",
      secondary: "#9adbbe",
      accent: "#f07f2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// ヌマクロー (Marshtomp): element water with a earth sub element, マッドショット and アクアテール.
export function marshtompCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "沼の戦士",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 145,
    atk: 25,
    intel: 22,
    def: 20,
    spd: 18,
    skill1Name: "マッドショット",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "アクアテール",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: "earth",
    appearance: {
      species: "marshtomp",
      form: "beast",
      skin: "#5a84b0",
      hairStyle: 0,
      hair: "#466e96",
      primary: "#466e96",
      secondary: "#f07f2e",
      accent: "#3a5a84",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// ラグラージ (Swampert): element water with a earth sub element, じしん and ハイドロカノン.
export function swampertCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "大沼の主",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 180,
    atk: 33,
    intel: 26,
    def: 26,
    spd: 20,
    skill1Name: "じしん",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "ハイドロカノン",
    skill2Power: 270,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: "earth",
    appearance: {
      species: "swampert",
      form: "beast",
      skin: "#3a74a8",
      hairStyle: 0,
      hair: "#2f5f94",
      primary: "#2f5f94",
      secondary: "#f07f2e",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// ポチエナ (Poochyena): element dark, かみつく and ほえる一撃.
export function poochyenaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "牙の子犬",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 105,
    atk: 18,
    intel: 12,
    def: 12,
    spd: 16,
    skill1Name: "かみつく",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "ほえる一撃",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "poochyena",
      form: "beast",
      skin: "#6a6a72",
      hairStyle: 0,
      hair: "#52525c",
      primary: "#52525c",
      secondary: "#4a4a56",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#1c1030", bgBottom: "#07040f", pattern: "vortex", effect: "motes", effectColor: "#9a5cf0" },
  };
}

// グラエナ (Mightyena): element dark, かみくだく and バークアウト.
export function mightyenaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "群れの牙",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 155,
    atk: 28,
    intel: 18,
    def: 20,
    spd: 24,
    skill1Name: "かみくだく",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "バークアウト",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "mightyena",
      form: "beast",
      skin: "#4a4a56",
      hairStyle: 0,
      hair: "#38383f",
      primary: "#38383f",
      secondary: "#6a6a72",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#1c1030", bgBottom: "#07040f", pattern: "vortex", effect: "motes", effectColor: "#9a5cf0" },
  };
}

// ジグザグマ (Zigzagoon): element normal, たいあたり and ずつき.
export function zigzagoonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "あらいぐまの子",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 110,
    atk: 16,
    intel: 14,
    def: 13,
    spd: 20,
    skill1Name: "たいあたり",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "ずつき",
    skill2Power: 140,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "zigzagoon",
      form: "beast",
      skin: "#b08954",
      hairStyle: 0,
      hair: "#9a7440",
      primary: "#9a7440",
      secondary: "#f7ecc8",
      accent: "#6e4a22",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2a2c38", bgBottom: "#0c0d14", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" },
  };
}

// マッスグマ (Linoone): element normal, ずつき and スピードスター.
export function linooneCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "一直線の疾風",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 155,
    atk: 26,
    intel: 18,
    def: 18,
    spd: 34,
    skill1Name: "ずつき",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "スピードスター",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "linoone",
      form: "beast",
      skin: "#c09a62",
      hairStyle: 0,
      hair: "#a87f46",
      primary: "#a87f46",
      secondary: "#f7f2e2",
      accent: "#6e4a22",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2a2c38", bgBottom: "#0c0d14", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" },
  };
}

// ガラルジグザグマ (Galarian Zigzagoon): element dark with a normal sub element, たいあたり and バークアウト.
export function gzigzagoonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "白黒の暴れん坊",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 110,
    atk: 16,
    intel: 14,
    def: 13,
    spd: 20,
    skill1Name: "たいあたり",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "バークアウト",
    skill2Power: 130,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: "normal",
    appearance: {
      species: "gzigzagoon",
      form: "beast",
      skin: "#3a3a44",
      hairStyle: 0,
      hair: "#2a2a32",
      primary: "#2a2a32",
      secondary: "#f7f2e2",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#e85a7a",
    },
    scene: { bgTop: "#1c1030", bgBottom: "#07040f", pattern: "vortex", effect: "motes", effectColor: "#9a5cf0" },
  };
}

// ガラルマッスグマ (Galarian Linoone): element dark with a normal sub element, ずつき and バークアウト.
export function glinooneCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "白黒の疾風",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 155,
    atk: 26,
    intel: 18,
    def: 18,
    spd: 34,
    skill1Name: "ずつき",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "バークアウト",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: "normal",
    appearance: {
      species: "glinoone",
      form: "beast",
      skin: "#3a3a44",
      hairStyle: 0,
      hair: "#2a2a32",
      primary: "#2a2a32",
      secondary: "#f7f2e2",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#e85a7a",
    },
    scene: { bgTop: "#1c1030", bgBottom: "#07040f", pattern: "vortex", effect: "motes", effectColor: "#9a5cf0" },
  };
}

// タチフサグマ (Obstagoon): element dark with a normal sub element, クロスチョップ and あくのはどう.
export function obstagoonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "立ち塞がる悪党",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 170,
    atk: 30,
    intel: 20,
    def: 26,
    spd: 28,
    skill1Name: "クロスチョップ",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "brave",
    skill2Name: "あくのはどう",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: "normal",
    appearance: {
      species: "obstagoon",
      form: "beast",
      skin: "#3a3a44",
      hairStyle: 0,
      hair: "#2a2a32",
      primary: "#2a2a32",
      secondary: "#f7f2e2",
      accent: "#e85a7a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#e85a7a",
    },
    scene: { bgTop: "#1c1030", bgBottom: "#07040f", pattern: "vortex", effect: "motes", effectColor: "#9a5cf0" },
  };
}

// ケムッソ (Wurmple): element wind, どくばり and たいあたり.
export function wurmpleCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "糸吐きの幼虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 100,
    atk: 15,
    intel: 12,
    def: 13,
    spd: 12,
    skill1Name: "どくばり",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "たいあたり",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "wurmple",
      form: "beast",
      skin: "#c9452a",
      hairStyle: 0,
      hair: "#a83222",
      primary: "#a83222",
      secondary: "#f7ecc8",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// カラサリス (Silcoon): element wind, かたくなる and たいあたり.
export function silcoonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "白糸の繭",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 115,
    atk: 12,
    intel: 12,
    def: 20,
    spd: 10,
    skill1Name: "かたくなる",
    skill1Power: 0,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "たいあたり",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "silcoon",
      form: "golem",
      skin: "#f7f2e2",
      hairStyle: 0,
      hair: "#eee6cc",
      primary: "#eee6cc",
      secondary: "#e8e0c8",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#e23a2e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// アゲハント (Beautifly): element wind, ぎんいろのかぜ and むしのさざめき.
export function beautiflyCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "花蜜の蝶",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 140,
    atk: 20,
    intel: 30,
    def: 15,
    spd: 22,
    skill1Name: "ぎんいろのかぜ",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "むしのさざめき",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "beautifly",
      form: "bird",
      skin: "#f6cf2e",
      hairStyle: 0,
      hair: "#e8b81e",
      primary: "#e8b81e",
      secondary: "#3a3a44",
      accent: "#e85a7a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#3a6ac4",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// マユルド (Cascoon): element wind, かたくなる and たいあたり.
export function cascoonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "紫の繭",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 115,
    atk: 12,
    intel: 12,
    def: 20,
    spd: 10,
    skill1Name: "かたくなる",
    skill1Power: 0,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "たいあたり",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "cascoon",
      form: "golem",
      skin: "#9a7ab8",
      hairStyle: 0,
      hair: "#7d5f9c",
      primary: "#7d5f9c",
      secondary: "#8a6cb0",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// ドクケイル (Dustox): element wind with a dark sub element, どくのこな and むしのさざめき.
export function dustoxCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "毒粉の蛾",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 140,
    atk: 18,
    intel: 26,
    def: 22,
    spd: 20,
    skill1Name: "どくのこな",
    skill1Power: 150,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "むしのさざめき",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dark",
    appearance: {
      species: "dustox",
      form: "bird",
      skin: "#7ab86a",
      hairStyle: 0,
      hair: "#5f9c4e",
      primary: "#5f9c4e",
      secondary: "#c9452a",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#e23a2e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// ハスボー (Lotad): element water with a wind sub element, みずでっぽう and はっぱカッター.
export function lotadCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "葉っぱの浮き子",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 105,
    atk: 13,
    intel: 16,
    def: 13,
    spd: 13,
    skill1Name: "みずでっぽう",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "はっぱカッター",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: "leaf",
    appearance: {
      species: "lotad",
      form: "plant",
      skin: "#7ab8a8",
      hairStyle: 0,
      hair: "#5f9c8a",
      primary: "#5f9c8a",
      secondary: "#7ab86a",
      accent: "#e8b81e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// ハスブレロ (Lombre): element water with a wind sub element, バブルこうせん and エナジーボール.
export function lombreCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "陽気な河童",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 140,
    atk: 19,
    intel: 24,
    def: 18,
    spd: 18,
    skill1Name: "バブルこうせん",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "エナジーボール",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: "leaf",
    appearance: {
      species: "lombre",
      form: "plant",
      skin: "#6aa85e",
      hairStyle: 0,
      hair: "#4f8a44",
      primary: "#4f8a44",
      secondary: "#f7e08a",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// ルンパッパ (Ludicolo): element water with a wind sub element, ハイドロポンプ and ソーラービーム.
export function ludicoloCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "踊る蓮の王",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 170,
    atk: 24,
    intel: 30,
    def: 22,
    spd: 22,
    skill1Name: "ハイドロポンプ",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "ソーラービーム",
    skill2Power: 250,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: "leaf",
    appearance: {
      species: "ludicolo",
      form: "plant",
      skin: "#7ab86a",
      hairStyle: 0,
      hair: "#5f9c4e",
      primary: "#5f9c4e",
      secondary: "#f6cf2e",
      accent: "#e85a7a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// タネボー (Seedot): element wind, タネばくだん and たいあたり.
export function seedotCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "どんぐりの子",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 105,
    atk: 15,
    intel: 13,
    def: 18,
    spd: 13,
    skill1Name: "タネばくだん",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "たいあたり",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "seedot",
      form: "plant",
      skin: "#8a6a4a",
      hairStyle: 0,
      hair: "#6e5236",
      primary: "#6e5236",
      secondary: "#6a7a4a",
      accent: "#3a3a44",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}
