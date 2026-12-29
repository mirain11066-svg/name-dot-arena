// カード絵の全作品読み込み口。
// 絵データは作品ごとに art/ 配下へ分けてあるが、対戦・
// コレクション・召喚ではここで全作品を読み込むため、
// どの作品の絵も常に対戦に反映される。
// 新しい絵は該当作品のファイルへ追加する。新しい作品の
// ファイルを作った場合はここへ読み込みを足すこと。
import { ART as ART_pokemon } from "./pokemon";
import { ART as ART_pokemon_2 } from "./pokemon-2";
import { ART as ART_pokemon_3 } from "./pokemon-3";
import { ART as ART_pokemon_4 } from "./pokemon-4";
import { ART as ART_pokemon_5 } from "./pokemon-5";
import { ART as ART_starter_trio_ranma } from "./starter-trio-ranma";
import { ART as ART_takopi } from "./takopi";
import { ART as ART_onepunchman } from "./onepunchman";
import { ART as ART_evangelion } from "./evangelion";
import { ART as ART_vtuber } from "./vtuber";
import { ART as ART_onimusha } from "./onimusha";
import { ART as ART_monsterhunter } from "./monsterhunter";
import { ART as ART_saiki } from "./saiki";
import { ART as ART_harrypotter } from "./harrypotter";
import { ART as ART_kusuriya } from "./kusuriya";
import { ART as ART_mario } from "./mario";
import { ART as ART_chiikawa } from "./chiikawa";
import { ART as ART_dragonquest } from "./dragonquest";
import { ART as ART_vivant } from "./vivant";
import { ART as ART_zelda } from "./zelda";
import { ART as ART_zelda_2 } from "./zelda-2";
import { ART as ART_kingdom } from "./kingdom";
import { ART as ART_goldenkamuy } from "./goldenkamuy";
import { ART as ART_drstone } from "./drstone";
import { ART as ART_slime } from "./slime";
import { ART as ART_konosuba } from "./konosuba";
import { ART as ART_rezero } from "./rezero";
import { ART as ART_inazuma } from "./inazuma";
import { ART as ART_danball } from "./danball";
import { ART as ART_yokaiwatch } from "./yokaiwatch";
import { ART as ART_dragonball } from "./dragonball";
import { ART as ART_conan } from "./conan";
import { ART as ART_blackclover } from "./blackclover";
import { ART as ART_onepiece } from "./onepiece";
import { ART as ART_chainsawman } from "./chainsawman";
import { ART as ART_haganai_benkyou } from "./haganai-benkyou";
import { ART as ART_yuragisou_keroro } from "./yuragisou-keroro";
import { ART as ART_keroro_shinchan } from "./keroro-shinchan";
import { ART as ART_shinchan_pokemon_streamers } from "./shinchan-pokemon-streamers";
import { ART as ART_streamers_dragonquest } from "./streamers-dragonquest";
import { ART as ART_dragonquest_apeescape } from "./dragonquest-apeescape";
import { ART as ART_batch_014 } from "./batch-014";
import { ART as ART_batch_015 } from "./batch-015";
import { ART as ART_batch_016 } from "./batch-016";
import { ART as ART_batch_017 } from "./batch-017";
import { ART as ART_batch_018 } from "./batch-018";
import { ART as ART_batch_019 } from "./batch-019";
import { ART as ART_batch_020 } from "./batch-020";
import { ART as ART_batch_021 } from "./batch-021";
import { ART as ART_batch_022 } from "./batch-022";
import { ART as ART_batch_023 } from "./batch-023";
import { ART as ART_batch_024 } from "./batch-024";
import { ART as ART_batch_025 } from "./batch-025";
import { ART as ART_batch_026 } from "./batch-026";
import { ART as ART_batch_027 } from "./batch-027";
import { ART as ART_batch_028 } from "./batch-028";
import { ART as ART_batch_029 } from "./batch-029";
import { ART as ART_batch_030 } from "./batch-030";
import { ART as ART_batch_031 } from "./batch-031";
import { ART as ART_batch_032 } from "./batch-032";
import { ART as ART_batch_033 } from "./batch-033";
import { ART as ART_batch_034 } from "./batch-034";
import { ART as ART_batch_035 } from "./batch-035";
import { ART as ART_batch_036 } from "./batch-036";
import { ART as ART_batch_037 } from "./batch-037";
import { ART as ART_batch_038 } from "./batch-038";
import { ART as ART_batch_039 } from "./batch-039";
import { ART as ART_batch_040 } from "./batch-040";
import { ART as ART_batch_041 } from "./batch-041";
import { ART as ART_batch_042 } from "./batch-042";
import { ART as ART_batch_043 } from "./batch-043";
import { ART as ART_batch_044 } from "./batch-044";
import { ART as ART_batch_045 } from "./batch-045";
import { ART as ART_batch_046 } from "./batch-046";
import { ART as ART_batch_047 } from "./batch-047";
import { ART as ART_batch_048 } from "./batch-048";
import { ART as ART_batch_049 } from "./batch-049";
import { ART as ART_batch_050 } from "./batch-050";
import { ART as ART_batch_051 } from "./batch-051";
import { ART as ART_batch_052 } from "./batch-052";
import { ART as ART_batch_052_2 } from "./batch-052-2";
import { ART as ART_batch_054 } from "./batch-054";
import { ART as ART_batch_055 } from "./batch-055";
import { ART as ART_batch_056 } from "./batch-056";
import { ART as ART_batch_057 } from "./batch-057";
import { ART as ART_batch_058 } from "./batch-058";
import { ART as ART_batch_059 } from "./batch-059";
import { ART as ART_batch_061 } from "./batch-061";
import { ART as ART_batch_069 } from "./batch-069";
import { ART as ART_batch_070 } from "./batch-070";
import { ART as ART_batch_071 } from "./batch-071";
import { ART as ART_batch_072 } from "./batch-072";
import { ART as ART_batch_073 } from "./batch-073";
import { ART as ART_batch_075 } from "./batch-075";
import { ART as ART_batch_076 } from "./batch-076";
import { ART as ART_batch_076_2 } from "./batch-076-2";
import { ART as ART_batch_076_3 } from "./batch-076-3";
import { ART as ART_batch_076_4 } from "./batch-076-4";
import { ART as ART_batch_134 } from "./batch-134";
import { ART as ART_batch_135 } from "./batch-135";
import { ART as ART_batch_136 } from "./batch-136";
import { ART as ART_batch_137 } from "./batch-137";
import { ART as ART_batch_138 } from "./batch-138";
import { ART as ART_batch_139 } from "./batch-139";
import { ART as ART_batch_140 } from "./batch-140";
import { ART as ART_batch_141 } from "./batch-141";
import { ART as ART_batch_142 } from "./batch-142";
import { ART as ART_batch_143 } from "./batch-143";
import { ART as ART_batch_144 } from "./batch-144";
import { ART as ART_batch_145 } from "./batch-145";
import { ART as ART_batch_146 } from "./batch-146";
import { ART as ART_batch_147 } from "./batch-147";
import { ART as ART_batch_148 } from "./batch-148";
import { ART as ART_batch_149 } from "./batch-149";
import { ART as ART_batch_150 } from "./batch-150";
import { ART as ART_batch_151 } from "./batch-151";
import { ART as ART_batch_152 } from "./batch-152";
import { ART as ART_batch_153 } from "./batch-153";
import { ART as ART_batch_154 } from "./batch-154";
import { ART as ART_batch_155 } from "./batch-155";
import { ART as ART_batch_156 } from "./batch-156";
import { ART as ART_batch_157 } from "./batch-157";
import { ART as ART_batch_158 } from "./batch-158";
import { ART as ART_batch_159 } from "./batch-159";
import { ART as ART_batch_160 } from "./batch-160";
import { ART as ART_batch_161 } from "./batch-161";
import { ART as ART_batch_162 } from "./batch-162";
import { ART as ART_batch_163 } from "./batch-163";
import { ART as ART_batch_164 } from "./batch-164";
import { ART as ART_batch_165 } from "./batch-165";
import { ART as ART_batch_166 } from "./batch-166";
import { ART as ART_batch_167 } from "./batch-167";
import { ART as ART_batch_168 } from "./batch-168";
import { ART as ART_batch_169 } from "./batch-169";
import { ART as ART_batch_170 } from "./batch-170";
import { ART as ART_meltan } from "./meltan";
import { ART as ART_attackontitan } from "./attackontitan";
import { ART as ART_umamusume } from "./umamusume"; // nda-falcon-20261222
import { ART as ART_fixed20261223 } from "./fixed20261223"; // nda-grms-20261223
import { ART as ART_youkaiwatch3 } from "./youkaiwatch3"; // nda-yw3-100-v1
import { ART as ART_bleach } from "./bleach"; // nda-bleach-100-v1
import { ART as ART_bleach2 } from "./bleach2"; // nda-bleach-200-v1
import { ART as ART_heroaca } from "./heroaca"; // nda-heroaca-99-v1
import { ART as ART_heroaca2 } from "./heroaca2"; // nda-heroaca-200-v1
import { ART as ART_kimetsu } from "./kimetsu"; // nda-kimetsu-100-v1
import { ART as ART_haikyuu } from "./haikyuu"; // nda-haikyuu-99-v1
import { ART as ART_gintama } from "./gintama"; // nda-gintama-100-v1
import { ART as ART_shingeki } from "./shingeki"; // nda-shingeki-100-v1
import { ART as ART_blackclover } from "./blackclover100"; // nda-blackclover-100-v1
import { ART as ART_tokyoghoul } from "./tokyoghoul98"; // nda-tokyoghoul-98-v1
import { ART as ART_ansatsu } from "./ansatsu99"; // nda-ansatsu-99-v1
import { ART as ART_koruni } from "./koruni"; // nda-koruni-v1
import { ART as ART_rohan } from "./rohan"; // nda-rohan-v1
import { ART as ART_josuke } from "./josuke"; // nda-josuke-v1
import { ART as ART_jotaro } from "./jotaro"; // nda-jotaro-v1
import { ART as ART_teto } from "./teto"; // nda-teto-v1
import { ART as ART_akai } from "./akai"; // nda-akai-v1
import { ART as ART_lillie } from "./lillie"; // nda-lillie-v2
import { ART as ART_miku } from "./miku"; // nda-miku-v1
import { ART as ART_connie } from "./connie"; // nda-connie-v1
import { ART as ART_hikari } from "./hikari"; // nda-hikari-v1
import { ART as ART_mikey } from "./mikey"; // nda-mikey-v1
import { ART as ART_kizuna } from "./kizuna"; // nda-kizuna-v1
import { ART as ART_gintoki } from "./gintoki"; // nda-gintoki-v1
import { ART as ART_akaza } from "./akaza"; // nda-akaza-v1
import { ART as ART_mitsuri } from "./mitsuri"; // nda-mitsuri-v1
import { ART as ART_zenitsu } from "./zenitsu"; // nda-zenitsu-v1
import { ART as ART_senya } from "./senya"; // nda-senya-v1
import { ART as ART_veronica } from "./veronica"; // nda-veronica-v1
import { ART as ART_rayquaza } from "./rayquaza"; // nda-rayquaza-art-v3
import { ART as ART_marie } from "./marie"; // nda-marie-v1
import { ART as ART_motoko } from "./motoko"; // nda-motoko-v1
import { ART as ART_koruni_za } from "./koruni-za"; // nda-koruni-za-v1
import { ART as ART_linnay } from "./linnay"; // nda-linnay-v1
import { ART as ART_anarchy_stocking } from "./anarchy-stocking"; // nda-anarchy-stocking-v1
import { ART as ART_iris_bw2 } from "./iris-bw2"; // nda-iris-bw2-v1
import { ART as ART_ye_shunguang } from "./ye-shunguang"; // nda-ye-shunguang-v1
import { ART as ART_steelix_v2 } from "./steelix-v2"; // nda-steelix-v2
import { ART as ART_runerigus_v2 } from "./runerigus-v2"; // nda-runerigus-v2
import { ART as ART_remielle_dan } from "./remielle-dan"; // nda-remielle-dan-v1
import { ART as ART_serperior_v2 } from "./serperior-v2"; // nda-serperior-v2
import { ART as ART_cofagrigus_v2 } from "./cofagrigus-v2"; // nda-cofagrigus-v2
import { ART as ART_exploud_v2 } from "./exploud-v2"; // nda-exploud-v2
import { ART as ART_meowscarada_v2 } from "./meowscarada-v2"; // nda-meowscarada-v2
import { ART as ART_subete_ubaune } from "./subete-ubaune"; // nda-subete-ubaune-v1
import { ART as ART_shisa_v2 } from "./shisa-v2"; // nda-shisa-v2
import { ART as ART_koraidon_v2 } from "./koraidon-v2"; // nda-koraidon-v2
import { ART as ART_miraidon_v2 } from "./miraidon-v2"; // nda-miraidon-v2
import { ART as ART_shagaru_v2 } from "./shagaru-v2"; // nda-shagaru-v2
import { ART as ART_fluttermane_v2 } from "./fluttermane-v2"; // nda-fluttermane-v2
import { ART as ART_bellatrix_v1 } from "./bellatrix-v1"; // nda-bellatrix-v1
import { ART as ART_drum_vivant_v2 } from "./drum-vivant-v2"; // nda-drum-vivant-v2
import { ART as ART_jane_doe_v2 } from "./jane-doe-v2"; // nda-jane-doe-v2
import { ART as ART_jane_doe_ex } from "./jane-doe-ex"; // nda-ex-evolve-v1
import { ART as ART_lindverne_v1 } from "./lindverne-v1"; // nda-lindverne-v1
import { ART as ART_motsuaki_gaki_v1 } from "./motsuaki-gaki-v1"; // nda-motsuaki-gaki-v1
import { ART as ART_ironvaliant_v2 } from "./ironvaliant-v2"; // nda-ironvaliant-v2
import { ART as ART_owari_v1 } from "./owari-v1"; // nda-owari-v1
import { ART as ART_yvonne_v1 } from "./yvonne-v1"; // nda-yvonne-v1
import { ART as ART_umbreon_v2 } from "./umbreon-v2"; // nda-umbreon-v2
import { ART as ART_seika_za_v1 } from "./seika-za-v1"; // nda-seika-za-v1
import { ART as ART_scorpiad_v1 } from "./scorpiad-v1"; // nda-scorpiad-v1
import { ART as ART_videl_v1 } from "./videl-v1"; // nda-videl-v1
import { ART as ART_yveltal_v2 } from "./yveltal-v2"; // nda-yveltal-v2
import { ART as ART_tutorial_rentals } from "./tutorial-rentals"; // nda-tutorial-rentals-v1
import { ART as ART_rei_cards } from "./rei-cards"; // nda-rei-cards-v1
import { ART as ART_ds100 } from "./ds100"; // nda-drstone-100-v1
import { ART as ART_enen100 } from "./enen100"; // nda-enen-100-v1
import { ART as ART_sorcerer_v1 } from "./sorcerer-v1"; // nda-sorcerer-mission-v1
import { ART as ART_nemurin_v1 } from "./nemurin-v1"; // nda-nemurin-mission-v1
import { ART as ART_bluelock98 } from "./bluelock98"; // nda-bluelock-98-v1
import { ART as ART_opm99 } from "./opm99"; // nda-opm-99-v1
import { ART as ART_inuyasha99 } from "./inuyasha99"; // nda-inuyasha-99-v1
import { ART as ART_reborn97 } from "./reborn97"; // nda-reborn-97-v1
import { ART as ART_fairytail100 } from "./fairytail100"; // nda-fairytail-100-v1
import { ART as ART_tensura100 } from "./tensura100"; // nda-tensura-100-v1
import { ART as ART_rezero100 } from "./rezero100"; // nda-rezero-94-v1
import { ART as ART_sao100 } from "./sao100"; // nda-sao-92-v1
import { ART as ART_ovl100 } from "./ovl100"; // nda-ovl-98-v1
import { ART as ART_genos_saitama_v2 } from "./genos-saitama-v2"; // nda-genos-v2 nda-saitama-art-v2
import { ART as ART_gojo_v2 } from "./gojo-v2"; // nda-gojo-v2
import { ART as ART_tai100 } from "./tai100"; // nda-tai-86-v1
import { ART as ART_cn100 } from "./cn100"; // nda-conan-82-v1
import { ART as ART_mhk100 } from "./mhk100"; // nda-mahouka-78-v1
import { ART as ART_tate100 } from "./tate100"; // nda-tate-96-v1
import { ART as ART_toji_v2 } from "./toji-v2"; // nda-toji-v2
import { ART as ART_tyrant_worm_v2 } from "./tyrant-worm-v2"; // nda-tyrant-worm-v2
import { ART as ART_captain_crow_v2 } from "./captain-crow-v2"; // nda-captain-crow-v2
import { ART as ART_jojo } from "./jojo";
import { ART as ART_hunterhunter } from "./hunterhunter";
import { ART as ART_hunterhunter_add } from "./hunterhunter-add";
import { ART as ART_fumetsu } from "./fumetsu";
import { ART as ART_kingdomhearts } from "./kingdomhearts";
import { ART as ART_puyopuyo } from "./puyopuyo";
import { ART as ART_taiko } from "./taiko";
import { ART as ART_darkgathering } from "./darkgathering";
import { ART as ART_yokaiwatch_add } from "./yokaiwatch-add";
import { ART as ART_dragonquest_add } from "./dragonquest-add";
import { ART as ART_naruto } from "./naruto";
import { ART as ART_tokyorevengers } from "./tokyorevengers";
import { ART as ART_pokemon_6 } from "./pokemon-6";
import { ART as ART_pokemon_7 } from "./pokemon-7";
import { ART as ART_pokemon_8 } from "./pokemon-8";
import { ART as ART_pokemon_9 } from "./pokemon-9";
import { ART as ART_pokemon_10 } from "./pokemon-10";
import { ART as ART_pokemon_11 } from "./pokemon-11";
import { ART as ART_pokemon_12 } from "./pokemon-12";
import { ART as ART_pokemon_13 } from "./pokemon-13";
import { ART as ART_pokemon_14 } from "./pokemon-14";
import { ART as ART_pokemon_15 } from "./pokemon-15";
import { ART as ART_pokemon_16 } from "./pokemon-16";
import { ART as ART_pokemon_17 } from "./pokemon-17";
import { ART as ART_pokemon_18 } from "./pokemon-18";
import { ART as ART_pokemon_19 } from "./pokemon-19";
import { ART as ART_pokemon_20 } from "./pokemon-20";
import { ART as ART_pokemon_21 } from "./pokemon-21";
import { ART as ART_pokemon_22 } from "./pokemon-22";
import { ART as ART_pokemon_23 } from "./pokemon-23";
import { ART as ART_pokemon_24 } from "./pokemon-24";
import { ART as ART_pokemon_25 } from "./pokemon-25";
import { ART as ART_pokemon_26 } from "./pokemon-26";
import { ART as ART_pokemon_27 } from "./pokemon-27";
import { ART as ART_pokemon_28 } from "./pokemon-28";
import { ART as ART_pokemon_29 } from "./pokemon-29";
import { ART as ART_pokemon_30 } from "./pokemon-30";
import { ART as ART_pokemon_31 } from "./pokemon-31";
import { ART as ART_pokemon_32 } from "./pokemon-32";
import { ART as ART_pokemon_33 } from "./pokemon-33";
import { ART as ART_pokemon_34 } from "./pokemon-34";
import { ART as ART_pokemon_35 } from "./pokemon-35";
import { ART as ART_pokemon_36 } from "./pokemon-36";
import { ART as ART_fixed_cards } from "./fixed-cards";
import { ART as ART_fixed_cards_2 } from "./fixed-cards-2";
import { ART as ART_fixed_cards_3 } from "./fixed-cards-3";
import { ART as ART_fixed_cards_4 } from "./fixed-cards-4";
import { ART as ART_fixed_cards_5 } from "./fixed-cards-5";
import { ART as ART_fixed_cards_6 } from "./fixed-cards-6";
import { ART as ART_series_defs } from "./series-defs";
import { ART as ART_series_defs_2 } from "./series-defs-2";
import { ART as ART_series_defs_3 } from "./series-defs-3";
import { ART as ART_series_defs_4 } from "./series-defs-4";
import { ART as ART_series_defs_5 } from "./series-defs-5";
import { ART as ART_series_defs_6 } from "./series-defs-6";
import { ART as ART_series_defs_7 } from "./series-defs-7";
import { ART as ART_series_defs_8 } from "./series-defs-8";
import { ART as ART_series_defs_9 } from "./series-defs-9";
import { ART as ART_forms } from "./forms";
import { ART as ART_items } from "./items";
import { ART as ART_fixed_20261218 } from "./fixed-20261218";
import { ART as ART_kamen_rider } from "./kamen-rider";
import { ART as ART_sentai } from "./sentai";
import { ART as ART_precure } from "./precure";
import { ART as ART_fixed_20261219b } from "./fixed-20261219b";
import { ART as ART_fixed_20261219c } from "./fixed-20261219c"; // nda-all-20261219c
import { ART as ART_fixed_20261219d } from "./fixed-20261219d"; // nda-gon-art-v1
import { ART as ART_pending_art_0445_20261219 } from "./pending-art-0445-20261219"; // nda-pending-art-51-v1
import { ART as ART_pending_art_d_20261219 } from "./pending-art-d-20261219"; // nda-pending-art-51-v1
import { ART as ART_pending_art_next_20261219 } from "./pending-art-next-20261219"; // nda-pending-art-next-25-v1
import { ART as ART_pending_art_next2_20261219 } from "./pending-art-next2-20261219"; // nda-pending-art-next2-25-v1
import { ART as ART_pending_art_next3_20261219 } from "./pending-art-next3-20261219"; // nda-pending-art-next3-28-v1 (並行pushで消えた登録を復旧)
import { ART as ART_pending_art_next4_20261219 } from "./pending-art-next4-20261219"; // nda-pending-art-next4-25-v1
import { ART as ART_pending_art_next5_0518_20261219 } from "./pending-art-next5-0518-20261219"; // nda-pending-art-next5-0518-v1 (並行pushで消えた配線を復旧)
import { ART as ART_pending_art_next5_20261219 } from "./pending-art-next5-20261219"; // nda-pending-art-next5-25-v1
import { ART as ART_pending_art_next6_20261219 } from "./pending-art-next6-20261219"; // nda-pending-art-next6-4-v1
import { ART as ART_fixed_20261219e } from "./fixed-20261219e"; // nda-all-20261219e
import { ART as ART_bsd } from "./bsd"; // nda-bsd50-v1
import { ART as ART_yaiba } from "./yaiba"; // nda-yaiba30-v1
import { ART as ART_ffx } from "./ffx"; // nda-ffx-c-v1
import { ART as ART_ff20261219 } from "./ff20261219"; // nda-ff20261219-v1
import { ART as ART_pending_art_next7_20261219 } from "./pending-art-next7-20261219"; // nda-pending-art-next7-2-v1
import { ART as ART_pending_art_next8_20261219 } from "./pending-art-next8-20261219"; // nda-pending-art-next8-2-v1
import { ART as ART_cardsA } from "./fixed-20261219-cardsA"; // nda-cardsA-20261219
import { ART as ART_ff20261219ff } from "./fixed-20261219-ff"; // nda-ff-20261219
import { ART as ART_fixed_20261219f } from "./fixed-20261219f"; // nda-six-20261219f
import { ART as ART_fixed_20261219g } from "./fixed-20261219g"; // nda-all-20261219g
import { ART as ART_pending_art_final_20261219 } from "./pending-art-final-20261219"; // nda-pending-art-final-20261219-v1
import { ART as ART_dqm4_001 } from "./dqm4-001"; // nda-dqm4-580-v1
import { ART as ART_dqm4_101 } from "./dqm4-101"; // nda-dqm4-580-v1
import { ART as ART_dqm4_201 } from "./dqm4-201"; // nda-dqm4-580-v1
import { ART as ART_dqm4_301 } from "./dqm4-301"; // nda-dqm4-580-v1
import { ART as ART_dqm4_401 } from "./dqm4-401"; // nda-dqm4-580-v1
import { ART as ART_dqm4_501 } from "./dqm4-501"; // nda-dqm4-580-v1
import { ART as ART_dqm3_0 } from "./dqm3-0"; // nda-dqm3-120-v1
import { ART as ART_dqm3_1 } from "./dqm3-1"; // nda-dqm3-120-v1
import { ART as ART_iruruka_0 } from "./iruruka-0"; // nda-iruruka-476-v1
import { ART as ART_iruruka_1 } from "./iruruka-1"; // nda-iruruka-476-v1
import { ART as ART_iruruka_2 } from "./iruruka-2"; // nda-iruruka-476-v1
import { ART as ART_iruruka_3 } from "./iruruka-3"; // nda-iruruka-476-v1
import { ART as ART_iruruka_4 } from "./iruruka-4"; // nda-iruruka-476-v1
import { ART as ART_iruruka_5 } from "./iruruka-5"; // nda-iruruka-476-v1
import { ART as ART_iruruka_6 } from "./iruruka-6"; // nda-iruruka-476-v1
import { ART as ART_iruruka_7 } from "./iruruka-7"; // nda-iruruka-476-v1
import { ART as ART_dqmsl_0 } from "./dqmsl-0"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_1 } from "./dqmsl-1"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_2 } from "./dqmsl-2"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_3 } from "./dqmsl-3"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_4 } from "./dqmsl-4"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_5 } from "./dqmsl-5"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_6 } from "./dqmsl-6"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_7 } from "./dqmsl-7"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_8 } from "./dqmsl-8"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_9 } from "./dqmsl-9"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_10 } from "./dqmsl-10"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_11 } from "./dqmsl-11"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_12 } from "./dqmsl-12"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_13 } from "./dqmsl-13"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_14 } from "./dqmsl-14"; // nda-dqmsl-910-v1
import { ART as ART_dqmsl_15 } from "./dqmsl-15"; // nda-dqmsl-910-v1

export const FULL_CARD_ART: Record<string, { src: string; objectPosition: string }> = {
  ...ART_pokemon,
  ...ART_pokemon_2,
  ...ART_pokemon_3,
  ...ART_pokemon_4,
  ...ART_pokemon_5,
  ...ART_starter_trio_ranma,
  ...ART_takopi,
  ...ART_onepunchman,
  ...ART_evangelion,
  ...ART_vtuber,
  ...ART_onimusha,
  ...ART_monsterhunter,
  ...ART_saiki,
  ...ART_harrypotter,
  ...ART_kusuriya,
  ...ART_mario,
  ...ART_chiikawa,
  ...ART_dragonquest,
  ...ART_vivant,
  ...ART_zelda,
  ...ART_zelda_2,
  ...ART_kingdom,
  ...ART_goldenkamuy,
  ...ART_drstone,
  ...ART_slime,
  ...ART_konosuba,
  ...ART_rezero,
  ...ART_inazuma,
  ...ART_danball,
  ...ART_yokaiwatch,
  ...ART_dragonball,
  ...ART_conan,
  ...ART_blackclover,
  ...ART_onepiece,
  ...ART_chainsawman,
  ...ART_haganai_benkyou,
  ...ART_yuragisou_keroro,
  ...ART_keroro_shinchan,
  ...ART_shinchan_pokemon_streamers,
  ...ART_streamers_dragonquest,
  ...ART_dragonquest_apeescape,
  ...ART_batch_014,
  ...ART_batch_015,
  ...ART_batch_016,
  ...ART_batch_017,
  ...ART_batch_018,
  ...ART_batch_019,
  ...ART_batch_020,
  ...ART_batch_021,
  ...ART_batch_022,
  ...ART_batch_023,
  ...ART_batch_024,
  ...ART_batch_025,
  ...ART_batch_026,
  ...ART_batch_027,
  ...ART_batch_028,
  ...ART_batch_029,
  ...ART_batch_030,
  ...ART_batch_031,
  ...ART_batch_032,
  ...ART_batch_033,
  ...ART_batch_034,
  ...ART_batch_035,
  ...ART_batch_036,
  ...ART_batch_037,
  ...ART_batch_038,
  ...ART_batch_039,
  ...ART_batch_040,
  ...ART_batch_041,
  ...ART_batch_042,
  ...ART_batch_043,
  ...ART_batch_044,
  ...ART_batch_045,
  ...ART_batch_046,
  ...ART_batch_047,
  ...ART_batch_048,
  ...ART_batch_049,
  ...ART_batch_050,
  ...ART_batch_051,
  ...ART_batch_052,
  ...ART_batch_052_2,
  ...ART_batch_054,
  ...ART_batch_055,
  ...ART_batch_056,
  ...ART_batch_057,
  ...ART_batch_058,
  ...ART_batch_059,
  ...ART_batch_061,
  ...ART_batch_069,
  ...ART_batch_070,
  ...ART_batch_071,
  ...ART_batch_072,
  ...ART_batch_073,
  ...ART_batch_075,
  ...ART_batch_076,
  ...ART_batch_076_2,
  ...ART_batch_076_3,
  ...ART_batch_076_4,
  ...ART_batch_134,
  ...ART_batch_135,
  ...ART_batch_136,
  ...ART_batch_137,
  ...ART_batch_138,
  ...ART_batch_139,
  ...ART_batch_140,
  ...ART_batch_141,
  ...ART_batch_142,
  ...ART_batch_143,
  ...ART_batch_144,
  ...ART_batch_145,
  ...ART_batch_146,
  ...ART_batch_147,
  ...ART_batch_148,
  ...ART_batch_149,
  ...ART_batch_150,
  ...ART_batch_151,
  ...ART_batch_152,
  ...ART_batch_153,
  ...ART_batch_154,
  ...ART_batch_155,
  ...ART_batch_156,
  ...ART_batch_157,
  ...ART_batch_158,
  ...ART_batch_159,
  ...ART_batch_160,
  ...ART_batch_161,
  ...ART_batch_162,
  ...ART_batch_163,
  ...ART_batch_164,
  ...ART_batch_165,
  ...ART_batch_166,
  ...ART_batch_167,
  ...ART_batch_168,
  ...ART_batch_169,
  ...ART_batch_170,
  ...ART_meltan,
  ...ART_attackontitan,
  ...ART_umamusume, // nda-falcon-20261222
  ...ART_fixed20261223, // nda-grms-20261223
  ...ART_youkaiwatch3, // nda-yw3-100-v1
  ...ART_bleach, // nda-bleach-100-v1
  ...ART_bleach2, // nda-bleach-200-v1
  ...ART_heroaca, // nda-heroaca-99-v1
  ...ART_heroaca2, // nda-heroaca-200-v1
  ...ART_kimetsu, // nda-kimetsu-100-v1
  ...ART_haikyuu, // nda-haikyuu-99-v1
  ...ART_gintama, // nda-gintama-100-v1
  ...ART_shingeki, // nda-shingeki-100-v1
  ...ART_blackclover, // nda-blackclover-100-v1
  ...ART_tokyoghoul, // nda-tokyoghoul-98-v1
  ...ART_ansatsu, // nda-ansatsu-99-v1
  ...ART_jojo,
  ...ART_hunterhunter,
  ...ART_hunterhunter_add,
  ...ART_fumetsu,
  ...ART_kingdomhearts,
  ...ART_puyopuyo,
  ...ART_taiko,
  ...ART_darkgathering,
  ...ART_yokaiwatch_add,
  ...ART_dragonquest_add,
  ...ART_naruto,
  ...ART_tokyorevengers,
  ...ART_pokemon_6,
  ...ART_pokemon_7,
  ...ART_pokemon_8,
  ...ART_pokemon_9,
  ...ART_pokemon_10,
  ...ART_pokemon_11,
  ...ART_pokemon_12,
  ...ART_pokemon_13,
  ...ART_pokemon_14,
  ...ART_pokemon_15,
  ...ART_pokemon_16,
  ...ART_pokemon_17,
  ...ART_pokemon_18,
  ...ART_pokemon_19,
  ...ART_pokemon_20,
  ...ART_pokemon_21,
  ...ART_pokemon_22,
  ...ART_pokemon_23,
  ...ART_pokemon_24,
  ...ART_pokemon_25,
  ...ART_pokemon_26,
  ...ART_pokemon_27,
  ...ART_pokemon_28,
  ...ART_pokemon_29,
  ...ART_pokemon_30,
  ...ART_pokemon_31,
  ...ART_pokemon_32,
  ...ART_pokemon_33,
  ...ART_pokemon_34,
  ...ART_pokemon_35,
  ...ART_pokemon_36,
  ...ART_fixed_cards,
  ...ART_fixed_cards_2,
  ...ART_fixed_cards_3,
  ...ART_fixed_cards_4,
  ...ART_fixed_cards_5,
  ...ART_fixed_cards_6,
  ...ART_series_defs,
  ...ART_series_defs_2,
  ...ART_series_defs_3,
  ...ART_series_defs_4,
  ...ART_series_defs_5,
  ...ART_series_defs_6,
  ...ART_series_defs_7,
  ...ART_series_defs_8,
  ...ART_series_defs_9,
  ...ART_forms,
  ...ART_fixed_20261218,
  ...ART_kamen_rider,
  ...ART_sentai,
  ...ART_precure,
  ...ART_fixed_20261219b,
  ...ART_fixed_20261219c, // nda-all-20261219c
  ...ART_fixed_20261219d, // nda-gon-art-v1
  ...ART_pending_art_0445_20261219, // nda-pending-art-51-v1 (25枚)
  ...ART_pending_art_d_20261219, // nda-pending-art-51-v1 (26枚)
  ...ART_pending_art_next_20261219, // nda-pending-art-next-25-v1 (ベレス〜シグルド25枚)
  ...ART_pending_art_next2_20261219, // nda-pending-art-next2-25-v1 (タクミ〜糸魚川養子25枚)
  ...ART_pending_art_next3_20261219, // nda-pending-art-next3-28-v1
  ...ART_pending_art_next4_20261219, // nda-pending-art-next4-25-v1 (伊井野ミコ〜メカどん25枚)
  ...ART_pending_art_next5_0518_20261219, // nda-pending-art-next5-0518-v1 (アレックス・アレイ・ウーパールーパー・ミツバチ4枚)
  ...ART_pending_art_next5_20261219, // nda-pending-art-next5-25-v1 (名人どん〜スペースパイレーツ25枚)
  ...ART_pending_art_next6_20261219, // nda-pending-art-next6-4-v1 (クイーンメトロイド/クワイエットローブ/レイヴンビーク/SA-X 4枚)
  ...ART_fixed_20261219e, // nda-all-20261219e
  ...ART_bsd, // nda-bsd50-v1
  ...ART_yaiba, // nda-yaiba30-v1
  ...ART_ffx,
  ...ART_ff20261219, // nda-ff20261219-v1 // nda-ffx-c-v1
  ...ART_pending_art_next7_20261219, // nda-pending-art-next7-2-v1 (人形の霊/ニンジャどん2枚)
  ...ART_pending_art_next8_20261219, // nda-pending-art-next8-2-v1 (姉母ネモ/立花仙蔵2枚、ブラックパンサーはnext6側)
  ...ART_cardsA, // nda-cardsA-20261219 旧絵より先(後勝ち)
  ...ART_ff20261219ff, // nda-ff-20261219 FF16枚・旧絵より先(後勝ち)
  ...ART_fixed_20261219f, // nda-six-20261219f 6枚・旧絵より先(後勝ち)
  ...ART_fixed_20261219g, // nda-all-20261219g 4枚・旧絵より先(後勝ち)
  ...ART_pending_art_final_20261219, // nda-pending-art-final-20261219-v1 未生成156枚・後勝ち
  ...ART_dqm4_001, // nda-dqm4-580-v1 モンスターズ4 No.1-100・後勝ち
  ...ART_dqm4_101, // nda-dqm4-580-v1 モンスターズ4 No.101-200・後勝ち
  ...ART_dqm4_201, // nda-dqm4-580-v1 モンスターズ4 No.201-300・後勝ち
  ...ART_dqm4_301, // nda-dqm4-580-v1 モンスターズ4 No.301-400・後勝ち
  ...ART_dqm4_401, // nda-dqm4-580-v1 モンスターズ4 No.401-500・後勝ち
  ...ART_dqm4_501, // nda-dqm4-580-v1 モンスターズ4 No.501-580・後勝ち
  ...ART_dqm3_0, // nda-dqm3-120-v1 モンスターズ3・後勝ち
  ...ART_dqm3_1, // nda-dqm3-120-v1 モンスターズ3・後勝ち
  ...ART_iruruka_0, // nda-iruruka-476-v1 イルルカSP・後勝ち
  ...ART_iruruka_1, // nda-iruruka-476-v1 イルルカSP・後勝ち
  ...ART_iruruka_2, // nda-iruruka-476-v1 イルルカSP・後勝ち
  ...ART_iruruka_3, // nda-iruruka-476-v1 イルルカSP・後勝ち
  ...ART_iruruka_4, // nda-iruruka-476-v1 イルルカSP・後勝ち
  ...ART_iruruka_5, // nda-iruruka-476-v1 イルルカSP・後勝ち
  ...ART_iruruka_6, // nda-iruruka-476-v1 イルルカSP・後勝ち
  ...ART_iruruka_7, // nda-iruruka-476-v1 イルルカSP・後勝ち
  ...ART_dqmsl_0, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_1, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_2, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_3, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_4, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_5, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_6, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_7, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_8, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_9, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_10, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_11, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_12, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_13, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_14, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_dqmsl_15, // nda-dqmsl-910-v1 スーパーライト・後勝ち
  ...ART_koruni, // nda-koruni-v2 添付画像そのまま・series-defs-8旧絵より後勝ち（最末尾）
  ...ART_tutorial_rentals, // nda-tutorial-rentals-v1
  ...ART_rohan, // nda-rohan-v1 新規生成絵・jojo旧絵より後勝ち
  ...ART_josuke, // nda-josuke-v1 新規生成絵・jojo旧絵より後勝ち
  ...ART_jotaro, // nda-jotaro-v1 新規生成絵・旧jotaro絵より後勝ち
  ...ART_teto, // nda-teto-v1 新規生成絵
  ...ART_akai, // nda-akai-v1 新規生成絵・旧絵より後勝ち
  ...ART_lillie, // nda-lillie-v2 差し替え絵・旧絵より後勝ち
  ...ART_miku, // nda-miku-v1 差し替え絵・旧絵より後勝ち
  ...ART_connie, // nda-connie-v1 差し替え絵・旧絵より後勝ち
  ...ART_hikari, // nda-hikari-v1 新規生成絵
  ...ART_mikey, // nda-mikey-v1 新規生成絵・旧mikey絵より後勝ち
  ...ART_kizuna, // nda-kizuna-v1 差し替え絵・旧絵より後勝ち
  ...ART_gintoki, // nda-gintoki-v1 差し替え絵・旧絵より後勝ち
  ...ART_akaza, // nda-akaza-v1 差し替え絵・旧絵より後勝ち
  ...ART_mitsuri, // nda-mitsuri-v1 差し替え絵・旧絵より後勝ち
  ...ART_zenitsu, // nda-zenitsu-v1 差し替え絵・旧絵より後勝ち
  ...ART_senya, // nda-senya-v1 差し替え絵・旧絵より後勝ち
  ...ART_veronica, // nda-veronica-v1 差し替え絵・旧絵より後勝ち
  ...ART_rayquaza, // nda-rayquaza-art-v3 差し替え絵・旧絵より後勝ち
  ...ART_marie, // nda-marie-v1 差し替え絵・旧絵より後勝ち
  ...ART_motoko, // nda-motoko-v1 新規絵・旧絵より後勝ち
  ...ART_koruni_za, // nda-koruni-za-v1 新規絵・旧絵より後勝ち
  ...ART_linnay, // nda-linnay-v1 新規絵・旧絵より後勝ち
  ...ART_anarchy_stocking, // nda-anarchy-stocking-v1 新規絵・旧絵より後勝ち
  ...ART_iris_bw2, // nda-iris-bw2-v1 新規絵・旧絵より後勝ち
  ...ART_ye_shunguang, // nda-ye-shunguang-v1 新規絵・旧絵より後勝ち
  ...ART_steelix_v2, // nda-steelix-v2 新規絵・旧絵より後勝ち
  ...ART_runerigus_v2, // nda-runerigus-v2 新規絵・旧絵より後勝ち
  ...ART_remielle_dan, // nda-remielle-dan-v1 新規絵・旧絵より後勝ち
  ...ART_serperior_v2, // nda-serperior-v2 新規絵・旧絵より後勝ち
  ...ART_cofagrigus_v2, // nda-cofagrigus-v2 新規絵・旧絵より後勝ち
  ...ART_exploud_v2, // nda-exploud-v2 新規絵・旧絵より後勝ち
  ...ART_meowscarada_v2, // nda-meowscarada-v2 新規絵・旧絵より後勝ち
  ...ART_subete_ubaune, // nda-subete-ubaune-v1 新規絵
  ...ART_shisa_v2, // nda-shisa-v2 新規絵・旧絵より後勝ち
  ...ART_koraidon_v2, // nda-koraidon-v2 新規絵・旧絵より後勝ち
  ...ART_miraidon_v2, // nda-miraidon-v2 新規絵・旧絵より後勝ち
  ...ART_shagaru_v2, // nda-shagaru-v2 新規絵・旧絵より後勝ち
  ...ART_fluttermane_v2, // nda-fluttermane-v2 新規絵・旧絵より後勝ち
  ...ART_bellatrix_v1, // nda-bellatrix-v1 新規絵
  ...ART_drum_vivant_v2, // nda-drum-vivant-v2 新規絵・旧絵より後勝ち
  ...ART_jane_doe_v2, // nda-jane-doe-v2 新規絵・旧絵より後勝ち
  ...ART_jane_doe_ex, // nda-ex-evolve-v1 EX絵（未來添付そのまま）
  ...ART_lindverne_v1, // nda-lindverne-v1 新規絵
  ...ART_motsuaki_gaki_v1, // nda-motsuaki-gaki-v1 新規絵
  ...ART_yveltal_v2, // nda-yveltal-v2 新規絵・旧絵より後勝ち
  ...ART_ironvaliant_v2, // nda-ironvaliant-v2 新規絵・旧絵より後勝ち
  ...ART_owari_v1, // nda-owari-v1 新規絵
  ...ART_yvonne_v1, // nda-yvonne-v1 新規絵（最末尾）
  ...ART_umbreon_v2, // nda-umbreon-v2 新規絵・旧絵より後勝ち
  ...ART_seika_za_v1, // nda-seika-za-v1 新規絵
  ...ART_scorpiad_v1, // nda-scorpiad-v1 新規絵（最末尾）
  ...ART_videl_v1, // nda-videl-v1 新規絵・旧絵より後勝ち（最末尾）
  ...ART_rei_cards, // nda-rei-cards-v1 レイの3枚
  ...ART_ds100, // nda-drstone-100-v1 新規絵
  ...ART_enen100, // nda-enen-100-v1 新規絵
  ...ART_sorcerer_v1, // nda-sorcerer-mission-v1 新規絵
  ...ART_bluelock98, // nda-bluelock-98-v1 新規絵
  ...ART_opm99, // nda-opm-99-v1 新規絵
  ...ART_inuyasha99, // nda-inuyasha-99-v1 新規絵
  ...ART_tyrant_worm_v2, // nda-tyrant-worm-v2 差し替え絵・旧絵より後勝ち（最末尾）
  ...ART_captain_crow_v2, // nda-captain-crow-v2 差し替え絵・旧絵より後勝ち（最末尾）
  ...ART_reborn97, // nda-reborn-97-v1 新規絵（最末尾）
  ...ART_fairytail100, // nda-fairytail-100-v1 新規絵（最末尾）
  ...ART_tensura100, // nda-tensura-100-v1 新規絵（最末尾）
  ...ART_rezero100, // nda-rezero-94-v1 新規絵（最末尾）
  ...ART_sao100, // nda-sao-92-v1 新規絵（最末尾）
  ...ART_ovl100, // nda-ovl-98-v1 新規絵（最末尾）
  ...ART_genos_saitama_v2, // nda-genos-v2 nda-saitama-art-v2 差し替え絵・旧絵より後勝ち（最末尾）
  ...ART_gojo_v2, // nda-gojo-v2 差し替え絵・旧絵より後勝ち（最末尾）
  ...ART_tai100, // nda-tai-86-v1 新規絵（最末尾）
  ...ART_cn100, // nda-conan-82-v1 新規絵（最末尾）
  ...ART_mhk100, // nda-mahouka-78-v1 新規絵（最末尾）
  ...ART_tate100, // nda-tate-96-v1 新規絵（最末尾）
  ...ART_toji_v2, // nda-toji-v2 差し替え絵・旧絵より後勝ち（最末尾）
  ...ART_nemurin_v1, // nda-nemurin-mission-v1 新規絵（最末尾・旧絵より後勝ち）
};

export const ITEM_ART: Record<string, { src: string; objectPosition: string }> = {
  ...ART_items,
};

export const ART_WORK_MODULES: { file: string; title: string }[] = [
  { file: "art/pokemon.ts", title: "ポケモン・固定カード" },
  { file: "art/pokemon-2.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-3.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-4.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-5.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/starter-trio-ranma.ts", title: "ポムケン / ミオリー / ハブロウ と らんま1/2" },
  { file: "art/takopi.ts", title: "タコピーの原罪" },
  { file: "art/onepunchman.ts", title: "ワンパンマン" },
  { file: "art/evangelion.ts", title: "エヴァンゲリオン" },
  { file: "art/vtuber.ts", title: "VTuber" },
  { file: "art/onimusha.ts", title: "鬼武者" },
  { file: "art/monsterhunter.ts", title: "モンスターハンター" },
  { file: "art/saiki.ts", title: "斉木楠雄のΨ難" },
  { file: "art/harrypotter.ts", title: "ハリー・ポッター" },
  { file: "art/kusuriya.ts", title: "薬屋のひとりごと" },
  { file: "art/mario.ts", title: "マリオ" },
  { file: "art/chiikawa.ts", title: "ちいかわ" },
  { file: "art/dragonquest.ts", title: "ドラゴンクエスト" },
  { file: "art/vivant.ts", title: "VIVANT" },
  { file: "art/zelda.ts", title: "ゼルダの伝説" },
  { file: "art/zelda-2.ts", title: "大型追加バッチ（ゼルダ拡張/ブルアカ/ゼノ/ぷよ再構築/Fate/チ。ほか）" },
  { file: "art/kingdom.ts", title: "キングダム" },
  { file: "art/goldenkamuy.ts", title: "ゴールデンカムイ" },
  { file: "art/drstone.ts", title: "Dr.STONE" },
  { file: "art/slime.ts", title: "転生したらスライムだった件" },
  { file: "art/konosuba.ts", title: "この素晴らしい世界に祝福を！" },
  { file: "art/rezero.ts", title: "Re:ゼロから始める異世界生活" },
  { file: "art/inazuma.ts", title: "イナズマイレブン" },
  { file: "art/danball.ts", title: "ダンボール戦機" },
  { file: "art/yokaiwatch.ts", title: "妖怪ウォッチ" },
  { file: "art/dragonball.ts", title: "ドラゴンボール" },
  { file: "art/conan.ts", title: "名探偵コナン" },
  { file: "art/blackclover.ts", title: "ブラッククローバー" },
  { file: "art/onepiece.ts", title: "ワンピース" },
  { file: "art/chainsawman.ts", title: "チェンソーマン" },
  { file: "art/haganai-benkyou.ts", title: "僕は友達が少ない残り + ぼくたちは勉強ができない batch" },
  { file: "art/yuragisou-keroro.ts", title: "ゆらぎ荘の幽奈さん残り + ケロロ軍曹 batch" },
  { file: "art/keroro-shinchan.ts", title: "ケロロ軍曹残り + クレヨンしんちゃん batch" },
  { file: "art/shinchan-pokemon-streamers.ts", title: "クレヨンしんちゃん残り + ポケモン + 有名配信者 batch" },
  { file: "art/streamers-dragonquest.ts", title: "有名配信者残り + ドラクエ batch" },
  { file: "art/dragonquest-apeescape.ts", title: "ドラクエ残り + サルゲッチュ先頭 batch" },
  { file: "art/batch-014.ts", title: "自動作品タスク バッチ14 (2026-12-11): サルゲッチュ残り +" },
  { file: "art/batch-015.ts", title: "自動作品タスク バッチ15 (2026-12-11): 真・女神転生残り +" },
  { file: "art/batch-016.ts", title: "自動作品タスク バッチ16 (2026-12-11): ドラゴンズドグマ残り +" },
  { file: "art/batch-017.ts", title: "自動作品タスク バッチ17 (2026-12-11): ドラッグオン" },
  { file: "art/batch-018.ts", title: "自動作品タスク バッチ18 (2026-12-11): ニーアオートマタ" },
  { file: "art/batch-019.ts", title: "自動作品タスク バッチ19 (2026-12-11): ニーア" },
  { file: "art/batch-020.ts", title: "バッチ20: 刃牙残り15 + モンハン未追加4 + ブレイブリー先頭1" },
  { file: "art/batch-021.ts", title: "バッチ21: モンハン残り10体は追加済みのため重複扱いで繰り上げ" },
  { file: "art/batch-022.ts", title: "バッチ22: 七つの大罪続き残り + FF14繰り上げ" },
  { file: "art/batch-023.ts", title: "バッチ23: FF14残り + FF15 + 原神繰り上げ" },
  { file: "art/batch-024.ts", title: "バッチ24: 原神残り11 + スターレイル繰り上げ9" },
  { file: "art/batch-025.ts", title: "バッチ25: スターレイル残り10 + 今日から俺は!!先頭10" },
  { file: "art/batch-026.ts", title: "バッチ26: 今日から俺は!!残り10 + Slay the Spire先頭10" },
  { file: "art/batch-027.ts", title: "バッチ27: Slay the Spire残り10 + MARVEL先頭10" },
  { file: "art/batch-028.ts", title: "バッチ28: MARVEL残り9 + 黒神話：悟空先頭11" },
  { file: "art/batch-029.ts", title: "バッチ29: 黒神話：悟空残り9 + FGO11" },
  { file: "art/batch-030.ts", title: "バッチ30: FGO残り4 + ホロライブ14 + テラフォーマーズ先頭2" },
  { file: "art/batch-031.ts", title: "バッチ31: テラフォーマーズ残り18 + VIVANT繰り上げ2" },
  { file: "art/batch-032.ts", title: "バッチ32: VIVANT残り12 + UNDERTALE繰り上げ8" },
  { file: "art/batch-033.ts", title: "バッチ33: UNDERTALE残り＋その他繰り上げ20" },
  { file: "art/batch-034.ts", title: "バッチ34: UNDERTALEその他残り＋さらにその他20" },
  { file: "art/batch-035.ts", title: "バッチ35: ゼンレスゾーンゼロ20枚" },
  { file: "art/batch-036.ts", title: "バッチ36: ブルアカ残り13枚＋第五人格7枚" },
  { file: "art/batch-037.ts", title: "バッチ37: 第五人格残り13枚＋DBD7枚" },
  { file: "art/batch-038.ts", title: "バッチ38: DBD残り12枚＋ブロスタ8枚" },
  { file: "art/batch-039.ts", title: "バッチ39: ブロスタ残り12枚＋にゃんこ大戦争8枚" },
  { file: "art/batch-040.ts", title: "バッチ40: にゃんこ大戦争残り8枚＋にじさんじ12枚" },
  { file: "art/batch-041.ts", title: "バッチ41: にじさんじ残り6枚＋ペルソナ3 14枚" },
  { file: "art/batch-042.ts", title: "バッチ42: ペルソナ3残り6枚＋ペルソナ4 13枚＋イカゲーム1枚" },
  { file: "art/batch-043.ts", title: "バッチ43: イカゲーム残り19枚＋イタリアン・ブレインロット1枚" },
  { file: "art/batch-044.ts", title: "バッチ44: イタリアン・ブレインロット14枚＋きかんしゃトーマス6枚" },
  { file: "art/batch-045.ts", title: "バッチ45: きかんしゃトーマス残り14枚＋おさるのジョージ6枚" },
  { file: "art/batch-046.ts", title: "バッチ46: おさるのジョージ残り14枚＋ぼくのなつやすみ先頭6枚" },
  { file: "art/batch-047.ts", title: "バッチ47: ぼくのなつやすみ残り14枚＋モンハン6枚" },
  { file: "art/batch-048.ts", title: "バッチ48: モンハン残り11枚＋氷の城壁7枚＋僕ヤバ2枚" },
  { file: "art/batch-049.ts", title: "バッチ49: 僕ヤバ残り13枚＋白猫プロジェクト先頭7枚" },
  { file: "art/batch-050.ts", title: "バッチ50: 白猫プロジェクト残り20枚" },
  { file: "art/batch-051.ts", title: "バッチ51: 白猫プロジェクト残り2枚＋ラスト・オブ・アス18枚" },
  { file: "art/batch-052.ts", title: "バッチ52: ラスト・オブ・アス残り2枚＋ゴースト・オブ・ツシマ18枚" },
  { file: "art/batch-052-2.ts", title: "バッチ52で政子として追加済みのため飛ばし）＋たまごっち19枚" },
  { file: "art/batch-054.ts", title: "バッチ54: ドンキーコングシリーズ18枚（ドンキーコング・" },
  { file: "art/batch-055.ts", title: "バッチ55: ガンダムシリーズ20枚（カミーユ・ビダン〜" },
  { file: "art/batch-056.ts", title: "バッチ56: ガンダム残り5枚＋SINoALICE15枚" },
  { file: "art/batch-057.ts", title: "バッチ57: SINoALICE残り6枚＋SEKIRO14枚" },
  { file: "art/batch-058.ts", title: "バッチ58: SEKIRO残り6枚＋スプラトゥーン14枚" },
  { file: "art/batch-059.ts", title: "バッチ59: スプラトゥーン残り11枚＋ヘブンバーンズレッド9枚" },
  { file: "art/batch-061.ts", title: "バッチ61: ヘブンバーンズレッド残り13枚＋妖怪ウォッチぷにぷに先頭7枚" },
  { file: "art/batch-069.ts", title: "バッチ69: ツイステ残り4（教師・サム）＋パックマンシリーズ16。" },
  { file: "art/batch-070.ts", title: "バッチ70: パックマン残り3（ギャラガ、キングゴースト、タイムマン）＋逆転裁判17。" },
  { file: "art/batch-071.ts", title: "バッチ71: 逆転裁判残り12＋すばらしきこのせかい先頭8。" },
  { file: "art/batch-072.ts", title: "バッチ72: すばらしきこのせかい残り12＋ミサイド8。" },
  { file: "art/batch-073.ts", title: "バッチ73: ミサイド残り5＋くにおくんシリーズ15。" },
  { file: "art/batch-075.ts", title: "バッチ75: 魔法騎士レイアース残り6＋アオのハコ14。" },
  { file: "art/batch-076.ts", title: "バッチ76: SPY×FAMILY残り10＋逃げ上手の若君10。ロイド・アーニャ・ヨル・ボンド・ユーリ・フィオナ・フランキー・ヘンリー・ベッキー・ダミアン・ドノバン・メリンダ・シルヴィア等は追加済みのため飛ばし、SPY残りと逃げ若を繰り上げて20枚。ユーイン・アッジは正式名ユーイン・エッジバーグの別名として召喚可。" },
  { file: "art/batch-076-2.ts", title: "バッチ76: SPY×FAMILY残り10＋逃げ上手の若君10。ロイド・アーニャ・ヨル・ボンド・ユーリ・フィオナ・フランキー・ヘンリー・ベッキー・ダミアン・ドノバン・メリンダ・シルヴィア等は追加済みのため飛ばし、SPY残りと逃げ若を繰り上げて20枚。ユーイン・アッジは正式名ユーイン・エッジバーグの別名として召喚可。（続き）" },
  { file: "art/batch-076-3.ts", title: "バッチ76: SPY×FAMILY残り10＋逃げ上手の若君10。ロイド・アーニャ・ヨル・ボンド・ユーリ・フィオナ・フランキー・ヘンリー・ベッキー・ダミアン・ドノバン・メリンダ・シルヴィア等は追加済みのため飛ばし、SPY残りと逃げ若を繰り上げて20枚。ユーイン・アッジは正式名ユーイン・エッジバーグの別名として召喚可。（続き）" },
  { file: "art/batch-076-4.ts", title: "バッチ76: SPY×FAMILY残り10＋逃げ上手の若君10。ロイド・アーニャ・ヨル・ボンド・ユーリ・フィオナ・フランキー・ヘンリー・ベッキー・ダミアン・ドノバン・メリンダ・シルヴィア等は追加済みのため飛ばし、SPY残りと逃げ若を繰り上げて20枚。ユーイン・アッジは正式名ユーイン・エッジバーグの別名として召喚可。（続き）" },
  { file: "art/batch-134.ts", title: "バッチ134: ノーゲーム・ノーライフ残り4枚+サイバーパンク エッジランナーズ16枚。" },
  { file: "art/batch-135.ts", title: "バッチ135: サイバーパンク エッジランナーズ残り3枚+リコリス・リコイル17枚。ウォールナットはクルミと同一人物のため統合し阿部まで繰り上げ。蛇ノ目エリカのみ絵未生成。" },
  { file: "art/batch-136.ts", title: "バッチ136: 僕だけがいない街13枚+宇宙兄弟7枚。ヒロミ=杉田広美、西園学=八代学は同一人物のため統合し金子シャロンまで繰り上げ。全20枚絵あり。" },
  { file: "art/batch-137.ts", title: "バッチ137: 宇宙兄弟残り15枚+彼方のアストラ先頭5枚。マルコム=マルコム・エルキン、ビンス=ビンセント・ボールドとして登録し両表記で召喚可。全20枚絵あり。新ギミック「アストラ号の絆」追加、宇宙兄弟は「宇宙への約束」を拡張。" },
  { file: "art/batch-138.ts", title: "バッチ138: 彼方のアストラ残り10枚+ベルセルク先頭10枚。ガッツ・パックは他作品と同名のため作品付き名で登録し裸名は作品選択候補へ。イシドロのみ絵未生成、他19枚絵あり。アストラ号の絆を拡張、新ギミック「蝕を生き延びた絆」追加。" },
  { file: "art/batch-139.ts", title: "バッチ139: ベルセルク続き20枚 (ゾッド〜ラクシャス)。新ギミック「因果律の支配」(ゴッドハンド同士で+10%/体、battle.tsx bsr139Mult) +「蝕を生き延びた絆」拡張。" },
  { file: "art/batch-140.ts", title: "バッチ140: ベルセルク残り3枚+けいおん！16枚+忍たま乱太郎先頭1枚。新ギミック「放課後ティータイムの絆」(けいおん同士+7%/体、battle.tsx kon140Mult)「忍術学園の絆」(nintama140Mult) +「蝕を生き延びた絆」拡張。ソーニャは約束のネバーランドのソーニャと同名のため作品付き名・作品選択候補。" },
  { file: "art/batch-141.ts", title: "バッチ141: 忍たま乱太郎20枚（摂津のきり丸〜不破雷蔵、七松小平太重複無視）。「忍術学園の絆」拡張+新ギミック「六年生の連携」(六年生同士+10%/体、battle.tsx nintama141Mult)。ユキは月代ユキと同名のため作品付き名・作品選択候補。立花仙蔵のみ絵未生成。" },
  { file: "art/batch-142.ts", title: "バッチ142: 忍たま乱太郎残り8枚+おじゃる丸先頭12枚。「忍術学園の絆」拡張+新ギミック「月光町の絆」(おじゃる丸同士+7%/体、battle.tsx oj142Mult)。マイク・アカネ・カズマ・マコトは同名のため作品付き名・作品選択候補。斉藤タカ丸・電ボのみ絵未生成。" },
  { file: "art/batch-143.ts", title: "バッチ143: おじゃる丸残り12枚+蟲師先頭8枚。「月光町の絆」拡張+新ギミック「蟲師の旅路」(蟲師同士+7%/体、battle.tsx mushi143Mult)。トミー・エンマ大王・星野・スイは同名のため作品付き名・作品選択候補。淡幽は狩房淡幽として登録し両表記で召喚可。全20枚絵あり。" },
  { file: "art/batch-144.ts", title: "バッチ144: 蟲師残り11枚+どろろ先頭9枚。「蟲師の旅路」拡張+新ギミック「鬼神退治の旅」(どろろ同士+7%/体、battle.tsx dororo144Mult)。ヨキ・セツ・しげ・トキ・ナギ・ヨモギ・ヒヨリ・どろろは同名のため作品付き名・作品選択候補。どろろのみ絵未生成、他19枚絵あり。" },
  { file: "art/batch-145.ts", title: "バッチ145: どろろ残り11枚+鬼灯の冷徹先頭9枚。「鬼神退治の旅」拡張+新ギミック「地獄の獄卒連携」(鬼灯の冷徹同士+7%/体、battle.tsx hz145Mult)。九尾の狐・陸奥・イタチ・閻魔大王・シロ・茄子・芥子は同名のため作品付き名・作品選択候補。全20枚絵あり。どろろ(バッチ144)の絵は生成拒否で未生成のまま保留。" },
  { file: "art/batch-146.ts", title: "バッチ146: 鬼灯の冷徹残り18枚+かいけつゾロリ先頭2枚。「地獄の獄卒連携」拡張（HZ145_SPECIES空だった不具合も修正）+新ギミック「いたずらの王者の旅」(かいけつゾロリ同士+7%/体、battle.tsx zr146Mult)。桃太郎・蓬・ベルゼブブ・リリス・サタン・ミキは同名のため作品付き名・作品選択候補。絵は生成サービス障害で未生成（pending）。" },
  { file: "art/batch-147.ts", title: "バッチ147: かいけつゾロリ続き20枚（ノシシ〜エルゼ姫）。「いたずらの王者の旅」拡張。ビート・ロジャー・シンデレラ・アーサー・閻魔大王・魔法使いは同名のため作品付き名・作品選択候補。絵は生成サービス障害（upstream_unavailable）でバッチ146の20枚・本バッチ20枚とも未生成（pending）。" },
  { file: "art/batch-148.ts", title: "バッチ148: かいけつゾロリ残り2枚+絶体絶命でんぢゃらすじーさん先頭18枚。「いたずらの王者の旅」拡張+新ギミック「でんぢゃらすじーさんの日常」(でんぢゃらす同士+7%/体、battle.tsx dj148Mult)。じーさん・孫・校長・神様は作品付き名・作品選択候補。絵は生成サービス障害（upstream_unavailable）でpending40枚・本バッチ20枚とも未生成（pending）。" },
  { file: "art/batch-149.ts", title: "バッチ149: 絶体絶命でんぢゃらすじーさん残り2枚+ペンギンの問題15枚+その他コロコロ3枚。「でんぢゃらすじーさんの日常」拡張+新ギミック「桐野小学校の日常」(ペンギン同士+7%/体、battle.tsx pg149Mult)+「コロコロギャグ魂」(その他コロコロ同士+7%/体、cc149Mult)。ナレーション・校長先生・担任の先生は作品付き名・作品選択候補。" },
  { file: "art/batch-150.ts", title: "バッチ150: その他コロコロ残り3枚+殺戮の天使7枚+魔法科高校の劣等生先頭10枚。「コロコロギャグ魂」拡張+新ギミック「フロアの主の裁き」(殺戮の天使同士+7%/体、battle.tsx at150Mult)+「第一高校の連携」(魔法科同士+7%/体、mk150Mult)。ザック・パスカル・グレイ・達也等は作品選択候補。" },
  { file: "art/batch-151.ts", title: "バッチ151: 魔法科高校の劣等生残り20枚。「第一高校の連携」拡張(魔法科同士+7%/体)。アンジェリーナ・烈・さやか・かすみ・いずみ・きょうこ・あやこ・まや・やくも・みなみは作品選択候補。四葉元造は絵未生成pending。" },
  { file: "art/batch-152.ts", title: "バッチ152: 俺だけレベルアップな件先頭20枚(リュー・ジガン=劉志剛は同一人物のため統合しタンクまで繰り上げ)。新ギミック「影の軍団の絆」(俺レベ同士+7%/体、battle.tsx sl152Mult)。ベル・雫・アダム・トーマス・カナ・隼人は作品選択候補。四葉元造の絵pending生成・登録済み。" },
  { file: "art/batch-153.ts", title: "バッチ153: 俺だけレベルアップな件残り5枚+青春ブタ野郎シリーズ15枚。新ギミック「思春期症候群の絆」(青ブタ同士+7%/体、battle.tsx bt153Mult)、「影の軍団の絆」を俺レベ全25枚に拡張。キバ・アンタレス・ともえ・りお・かえでは作品選択候補。" },
  { file: "art/batch-154.ts", title: "バッチ154: 五等分の花嫁14枚+桃源暗鬼6枚（中野勇也は上杉勇也との重複として除外し繰り上げ）。新ギミック「五等分の絆」「鬼の血の絆」(同作品+7%/体、battle.tsx gtb154Mult/tga154Mult)。新汎用アビリティ12種・新わざ2種を割り当て。" },
  { file: "art/batch-155.ts", title: "バッチ155: 桃源暗鬼残り12枚+キルラキル8枚。新ギミック「生命戦維の絆」(キルラキル同士+7%/体、battle.tsx klk155Mult)、「鬼の血の絆」を桃源暗鬼全18枚に拡張。" },
  { file: "art/batch-156.ts", title: "バッチ156: キルラキル残り9枚(満艦飾太郎・北条院聖斗は実在せず無視)+ようこそ実力至上主義の教室へ11枚(綾小路清隆は追加済み無視)。新ギミック「実力至上主義の絆」(よう実同士+7%/体、battle.tsx yjs156Mult)、「生命戦維の絆」をキルラキル全17枚に拡張。新わざ「与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる」汎用実装。" },
  { file: "art/batch-157.ts", title: "バッチ157: ようこそ実力至上主義の教室へ残り14枚+干物妹！うまるちゃん先頭6枚(ぼんば=本場猛として登録)。新ギミック「干物妹の日常」(うまる同士+7%/体、battle.tsx hmr157Mult)、「実力至上主義の絆」をよう実全26枚に拡張。" },
  { file: "art/batch-158.ts", title: "バッチ158: 干物妹！うまるちゃん残り(アレックス=橘・アレックス、叶課長=金剛叶として統合し3枚)+宇崎ちゃんは遊びたい！10枚(桜井の母=桜井春子として統合)+エロマンガ先生7枚(獅童国光は獅堂国光として登録)。新ギミック「遊びたい！の絆」「ラノベ作家の絆」(各+7%/体)、「干物妹の日常」をうまる全9枚に拡張。" },
  { file: "art/batch-159.ts", title: "バッチ159: エロマンガ先生残り3枚+ご注文はうさぎですか？は全員追加済みのため無視し、ホリミヤ15枚+氷菓2枚(谷惟之・善名梨絵。河内亜也子=河内亞也子は追加済みのため別名追加し無視)で20枚。新ギミック「片桐高校の絆」「古典部の絆」(各+7%/体)、「ラノベ作家の絆」をエロマンガ全10枚に拡張。井浦基子・谷惟之は絵未生成pending。" },
  { file: "art/batch-160.ts", title: "バッチ160: 氷菓残り3枚(善名嘉代・山西みどり・羽場智博。糸魚川養子・陸山宗芳・沢木口美崎は追加済みのため無視)+東方Project17枚(ルーミア〜水橋パルスィ。既存の東方キャラは無視して繰り上げ。大妖精はゼルダ版が既存のため作品付き名で別カード化し裸名は作品選択候補)。新ギミック「幻想郷の絆」(+7%/体、既存東方全員に拡張)、「古典部の絆」を氷菓3枚に拡張。羽場智博は絵未生成pending(井浦基子・谷惟之・河内亞也子も継続pending)。" },
  { file: "art/batch-161.ts", title: "バッチ161: pending絵4枚(羽場智博・井浦基子・谷惟之・河内亞也子)生成・登録+東方Project続き20枚(星熊勇儀〜堀川雷鼓。古明地さとり・古明地こいし・火焔猫燐・霊烏路空・封獣ぬえ・二ッ岩マミゾウは追加済みのため無視して繰り上げ)。「幻想郷の絆」を新規20枚に拡張。白蓮はNARUTO版、みこはさくらみこ等と衝突するため作品選択候補に追加し既存上書きなし。" },
  { file: "art/batch-162.ts", title: "バッチ162: 東方Project続き20枚(清蘭〜玉造魅須丸。ドレミー・スイート・純狐・ヘカーティア・摩多羅隠岐奈・埴安神袿姫は追加済みのため無視して繰り上げ)。「幻想郷の絆」を新規20枚に拡張。ミケは三家田涼佳と衝突するため作品選択候補に追加し既存上書きなし。" },
  { file: "art/batch-163.ts", title: "バッチ163: 東方Project続き20枚(飯綱丸龍〜稗田阿求。姫虫百々世は追加済みのため無視して繰り上げ、キュー表記の東方は日白残無で終了し未追加の東方キャラで20枚に繰り上げ)。「幻想郷の絆」を新規20枚に拡張。リリー・サニー・ルナ・紫苑は作品選択候補に追加し既存上書きなし。" },
  { file: "art/batch-164.ts", title: "バッチ164: 亜人15枚+はたらく細胞5枚(永井圭〜ヘルパーT細胞)。新ギミック「亜人の絆」「体内防衛の絆」(同作品同士で与ダメ+7%/体)。ゲンはあさぎりゲンと同名のため作品付き名・作品選択候補に追加し既存上書きなし。" },
  { file: "art/batch-165.ts", title: "バッチ165: はたらく細胞残り15枚+DEATH NOTE5枚(制御性T細胞〜レム)。「体内防衛の絆」をはたらく細胞全20枚に拡張、新ギミック「死神の眼の絆」(DEATH NOTE同士で与ダメ+7%/体)。レム・Lは同名衝突のため作品付き名・作品選択候補に追加し既存上書きなし。" },
  { file: "art/batch-166.ts", title: "バッチ166: DEATH NOTE残り15枚+ゴジラシリーズ5枚(ニア〜アンギラス)。「死神の眼の絆」をDEATH NOTE全20枚に拡張、新ギミック「怪獣王の咆哮」(ゴジラシリーズ同士で与ダメ+7%/体)。メロは既存の猫カードと同名のため作品付き名・作品選択候補に追加し既存上書きなし。" },
  { file: "art/batch-167.ts", title: "バッチ167: ゴジラシリーズ続き20枚(メカゴジラ〜ゴジラエヴォルヴ)。「怪獣王の咆哮」をゴジラシリーズ全25枚に拡張。キングコング・シン・ゴジラ・ゴジラウルティマは絵未生成pending。" },
  { file: "art/batch-168.ts", title: "バッチ168: すずめの戸締まり残り7枚(岡部稔〜ミキ、鈴芽・草太・環・芹澤・千果・ダイジン・サダイジンは追加済みのため無視)+終末のワルキューレ13枚(ブリュンヒルデ〜釈迦)。新ギミック「戸締まりの絆」「神器錬成の絆」(同作品同士+7%/体)。アダム（終末のワルキューレ）のみ絵未生成pending。pending絵キングコング・シン・ゴジラ生成登録、ゴジラウルティマは生成できずpending継続。" },
  { file: "art/batch-169.ts", title: "バッチ169: 終末のワルキューレ残り14枚(零福〜ミシェル・ノストラダムス)+黄泉のツガイ先頭6枚(ユル〜左右様)。新ギミック「ツガイの絆」(黄泉のツガイ同士+7%/体)、「神器錬成の絆」拡張。pending絵ゴジラウルティマ・アダム（終末のワルキューレ）生成登録。ニコラ・テスラ・ロキ（終末のワルキューレ）のみ絵未生成pending。" },
  { file: "art/batch-170.ts", title: "バッチ170: 黄泉のツガイ残り8枚(影森ジン〜ガブリエル（黄泉のツガイ）、ジン=影森ジン・田寺リュウ=デラは同一人物、影森アキオ=黒谷アキオ・田寺ハルオ=黒谷ハルオとして登録、影森ユウ・田寺マヨイは実在せず無視)+生徒会にも穴はある！12枚(水之江梅〜月岡つかさ)。新ギミック「生徒会の絆」(生徒会同士+7%/体)、「ツガイの絆」拡張。pending絵ニコラ・テスラ生成登録、ロキ（終末のワルキューレ）は生成拒否で絵未生成pending継続。バッチ165〜169の遠距離/全体/CT/回復登録漏れも修正。" },
  { file: "art/meltan.ts", title: "メルタン・メルメタル (player spec 2026-12-11)" },
  { file: "art/attackontitan.ts", title: "進撃の巨人" },
  { file: "art/jojo.ts", title: "ジョジョの奇妙な冒険" },
  { file: "art/hunterhunter.ts", title: "ハンターハンター" },
  { file: "art/hunterhunter-add.ts", title: "ハンターハンター追加（+50）" },
  { file: "art/fumetsu.ts", title: "不滅のあなたへ" },
  { file: "art/kingdomhearts.ts", title: "キングダムハーツ" },
  { file: "art/puyopuyo.ts", title: "ぷよぷよ" },
  { file: "art/taiko.ts", title: "太鼓の達人" },
  { file: "art/darkgathering.ts", title: "ダークギャザリング" },
  { file: "art/yokaiwatch-add.ts", title: "妖怪ウォッチ（追加）" },
  { file: "art/dragonquest-add.ts", title: "ドラゴンクエスト（追加）" },
  { file: "art/naruto.ts", title: "NARUTO" },
  { file: "art/tokyorevengers.ts", title: "東京リベンジャーズ" },
  { file: "art/pokemon-6.ts", title: "ポケモン・固定カード" },
  { file: "art/pokemon-7.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-8.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-9.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-10.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-11.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-12.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-13.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-14.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-15.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-16.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-17.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-18.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-19.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-20.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-21.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-22.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-23.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-24.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-25.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-26.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-27.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-28.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-29.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-30.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-31.ts", title: "ポケモン・固定カード" },
  { file: "art/pokemon-32.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-33.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-34.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-35.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/pokemon-36.ts", title: "ポケモン・固定カード（続き）" },
  { file: "art/fixed-cards.ts", title: "固定カード（鬼武者・ポケモンほか）" },
  { file: "art/fixed-cards-2.ts", title: "固定カード（鬼武者・ポケモンほか）（続き）" },
  { file: "art/fixed-cards-3.ts", title: "固定カード（鬼武者・ポケモンほか）（続き）" },
  { file: "art/fixed-cards-4.ts", title: "固定カード（鬼武者・ポケモンほか）（続き）" },
  { file: "art/fixed-cards-5.ts", title: "固定カード（ヒーローバンクほか）" },
  { file: "art/fixed-cards-6.ts", title: "固定カード（ヒーローバンクほか）（続き）" },
  { file: "art/series-defs.ts", title: "作品別DEFSテーブル" },
  { file: "art/series-defs-2.ts", title: "作品別DEFSテーブル（続き）" },
  { file: "art/series-defs-3.ts", title: "作品別DEFSテーブル（続き）" },
  { file: "art/series-defs-4.ts", title: "作品別DEFSテーブル（続き）" },
  { file: "art/series-defs-5.ts", title: "作品別DEFSテーブル（続き）" },
  { file: "art/series-defs-6.ts", title: "作品別DEFSテーブル（続き）" },
  { file: "art/series-defs-7.ts", title: "作品別DEFSテーブル（続き）" },
  { file: "art/series-defs-8.ts", title: "作品別DEFSテーブル（続き）" },
  { file: "art/series-defs-9.ts", title: "作品別DEFSテーブル（続き）" },
  { file: "art/forms.ts", title: "変身・メガ等の形態" },
  { file: "art/items.ts", title: "アイテム" },
  { file: "art/pending-art-0445-20261219.ts", title: "イラスト未生成pending生成バッチ0445（25枚）" },
  { file: "art/pending-art-d-20261219.ts", title: "イラスト未生成pending生成バッチD（26枚）" },
  { file: "art/pending-art-next-20261219.ts", title: "イラスト未生成pending生成バッチnext（25枚）" },
  { file: "art/pending-art-next2-20261219.ts", title: "イラスト未生成pending生成バッチnext2（25枚）" },
  { file: "art/pending-art-next3-20261219.ts", title: "イラスト未生成pending生成バッチnext3（28枚）" },
  { file: "art/pending-art-next4-20261219.ts", title: "イラスト未生成pending生成バッチnext4（25枚）" },
  { file: "art/pending-art-next5-0518-20261219.ts", title: "イラスト未生成pending生成バッチnext5-0518（4枚）" },
  { file: "art/pending-art-next5-20261219.ts", title: "イラスト未生成pending生成バッチnext5（25枚）" },
  { file: "art/pending-art-next6-20261219.ts", title: "イラスト未生成pending生成バッチnext6途中（10枚）" },
  { file: "art/pending-art-next7-20261219.ts", title: "イラスト未生成pending生成バッチnext7途中（2枚）" },
  { file: "art/pending-art-next8-20261219.ts", title: "イラスト未生成pending生成バッチnext8（2枚）" },
  { file: "art/fixed-20261219e.ts", title: "ダークライ・ミミッキュ・ゴンさん・レイザー・マスキッパ絵差し替え" },
  { file: "art/fixed-20261219-cardsA.ts", title: "未公開分A8枚絵差し替え" },
  { file: "art/fixed-20261219-ff.ts", title: "FINAL FANTASY指定カード16枚" },
  { file: "art/fixed-20261219f.ts", title: "ツンデツンデ・ズガドーン・ラウドボーン・カミツルギ・メガオーダイル絵" },
  { file: "art/fixed-20261219g.ts", title: "スグリ・ゼイユ・サザレ・スグリ（青の円盤）絵" },
  { file: "art/pending-art-final-20261219.ts", title: "イラスト未生成の固定カード最終バッチ（156枚）" },
];
