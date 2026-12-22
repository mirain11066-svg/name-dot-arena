// @ts-nocheck
// ポケモン・固定カード（続き）
// カードデータ（作品別ファイル。旧 generate.ts L35066-L36263）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import type { GeneratedCard } from "../card-core";

// デオキシス (Deoxys): element light, サイコブースト and スピードスター.
export function deoxysCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "宇宙の変幻者",
    classId: "monster",
    elementId: "light",
    rarity: "ultra",
    hp: 140,
    atk: 40,
    intel: 36,
    def: 16,
    spd: 38,
    skill1Name: "サイコブースト",
    skill1Power: 290,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "スピードスター",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "deoxys",
      form: "humanoid",
      skin: "#e05a3a",
      hairStyle: 0,
      hair: "#c9452a",
      primary: "#c9452a",
      secondary: "#7ab8d8",
      accent: "#9adbbe",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#9adbbe",
    },
    scene: { bgTop: "#2e2a14", bgBottom: "#100e06", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8" },
  };
}

export const TURTWIG_NAMES = ["ナエトル", "Turtwig"];
export const GROTLE_NAMES = ["ハヤシガメ", "Grotle"];
export const TORTERRA_NAMES = ["ドダイトス", "Torterra"];
export const CHIMCHAR_NAMES = ["ヒコザル", "Chimchar"];
export const MONFERNO_NAMES = ["モウカザル", "Monferno"];
export const INFERNAPE_NAMES = ["ゴウカザル", "Infernape"];
export const PIPLUP_NAMES = ["ポッチャマ", "Piplup"];
export const PRINPLUP_NAMES = ["ポッタイシ", "Prinplup"];
export const EMPOLEON_NAMES = ["エンペルト", "Empoleon"];
export const STARLY_NAMES = ["ムックル", "Starly"];
export const STARAVIA_NAMES = ["ムクバード", "Staravia"];
export const STARAPTOR_NAMES = ["ムクホーク", "Staraptor"];
export const BIDOOF_NAMES = ["ビッパ", "Bidoof"];
export const BIBAREL_NAMES = ["ビーダル", "Bibarel"];
export const KRICKETOT_NAMES = ["コロボーシ", "Kricketot"];
export const KRICKETUNE_NAMES = ["コロトック", "Kricketune"];
export const SHINX_NAMES = ["コリンク", "Shinx"];
export const LUXIO_NAMES = ["ルクシオ", "Luxio"];
export const LUXRAY_NAMES = ["レントラー", "Luxray"];
export const BUDEW_NAMES = ["スボミー", "Budew"];
export const CRANIDOS_NAMES = ["ズガイドス", "Cranidos"];
export const RAMPARDOS_NAMES = ["ラムパルド", "Rampardos"];
export const SHIELDON_NAMES = ["タテトプス", "Shieldon"];
export const BASTIODON_NAMES = ["トリデプス", "Bastiodon"];
export const BURMY_NAMES = ["ミノムッチ", "Burmy"];
export const WORMADAM_NAMES = ["ミノマダム", "Wormadam"];
export const MOTHIM_NAMES = ["ガーメイル", "Mothim"];
export const COMBEE_NAMES = ["ミツハニー", "Combee"];
export const VESPIQUEN_NAMES = ["ビークイン", "Vespiquen"];
export const PACHIRISU_NAMES = ["パチリス", "Pachirisu"];
export const BUIZEL_NAMES = ["ブイゼル", "Buizel"];
export const FLOATZEL_NAMES = ["フローゼル", "Floatzel"];
export const CHERUBI_NAMES = ["チェリンボ", "Cherubi"];
export const CHERRIM_NAMES = ["チェリム", "Cherrim"];
export const SHELLOS_NAMES = ["カラナクシ", "Shellos"];
export const GASTRODON_NAMES = ["トリトドン", "Gastrodon"];
export const DRIFLOON_NAMES = ["フワンテ", "Drifloon"];
export const DRIFBLIM_NAMES = ["フワライド", "Drifblim"];
export const BUNEARY_NAMES = ["ミミロル", "Buneary"];
export const LOPUNNY_NAMES = ["ミミロップ", "Lopunny"];
export const GLAMEOW_NAMES = ["ニャルマー", "Glameow"];
export const PURUGLY_NAMES = ["ブニャット", "Purugly"];
export const CHINGLING_NAMES = ["リーシャン", "Chingling"];
export const STUNKY_NAMES = ["スカンプー", "Stunky"];
export const SKUNTANK_NAMES = ["スカタンク", "Skuntank"];
export const BRONZOR_NAMES = ["ドーミラー", "Bronzor"];
export const BRONZONG_NAMES = ["ドータクン", "Bronzong"];
export const BONSLY_NAMES = ["ウソハチ", "Bonsly"];
export const MIMEJR_NAMES = ["マネネ", "Mime Jr."];
export const HAPPINY_NAMES = ["ピンプク", "Happiny"];
export const CHATOT_NAMES = ["ペラップ", "Chatot"];
export const SPIRITOMB_NAMES = ["ミカルゲ", "Spiritomb"];
export const GIBLE_NAMES = ["フカマル", "Gible"];
export const GABITE_NAMES = ["ガバイト", "Gabite"];
export const GARCHOMP_NAMES = ["ガブリアス", "Garchomp"];
export const MUNCHLAX_NAMES = ["ゴンベ", "Munchlax"];
export const RIOLU_NAMES = ["リオル", "Riolu"];
export const LUCARIO_NAMES = ["ルカリオ", "Lucario"];
export const HIPPOPOTAS_NAMES = ["ヒポポタス", "Hippopotas"];
export const HIPPOWDON_NAMES = ["カバルドン", "Hippowdon"];
export const SKORUPI_NAMES = ["スコルピ", "Skorupi"];
export const DRAPION_NAMES = ["ドラピオン", "Drapion"];
export const CROAGUNK_NAMES = ["グレッグル", "Croagunk"];
export const TOXICROAK_NAMES = ["ドクロッグ", "Toxicroak"];
export const FINNEON_NAMES = ["ケイコウオ", "Finneon"];
export const LUMINEON_NAMES = ["ネオラント", "Lumineon"];
export const SNOVER_NAMES = ["ユキカブリ", "Snover"];
export const ABOMASNOW_NAMES = ["ユキノオー", "Abomasnow"];
export const MAGNEZONE_NAMES = ["ジバコイル", "Magnezone"];
export const LICKILICKY_NAMES = ["ベロベルト", "Lickilicky"];
export const RHYPERIOR_NAMES = ["ドサイドン", "Rhyperior"];
export const TANGROWTH_NAMES = ["モジャンボ", "Tangrowth"];
export const ELECTIVIRE_NAMES = ["エレキブル", "Electivire"];
export const MAGMORTAR_NAMES = ["ブーバーン", "Magmortar"];
export const LEAFEON_NAMES = ["リーフィア", "Leafeon"];
export const GLACEON_NAMES = ["グレイシア", "Glaceon"];
export const ROTOM_NAMES = ["ロトム", "Rotom"];
export const UXIE_NAMES = ["ユクシー", "Uxie"];
export const MESPRIT_NAMES = ["エムリット", "Mesprit"];
export const AZELF_NAMES = ["アグノム", "Azelf"];
export const DIALGA_NAMES = ["ディアルガ", "Dialga"];
export const PALKIA_NAMES = ["パルキア", "Palkia"];
export const HEATRAN_NAMES = ["ヒードラン", "Heatran"];
export const REGIGIGAS_NAMES = ["レジギガス", "Regigigas"];
export const GIRATINA_NAMES = ["ギラティナ", "Giratina"];
export const CRESSELIA_NAMES = ["クレセリア", "Cresselia"];
export const PHIONE_NAMES = ["フィオネ", "Phione"];
export const MANAPHY_NAMES = ["マナフィ", "Manaphy"];
export const DARKRAI_NAMES = ["ダークライ", "Darkrai"];
export const SHAYMIN_NAMES = ["シェイミ", "Shaymin"];
export const ARCEUS_NAMES = ["アルセウス", "Arceus"];
export const VICTINI_NAMES = ["ビクティニ", "Victini"];
export const SNIVY_NAMES = ["ツタージャ", "Snivy"];
export const SERVINE_NAMES = ["ジャノビー", "Servine"];
export const SERPERIOR_NAMES = ["ジャローダ", "Serperior"];
export const TEPIG_NAMES = ["ポカブ", "Tepig"];
export const PIGNITE_NAMES = ["チャオブー", "Pignite"];
export const EMBOAR_NAMES = ["エンブオー", "Emboar"];
export const OSHAWOTT_NAMES = ["ミジュマル", "Oshawott"];
export const DEWOTT_NAMES = ["フタチマル", "Dewott"];
export const SAMUROTT_NAMES = ["ダイケンキ", "Samurott"];
export const HSAMUROTT_NAMES = ["ヒスイダイケンキ", "Hisuian Samurott"];
export const PATRAT_NAMES = ["ミネズミ", "Patrat"];
export const WATCHOG_NAMES = ["ミルホッグ", "Watchog"];
export const LILLIPUP_NAMES = ["ヨーテリー", "Lillipup"];
export const HERDIER_NAMES = ["ハーデリア", "Herdier"];
export const STOUTLAND_NAMES = ["ムーランド", "Stoutland"];
export const PURRLOIN_NAMES = ["チョロネコ", "Purrloin"];
export const LIEPARD_NAMES = ["レパルダス", "Liepard"];
export const PANSAGE_NAMES = ["ヤナップ", "Pansage"];
export const SIMISAGE_NAMES = ["ヤナッキー", "Simisage"];
export const PANSEAR_NAMES = ["バオップ", "Pansear"];
export const SIMISEAR_NAMES = ["バオッキー", "Simisear"];
export const PANPOUR_NAMES = ["ヒヤップ", "Panpour"];
export const SIMIPOUR_NAMES = ["ヒヤッキー", "Simipour"];
export const MUNNA_NAMES = ["ムンナ", "Munna"];
export const MUSHARNA_NAMES = ["ムシャーナ", "Musharna"];
export const PIDOVE_NAMES = ["マメパト", "Pidove"];
export const TRANQUILL_NAMES = ["ハトーボー", "Tranquill"];
export const UNFEZANT_NAMES = ["ケンホロウ", "Unfezant"];
export const BLITZLE_NAMES = ["シママ", "Blitzle"];
export const ZEBSTRIKA_NAMES = ["ゼブライカ", "Zebstrika"];
export const ROGGENROLA_NAMES = ["ダンゴロ", "Roggenrola"];
export const BOLDORE_NAMES = ["ガントル", "Boldore"];
export const GIGALITH_NAMES = ["ギガイアス", "Gigalith"];
export const WOOBAT_NAMES = ["コロモリ", "Woobat"];
export const SWOOBAT_NAMES = ["ココロモリ", "Swoobat"];
export const DRILBUR_NAMES = ["モグリュー", "Drilbur"];
export const EXCADRILL_NAMES = ["ドリュウズ", "Excadrill"];
export const AUDINO_NAMES = ["タブンネ", "Audino"];
export const TIMBURR_NAMES = ["ドッコラー", "Timburr"];
export const GURDURR_NAMES = ["ドテッコツ", "Gurdurr"];
export const CONKELDURR_NAMES = ["ローブシン", "Conkeldurr"];
export const TYMPOLE_NAMES = ["オタマロ", "Tympole"];
export const PALPITOAD_NAMES = ["ガマガル", "Palpitoad"];
export const SEISMITOAD_NAMES = ["ガマゲロゲ", "Seismitoad"];
export const THROH_NAMES = ["ナゲキ", "Throh"];
export const SAWK_NAMES = ["ダゲキ", "Sawk"];
export const SEWADDLE_NAMES = ["クルミル", "Sewaddle"];
export const SWADLOON_NAMES = ["クルマユ", "Swadloon"];
export const LEAVANNY_NAMES = ["ハハコモリ", "Leavanny"];
export const VENIPEDE_NAMES = ["フシデ", "Venipede"];
export const WHIRLIPEDE_NAMES = ["ホイーガ", "Whirlipede"];
export const SCOLIPEDE_NAMES = ["ペンドラー", "Scolipede"];
export const COTTONEE_NAMES = ["モンメン", "Cottonee"];
export const WHIMSICOTT_NAMES = ["エルフーン", "Whimsicott"];
export const PETILIL_NAMES = ["チュリネ", "Petilil"];
export const LILLIGANT_NAMES = ["ドレディア", "Lilligant"];
export const HLILLIGANT_NAMES = ["ヒスイドレディア", "Hisuian Lilligant"];
export const BASCULIN_NAMES = ["バスラオ", "Basculin"];
export const BASCULEGION_NAMES = ["イダイトウ", "Basculegion"];
export const SANDILE_NAMES = ["メグロコ", "Sandile"];
export const KROKOROK_NAMES = ["ワルビル", "Krokorok"];
export const KROOKODILE_NAMES = ["ワルビアル", "Krookodile"];
export const DARUMAKA_NAMES = ["ダルマッカ", "Darumaka"];
export const DARMANITAN_NAMES = ["ヒヒダルマ", "Darmanitan"];
export const GDARUMAKA_NAMES = ["ガラルダルマッカ", "Galarian Darumaka"];
export const GDARMANITAN_NAMES = ["ガラルヒヒダルマ", "Galarian Darmanitan"];
export const MARACTUS_NAMES = ["マラカッチ", "Maractus"];
export const DWEBBLE_NAMES = ["イシズマイ", "Dwebble"];
export const CRUSTLE_NAMES = ["イワパレス", "Crustle"];
export const SCRAGGY_NAMES = ["ズルッグ", "Scraggy"];
export const SCRAFTY_NAMES = ["ズルズキン", "Scrafty"];
export const SIGILYPH_NAMES = ["シンボラー", "Sigilyph"];
export const YAMASK_NAMES = ["デスマス", "Yamask"];
export const COFAGRIGUS_NAMES = ["デスカーン", "Cofagrigus"];
export const GYAMASK_NAMES = ["ガラルデスマス", "Galarian Yamask"];
export const RUNERIGUS_NAMES = ["デスバーン", "Runerigus"];
export const TIRTOUGA_NAMES = ["プロトーガ", "Tirtouga"];
export const CARRACOSTA_NAMES = ["アバゴーラ", "Carracosta"];
export const ARCHEN_NAMES = ["アーケン", "Archen"];
export const ARCHEOPS_NAMES = ["アーケオス", "Archeops"];
export const TRUBBISH_NAMES = ["ヤブクロン", "Trubbish"];
export const GARBODOR_NAMES = ["ダストダス", "だすとだす", "Garbodor"];
export const GARBODOR_GMAX_NAMES = ["ダストダス（キョダイマックス）", "だすとだす（きょだいまっくす）", "Gigantamax Garbodor"];
export const ZORUA_NAMES = ["ゾロア", "Zorua"];
export const ZOROARK_NAMES = ["ゾロアーク", "Zoroark"];
export const HZORUA_NAMES = ["ヒスイゾロア", "Hisuian Zorua"];
export const HZOROARK_NAMES = ["ヒスイゾロアーク", "Hisuian Zoroark"];
export const MINCCINO_NAMES = ["チラーミィ", "Minccino"];
export const CINCCINO_NAMES = ["チラチーノ", "Cinccino"];
export const GOTHITA_NAMES = ["ゴチム", "Gothita"];
export const GOTHORITA_NAMES = ["ゴチミル", "Gothorita"];
export const GOTHITELLE_NAMES = ["ゴチルゼル", "Gothitelle"];
export const SOLOSIS_NAMES = ["ユニラン", "Solosis"];
export const DUOSION_NAMES = ["ダブラン", "Duosion"];
export const REUNICLUS_NAMES = ["ランクルス", "Reuniclus"];
export const DUCKLETT_NAMES = ["コアルヒー", "Ducklett"];
export const SWANNA_NAMES = ["スワンナ", "Swanna"];
export const VANILLITE_NAMES = ["バニプッチ", "Vanillite"];
export const VANILLISH_NAMES = ["バニリッチ", "Vanillish"];
export const VANILLUXE_NAMES = ["バイバニラ", "Vanilluxe"];
export const DEERLING_NAMES = ["シキジカ", "Deerling"];
export const SAWSBUCK_NAMES = ["メブキジカ", "Sawsbuck"];
export const EMOLGA_NAMES = ["エモンガ", "Emolga"];
export const KARRABLAST_NAMES = ["カブルモ", "Karrablast"];
export const ESCAVALIER_NAMES = ["シュバルゴ", "Escavalier"];
export const FOONGUS_NAMES = ["タマゲタケ", "Foongus"];
export const AMOONGUSS_NAMES = ["モロバレル", "Amoonguss"];
export const FRILLISH_NAMES = ["プルリル", "Frillish"];
export const JELLICENT_NAMES = ["ブルンゲル", "Jellicent"];
export const ALOMOMOLA_NAMES = ["ママンボウ", "Alomomola"];
export const JOLTIK_NAMES = ["バチュル", "Joltik"];
export const GALVANTULA_NAMES = ["デンチュラ", "Galvantula"];
export const FERROSEED_NAMES = ["テッシード", "Ferroseed"];
export const FERROTHORN_NAMES = ["ナットレイ", "Ferrothorn"];
export const KLINK_NAMES = ["ギアル", "Klink"];
export const KLANG_NAMES = ["ギギアル", "Klang"];
export const KLINKLANG_NAMES = ["ギギギアル", "Klinklang"];
export const TYNAMO_NAMES = ["シビシラス", "Tynamo"];
export const EELEKTRIK_NAMES = ["シビビール", "Eelektrik"];
export const EELEKTROSS_NAMES = ["シビルドン", "Eelektross"];
export const ELGYEM_NAMES = ["リグレー", "Elgyem"];
export const BEHEEYEM_NAMES = ["オーベム", "Beheeyem"];
export const LITWICK_NAMES = ["ヒトモシ", "Litwick"];
export const LAMPENT_NAMES = ["ランプラー", "Lampent"];
export const CHANDELURE_NAMES = ["シャンデラ", "Chandelure"];
export const AXEW_NAMES = ["キバゴ", "Axew"];
export const FRAXURE_NAMES = ["オノンド", "Fraxure"];
export const HAXORUS_NAMES = ["オノノクス", "Haxorus"];
export const CUBCHOO_NAMES = ["クマシュン", "Cubchoo"];
export const BEARTIC_NAMES = ["ツンベアー", "Beartic"];
export const CRYOGONAL_NAMES = ["フリージオ", "Cryogonal"];
export const SHELMET_NAMES = ["チョボマキ", "Shelmet"];
export const ACCELGOR_NAMES = ["アギルダー", "Accelgor"];
export const STUNFISK_NAMES = ["マッギョ", "Stunfisk"];
export const GSTUNFISK_NAMES = ["ガラルマッギョ", "Galarian Stunfisk"];
export const MIENFOO_NAMES = ["コジョフー", "Mienfoo"];
export const MIENSHAO_NAMES = ["コジョンド", "Mienshao"];
export const DRUDDIGON_NAMES = ["クリムガン", "Druddigon"];
export const GOLETT_NAMES = ["ゴビット", "Golett"];
export const GOLURK_NAMES = ["ゴルーグ", "Golurk"];
export const PAWNIARD_NAMES = ["コマタナ", "Pawniard"];
export const BISHARP_NAMES = ["キリキザン", "Bisharp"];
export const KINGAMBIT_NAMES = ["ドドゲザン", "Kingambit"];
export const BOUFFALANT_NAMES = ["バッフロン", "Bouffalant"];
export const RUFFLET_NAMES = ["ワシボン", "Rufflet"];
export const BRAVIARY_NAMES = ["ウォーグル", "Braviary"];
export const HBRAVIARY_NAMES = ["ヒスイウォーグル", "Hisuian Braviary"];
export const VULLABY_NAMES = ["バルチャイ", "Vullaby"];
export const MANDIBUZZ_NAMES = ["バルジーナ", "Mandibuzz"];
export const HEATMOR_NAMES = ["クイタラン", "Heatmor"];
export const DURANT_NAMES = ["アイアント", "Durant"];
export const DEINO_NAMES = ["モノズ", "Deino"];
export const ZWEILOUS_NAMES = ["ジヘッド", "Zweilous"];
export const HYDREIGON_NAMES = ["サザンドラ", "Hydreigon"];
export const LARVESTA_NAMES = ["メラルバ", "Larvesta"];
export const VOLCARONA_NAMES = ["ウルガモス", "Volcarona"];
export const COBALION_NAMES = ["コバルオン", "Cobalion"];
export const VIRIZION_NAMES = ["ビリジオン", "Virizion"];
export const THUNDURUS_NAMES = ["ボルトロス", "Thundurus"];
export const LANDORUS_NAMES = ["ランドロス", "Landorus"];
export const RESHIRAM_NAMES = ["レシラム", "れしらむ", "Reshiram"];
export const ZEKROM_NAMES = ["ゼクロム", "ぜくろむ", "Zekrom"];
export const KYUREM_NAMES = ["キュレム", "きゅれむ", "Kyurem"];
export const CALYREX_NAMES = ["バドレックス", "ばどれっくす", "Calyrex"];
export const SPECTRIER_NAMES = ["レイスポス", "れいすぽす", "Spectrier"];
export const GLASTRIER_NAMES = ["ブリザポス", "ぶりざぽす", "Glastrier"];
export const KELDEO_NAMES = ["ケルディオ", "Keldeo"];
export const MELOETTA_NAMES = ["メロエッタ", "Meloetta"];
export const GENESECT_NAMES = ["ゲノセクト", "Genesect"];
export const CHESPIN_NAMES = ["ハリマロン", "Chespin"];
export const QUILLADIN_NAMES = ["ハリボーグ", "Quilladin"];
export const CHESNAUGHT_NAMES = ["ブリガロン", "Chesnaught"];
export const FENNEKIN_NAMES = ["フォッコ", "Fennekin"];
export const BRAIXEN_NAMES = ["テールナー", "Braixen"];
export const DELPHOX_NAMES = ["マフォクシー", "Delphox"];
export const FROAKIE_NAMES = ["ケロマツ", "Froakie"];
export const FROGADIER_NAMES = ["ゲコガシラ", "Frogadier"];
export const GRENINJA_NAMES = ["ゲッコウガ", "Greninja"];
export const BUNNELBY_NAMES = ["ホルビー", "Bunnelby"];
export const DIGGERSBY_NAMES = ["ホルード", "Diggersby"];
export const FLETCHLING_NAMES = ["ヤヤコマ", "Fletchling"];
export const FLETCHINDER_NAMES = ["ヒノヤコマ", "Fletchinder"];
export const TALONFLAME_NAMES = ["ファイアロー", "Talonflame"];
export const SCATTERBUG_NAMES = ["コフキムシ", "Scatterbug"];
export const SPEWPA_NAMES = ["コフーライ", "Spewpa"];
export const VIVILLON_NAMES = ["ビビヨン", "Vivillon"];
export const LITLEO_NAMES = ["シシコ", "Litleo"];
export const PYROAR_NAMES = ["カエンジシ", "Pyroar"];
export const FLABEBE_NAMES = ["フラベベ", "Flabebe"];
export const FLOETTE_NAMES = ["フラエッテ", "Floette"];
export const AZFLOETTE_NAMES = ["AZのフラエッテ", "AZフラエッテ", "エターナルフラエッテ", "AZ's Floette", "Eternal Floette"];
export const FLORGES_NAMES = ["フラージェス", "Florges"];
export const SKIDDO_NAMES = ["メェークル", "Skiddo"];
export const GOGOAT_NAMES = ["ゴーゴート", "Gogoat"];
export const PANCHAM_NAMES = ["ヤンチャム", "Pancham"];
export const PANGORO_NAMES = ["ゴロンダ", "Pangoro"];
export const FURFROU_NAMES = ["トリミアン", "Furfrou"];
export const ESPURR_NAMES = ["ニャスパー", "Espurr"];
export const MEOWSTIC_NAMES = ["ニャオニクス", "Meowstic"];
export const HONEDGE_NAMES = ["ヒトツキ", "Honedge"];
export const DOUBLADE_NAMES = ["ニダンギル", "Doublade"];
export const AEGISLASH_NAMES = ["ギルガルド", "Aegislash"];
export const SPRITZEE_NAMES = ["シュシュプ", "Spritzee"];
export const AROMATISSE_NAMES = ["フレフワン", "Aromatisse"];
export const SWIRLIX_NAMES = ["ペロッパフ", "Swirlix"];
export const SLURPUFF_NAMES = ["ペロリーム", "Slurpuff"];
export const INKAY_NAMES = ["マーイーカ", "Inkay"];
export const MALAMAR_NAMES = ["カラマネロ", "からまねろ", "Malamar"];
export const BINACLE_NAMES = ["カメテテ", "Binacle"];
export const BARBARACLE_NAMES = ["ガメノデス", "Barbaracle"];
export const SKRELP_NAMES = ["クズモー", "Skrelp"];
export const DRAGALGE_NAMES = ["ドラミドロ", "Dragalge"];
export const CLAUNCHER_NAMES = ["ウデッポウ", "Clauncher"];
export const CLAWITZER_NAMES = ["ブロスター", "Clawitzer"];
export const HELIOPTILE_NAMES = ["エリキテル", "Helioptile"];
export const HELIOLISK_NAMES = ["エレザード", "Heliolisk"];
export const TYRUNT_NAMES = ["チゴラス", "Tyrunt"];
export const TYRANTRUM_NAMES = ["ガチゴラス", "Tyrantrum"];
export const AMAURA_NAMES = ["アマルス", "Amaura"];
export const AURORUS_NAMES = ["アマルルガ", "Aurorus"];
export const SYLVEON_NAMES = ["ニンフィア", "Sylveon"];
export const HAWLUCHA_NAMES = ["ルチャブル", "Hawlucha"];
export const DEDENNE_NAMES = ["デデンネ", "Dedenne"];
export const CARBINK_NAMES = ["メレシー", "Carbink"];
export const GOOMY_NAMES = ["ヌメラ", "Goomy"];
export const SLIGGOO_NAMES = ["ヌメイル", "Sliggoo"];
export const GOODRA_NAMES = ["ヌメルゴン", "Goodra"];
export const HGOODRA_NAMES = ["ヒスイヌメルゴン", "ヒスイ ヌメルゴン", "Hisuian Goodra"];
export const KLEFKI_NAMES = ["クレッフィ", "Klefki"];
export const PHANTUMP_NAMES = ["ボクレー", "Phantump"];
export const TREVENANT_NAMES = ["オーロット", "Trevenant"];
export const PUMPKABOO_NAMES = ["バケッチャ", "Pumpkaboo"];
export const GOURGEIST_NAMES = ["パンプジン", "Gourgeist"];
export const BERGMITE_NAMES = ["カチコール", "Bergmite"];
export const AVALUGG_NAMES = ["クレベース", "Avalugg"];
export const HAVALUGG_NAMES = ["ヒスイクレベース", "ヒスイ クレベース", "Hisuian Avalugg"];
export const NOIBAT_NAMES = ["オンバット", "Noibat"];
export const NOIVERN_NAMES = ["オンバーン", "Noivern"];
export const XERNEAS_NAMES = ["ゼルネアス", "Xerneas"];
export const YVELTAL_NAMES = ["イベルタル", "Yveltal"];
export const ZYGARDE_NAMES = ["ジガルデ", "Zygarde"];
export const DIANCIE_NAMES = ["ディアンシー", "Diancie"];
export const HOOPA_NAMES = ["フーパ", "Hoopa"];
export const VOLCANION_NAMES = ["ボルケニオン", "Volcanion"];

// ナエトル (Turtwig): element wind, はっぱカッター and たいあたり.
export function turtwigCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "芽吹きの子亀",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 110,
    atk: 19,
    intel: 18,
    def: 16,
    spd: 14,
    skill1Name: "はっぱカッター",
    skill1Power: 130,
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
      species: "turtwig",
      form: "beast",
      skin: "#7ac74f",
      hairStyle: 0,
      hair: "#57a324",
      primary: "#57a324",
      secondary: "#f7e08a",
      accent: "#8a5a2a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  };
}
// ハヤシガメ (Grotle): element wind, リーフブレード and かみつく.
export function grotleCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "森を背負う亀",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 140,
    atk: 24,
    intel: 22,
    def: 22,
    spd: 12,
    skill1Name: "リーフブレード",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "かみつく",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "grotle",
      form: "beast",
      skin: "#8ac74f",
      hairStyle: 0,
      hair: "#4d9428",
      primary: "#4d9428",
      secondary: "#e8d06a",
      accent: "#6a4a22",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  };
}
// ドダイトス (Torterra): element wind with a earth sub element, ウッドハンマー and じしん.
export function torterraCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "大地を背負う大陸亀",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 180,
    atk: 32,
    intel: 26,
    def: 34,
    spd: 10,
    skill1Name: "ウッドハンマー",
    skill1Power: 260,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "じしん",
    skill2Power: 130,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: "earth",
    appearance: {
      species: "torterra",
      form: "beast",
      skin: "#6aa84f",
      hairStyle: 0,
      hair: "#3f7a24",
      primary: "#3f7a24",
      secondary: "#c8c8c0",
      accent: "#7a4a1e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  };
}
// ヒコザル (Chimchar): element flame, ひのこ and ひっかく.
export function chimcharCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "炎尾の子猿",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 110,
    atk: 20,
    intel: 18,
    def: 13,
    spd: 22,
    skill1Name: "ひのこ",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "ひっかく",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "chimchar",
      form: "beast",
      skin: "#f0a03c",
      hairStyle: 0,
      hair: "#d97c1e",
      primary: "#d97c1e",
      secondary: "#f7e0b0",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}
// モウカザル (Monferno): element flame with a battle sub element, かえんぐるま and マッハパンチ.
export function monfernoCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "炎の格闘猿",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 140,
    atk: 26,
    intel: 22,
    def: 16,
    spd: 28,
    skill1Name: "かえんぐるま",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "マッハパンチ",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: "brave",
    appearance: {
      species: "monferno",
      form: "beast",
      skin: "#f08c2e",
      hairStyle: 0,
      hair: "#d96c14",
      primary: "#d96c14",
      secondary: "#f2f2f2",
      accent: "#3a6ab0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}
// ゴウカザル (Infernape): element flame with a battle sub element, フレアドライブ and インファイト.
export function infernapeCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "炎の武闘家",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 170,
    atk: 33,
    intel: 28,
    def: 20,
    spd: 34,
    skill1Name: "フレアドライブ",
    skill1Power: 280,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "インファイト",
    skill2Power: 260,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: "brave",
    appearance: {
      species: "infernape",
      form: "humanoid",
      skin: "#c96a2e",
      hairStyle: 0,
      hair: "#a84e14",
      primary: "#a84e14",
      secondary: "#f2e8d8",
      accent: "#d4af37",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}
// ポッチャマ (Piplup): element water, バブルこうせん and つつく.
export function piplupCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "誇り高き雛ペンギン",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 115,
    atk: 19,
    intel: 20,
    def: 15,
    spd: 13,
    skill1Name: "バブルこうせん",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "つつく",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "piplup",
      form: "bird",
      skin: "#7ab8e8",
      hairStyle: 0,
      hair: "#3a74b8",
      primary: "#3a74b8",
      secondary: "#f2f2f2",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" },
  };
}
// ポッタイシ (Prinplup): element water, バブルこうせん and メタルクロー.
export function prinplupCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "凛々しき若ペンギン",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 145,
    atk: 24,
    intel: 25,
    def: 19,
    spd: 16,
    skill1Name: "バブルこうせん",
    skill1Power: 160,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "メタルクロー",
    skill2Power: 170,
    skill2Desc: null,
    skill2Element: "metal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "prinplup",
      form: "bird",
      skin: "#5a9ad8",
      hairStyle: 0,
      hair: "#2c5a94",
      primary: "#2c5a94",
      secondary: "#f2f2f2",
      accent: "#d4af37",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" },
  };
}
// エンペルト (Empoleon): element water with a metal sub element, ハイドロポンプ and ラスターカノン.
export function empoleonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "氷海の皇帝",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 180,
    atk: 31,
    intel: 32,
    def: 28,
    spd: 20,
    skill1Name: "ハイドロポンプ",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "ラスターカノン",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "metal",
    abilityName: null,
    abilityDesc: null,
    subElementId: "metal",
    appearance: {
      species: "empoleon",
      form: "bird",
      skin: "#2e4a7a",
      hairStyle: 0,
      hair: "#1e3460",
      primary: "#1e3460",
      secondary: "#e8ecf2",
      accent: "#d4af37",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" },
  };
}
// ムックル (Starly): element wind, つつく and でんこうせっか.
export function starlyCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "春風の小鳥",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 100,
    atk: 17,
    intel: 14,
    def: 12,
    spd: 24,
    skill1Name: "つつく",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "でんこうせっか",
    skill2Power: 140,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "starly",
      form: "bird",
      skin: "#9a8a76",
      hairStyle: 0,
      hair: "#6a5a44",
      primary: "#6a5a44",
      secondary: "#f2f2f2",
      accent: "#e8862a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  };
}
// ムクバード (Staravia): element wind, つばさでうつ and でんこうせっか.
export function staraviaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "疾風の渡り鳥",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 130,
    atk: 23,
    intel: 18,
    def: 15,
    spd: 30,
    skill1Name: "つばさでうつ",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "でんこうせっか",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "staravia",
      form: "bird",
      skin: "#8a7a64",
      hairStyle: 0,
      hair: "#584a38",
      primary: "#584a38",
      secondary: "#f2f2f2",
      accent: "#e8862a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  };
}
// ムクホーク (Staraptor): element wind, ブレイブバード and インファイト.
export function staraptorCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "猛禽の覇者",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 165,
    atk: 32,
    intel: 22,
    def: 20,
    spd: 32,
    skill1Name: "ブレイブバード",
    skill1Power: 270,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "インファイト",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "staraptor",
      form: "bird",
      skin: "#5a5a64",
      hairStyle: 0,
      hair: "#38383f",
      primary: "#38383f",
      secondary: "#e8e8e8",
      accent: "#c22e2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  };
}
// ビッパ (Bidoof): element normal, たいあたり and ころがる.
export function bidoofCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "のんきな大工",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 115,
    atk: 17,
    intel: 12,
    def: 14,
    spd: 10,
    skill1Name: "たいあたり",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "ころがる",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "bidoof",
      form: "beast",
      skin: "#b08954",
      hairStyle: 0,
      hair: "#8a6538",
      primary: "#8a6538",
      secondary: "#e8d8b8",
      accent: "#5a4028",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2b3040", bgBottom: "#0c0f16", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" },
  };
}
// ビーダル (Bibarel): element normal with a water sub element, ひっさつまえば and なみのり.
export function bibarelCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "ダム造りの親方",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 155,
    atk: 26,
    intel: 18,
    def: 22,
    spd: 24,
    skill1Name: "ひっさつまえば",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "なみのり",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: "water",
    appearance: {
      species: "bibarel",
      form: "beast",
      skin: "#a87c48",
      hairStyle: 0,
      hair: "#7a5626",
      primary: "#7a5626",
      secondary: "#e8d8b8",
      accent: "#5a4028",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2b3040", bgBottom: "#0c0f16", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" },
  };
}
// コロボーシ (Kricketot): element wind, むしのていこう and たいあたり.
export function kricketotCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "月夜の鈴虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 100,
    atk: 14,
    intel: 14,
    def: 14,
    spd: 12,
    skill1Name: "むしのていこう",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "たいあたり",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "kricketot",
      form: "beast",
      skin: "#c23a2e",
      hairStyle: 0,
      hair: "#94281e",
      primary: "#94281e",
      secondary: "#f2e8d8",
      accent: "#20242e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  };
}
// コロトック (Kricketune): element wind, シザークロス and むしのさざめき.
export function kricketuneCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "弦楽の演奏家",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 145,
    atk: 24,
    intel: 22,
    def: 18,
    spd: 20,
    skill1Name: "シザークロス",
    skill1Power: 210,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "むしのさざめき",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "kricketune",
      form: "beast",
      skin: "#b8352a",
      hairStyle: 0,
      hair: "#8a2018",
      primary: "#8a2018",
      secondary: "#20242e",
      accent: "#e8c85a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  };
}
// コリンク (Shinx): element thunder, スパーク and かみつく.
export function shinxCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "閃光の子獅子",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 110,
    atk: 20,
    intel: 16,
    def: 13,
    spd: 20,
    skill1Name: "スパーク",
    skill1Power: 150,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "かみつく",
    skill2Power: 140,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "shinx",
      form: "beast",
      skin: "#5a9ad8",
      hairStyle: 0,
      hair: "#2c6ab0",
      primary: "#2c6ab0",
      secondary: "#20242e",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#33300e", bgBottom: "#100e04", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" },
  };
}
// ルクシオ (Luxio): element thunder, スパーク and かみくだく.
export function luxioCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "雷爪の若獅子",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 140,
    atk: 26,
    intel: 20,
    def: 17,
    spd: 26,
    skill1Name: "スパーク",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "かみくだく",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "luxio",
      form: "beast",
      skin: "#4a8ad0",
      hairStyle: 0,
      hair: "#205a9c",
      primary: "#205a9c",
      secondary: "#20242e",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6cf2e",
    },
    scene: { bgTop: "#33300e", bgBottom: "#100e04", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" },
  };
}
// レントラー (Luxray): element thunder with a dark sub element, ワイルドボルト and かみくだく.
export function luxrayCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "透視する雷獅子",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 170,
    atk: 33,
    intel: 26,
    def: 22,
    spd: 28,
    skill1Name: "ワイルドボルト",
    skill1Power: 260,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "かみくだく",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dark",
    appearance: {
      species: "luxray",
      form: "beast",
      skin: "#2e4a7a",
      hairStyle: 0,
      hair: "#16283f",
      primary: "#16283f",
      secondary: "#5a9ad8",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#e23a2e",
    },
    scene: { bgTop: "#33300e", bgBottom: "#100e04", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" },
  };
}
// スボミー (Budew): element wind, すいとる and メガドレイン.
export function budewCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "朝露の蕾",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 100,
    atk: 13,
    intel: 16,
    def: 14,
    spd: 16,
    skill1Name: "すいとる",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "メガドレイン",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "budew",
      form: "plant",
      skin: "#a8d86a",
      hairStyle: 0,
      hair: "#6ab03c",
      primary: "#6ab03c",
      secondary: "#f7e08a",
      accent: "#e88ab0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  };
}
