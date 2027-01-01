// nda-story-grandprix-v1 (2026-12-29 未來指示「砂漠編後ストーリー
// 追加『アリーナバトルグランプリ編』全5話、各話バトル1ウェーブ
// （計5回）。アリーナ王国で大会、本筋に沿う内容・結末・次の
// ストーリーへ続く形」): 第20〜24話を追加。予選→アミーナ→
// レイ→カイル→優勝杯の影（真・決勝ボス、1ウェーブ）。
// アミーナは第19話の約束どおり来訪、カイル・メリア合流、
// レイ戦ではレイ応援を出さず、カイル援護は第24話のみ。
// 優勝杯の破れたカードは石像の模様・各地ガチャの震えと接続し、
// 次は王都ガチャ地下記録庫へ。チュリアの黒幕・神降臨目的は
// 明かさず、名前が呼ばれるたび欠片が光る伏線のみ。背景は既存
// 王国門／ガチャの間を再利用（新規絵なし）。マップはアリーナ
// 王国スポットに5話＋サブ1件、報酬はサーバー／ローカル両対応、
// あいことば「ストーリーかいほう」は全24話解放。既存19話の
// 番号・報酬・セーブは不変（cleared19で第20話が解放される）。
// nda-story-hadi-oasis-v1 (2026-12-29 未來指示「さらにピラミッド
// 行く前に隊商宿のオアシスのストーリー追加」「女王がボス。王女の
// ことが大事たまらなく好きすぎるあまり呪いのカードに魅入られた。
// 本筋に一貫性ある濃いストーリーにして」「クレオパトラみたいな
// ボスになってピラミッド最奥で戦う。名前はハディオパトラ」):
// 第18話「隊商宿のオアシス」(Lv55・2ウェーブ・6400ジュエル+
// チケット52枚)を流砂の洞窟の後・ピラミッドの前に挿入し、
// ピラミッドは第19話へ繰り下げ。女王ハディオパトラ(通常/魅入ら
// れたボス/正気に戻る3差分)はピラミッド最奥の最終ウェーブの
// ボス敵(レアリティなし・透過)で、戦後は呪いが解けて母娘が
// 和解する。呪いのカードは邪霊化現象で封印の邪気を吸った
// カードで、強い愛情につけ込む(欠片そのものではない)。
// セーブ移行(hadiOasisV1): 旧第18話ピラミッドクリア済み
// (cleared>=18)は19へ、報酬受取済み18は19へ、再開18は19へ
// 移し、未クリア化・報酬二重受取を防ぐ。サーバー報酬キーも
// 第19話が旧story-ep18-v1を継承し、第18話は新キー
// (server/src/extras.ts storyRewardKey)。既存14話・サブ3件・
// チュートリアル・public/config.jsは不変。あいことば
// 「ストーリーかいほう」は全19話解放。
// nda-story-hadi-v1 (2026-12-29 未來指示「ストーリー、エリアを
// さらに増やして」「新キャラも、ハディ王国の王女」「砂漠は火山の
// 左側」「ハディ砂漠、ピラミッド、流砂の洞窟、ハディ王国戦闘なし
// ストーリーとサブストーリー」「順番は別」): 第15〜18話を追加。
// 進行順は物語順に ハディ王国（戦闘なし・王女アミーナ登場）→
// ハディ砂漠（Lv49・2ウェーブ）→流砂の洞窟（Lv53・2ウェーブ）→
// ピラミッド（Lv57・ボス3ウェーブ）。選択マップは新絵v6で砂漠は
// 火山地帯の左側、王国・オアシス・洞窟入口・ピラミッドにスポット。
// 既存14話・報酬・セーブ・チュートリアル・登場/退場・BGMは不変
// （第14話のボス3ウェーブは明示指定で維持）。あいことば
// 「ストーリーかいほう」は新話も含め全18話解放。
// nda-ep2-forest-bg-v1 (2026-12-29 未來追加「第2話森背景も適用」):
// 第2話「森を進む」だけ専用背景（朝の光の森の道）へ差し替え。
// 第1話デミラの森・祠・会話・レイ登場/退場・導線・BGM（森BGM）・
// バトル背景・他背景は不変。
// nda-nidia-plains-bg-v1 (2026-12-29 未來追加「平原背景も適用」):
// 第4話ニディア草原だけ専用背景（花畑の平原・風車小屋・山並み）
// へ差し替え。スマホ縦で風車が切れないよう少し右寄せ＋緩い寄り。
// 草原の商人市サブのbgGrassland・会話・登場/退場・導線・BGM
// （平原BGM）・バトル背景・他背景は不変。
// nda-forest-shrine-bg-v1 (2026-12-29 未來追加「祠背景も適用」):
// 森の祠場面へ専用背景（森の中の古い祠・石像・石畳の道）を適用。
// 現在の原稿で祠が出るのは第3話「森の奥の邪気」（デミラの森・
// 奥地、古い祠）なので、その話の背景だけ差し替え。第1話の石像
// 場面は広場背景（古いネームドガチャ）を維持し、森の温泉サブの
// bgForestDeep・会話・登場/退場・BGM（森BGM）・他背景は不変。
// nda-demira-forest-bg-v1 (2026-12-29 未來追加): 第1話デミラの
// 森場面（「森へ進む」画面〜宝箱・襲撃・カイル案内escortまで）
// だけ専用背景（木漏れ日の森の道、奥に王国の街並み）へ差し替え。
// 第2話「森を進む」のbgForest・第3話の森奥・会話・登場/退場・
// チュートリアル導線・BGM（森BGM継続）・到着/別れ背景は不変。
// nda-kyle-farewell-bg-v1 (2026-12-29 未來承認「おけ」): 第1話
// カイルと別れる場面（farewell）だけ専用背景（王国の城門前、
// 城下町へ入る石畳と森へ戻る分かれ道、奥に城とアリーナ、
// 白＋空色＋金、人物・文字なし）へ差し替え。到着（arrive）の
// 王国門背景・会話・登場/退場・チュートリアル導線・BGMは不変。
// 縦長絵なのでスマホ縦coverでも城門と分かれ道が中央に残るよう
// 寄りは緩くし、背景端が見えない既存の二層パララックスは維持。
// nda-story-map-clamp-dot-v1 (2026-12-29 未來指示「ストーリーマップ、
// 背景見えないように。スワイプで見えるのを端を画像の端に。
// ストーリーマップ上部UIもいつものと同じ要領でゲーム風ドットに」):
// ネイティブスクロール（iOSのバウンスで画像外のベージュ背景が見える／
// PC大画面では上限1500pxで画面を覆えない）をやめ、transformパン＋
// 画像四辺クランプに。マップ寸法は必ず画面以上（初期表示も余白なし）。
// 上部UI（戻る・ストーリー・クリア数・進捗・つぎは・凡例・音楽表記）は
// 白＋空色＋金のシンプルドット（階段角・太輪郭・硬影・四角）に統一。
// nda-story-name-color-v1 (2026-12-29 未來指示): 会話ウィンドウ内の地名・固有の場所は赤文字、人名は緑文字（conv-highlight.tsx、全話・サブ・選択肢）。
// nda-ep1-ep2-rewrite-v1 (2026-12-29 未來指示): 第1話広場モンスター出現までの会話・流れを最新情報で0から一新（名前表示なし・石像の後ろからチュリア・広場背景にネームドガチャ機・広場/森/王国BGM）。第2話「森を進む」作り直し（レイ憧れ・妖精不在・選択肢2回・Wave1/2固定デッキ・深堀り/記憶統合）。レイ応援（第3話以降1ターン目）・カイル援護（第8/12/14話2ターン目）カットイン連携。
// nda-story-map-fullscreen-v1 (2026-12-29 未來指示「ストーリーマップ、全画面で広大に」「話って書かないで。UIも全て整えて」): マップは画面いっぱい（上部UI・下部ナビはストーリー中非表示、safe-area内側にUIを重ねる）。初期はマップを広く見せ、下部シートは場所名・メイン／サブ・出発だけのコンパクト表示、「詳しく」で詳細・デッキ・報酬をシート内スクロールで開く。地点はタップ選択のまま（歩行復活なし）。色優先は目的地赤＞サブ残り水色＞全クリア金ピカピカ＞未解放灰を維持。画面表記から「第n話」等を外し、地点名・タイトルで示す（内部の話番号・解放・報酬・あいことばは不変）。
// nda-story-cast-two-v4 (2026-12-29): ADV表示は現在話者＋直前話者の最大2体、地の文は直近話者1体。深堀り・記憶・選択肢は話ごとの山場前アンカーへ移し、締め台詞を最後に固定。ルミ／カイル在否と呼称を整理し、レイ8差分をカイル作画寄りの等身へ差し替え。
// nda-story-cast-behind-v3 (2026-12-29 未來指示「キャラは会話
// ウィンドウ裏に」): 舞台全体を会話窓より後ろのレイヤーにし、
// 人間キャラは下へ伸ばして下部が窓に隠れる形にした。話者前面・
// 明るく／非話者後ろ・暗くは舞台内では従来どおり維持。
// nda-story-cast-layout-v2 (2026-12-29): ADVキャラ配置整理。話者は前面・明るく・
// 少し大きく、非話者は後ろで暗く、直前話者は一番後ろで最も暗く。
// レイ左／カイル右、ルミはレイの肩、メリアはカイルの肩、チュリアは
// 中央上（人間が片方だけなら空き側上）。妖精の浮遊アニメは内側imgに
// 分離し、外側wrapperの話者transform/filter/z-indexを上書きさせない。
// nda-story-scene-v2 (2026-12-29): シーン別バトル背景14種を新規生成して
// 話ごとに適用、敵20種を新規生成・マゼンタ透過で追加、レイ同行の
// 矛盾セリフ修正（チュリアのマスター呼びは主人公だけ・レイは名前呼び）、
// 妖精ルミの立ち絵4差分と第8話以降の同行セリフ、主人公の記憶喪失の
// 伏線を各話に追加（原因・過去・チュリアの正体は明かさない）、
// 敵名の場所サフィックス除去、敵LvのHP上昇を緩やかに、
// はい=赤／いいえ=青、カイル9差分を等身固定で作り直し（剣なし）。
// nda-story-kyle-prop-v4 (2026-12-28): カイル9差分の等身を
// 主人公タイプA/Bに合わせて統一（剣なし・腰のカードケース・
// カード3枚・召喚差分維持）。真剣・驚き・笑顔は新規ドット絵、
// 他6差分は等身調整して再正規化。
// nda-story-skip-pos-v2 (2026-12-28): スキップのY座標もAUTOと同じ高さに。
// nda-story-auto-pos-v2 (2026-12-28): 未來指示「AUTOの位置、
// もうちょい下に」。会話AUTOボタンを左上 top 12px から
// max(40px, safe-area-inset-top + 12px) へ下げた（見切れ・
// 他UI被りなし、スキップ・自動送り挙動は不変）。
// nda-story-kyle-dot-v3 (2026-12-28): カイル・メリアは実際に
// 登場する行（第1話はkyle-in／メリアの自己紹介）より前は立ち絵を
// 一切出さない（暗転・広場・石像・チュリア会話・宝箱・襲撃中も）。
// カイル全9差分をゲーム風ドット絵に作り直し（剣なし・腰のカード
// ケース・カード3枚・召喚差分・表情9種を維持）。
// nda-story-kyle-v2 (2026-12-28): カイルを参考風（赤スカーフ・
// 鎧・腰のカードケース、剣なし）に作り直し、真剣・笑顔・驚き・
// 叫ぶ・考え中・悲しみ・爆笑・カード3枚・召喚ポーズをシーン・
// 台詞ごとに適用。カイルはネームドマスター。
// nda-story-churia-faces-chest-v1 (2026-12-28): チュリア表情差分
// 考え中・おとぼけ・悲しみ・爆笑・真顔を追加し、シーン・台詞と
// 他者の台詞への反応で自動切替。第1話デミラの森で襲われる前に
// 宝箱から300ジュエル（1回だけ、ジュエルは通貨でショップで使える説明つき）。
// nda-story-auto-churia-v1 (2026-12-28): 第1話でチュリアは石像を
// 調べた後のpop場面で初めて登場（暗転独白・アバター作成・広場では
// 立ち絵を出さない）。会話AUTOボタン追加（約5秒で自動送り、
// 選択肢では止まり、解除可能）。
// nda-hero-rei-v3 (2026-12-28): 主人公タイプA/Bを男女ゲーム主人公の
// 雰囲気で作り直し（各16差分）。ストーリーは一人称で主人公の姿・
// 台詞を出さず、主人公の操作は会話の選択肢（各話1回、たまに2回）
// のみ。第2話からネームドマスターの少年レイが同行し、第2話は
// レイ戦（もぐらねこ／つよつよドラゴン／さいきょーペンギン）。
// チュリアは妖精らしく小さく表示。広場に名称はなく、森は
// デミラの森。
// nda-story-adv-v1 (2026-12-28): マップ歩行方式を完全削除し、
// パズドラ／ソシャゲ式のADV会話＋ウェーブ突破ストーリーへ置換。
// 第1話は起きるところ→広場→デミラの森→アリーナ王国→
// ガチャ・デッキ・バトルチュートリアル実操作（tutorial.tsx）まで
// 一貫し、第2話から第10話（邪霊化ガチャの間）まで話選択・
// ADV・決戦（既存BattleViewそのまま）・クリア報酬・再開。
// 旧マップ進行（nda-story-v2）は話クリア数へ移行する。
// nda-story-dopa-v2 (2026-12-28): 画像生成を駆使して綿密化＋ドパ演出。
// 各話専用背景（広場・森・森の奥の祠・草原・グロリア山・吹雪の
// ガリ雪原・ルーガリア山地・氷の王都・城内・邪霊化ガチャの間・
// 王国門）、チュリア／カイル／メリア表情差分12種、バースト／
// 紙吹雪／ボスオーラ／月桂冠／会話窓枠／解放鍵の生成素材、
// ウェーブ開始・最終ウェーブ・ウェーブクリア・宝箱報酬カウント
// アップ・次話解放のドパ演出。素材は圧縮WebPで話選択は遅延読み
// 込み、プリロードは次話周辺のみ（重さ対策）。
// nda-story-single-v4 (2026-12-28): 第11〜14話（氷の洞窟・
// 港町ミナト・火山地帯・空島スカイア）を専用生成背景つきで
// 追加し、ウェーブは通常話2ウェーブ・ボス話（第10話・
// 第14話）3ウェーブへ統一（未來指示で1戦制から上書き。
// HPはウェーブ間引き継ぎ、報酬・解放・クリア演出は維持）。
// チュリアの黒幕伏線は
// 匂い・含み笑い程度に留め、目的は明かさない。会話窓は
// シンプルな白＋金縁のまま（生成画像装飾は復活させない）。
// nda-story-deep-v7 (2026-12-28): ストーリー深堀り。全14話の
// 前/中/後会話を増量し、邪霊化の進行・カイルの調査・チュリアの
// 言動の違和感（匂い・懐かしさ・石像と祠の符号）を薄く積み重ねて
// 部分回収。選択マップに進捗バー・旅の記録・ウェーブ表示、
// 敗北ヒント、最終ウェーブの二つ名、クリア後の次話あらすじを追加。
// 報酬額・敵Lv基準・セーブ形式は不変。会話窓装飾・マップ歩行・
// 「マップに戻る」は復活させない。並行pushで融合していた
// afterTitle/onBattleEndも分離して復旧。
// nda-story-direction-v3 (2026-12-28): 演出をさらに綿密化。
// 会話は行ごとに画面を作り直さず、登場は左右から・退場は
// フェードアウト、話者は一歩前へ。背景は遠景ぼかし＋近景の
// 二層パララックスで場面ごとにスクロール速度を変え、エリア
// 別の粒子（木漏れ日／雪／霧／火の粉等、最大12個のCSS粒子で
// 重くしない）を漂わせる。ウェーブ導入は幕→敵シルエット→
// 斬撃閃光→姿公開→名前／WAVEの段階カットイン（随伴敵・
// HP／こうげき表示つき）、最終ウェーブは警告帯＋紫の明滅、
// 第10話最終はさらに長く。ウェーブクリアは次ウェーブの
// シルエット予告つき。クリアは宝箱→報酬カウント→次話解放
// →ボタンの順に段階表示し、演出中は誤タップで飛ばさない
// （画面タップで早送り可）。場面転換・登場・斬撃・解放に
// SEを連動（BGMは既存のホーム／バトルBGM切替を維持し、
// オープニング到着前の無音仕様も不変）。新規画像なし・
// 既存生成素材とCSSのみ、仮絵・絵文字なし。
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { clampLv, getCardLevel, leveledHp, scaledStats } from "./card-level"; // nda-story-recommended-v1 推奨戦力・合計HP
import storySprites from "./assets/story-sprites.webp";
import bgPlaza from "./assets/story-bg-plaza-v5.webp"; // nda-ancient-plaza-gacha-v1 森の広場のガチャはとても古くボロボロで動かない（錆・ひび・蔦・苔。石像・円形石畳・ベンチ・森への小道、文字なし）
import bgForest from "./assets/story-bg-forest.webp"; // nda-story-adv-v1 旧森背景（判定用に残す）
import bgEp2Forest from "./assets/story-bg-ep2-forest-v1.webp"; // nda-ep2-forest-bg-v1 第2話「森を進む」だけ（朝の森の道）
import bgDemiraForest from "./assets/story-bg-demira-forest-ep1-v1.webp"; // nda-demira-forest-bg-v1 第1話デミラの森だけ（木漏れ日の道・奥に王国）
import bgGachaRoom from "./assets/story-bg-gacha-room.webp"; // nda-story-adv-v1 新規生成
import bgKingdom from "./assets/story-bg-kingdom-gate-v2.webp"; // nda-story-dopa-v2 王国門・城下町
import bgKyleFarewell from "./assets/story-bg-kyle-farewell-v1.webp"; // nda-kyle-farewell-bg-v1 第1話カイルと別れる場面だけ（城門前・分かれ道・城とアリーナ）
import bgForestDeep from "./assets/story-bg-forest-deep-v2.webp"; // 森の奥・紫霧（森の温泉サブ用）
import bgForestShrine from "./assets/story-bg-forest-shrine-v1.webp"; // nda-forest-shrine-bg-v1 森の祠場面（第3話「森の奥の邪気」）
import bgGrassland from "./assets/story-bg-grassland-v2.webp"; // ニディア草原・荷馬車（商人市サブ用）
import bgNidiaPlains from "./assets/story-bg-nidia-plains-v1.webp"; // nda-nidia-plains-bg-v1 第4話ニディア草原だけ（花畑・風車）
// nda-story-bgm-otomusu-v1 (2026-12-29 未來指定): 森BGM「翠の迷い森」・
// 平原BGM「草原を渡る旅人」（音楽：Otomusu https://otomusu.com/ 、
// 利用規約原文で商用・ゲーム利用・加工OK、クレジット任意を確認）。
import storyBgmForestUrl from "./assets/story-bgm-forest.mp3";
import storyBgmPlainsUrl from "./assets/story-bgm-plains.mp3";
// nda-story-map-bgm-v1 (2026-12-29 未來指定「竜の森へつづく小道」):
// ストーリーマップBGM（音楽：Otomusu https://otomusu.com/ 、
// 利用規約 https://otomusu.com/5-2/ 原文確認済み: 商用・ゲーム
// 利用・加工OK、クレジット任意、素材そのものの再配布は禁止）。
import storyBgmMapUrl from "./assets/story-bgm-map.mp3";
import bgGloria from "./assets/story-bg-gloria-v2.webp"; // グロリア山・岩山
import bgGari from "./assets/story-bg-gari-v2.webp"; // ガリ雪原・吹雪
import bgRugariaMt from "./assets/story-bg-rugaria-mt-v2.webp"; // ルーガリア山地・凍湖
import bgIceCapital from "./assets/story-bg-ice-capital-v2.webp"; // 氷の王都・凍噴水
import bgCastle from "./assets/story-bg-castle-v2.webp"; // ルーガリア城内・氷柱回廊
import bgIceCave from "./assets/story-bg-ice-cave-v3.webp"; // nda-story-single-v4 氷の洞窟・紫霧
import bgPort from "./assets/story-bg-port-v3.webp"; // 港町ミナト・夕景と灯台
import bgVolcano from "./assets/story-bg-volcano-v3.webp"; // 火山地帯・溶岩の川
import bgSky from "./assets/story-bg-sky-v3.webp"; // 空島スカイア・虹の橋と神殿
import bgHadiKingdom from "./assets/story-bg-hadi-kingdom-v1.webp"; // nda-story-hadi-v1 ハディ王国・王宮とオアシス
import bgHadiDesert from "./assets/story-bg-hadi-desert-v1.webp"; // nda-story-hadi-v1 ハディ砂漠・砂丘とオアシス
import bgQuicksandCave from "./assets/story-bg-quicksand-cave-v1.webp"; // nda-story-hadi-v1 流砂の洞窟・流砂の滝と石扉
import bgPyramid from "./assets/story-bg-pyramid-v1.webp"; // nda-story-hadi-v1 ピラミッド・石像と入口
import bgCaravanOasis from "./assets/story-bg-caravan-oasis-v1.webp"; // nda-story-hadi-oasis-v1 隊商宿のオアシス・宿とテントと泉、遠くにピラミッド
import worldMap from "./assets/story-worldmap-v6.webp"; // nda-story-hadi-v1 砂漠（火山の左）・ハディ王国・ピラミッド・流砂の洞窟入りのワールドマップ
// 表情差分（生成・透過済み）
import faceChuriaHappy from "./assets/story-face-churia-happy.webp";
import faceChuriaWorry from "./assets/story-face-churia-worry.webp";
import faceChuriaShock from "./assets/story-face-churia-shock.webp";
import faceChuriaSly from "./assets/story-face-churia-sly.webp";
import faceChuriaThink from "./assets/story-face-churia-think.webp";
import faceChuriaSilly from "./assets/story-face-churia-silly.webp";
import faceChuriaSad from "./assets/story-face-churia-sad.webp";
import faceChuriaLaugh from "./assets/story-face-churia-laugh.webp";
import faceChuriaSerious from "./assets/story-face-churia-serious.webp";
import faceKyleSerious from "./assets/story-face-kyle-serious.webp";
import faceKyleShock from "./assets/story-face-kyle-shock.webp";
import faceKyleSmile from "./assets/story-face-kyle-smile.webp";
import faceKyleShout from "./assets/story-face-kyle-shout.webp";
import faceKyleThink from "./assets/story-face-kyle-think.webp";
import faceKyleSad from "./assets/story-face-kyle-sad.webp";
import faceKyleLaugh from "./assets/story-face-kyle-laugh.webp";
import faceKyleCards from "./assets/story-face-kyle-cards.webp";
import faceKyleSummon from "./assets/story-face-kyle-summon.webp";
import faceMeriaHappy from "./assets/story-face-meria-happy.webp";
import faceMeriaWorry from "./assets/story-face-meria-worry.webp";
import faceMeriaShock from "./assets/story-face-meria-shock.webp";
import faceMeriaJoy from "./assets/story-face-meria-joy.webp";
// ドパ演出素材（生成・透過済み）と既存報酬素材
import dopaBurst from "./assets/story-dopa-burst.webp";
import dopaConfetti from "./assets/story-dopa-confetti.webp";
import dopaBossAura from "./assets/story-dopa-boss-aura.webp";
import dopaLaurel from "./assets/story-dopa-laurel.webp";
import dopaFrame from "./assets/story-dopa-frame.webp";
import dopaUnlock from "./assets/story-dopa-unlock.webp";
import chestGold from "./assets/chest-gradient.webp"; // nda-ep1-chest-new-v1 第1話宝箱は古くない真新しい虹色宝箱（既存素材、画像生成なし）
import cpCoin from "./assets/ui-cp-coin.webp";
import gachaTicket from "./assets/ui-gacha-ticket.webp";
import chestOpenSe from "./assets/chest-open-se.mp3";
import cardGetCoinSe from "./assets/card-get-coin.mp3";
import { audioCtx, loadAudioBuffer, playCoinFanfare, playFileSe, playTypeBlip, seBus, unlockAudio } from "./audio"; // nda-name-to-fadein-silence-v1 無音中に平原BGMを先読みだけする
// nda-rei-mouth-v1 (2027-01-01 未來指示「表情差分増やして。レイの
// メッセージで差分とテキストに合わせて口がパクパク」): レイv7絵を
// 土台に通常・笑顔・驚き・真剣・大笑い・困り・照れ・決意の8差分、
// 各差分に口閉じ／口開きを用意。文字送りの進行に合わせて開閉する。
import reiNormal from "./assets/rei3-normal.webp";
import reiNormalOpen from "./assets/rei3-normal-open.webp";
import reiSmile from "./assets/rei3-smile.webp";
import reiSmileOpen from "./assets/rei3-smile-open.webp";
import reiSurprise from "./assets/rei3-surprise.webp";
import reiSurpriseOpen from "./assets/rei3-surprise-open.webp";
import reiSerious from "./assets/rei3-serious.webp";
import reiSeriousOpen from "./assets/rei3-serious-open.webp";
import reiLaugh from "./assets/rei3-laugh.webp";
import reiLaughOpen from "./assets/rei3-laugh-open.webp";
import reiTroubled from "./assets/rei3-troubled.webp";
import reiTroubledOpen from "./assets/rei3-troubled-open.webp";
import reiShy from "./assets/rei3-shy.webp";
import reiShyOpen from "./assets/rei3-shy-open.webp";
import reiResolve from "./assets/rei3-resolve.webp";
import reiResolveOpen from "./assets/rei3-resolve-open.webp";
type ReiExpr = "normal" | "smile" | "surprise" | "serious" | "laugh" | "troubled" | "shy" | "resolve";
const REI_FACES: Record<ReiExpr, { closed: string; open: string }> = {
  normal: { closed: reiNormal, open: reiNormalOpen },
  smile: { closed: reiSmile, open: reiSmileOpen },
  surprise: { closed: reiSurprise, open: reiSurpriseOpen },
  serious: { closed: reiSerious, open: reiSeriousOpen },
  laugh: { closed: reiLaugh, open: reiLaughOpen },
  troubled: { closed: reiTroubled, open: reiTroubledOpen },
  shy: { closed: reiShy, open: reiShyOpen },
  resolve: { closed: reiResolve, open: reiResolveOpen },
};
// nda-kyle-mouth-v1 (2027-01-01 未來指示「カイルの元素材を使って
// 剣なしで、レイとまったく同じ要領で作って適用」): 既存カイル9差分
// （剣なし・腰カードケース・手カード）を土台に、各差分へ口閉じ／
// 口開きを用意し、会話時は向きを反転した絵を使う。透過は元素材の
// まま（マゼンタ背景で確認）。バトル援護・敵表示は元素材のまま。
import kyleSerious from "./assets/kyle2-serious.webp";
import kyleSeriousOpen from "./assets/kyle2-serious-open.webp";
import kyleShock from "./assets/kyle2-shock.webp";
import kyleShockOpen from "./assets/kyle2-shock-open.webp";
import kyleSmile from "./assets/kyle2-smile.webp";
import kyleSmileOpen from "./assets/kyle2-smile-open.webp";
import kyleShout from "./assets/kyle2-shout.webp";
import kyleShoutOpen from "./assets/kyle2-shout-open.webp";
import kyleThink from "./assets/kyle2-think.webp";
import kyleThinkOpen from "./assets/kyle2-think-open.webp";
import kyleSad from "./assets/kyle2-sad.webp";
import kyleSadOpen from "./assets/kyle2-sad-open.webp";
import kyleLaugh from "./assets/kyle2-laugh.webp";
import kyleLaughOpen from "./assets/kyle2-laugh-open.webp";
import kyleCards from "./assets/kyle2-cards.webp";
import kyleCardsOpen from "./assets/kyle2-cards-open.webp";
import kyleSummon from "./assets/kyle2-summon.webp";
import kyleSummonOpen from "./assets/kyle2-summon-open.webp";
type KyleExpr = "serious" | "shock" | "smile" | "shout" | "think" | "sad" | "laugh" | "cards" | "summon";
const KYLE_FACES: Record<KyleExpr, { closed: string; open: string }> = {
  serious: { closed: kyleSerious, open: kyleSeriousOpen },
  shock: { closed: kyleShock, open: kyleShockOpen },
  smile: { closed: kyleSmile, open: kyleSmileOpen },
  shout: { closed: kyleShout, open: kyleShoutOpen },
  think: { closed: kyleThink, open: kyleThinkOpen },
  sad: { closed: kyleSad, open: kyleSadOpen },
  laugh: { closed: kyleLaugh, open: kyleLaughOpen },
  cards: { closed: kyleCards, open: kyleCardsOpen },
  summon: { closed: kyleSummon, open: kyleSummonOpen },
};
function reiExprFor(text: string): ReiExpr {
  if (/はは|あはは|笑|楽しかった|よかった|やった|やったよ/.test(text)) return "laugh";
  if (/えっ|ええ|なに|何|まさか|来た|危な|うわ|なんだ|すごい景色|広い/.test(text)) return "surprise";
  if (/寒い|暑い|心配|大丈夫か|平気|怖|負けた|未熟|認められてない|ひどい|誰がこんな|霧|まずそう|見てない/.test(text)) return "troubled";
  if (/行こう|守る|終わらせ|任せ|決着|戦|急ごう|覚悟|頑張る|役に立|頼んだ|終わらせよう|取り戻す|下りよう|抜けよう/.test(text)) return "resolve";
  if (/ありがとう|照|うれし|嬉し|うらやましい|お願い|連れてって|ついていきたい/.test(text)) return "shy";
  if (/すご|憧|かっこ|勝|見事|気持ちいい|楽し|自慢|一人前|妖精がついて/.test(text)) return "smile";
  if (/だろう|かな|のか|なぜ|結局|分かった|原因|中心|騒ぎ|匂い|気がする|みたいだ|はずだ/.test(text)) return "serious";
  return "normal";
}
import faceLumiHappy from "./assets/story-face-lumi-happy.webp"; // nda-lumi-v1 レイの妖精ルミ
import faceLumiShock from "./assets/story-face-lumi-shock.webp";
import faceLumiWorry from "./assets/story-face-lumi-worry.webp";
import faceLumiJoy from "./assets/story-face-lumi-joy.webp";
import aminaNormal from "./assets/amina-normal.webp"; // nda-story-hadi-v1 ハディ王国の王女アミーナ（通常）
import aminaSerious from "./assets/amina-serious.webp"; // アミーナ（真剣）
import aminaSurprise from "./assets/amina-surprise.webp"; // アミーナ（驚き）
import aminaSad from "./assets/amina-sad.webp"; // アミーナ（悲しみ）
import hadiopatraNormal from "./assets/hadiopatra-normal.webp"; // nda-story-hadi-oasis-v1 女王ハディオパトラ（通常）
import hadiopatraBoss from "./assets/hadiopatra-boss.webp"; // ハディオパトラ（呪いのカードに魅入られたボス姿・蛇の冠）
import hadiopatraFreed from "./assets/hadiopatra-freed.webp"; // ハディオパトラ（正気に戻る・涙ぐむ母）
// nda-story-battle-bg-v1 シーンごとに生成したバトル背景（全14話分）
import battleBgPlaza from "./assets/story-bg-plaza-v5.webp"; // nda-ancient-plaza-gacha-v1 第1話バトル背景もボロボロの古いガチャつき広場（同絵）
import battleBgForest from "./assets/story-battle-bg-forest.webp";
import battleBgForestDeep from "./assets/story-battle-bg-forest-deep.webp";
import battleBgGrassland from "./assets/story-battle-bg-grassland.webp";
import battleBgGloria from "./assets/story-battle-bg-gloria.webp";
import battleBgGari from "./assets/story-battle-bg-gari.webp";
import battleBgRugariaMt from "./assets/story-battle-bg-rugaria-mt.webp";
import battleBgIceCapital from "./assets/story-battle-bg-ice-capital.webp";
import battleBgCastle from "./assets/story-battle-bg-castle.webp";
import battleBgGachaRoom from "./assets/story-battle-bg-gacha-room.webp";
import battleBgIceCave from "./assets/story-battle-bg-ice-cave.webp";
import battleBgPort from "./assets/story-battle-bg-port.webp";
import battleBgVolcano from "./assets/story-battle-bg-volcano.webp";
import battleBgSky from "./assets/story-battle-bg-sky.webp";
const BATTLE_BG_BY_EP: Record<number, string> = {
  1: battleBgPlaza, 2: battleBgForest, 3: battleBgForestDeep, 4: battleBgGrassland,
  5: battleBgGloria, 6: battleBgGari, 7: battleBgRugariaMt, 8: battleBgIceCapital,
  9: battleBgCastle, 10: battleBgGachaRoom, 11: battleBgIceCave, 12: battleBgPort,
  13: battleBgVolcano, 14: battleBgSky,
  16: bgHadiDesert, 17: bgQuicksandCave, 18: bgCaravanOasis, 19: bgPyramid, // nda-story-hadi-v1 / nda-story-hadi-oasis-v1 新エリアのバトル背景（専用背景と同絵）
  20: bgKingdom, 21: bgKingdom, 22: bgKingdom, 23: bgKingdom, 24: battleBgGachaRoom, // nda-story-grandprix-v1 大会は王国門、真・決勝はガチャの間
};
import { api } from "./api";
import type { Card } from "./game";
import { pickStoryEnemyKind, pickStoryEnemyKinds, preloadStorySheets, storySheetUrl, type StoryEnemyKind } from "./story-enemies";
import { loadTutorialState } from "./tutorial";
import { renderConvText } from "./conv-highlight"; // nda-story-name-color-v1

import { viewModule } from "./lazy-recover"; // nda-chunk-recover-v1
const BattleView = lazy(() => viewModule("battle", import("./battle"), "BattleView")); // nda-chunk-recover-v1 ストーリーウェーブ戦も自動回復


function playEncounterSe() {
  try {
    unlockAudio();
    const ctx = audioCtx();
    if (!ctx) return;
    [392, 523, 659, 784, 1047].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain).connect(seBus(ctx));
      osc.start(t);
      osc.stop(t + 0.18);
    });
  } catch { /* ignore */ }
}
function playClearSe() {
  try {
    unlockAudio();
    const ctx = audioCtx();
    if (!ctx) return;
    [523, 659, 784, 1047, 784, 1047].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.13;
      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      osc.connect(gain).connect(seBus(ctx));
      osc.start(t);
      osc.stop(t + 0.32);
    });
  } catch { /* ignore */ }
}

function playBossSe() {
  try {
    unlockAudio();
    const ctx = audioCtx();
    if (!ctx) return;
    [98, 98, 147, 196].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.16;
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(gain).connect(seBus(ctx));
      osc.start(t);
      osc.stop(t + 0.36);
    });
  } catch { /* ignore */ }
}

// 場面連動SE（矩形波・三角波・ノイズの素朴な合成音。
// BGM自体はApp側のホーム／バトル切替に任せ、ここでは
// 幕・斬撃・解放などの見せ場にだけ短く重ねる）
function toneSeq(notes: [number, number, OscillatorType, number][], vol = 0.1) {
  try {
    unlockAudio();
    const ctx = audioCtx();
    if (!ctx) return;
    for (const [freq, at, type, dur] of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type; osc.frequency.value = freq;
      const t = ctx.currentTime + at;
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain).connect(seBus(ctx));
      osc.start(t); osc.stop(t + dur + 0.02);
    }
  } catch { /* ignore */ }
}
function playWhooshSe() {
  try {
    unlockAudio();
    const ctx = audioCtx();
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * 0.32);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const filter = ctx.createBiquadFilter(); filter.type = "bandpass"; filter.Q.value = 1.1;
    filter.frequency.setValueAtTime(420, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2100, ctx.currentTime + 0.24);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
    src.connect(filter).connect(gain).connect(seBus(ctx));
    src.start();
  } catch { /* ignore */ }
}
const playSlamSe = () => toneSeq([[72, 0, "sine", 0.42], [144, 0, "triangle", 0.3], [880, 0.02, "square", 0.09]], 0.16);
const playSparkleSe = () => toneSeq([[1319, 0, "triangle", 0.22], [1760, 0.09, "triangle", 0.26], [2349, 0.18, "triangle", 0.34]], 0.09);
const playUnlockSe = () => toneSeq([[784, 0, "triangle", 0.2], [1047, 0.12, "triangle", 0.24], [1568, 0.24, "triangle", 0.42]], 0.12);
const playWarningSe = () => toneSeq([[196, 0, "sawtooth", 0.3], [196, 0.36, "sawtooth", 0.3], [147, 0.72, "sawtooth", 0.5]], 0.11);

// エリア別の漂う粒子（CSSのみ・最大12個。雪／木漏れ日／
// 霧の粒／火の粉を色と速度で描き分ける。重さ対策で
// ぼかし・影は使わず、transformとopacityだけ動かす）
type ParticleKind = "light" | "leaf" | "snow" | "mist" | "ember" | "spark";
const PARTICLE_STYLE: Record<ParticleKind, { bg: string; size: [number, number]; dur: [number, number] }> = {
  light: { bg: "radial-gradient(circle,#fff6c9 0%,rgba(255,220,120,.0) 70%)", size: [14, 30], dur: [7, 12] },
  leaf: { bg: "radial-gradient(circle,#b7e28a 0%,rgba(90,160,60,.0) 70%)", size: [8, 16], dur: [6, 10] },
  snow: { bg: "radial-gradient(circle,#ffffff 0%,rgba(210,235,255,.0) 70%)", size: [6, 14], dur: [5, 9] },
  mist: { bg: "radial-gradient(circle,rgba(216,180,255,.85) 0%,rgba(150,90,220,.0) 70%)", size: [18, 38], dur: [8, 14] },
  ember: { bg: "radial-gradient(circle,#ffd27a 0%,rgba(255,120,40,.0) 70%)", size: [6, 12], dur: [4, 7] },
  spark: { bg: "radial-gradient(circle,#ffe9a8 0%,rgba(244,185,47,.0) 70%)", size: [8, 18], dur: [5, 9] },
};
function particleKindForBg(bg: string): ParticleKind {
  if (bg === bgGari || bg === bgRugariaMt || bg === bgIceCapital || bg === bgCastle || bg === bgIceCave) return "snow";
  if (bg === bgForest || bg === bgForestDeep || bg === bgDemiraForest || bg === bgForestShrine || bg === bgEp2Forest) return "leaf";
  if (bg === bgGachaRoom) return "mist";
  if (bg === bgGloria || bg === bgVolcano) return "ember";
  if (bg === bgGrassland || bg === bgPort || bg === bgNidiaPlains || bg === bgHadiKingdom || bg === bgHadiDesert || bg === bgCaravanOasis || bg === bgPyramid) return "light";
  return "spark";
}
function StoryParticles({ kind, count = 12 }: { kind: ParticleKind; count?: number }) {
  const st = PARTICLE_STYLE[kind];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const size = st.size[0] + ((i * 37) % 10) / 10 * (st.size[1] - st.size[0]);
        const dur = st.dur[0] + ((i * 53) % 10) / 10 * (st.dur[1] - st.dur[0]);
        return (
          <span key={i} className="absolute block rounded-full"
            style={{
              width: size, height: size, left: `${(i * 83 + 7) % 96}%`, top: "-6%",
              background: st.bg, opacity: 0,
              animation: `ndaAdvParticle ${dur}s linear ${-(i * 1.37 % dur)}s infinite`,
              ["--nda-drift" as string]: `${((i * 29) % 61) - 30}px`,
            }} />
        );
      })}
    </div>
  );
}

// チュリア表情差分：自分の台詞だけでなく、他者・地の文への
// 反応もシーンごとに切り替える（考え中・おとぼけ・悲しみ・
// 爆笑・真顔を含む全9種）。黒幕伏線は「匂い」「ふふ」等の
// 含みのある行だけ、さりげなく細い目（sly）に留める。
function churiaFaceFor(who: string, text: string, scene: string): string {
  // シーン優先：襲撃・宝箱・到着・登場の山場
  if (scene === "rustle" || scene === "ambush" || scene === "pinch" || scene === "kyle-in") return faceChuriaShock;
  if (scene === "chest-open") return faceChuriaLaugh;
  if (scene === "chest") return who === "チュリア" ? faceChuriaSilly : faceChuriaThink;
  if (scene === "pop") return who === "???" ? faceChuriaLaugh : faceChuriaHappy;
  if (scene === "hide") return faceChuriaSilly;
  if (scene === "arrive") return faceChuriaLaugh;
  if (scene === "meria") return faceChuriaSilly;
  if (scene === "farewell" && !/ありがとう/.test(text)) return faceChuriaSad;
  // 驚き・危機
  if (/何か来る|囲まれた|マ、マスター|来たわ|崩れる|噴き上が|落ちる|揺れて|襲いかか|危ない|下がって|地響き|唸り声|駆け下りて|躍り出た|群れが現れた|吐き出した/.test(text)) return faceChuriaShock;
  // 悲しみ：別れ・喪失・衰弱した人々
  if (/お別れ|またどこかでね|消えて、よかった|帰る場所を失う|帰る場所を探してる|戻りたがってる|閉じこもってる|息を潜めて|人影が、ほとんどない|避難した|眠りについた|壊れると|壊れるなんて|引き剥がした|疲れちゃった|手、震えてる|破れたカード|震えている|落としていった|触れたくない思い出|人混みへ消えて/.test(text)) return faceChuriaSad;
  // 真顔：決意・警告・戦いの号令
  if (/覚悟はいい|一歩も引けない|集中して|ここからは|本番よ|鎮めなきゃ|終わらせてあげましょ|早く鎮めないと|触っちゃダメ|踏まないであげて|保証する|混乱を止めて|最後の力|今よ、マスター|来るわ|正念場|カードに戻して|突破しましょ|押し切って|間違いないわ。邪霊化|何があっても、アタシはそばに|最後までそばにいる|覚悟してね|覚悟はできてる|止めるまでやる/.test(text)) return faceChuriaSerious;
  // 考え中：謎・推測・説明の吟味
  if (/うーん|分からない|何を祀ってた|何が起きた|誰がこんな|どうする？|かしらね|かしら。|思い出|痕跡ね|欠片ね|影響が、ここまで|匂いが、まだ|知らない匂い|調査通り|四つの欠片|原因は|言い伝え|神様を祀ってた|何を聞きたい|いつかね|何を祀|結局|だろう|なぜ|調査|騒ぎを調べ|邪気|痕跡|欠片|祠|石像|台座|古い文字/.test(text)) return faceChuriaThink;
  // おとぼけ：からかい・とぼけ・茶目っ気
  if (/あら[、あら]|へえ。そうなの|気のせいよ|どうだったかしら|冗談よ|明日は雪|ビックリさせちゃった|つれない|押しが強い|ファンがついた|人気者|あんらまあ|坊や|諦めましょ|くっついてあげる|温めてあげる/.test(text)) return faceChuriaSilly;
  // 含み笑い（伏線）
  if (/匂い|ふふ|さあね|ずーっと前|知ってた|瞳|笑って|久しぶりねぇ|懐かしい|呼ばれてる|約束|神様/.test(text)) return faceChuriaSly;
  // 心配
  if (/気をつけ|大丈夫|平気|霧|限界|弱ま|心配|止められなかったら|濃くな|無理しない|熱い|寒い|滑らない|足元/.test(text)) return faceChuriaWorry;
  // 爆笑・喜び
  if (/あはは|ははは|笑|楽しみにしてて|楽しかった|綺麗ね|よかったわね|よく頑張った|いい返事|いい子たち|素直|頼もしい|賢い判断|分かってきた|その通り|好きよ|やった|すご|かっこよかった|見事|勝っ|ありがとう|嬉し|うれし/.test(text)) return faceChuriaLaugh;
  if (scene === "escort" || scene === "talk") return faceChuriaThink;
  return faceChuriaHappy;
}
// カイル差分：助ける時はカード召喚ポーズ、カードの話では
// 手に3枚、他は表情をシーン・台詞と他者への反応で切り替える。
function kyleExprFor(who: string, text: string, scene: string): KyleExpr {
  if (scene === "kyle-in" || /召喚/.test(text)) return "summon";
  if (/危ない|下がって|任せろ|城門はもうすぐ|船を出せ|掴まれ|引き受ける|避難させる|援護する|思いっきり戦って|城へ行け|街は俺が守る|足場は俺に/.test(text)) return "shout";
  if (/チュリア……？|お前がついてる|まさか|どうやってここまで/.test(text)) return "shock";
  if (scene === "farewell" && !/ありがとう|礼はいらない/.test(text)) return "sad";
  if (/騒ぎの中心|命あっての|無理だと思ったら|強くなっていろ|また会うこともあるだろう|人影が|避難した/.test(text)) return "sad";
  if (/あはは|ははは|笑|嬉しい|褒められる|見事だ|よくやった|守れた|無事だし/.test(text)) return "laugh";
  if (/調べ|調査|報告|なるほど|見ての通り|欠片|邪霊化|原因|手紙|読んだ|聞く|らしい|かもしれない|中心は|足場も熱も|用意しておけ|霧が濃い/.test(text)) return "think";
  if (/俺のカード|カードを戻す|元のカード|カードケース|デッキ|一緒に戦|戦いたい|カードで戦う|カードの子と一緒に/.test(text)) return "cards";
  if (/ありがとう|礼はいらない|間に合った|ふう|また会おう|頼む|お願い|任せた|大丈夫|平気|気持ちは嬉しい/.test(text)) return "smile";
  if (scene === "escort" && /カード/.test(text)) return "cards";
  return "serious";
}
function kyleFaceFor(who: string, text: string, scene: string): string {
  return KYLE_FACES[kyleExprFor(who, text, scene)].closed; // nda-kyle-mouth-v1 口開きは描画側で文字送りに合わせて切替
}
function faceFor(who: string, text: string, scene: string): string | null {
  if (who === "チュリア" || (who === "???" && scene !== "kyle-in")) return churiaFaceFor(who, text, scene);
  if (who === "カイル" || (who === "???" && scene === "kyle-in")) return kyleFaceFor(who, text, scene);
  if (who === "レイ") return REI_FACES[reiExprFor(text)].closed; // nda-rei-mouth-v1 口開きは描画側で文字送りに合わせて切替
  if (who === "ルミ") {
    if (/えっ|なに|何|まさか|来た|危な|大変/.test(text)) return faceLumiShock;
    if (/気をつけ|大丈夫|心配|平気|霧|寒|熱/.test(text)) return faceLumiWorry;
    if (/やった|すご|行こう|頑張|任せ|終わらせ/.test(text)) return faceLumiJoy;
    return faceLumiHappy;
  }
  if (who === "アミーナ") {
    if (/えっ|まさか|来た|危な|大変|揺れ/.test(text)) return aminaSurprise;
    if (/枯れ|減って|守れ|悲し|ごめん|申し訳|失/.test(text)) return aminaSad;
    if (/封印|戦|行きます|お願い|力を貸|決着|鎮め|守り/.test(text)) return aminaSerious;
    return aminaNormal;
  }
  if (who === "ハディオパトラ") {
    // nda-story-hadi-oasis-v1 魅入られた間はボス姿、正気に戻る場面は涙ぐむ母
    if (scene === "queen-boss" || /呪い|封印の中|誰にも渡さない|永遠に守/.test(text)) return hadiopatraBoss;
    if (scene === "queen-free" || /ごめん|ありがとう|アミーナ……|自由に/.test(text)) return hadiopatraFreed;
    return hadiopatraNormal;
  }
  if (who === "メリア") {
    if (/大変|落ちちゃう|噴火/.test(text)) return faceMeriaShock;
    if (/気をつけて|無事だよ|でも/.test(text)) return faceMeriaWorry;
    if (/えー|もうお別れ|また会おう|はじめまして|すごーい|わあ/.test(text)) return faceMeriaJoy;
    return faceMeriaHappy;
  }
  return null;
}

// 報酬カウントアップ（ドパ表示。動きを減らす設定では即時表示）
function CountUp({ to, delayMs = 0 }: { to: number; delayMs?: number }) {
  // nda-clear-reward-pending-v1: 反映待ちの間は「+0」でなく「…」
  const [v, setV] = useState<number | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    let raf = 0; let start = 0;
    const tick = (t: number) => {
      if (!start) start = t;
      const k = Math.min(1, (t - start) / 900);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    const id = window.setTimeout(() => { raf = requestAnimationFrame(tick); }, delayMs);
    return () => { window.clearTimeout(id); cancelAnimationFrame(raf); };
  }, [to, delayMs]);
  return <>{v == null ? "…" : v.toLocaleString()}</>;
}

// 敵スプライトシート（4列×2行）から1体分を切り出す
function sheetStyle(sheet: string, idx: number): React.CSSProperties {
  const col = idx % 4, row = Math.floor(idx / 4) % 2;
  return {
    backgroundImage: `url(${sheet})`,
    backgroundSize: "400% 200%",
    backgroundPosition: `${(col / 3) * 100}% ${row * 100}%`,
    backgroundRepeat: "no-repeat",
    imageRendering: "pixelated",
  };
}
function enemySpriteStyle(kind: StoryEnemyKind): React.CSSProperties {
  if (kind.art) return { backgroundImage: `url(${kind.art})`, backgroundSize: "contain", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", imageRendering: "pixelated" };
  const url = kind.sheet ? storySheetUrl(kind.sheet) : null;
  const base = sheetStyle(url ?? storySprites, url ? kind.idx : 4);
  return kind.hue ? { ...base, filter: `hue-rotate(${kind.hue}deg)` } : base;
}

// ---- 話データ ----
type Choice = { options: [string, string]; replies: [Line[], Line[]] };
type Line = { who: string; text: string; scene?: string; choice?: Choice };
const L = (who: string, text: string, scene?: string): Line => ({ who, text, scene });
// 主人公の唯一のインタラクト：会話中の選択肢（はい／いいえ等）。
// どちらを選んでも短く分岐して進行は止まらない。
const C = (who: string, text: string, options: [string, string], replies: [Line[], Line[]]): Line => ({ who, text, choice: { options, replies } });
type Episode = {
  n: number; title: string; place: string; area: string; bg: string;
  lv: number; cp: number; tickets: number;
  noBattle?: boolean; // nda-story-hadi-v1 戦闘なし話（会話のみでクリア・報酬・解放）
  waves?: number; // nda-story-grandprix-v1 話ごとのウェーブ数（未指定は通常2・ボス3）
  summary: string;
  pre: (p: string) => Line[]; post: (p: string) => Line[];
};
const EPISODES: Episode[] = [
  {
    n: 1, title: "目覚め", place: "広場〜アリーナ王国", area: "forest", bg: bgPlaza,
    lv: 1, cp: 0, tickets: 0,
    summary: "名前以外を忘れた主人公と、カードの妖精チュリアの出会い。",
    pre: () => [], post: () => [],
  },
  {
    n: 2, title: "森を進む", place: "デミラの森", area: "forest", bg: bgEp2Forest, // nda-ep2-forest-bg-v1 第2話専用森背景
    lv: 1, cp: 700, tickets: 10,
    summary: "森を進む途中、広場での戦いを見ていた少年レイが勝負を挑んでくる。",
    pre: (p) => [
      L("", "アリーナ王国を出て、デミラの森へ。木々の間から朝の光が差し、鳥の声が遠くで響いている。"),
      L("チュリア", "さあマスター、ルーガリアへの旅の始まりよ。まずはこの森を抜けましょ♡"),
      L("チュリア", "騒ぎの中心はルーガリア。カードから飛び出した子たちを戻しながら、少しずつ近づくのよ"),
      L("???", "ま、待って！　そこのマスターさん！"),
      L("", "茂みが揺れて、カードを握りしめた少年が飛び出してきた。"),
      L("レイ", "ぼくはレイ。ネームドマスターだよ。王国の広場で、あんたの戦いを見てたんだ"),
      L("レイ", "カードから出たモンスターに、逃げもせず立ち向かってた。すっごくかっこよかった！"),
      L("レイ", "だからお願い。ぼくと勝負して！　ぼくのデッキがどれくらい通用するか、見てほしいんだ"),
      L("チュリア", "あらあら、ファンがついたわね、マスター。……坊や、名前はレイって言ったかしら"),
      L("レイ", "坊やじゃない、レイ！　チュリアさんだっけ。マスターの妖精なんでしょ、うらやましいなあ"),
      L("レイ", "ぼくにはまだ妖精がいないんだ。マスターとして未熟で、まだ認められてないってことだよね……"),
      L("チュリア", "ふふ、焦らなくていいのよ、レイ。妖精は、マスターの匂いが一人前になった時に来るものだから"),
      L("レイ", "門番の人が言ってたよ。デミラの森のモンスターは、ここ数日で急に増えたって"),
      L("チュリア", "ええ。騒ぎは波みたいに広がってるの。中心のルーガリアに近づくほど、波は高くなるわ"),
      L("レイ", "ねえ、あの人は名前以外思い出せないんだよね。それでも旅に出るなんて、怖くないのかな"),
      L("チュリア", "……マスターは強い子よ、レイ。思い出す日が来たら、その時一緒に考えましょ"),
      L("チュリア", "さて、どうするマスター？　レイの勝負、受けてあげる？"),
      C("レイ", "ねえ、勝負してくれる？", ["はい", "いいえ"],
        [[L("レイ", "やった！　じゃあ全力でいくよ。もぐらねこ、つよつよドラゴン、さいきょーペンギン！")],
         [L("レイ", "えー、だめ？　……じゃあ、ぼくが勝手に挑む！　もぐらねこ、つよつよドラゴン、さいきょーペンギン！"),
          L("チュリア", "あら、押しが強いわね。マスター、付き合ってあげましょ♡")]]),
      L("チュリア", "レイのカード、いい匂いがするわ。ちゃんと大事にされてる子たちね"),
      L("レイ", "でしょ！　みんな、ぼくの自慢のデッキなんだ。いくよ！"),
    ],
    post: (p) => [
      L("", "勝負が終わり、レイのカードたちは光の粒になって戻っていった。森に鳥の声が戻る。"),
      L("レイ", "……負けた。でも、すっごく楽しかった！　やっぱりあんたはすごいや"),
      L("チュリア", "レイもなかなかだったわよ。タートルキングの年の功も、カードの子たちがよく懐いてる証拠ね"),
      L("レイ", "勝負のあと、森の奥の霧が少し薄くなった気がする"),
      L("チュリア", "マスターが暴れてた子たちをカードに戻してくれた分だけ、森は落ち着くのよ"),
      L("レイ", "ねえ、お願いがあるんだ。ぼくも一緒に連れてって！　ルーガリアまで、ついていきたい"),
      L("レイ", "騒ぎを止める旅なら、ぼくだって役に立てるはずだ。お願い！"),
      L("チュリア", "あら、マスター。どうする？　レイの目、本気よ"),
      C("レイ", "一緒に旅してもいい？", ["はい", "いいえ"],
        [[L("レイ", "やった！　約束だよ。ぼく、絶対役に立つから！")],
         [L("レイ", "えー……。じゃあ、勝手についてく！　置いていかれたら追いかけるもん"),
          L("チュリア", "ふふ、決まりね。マスター、諦めましょ♡")]]),
      L("チュリア", "……ふふ。マスターのカード、いい匂いがするわ。強くなってる証拠ね"),
      L("レイ", "匂いで分かるの？　チュリアさんって不思議だね。よし、デミラの森を抜けよう！"),
      L("レイ", "この旅で強くなって、いつかぼくにも妖精がついてくれるように頑張るよ！"),
    ],
  },
  {
    n: 3, title: "森の奥の邪気", place: "デミラの森・奥地", area: "forest", bg: bgForestShrine, // nda-forest-shrine-bg-v1 祠専用背景
    lv: 3, cp: 900, tickets: 12,
    summary: "森の奥で見つけた、邪霊化の痕跡。",
    pre: (p) => [
      L("", "森の奥地。倒木と苔に覆われた古い祠の前に、紫色の霧が渦巻いている。"),
      L("レイ", "なんだ、この霧……。触れたらまずそうだ"),
      L("チュリア", "邪霊化の痕跡ね。ここで何かが起きたのよ。……ほら、足元を見て"),
      L("", "地面に、破れたカードの欠片が散らばっていた。絵柄は、もう読み取れない。"),
      L("チュリア", "カードが壊れると、中の子は帰る場所を失うの。だから暴れてしまうのね"),
      L("レイ", "ひどいね……。誰がこんなことを"),
      L("チュリア", "分からない。でも、ルーガリアに近づくほど痕跡は増えるはずよ。……来るわ、マスター！"),
    ],
    post: (p) => [
      L("", "霧が晴れ、祠に夕日の光が差し込んだ。"),
      L("レイ", "終わった……。祠も、少しは落ち着いたみたいだ"),
      L("チュリア", "ええ。……ねえマスター、この祠、何を祀ってたのかしらね"),
      L("レイ", "石像みたいなのが彫ってある。広場の石像と、似てる気がする"),
      L("チュリア", "……ふふ。気のせいよ、きっと。さあ、草原へ急ぎましょ♡"),
    ],
  },
  {
    n: 4, title: "ニディア草原", place: "ニディア草原", area: "nidia", bg: bgNidiaPlains, // nda-nidia-plains-bg-v1 平原専用背景
    lv: 5, cp: 1100, tickets: 14,
    summary: "風の草原で、旅の商人たちを襲う影と戦う。",
    pre: (p) => [
      L("", "森を抜けると、見渡す限りの草原が広がっていた。風が草の海を波立たせる。"),
      L("レイ", "うわ、広い……！　気持ちいいな"),
      L("チュリア", "ニディア草原よ。ルーガリアへの街道が通ってるの。……あら、あそこ"),
      L("", "街道の先で、荷馬車が止まっていた。周囲を、カードから飛び出したモンスターが取り囲んでいる。"),
      L("レイ", "人が襲われてる！　行こう、二人とも！"),
      L("チュリア", "ええ、レイ！　マスター、あの子たちをカードに戻してあげて！"),
    ],
    post: (p) => [
      L("", "モンスターたちはカードに戻り、商人たちは深々と頭を下げた。"),
      L("レイ", "よかった、誰も怪我してないみたいだ"),
      L("チュリア", "商人さんたちが言ってたわ。ルーガリアの方から来るモンスターが、日に日に増えてるって"),
      L("レイ", "やっぱり、原因はルーガリアか。急がないとな"),
      L("チュリア", "ええ。次はグロリア山よ。足元に気をつけてね、マスター♡"),
    ],
  },
  {
    n: 5, title: "グロリア山", place: "グロリア山", area: "gloria", bg: bgGloria,
    lv: 9, cp: 1400, tickets: 16,
    summary: "岩山の山道で、落石とモンスターの群れを突破する。",
    pre: (p) => [
      L("", "グロリア山。切り立った岩肌の山道を、冷たい風が吹き抜ける。"),
      L("レイ", "うう、寒くなってきた。ルーガリアは氷山の国だっけ"),
      L("チュリア", "そうよ。山を越えれば雪原が待ってるわ。……あら、落石の跡"),
      L("", "山道が大きな岩でふさがれている。岩の陰から、唸り声が聞こえた。"),
      L("チュリア", "モンスターが巣を作ってるみたいね。マスター、突破しましょ！"),
      L("レイ", "うん。カードのみんな、頼んだよ！"),
    ],
    post: (p) => [
      L("", "頂上から、白い雪原と、その向こうの氷の山々が見渡せた。"),
      L("レイ", "あれがルーガリアか……。遠いな"),
      L("チュリア", "でも、確実に近づいてるわ。マスターのカードも、見違えるほど強くなったしね"),
      L("レイ", "二人のおかげだよ。ぼくも、もっと強くならないと。……さあ、下りよう。雪原が待ってる"),
      L("チュリア", "ふふ、素直ね。滑らないように気をつけて♡"),
    ],
  },
  {
    n: 6, title: "ガリ雪原", place: "ガリ雪原", area: "gari", bg: bgGari,
    lv: 13, cp: 1700, tickets: 18,
    summary: "吹雪の雪原を越えて、ルーガリアへ近づく。",
    pre: (p) => [
      L("", "ガリ雪原。一面の銀世界を、吹雪が白く塗りつぶしていく。"),
      L("レイ", "さ、寒い……！　チュリアさんは平気なの？"),
      L("チュリア", "アタシは妖精だからねぇ。マスターは大丈夫？　ほら、くっついてあげる♡"),
      L("レイ", "ぼ、ぼくは見てないよ！？　……ん？　吹雪の中に何かいる"),
      L("", "白い闇の中から、凶暴になったモンスターたちが次々と姿を現した。"), // nda-ferocious-monsters-v1 瞳の色表現を消し凶暴化に
      L("チュリア", "雪原の子たちまで邪霊化してるわね。マスター、気をつけて！"),
    ],
    post: (p) => [
      L("", "吹雪が止み、澄んだ空にルーガリアの氷山が輝いた。"),
      L("レイ", "やっと見えた。あそこが目的地か"),
      L("チュリア", "ええ。でもマスター、ここからが本番よ。邪気の匂いが、ずっと濃くなってる"),
      L("レイ", "覚悟はできてるよ。行こう、二人とも"),
      L("チュリア", "……ふふ。頼もしくなったわね、レイ。マスターもね♡"),
    ],
  },
  {
    n: 7, title: "ルーガリア山地", place: "ルーガリア山地", area: "rugaria-mt", bg: bgRugariaMt,
    lv: 17, cp: 2000, tickets: 20,
    summary: "氷の山地を越え、ルーガリア王国へ。",
    pre: (p) => [
      L("", "ルーガリア山地。氷の崖と凍った滝が、夕日にきらめいている。"),
      L("レイ", "すごい景色だ……。でも、空気が張りつめてる"),
      L("チュリア", "邪霊化したガチャの影響が、ここまで届いてるのね"),
      L("", "凍った湖の向こうで、モンスターの群れがこちらを見ていた。"),
      L("チュリア", "マスター、あの子たち、もうカードに戻りたがってる顔をしてるわ"),
      L("レイ", "うん。終わらせてあげよう"),
    ],
    post: (p) => [
      L("", "峠を越えると、氷山のふもとに白い街並みが広がっていた。"),
      L("レイ", "あれがルーガリア王国……"),
      L("チュリア", "ええ。でも、街の様子がおかしいわ。人影が、ほとんどない"),
      L("レイ", "急ごう。何か起きてるよ"),
      L("チュリア", "……マスター。何があっても、アタシはそばにいるからね"),
    ],
  },
  {
    n: 8, title: "氷の王都", place: "ルーガリア王国", area: "rugaria", bg: bgIceCapital,
    lv: 21, cp: 2400, tickets: 22,
    summary: "静まり返った王都で、カイルと再会する。",
    pre: (p) => [
      L("", "ルーガリア王国。美しい氷の街並みは、しかし静まり返っていた。"),
      L("レイ", "誰もいない……？　店も全部閉まってる"),
      L("", "その時、レイの肩の上で小さな光が弾けた。手のひらサイズの妖精が、くるりと回って笑う。"),
      L("ルミ", "やっと見つけた！　あたしはルミ。レイ、あんたの匂い、一人前になったよ。今日からあたしが相棒！"),
      L("レイ", "え、ええ！？　ぼくに……妖精がついてくれるの！？　やった、やったよ！"),
      L("チュリア", "ふふ、おめでとうレイ。認められた証拠ね。これからもよろしく、ルミ"), // nda-rei-fairy-v1 中盤で妖精ルミがつく
      L("ルミ", "チュリアも、あの人もよろしくね！　あたし、匂いで全部分かるんだから！"),
      L("レイ", "ルミ……。ぼく、やっと一人前になれたんだね"),
      L("チュリア", "みんな家に閉じこもってるのね。モンスターが街をうろついてるから"),
      L("???", "おい、そこのお前たち。……お前たちか、ちょうどよかった"),
      L("レイ", "カイルさん！　メリアも！"),
      L("カイル", "王都の報告を終えて、こっちへ来た。……見ての通り、騒ぎの中心はこの国だ"),
      L("メリア", "街の人たちは無事だよ。でも、お城の方が大変なの！"),
      L("カイル", "邪霊化したガチャは城の中だ。俺は街のモンスターを引き受ける。お前たちは城へ行け"),
      L("チュリア", "任せて、カイル。マスター、レイ、ルミ、行きましょ！"),
      L("ルミ", "任せて！　あたしがレイの肩で見張ってるから！"),
    ],
    post: (p) => [
      L("", "城門が開いた。冷たい風と一緒に、紫色の霧が流れ出してくる。"),
      L("レイ", "この霧……。ガチャの間から漏れてるのか"),
      L("チュリア", "ええ。間違いないわ。邪霊化したガチャは、この奥よ"),
      L("メリア", "気をつけてね、みんな！　ルミも！"),
      L("レイ", "行こう、みんな。終わらせよう"),
      L("ルミ", "うん！　レイ、無理しないでね"),
    ],
  },
  {
    n: 9, title: "ルーガリア城内", place: "ルーガリア城内", area: "castle", bg: bgCastle,
    lv: 25, cp: 2800, tickets: 25,
    summary: "霧に包まれた城内を進み、ガチャの間を目指す。",
    pre: (p) => [
      L("", "ルーガリア城内。氷の柱が並ぶ回廊を、紫色の霧が漂っている。"),
      L("レイ", "城の中まで霧が……。誰もいないのか"),
      L("ルミ", "霧の匂い、濃いよ……。レイ、はぐれないでね"),
      L("チュリア", "城の人たちは避難したみたいね。残ってるのは、カードから飛び出した子たちだけ"),
      L("", "回廊の奥で、鎧の擦れる音がした。"),
      L("チュリア", "来るわよ、マスター。ここからは一歩も引けないわ"),
      L("レイ", "うん。デッキのみんな、頼んだよ！"),
    ],
    post: (p) => [
      L("", "大広間の扉が、重い音を立てて開いた。"),
      L("レイ", "……見えた。あれが、邪霊化したガチャか"),
      L("ルミ", "レイ、あたしも一緒だよ。最後まで見届けるからね"),
      L("チュリア", "ええ。……マスター、覚悟はいい？"),
      L("レイ", "うん。みんなのカードを取り戻す"),
      L("チュリア", "……うん。アタシも、最後までそばにいるわ"),
    ],
  },
  {
    n: 10, title: "邪霊化ガチャ", place: "邪霊化ガチャの間", area: "gacha-room", bg: bgGachaRoom,
    lv: 29, cp: 4000, tickets: 30,
    summary: "邪霊化したガチャとの対決。騒ぎの元を止める。",
    pre: (p) => [
      L("", "邪霊化ガチャの間。巨大なガチャマシンが紫のオーラをまとい、カードが渦を巻いて浮かんでいる。"),
      L("レイ", "これが……騒ぎの元凶か"),
      L("ルミ", "うわ、でっかいガチャ……。レイ、あれ近づいて大丈夫？"),
      L("チュリア", "ガチャそのものが邪霊化して、カードからモンスターを吐き出し続けてるの"),
      L("", "ガチャマシンが震え、紫の霧の中からモンスターが次々と生まれ落ちた。"),
      L("チュリア", "マスター、あの子たちをカードに戻して。ガチャの力を弱めるのよ！"),
      L("レイ", "分かった！　みんな、行こう！"),
    ],
    post: (p) => [
      L("", "最後のモンスターがカードに戻ると、ガチャマシンの紫のオーラが静かに消えていった。"),
      L("レイ", "……止まった。騒ぎは、終わったのか"),
      L("チュリア", "ええ。ガチャは元の姿に戻ったわ。カードの子たちも、眠りについたみたい"),
      L("", "窓から朝の光が差し込み、氷の城がきらめいた。街に、人々の声が戻ってくる。"),
      L("レイ", "チュリアさん、ルミ、ありがとう。……ところで、結局なんでガチャが邪霊化したんだろう"),
      L("チュリア", "……さあね。でも、世界のどこかで、また同じことが起きるかもしれないわ"),
      L("チュリア", "その時は、また一緒に行きましょ、マスター。アタシはずっと、あなたのそばにいるから♡"),
      L("レイ", "ぼくも一緒だよ。よろしくな、チュリア、ルミ"),
      L("ルミ", "もちろん！　レイの相棒だもん"),
      L("", "ルーガリアの騒ぎは収まった。しかし、チュリアの瞳の奥で、何かが静かに笑っていた――。"),
    ],
  },
  {
    n: 11, title: "氷の洞窟", place: "氷の洞窟", area: "ice-cave", bg: bgIceCave,
    lv: 33, cp: 3200, tickets: 32,
    summary: "騒ぎの残り香を追い、氷の洞窟の奥で光る欠片と対峙する。",
    pre: (p) => [
      L("", "ルーガリアの騒ぎが収まって数日。王都の人々の声が戻り、氷の街に朝日が差していた。"),
      L("レイ", "ガチャは止まったのに、チュリアさんはずっと落ち着かないな"),
      L("チュリア", "……匂いが、まだ残ってるの。邪霊化の残り香が、洞窟の方から流れてくるわ"),
      L("レイ", "残り香？　またモンスターが暴れてるのか"),
      L("チュリア", "氷の洞窟よ。王都の北、凍った滝の奥。カイルからも『様子を見てほしい』って手紙が来てたでしょ"),
      L("", "洞窟の入口は、巨大な氷柱に囲まれていた。奥では氷の結晶が淡く光り、紫色の霧が薄く漂っている。"),
      L("レイ", "霧だ……。ガチャの間ほど濃くないけど、確かに同じ匂いがする"),
      L("ルミ", "あたしも分かる。欠片の匂いだよ、レイ"),
      L("チュリア", "気をつけて、マスター。足元は凍って滑るし、頭上からは氷柱が落ちてくるかもしれないわ"),
      L("", "カキン。氷の割れる音が響き、結晶の陰から凶暴になったモンスターが飛び出してきた。"), // nda-ferocious-monsters-v1
      L("チュリア", "来るわ、マスター！　あの子をカードに戻してあげて！"),
      L("レイ", "うん。みんな、行こう！"),
    ],
    post: (p) => [
      L("", "モンスターがカードに戻ると、洞窟の奥で小さな紫色の欠片が、静かに光を失った。"),
      L("レイ", "これは……？　ガチャの欠片みたいだ"),
      L("チュリア", "邪霊化したガチャの、欠片ね。飛び散った力が、ここに集まってたみたい"),
      L("ルミ", "欠片の匂い、消えたよ。レイ、よく頑張ったね"),
      L("レイ", "じゃあ、他の場所にも欠片があって、モンスターを暴れさせてるのか"),
      L("チュリア", "たぶんね。……ふふ、マスターのカード、またいい匂いがするようになったわ"),
      L("レイ", "次はどこ？　放っておけない"),
      L("チュリア", "港町ミナトから、船が襲われてるって噂が届いてるわ。海風に乗って、同じ匂いがするの"),
      L("レイ", "よし、ミナトへ行こう"),
      L("チュリア", "ええ。でもマスター、無理しないでね。アタシがそばにいるから♡"),
    ],
  },
  {
    n: 12, title: "港町ミナト", place: "港町ミナト", area: "port", bg: bgPort,
    lv: 37, cp: 3600, tickets: 35,
    summary: "夕景の港でカイルと合流し、船を襲う影を退ける。",
    pre: (p) => [
      L("", "港町ミナト。夕日に染まる海に帆船が浮かび、灯台の明かりが点り始めていた。"),
      L("レイ", "いい港だね。でも、船が一隻も出てない"),
      L("ルミ", "海の匂い、しょっぱい！　でも奥の方、変な匂いもするよ"),
      L("チュリア", "海のモンスターが暴れて、出航できないみたいね。ほら、あの灯台の近く"),
      L("???", "おい、そこのお前たち。……やっぱり来たか"),
      L("レイ", "カイルさん！　メリアも一緒か"),
      L("メリア", "わあ、久しぶり！　あたしたちも欠片の噂を追ってきたんだよ！"),
      L("カイル", "氷の洞窟の報告、読んだ。欠片は各地に散っているらしい。ここミナトの海にも、一つ沈んでいる"),
      L("チュリア", "あら、カイル。相変わらず情報が早いのねぇ"),
      L("カイル", "俺は港の人たちを避難させる。海の相手は任せたぞ"),
      L("", "その時、港の水面が大きく盛り上がり、紫色の霧をまとった影が船を揺らした。"),
      L("メリア", "大変！　船が沈んじゃう！"),
      L("レイ", "行こう、みんな。港の人たちを守る！"),
      L("ルミ", "海の匂い、変だよ。気をつけて、レイ！"),
      L("チュリア", "ええ、マスター！　あの子をカードに戻してあげて！"),
    ],
    post: (p) => [
      L("", "影がカードに戻ると、海は静かになり、夕日の光が水面に金色の道を作った。"),
      L("カイル", "見事だ。港の人たちも無事だし、船も守れた"),
      L("メリア", "すごーい！　ねえねえ、欠片は見つかった？"),
      L("レイ", "海の底で光ってた欠片は、光を失って沈んでいった。これでミナトは大丈夫なはずだ"),
      L("ルミ", "海の変な匂いも消えたよ、レイ！"),
      L("チュリア", "でも、欠片の匂いはまだ続いてるわ。海の向こう、火山の島からね"),
      L("カイル", "火山地帯か。あそこは足場も熱も厳しい。無理はするなよ"),
      L("レイ", "ありがとう、カイルさん。次は火山地帯だね"),
      L("チュリア", "船の手配は任せて、マスター。夕日の海を渡りましょ♡"),
      L("メリア", "気をつけてね、みんな！　また会おうね！"),
    ],
  },
  {
    n: 13, title: "火山地帯", place: "火山地帯", area: "volcano", bg: bgVolcano,
    lv: 41, cp: 4200, tickets: 38,
    summary: "溶岩の川を渡り、噴煙の奥で燃える欠片を鎮める。",
    pre: (p) => [
      L("", "火山地帯。溶岩の川が岩山の間を流れ、火の粉が風に舞っていた。"),
      L("レイ", "熱い……！　チュリアさん、ルミ、本当にこの先に欠片があるのか"),
      L("ルミ", "あるよ！　熱くて変な匂い、間違いない！"),
      L("チュリア", "匂いは間違いないわ。……ほら、噴煙に紫色が混じってるでしょ"),
      L("レイ", "本当だよ。火山の煙まで邪気に染まってる"),
      L("チュリア", "気をつけて、マスター。溶岩に落ちたらカードの子たちでも助けられないわ"),
      L("", "ゴゴゴ……。岩山が揺れ、溶岩の川から炎をまとった影が躍り出た。"),
      L("レイ", "来たか！　みんな、足場に気をつけて戦おう！"),
      L("チュリア", "マスター、あの子は欠片の力で熱くなってるだけ。カードに戻してあげて！"),
    ],
    post: (p) => [
      L("", "炎の影がカードに戻ると、噴煙から紫色が消え、火山は静かな眠りに戻った。"),
      L("レイ", "はあ……。終わった。欠片も、溶岩の中で光を失ったみたいだ"),
      L("ルミ", "レイ、汗すごいよ。水分とって！"),
      L("チュリア", "よく頑張ったわね、マスター。ほら、汗を拭いてあげる♡"),
      L("レイ", "ありがとう。……ところでチュリアさん、欠片はあと幾つあるんだろう"),
      L("チュリア", "……さあね。でも、匂いの先はもう一つだけ。空の上よ"),
      L("レイ", "空の上？　空島スカイアのことか"),
      L("チュリア", "ええ。雲の上の島に、最後の欠片が眠ってる。……懐かしい匂いがするのよねぇ"),
      L("レイ", "懐かしい？　チュリアさんはスカイアに行ったことがあるのか"),
      L("チュリア", "ふふ、どうだったかしら。さあマスター、空へ行きましょ"),
    ],
  },
  {
    n: 14, title: "空島スカイア", place: "空島スカイア", area: "sky", bg: bgSky,
    lv: 45, cp: 6000, tickets: 50,
    summary: "雲海の上の神殿で、最後の欠片との決戦に挑む。",
    pre: (p) => [
      L("", "空島スカイア。雲海の上に浮かぶ島々を、虹色の光の橋がつないでいた。"),
      L("レイ", "すごい……。本当に空に島が浮いてる"),
      L("ルミ", "わあ！　雲より上だよ、レイ！　落ちないでね！"),
      L("チュリア", "神殿の塔が見えるでしょ。最後の欠片は、あそこに眠ってるわ"),
      L("???", "おい。空の上まで来るとはな"),
      L("レイ", "カイルさん！　メリアも！　どうやってここまで来たの"),
      L("メリア", "わあ、雲の上だよ！　カイルが船を借りてきてくれたの！"),
      L("カイル", "最後の欠片は、他の欠片より力が強いと聞く。援護はする。だが、決着をつけるのはお前だ"),
      L("", "神殿のテラスに降り立つと、紫色の霧が渦を巻き、巨大な影が形を成した。"),
      L("チュリア", "マ、マスター……！　あの子、欠片の力を全部集めてる……！"),
      L("レイ", "大丈夫、チュリアさん。ここまで来たんだもん。あの人のカードを信じよう"),
      L("チュリア", "……ええ。アタシも、最後までそばにいるわ。行って、マスター！"),
      L("レイ", "うん！　これが最後の決戦だ！"),
    ],
    post: (p) => [
      L("", "巨大な影が光の粒になってカードへ戻り、神殿のテラスに夕日の光が満ちた。"),
      L("レイ", "……終わった。欠片の光も、消えた"),
      L("ルミ", "やったね、レイ！　みんな無事だよ！"),
      L("カイル", "よくやった。これで各地の騒ぎも収まるだろう"),
      L("メリア", "やったー！　ねえねえ、虹がもっと綺麗になったよ！"),
      L("チュリア", "ええ、本当に綺麗ね。……マスター、ありがとう"),
      L("レイ", "チュリアさんのおかげだよ。ところで、結局欠片は誰が各地に散らしたんだろう"),
      L("チュリア", "……さあね。でも、世界のどこかで、また何かが起きるかもしれないわ"),
      L("チュリア", "その時は、また一緒に行きましょ、マスター。アタシはずっと、あなたのそばにいるから♡"),
      L("レイ", "ぼくも、ルミも一緒だよ。よろしくな、チュリア"),
      L("ルミ", "旅はまだ続くんだね、レイ！"),
      L("", "雲海の夕日に、チュリアの瞳が一瞬だけ、遠くを見るように細められた――。"),
    ],
  },
  {
    // nda-story-hadi-v1 戦闘なし話。王女アミーナ初登場。
    n: 15, title: "ハディ王国", place: "ハディ王国", area: "hadi-kingdom", bg: bgHadiKingdom,
    lv: 0, cp: 3000, tickets: 30, noBattle: true,
    summary: "砂漠のオアシス王国で、王女アミーナから救援の依頼を受ける。",
    pre: (p) => [
      L("", "空島から戻って数日後、カイル経由で一通の手紙が届いた。差出人は、火山地帯の西に広がる砂漠の国、ハディ王国だった。"),
      L("レイ", "ハディ王国……。砂漠のオアシスに白い宮殿がある国だよね。手紙には何て書いてあるの"),
      L("ルミ", "レイ、あたし砂漠に行ったことないよ。暑いのかな、楽しみだね"),
      L("チュリア", "オアシスの水が減って、砂漠のモンスターが凶暴になってるんですって。……ふふ、また匂いのする話ね"),
      L("", "砂丘を越えると、白いドームと金の尖塔の宮殿が見えた。王宮前のオアシスは澄んでいるが、水面は思ったより低かった。"),
      L("???", "お待ちしておりました、ネームドマスター様", "amina-in"),
      L("", "宮殿の階段から、空色の宝石のティアラをつけた少女が降りてきた。腰にはカードケースがある。"),
      L("アミーナ", "わたしはアミーナ。ハディ王国の王女で、ネームドマスターです。遠いところ、来てくださってありがとうございます"),
      L("レイ", "王女様でマスター……。ぼくはレイ、こっちはルミ。よろしくね、アミーナ"),
      L("アミーナ", "お願いがあります。ピラミッドの封印が弱まり、砂漠の子たちがカードから飛び出して凶暴になっているのです"),
      L("レイ", "女王様はどうしてるの？　国の大事な話なら、一緒に聞いた方がいいんじゃないか"),
      L("アミーナ", "母は……体調を崩して、宮殿で休んでいます。だから、わたしが代わりに来ました"),
      L("チュリア", "……ふうん。宮殿の方から、甘くて重たい匂いがするわね。気のせいかしら"),
      L("チュリア", "あら、王女様もカードの子を大事にしてるのね。いい匂いがするわ"),
      L("アミーナ", "ピラミッドの石像には、古い模様が刻まれています。アリーナ王国の広場の石像と、同じ模様だと聞きました"),
      L("レイ", "広場の石像と、祠と、空島の神殿と……。やっぱり全部、どこかで繋がってるんだ"),
      L("アミーナ", "砂漠で拾った破れたカードです。最近、こういう欠片が増えていて……"),
      L("チュリア", "……破れたカード。森の祠でも見たわね。マスター、触らないであげて"),
      L("ルミ", "変な匂いがするよ、レイ。欠片の匂いとは、少し違うけど"),
      L("レイ", "アミーナ、ぼくたちはどうすればいい？　砂漠の子たちをカードに戻して、封印を確かめに行けばいいのか"),
      L("チュリア", "まずは砂漠のオアシス、次に流砂の洞窟、隊商宿のオアシスで休んで、ピラミッドへ。……マスター、どうする？"),
    ],
    post: (p) => [
      L("", "夕方、オアシスのほとりで出発の支度が整った。水筒と砂漠の地図を、アミーナが手渡してくれた。"),
      L("アミーナ", "砂漠はわたしが案内します。水はこまめに飲んでくださいね。オアシスの水が、これ以上減らないように"),
      L("レイ", "任せて、アミーナ。砂漠の子たちも、きっと帰る場所を探してるだけだよ"),
      L("ルミ", "あたしも一緒に行くよ！　砂漠の匂い、覚えたもん"),
      L("アミーナ", "流砂の洞窟を抜けると、隊商宿のオアシスがあります。そこで休んでから、ピラミッドへ向かいます"),
      L("アミーナ", "母は、わたしが砂漠へ出ることをいつも心配していました。……だから、内緒で来たんです"),
      L("チュリア", "ふふ、頼もしい案内人ね。さあマスター、砂漠へ行きましょ"),
    ],
  },
  {
    n: 16, title: "ハディ砂漠", place: "ハディ砂漠", area: "hadi-desert", bg: bgHadiDesert,
    lv: 49, cp: 4800, tickets: 42,
    summary: "金色の砂丘を越え、オアシスを襲う凶暴なモンスターを鎮める。",
    pre: (p) => [
      L("", "ハディ砂漠。金色の砂丘がうねり、風紋の道がオアシスへ続いていた。遠くに王国の白いドームが見える。"),
      L("アミーナ", "この先が、国の水を支えるオアシスです。砂の道は風で形が変わるので、わたしの後についてきてください"),
      L("レイ", "暑い……！　チュリアさん、ルミ、水は大丈夫か"),
      L("ルミ", "あたしは平気だよ。でも砂の匂い、少し変だよ、レイ"),
      L("チュリア", "匂いは間違いないわ。オアシスの方から、邪気の残り香が流れてくるの"),
      L("", "オアシスの水面は低く、岸辺には大きな足跡が残っていた。椰子の木陰で、商人たちが震えている。"),
      L("アミーナ", "水が、また減っています。……このままでは、国のみんなが困ってしまいます"),
      L("", "その時、砂丘が盛り上がり、カードから飛び出したモンスターが凶暴になって襲いかかってきた。"),
      L("レイ", "来たか！　オアシスは通さないよ、みんな！"),
      L("アミーナ", "わたしも戦います。砂漠の子たちを、カードに戻してあげてください"),
      L("チュリア", "ええ、マスター！　あの子たちを鎮めてあげて！"),
    ],
    post: (p) => [
      L("", "モンスターがカードに戻ると、オアシスの水面に小さな波が戻り、商人たちが歓声を上げた。"),
      L("アミーナ", "ありがとうございます。水の流れが、少しだけ戻ってきた気がします"),
      L("レイ", "よかった。でも、封印の方はまだだよね、アミーナ"),
      L("ルミ", "砂の変な匂い、まだ奥からするよ"),
      L("アミーナ", "はい。砂丘の向こうに、流砂の洞窟の入口があります。ピラミッドへは、そこを通ります"),
      L("チュリア", "匂いの先は洞窟ね。マスター、水を飲んでから行きましょ"),
    ],
  },
  {
    n: 17, title: "流砂の洞窟", place: "流砂の洞窟", area: "quicksand-cave", bg: bgQuicksandCave,
    lv: 53, cp: 5400, tickets: 45,
    summary: "流砂の滝の奥、古代の石扉の前で凶暴なモンスターと戦う。",
    pre: (p) => [
      L("", "流砂の洞窟。砂が滝のように流れ落ち、天井の裂け目から空色の光が差し込んでいた。"),
      L("レイ", "すごい……。砂の滝だ。足元、流されないようにしないと"),
      L("アミーナ", "この洞窟は、ピラミッドの地下へ続く古い通路です。流砂に足を取られないでくださいね"),
      L("ルミ", "レイ、壁の模様見て。広場の石像の模様と、似てるよ"),
      L("", "砂岩の柱と壁には、幾何学模様が刻まれていた。森の祠や空島の神殿で見た模様と、同じ並びだった。"),
      L("チュリア", "……昔の人は、ここでもカードの神様を祀ってたのかしらね。なんてね、言い伝えよ"),
      L("", "壁画の端に、黒いカードを掲げる女王の姿と、蛇の模様が描かれていた。アミーナが、一瞬だけ息を止めた。"),
      L("アミーナ", "……この壁画は、見なかったことにしてください。今は、先へ進みましょう"),
      L("", "ゴゴゴ……。流砂の滝が揺れ、石扉の陰から凶暴になったモンスターが飛び出してきた。"),
      L("アミーナ", "石扉を守る子たちまで、凶暴になっています。お願いします、鎮めてください"),
      L("レイ", "うん。みんな、足場に気をつけて戦おう！"),
      L("チュリア", "マスター、あの子たちをカードに戻してあげて！"),
    ],
    post: (p) => [
      L("", "モンスターがカードに戻ると、石扉が重い音を立てて開き、奥から明るい光が差し込んだ。"),
      L("アミーナ", "石扉が開きました。この先を抜けると、隊商宿のオアシスです。ピラミッドは、その向こうにあります"),
      L("レイ", "封印の中心は、ピラミッドの中だよね。あと一息だ"),
      L("チュリア", "匂いが一番強いのは、この先ね。……マスター、覚悟はいい？"),
      L("アミーナ", "わたしの国と、砂漠の子たちのために。どうか、力を貸してください"),
    ],
  },
  {
    // nda-story-hadi-oasis-v1 ピラミッド前の隊商宿。女王と呪いの
    // カードの真相を、商人たちの話とアミーナの告白で明かす前段。
    n: 18, title: "隊商宿のオアシス", place: "隊商宿のオアシス", area: "caravan-oasis", bg: bgCaravanOasis,
    lv: 55, cp: 6400, tickets: 52,
    summary: "隊商宿で、女王ハディオパトラと呪いのカードの話を聞く。",
    pre: (p) => [
      L("", "流砂の洞窟を抜けると、谷あいに澄んだ泉が広がっていた。椰子の木陰に白い宿と隊商のテントが並び、遠くにピラミッドの金色の頂点が見える。"),
      L("レイ", "隊商宿のオアシスだ。商人さんたちがたくさんいる。……でも、みんな不安そうだね"),
      L("アミーナ", "ここは砂漠を渡る隊商の休み場です。ピラミッドへ行く前に、水と食料を整えましょう"),
      L("ルミ", "レイ、あの人たち、アミーナを見てざわざわしてるよ"),
      L("", "商人たちが王女の姿に気づき、駆け寄ってきた。女王様は見つかったのか、宮殿はどうなっているのかと、口々に聞いてくる。"),
      L("レイ", "女王様が、見つからない……？　アミーナ、体調を崩して休んでるって言ってたよね"),
      L("アミーナ", "……ごめんなさい。嘘をついていました。母は、数日前から行方不明なんです"),
      L("チュリア", "やっぱりね。宮殿の甘くて重たい匂い、あれは心配の匂いだったのね"),
      L("アミーナ", "母の名はハディオパトラ。わたしのことが大事で、大事でたまらなくて……いつも、わたしを宮殿から出したがらなかったんです"),
      L("", "宿のおばあさんが、温かいお茶を出してくれた。女王は若い頃、干上がったオアシスの底で、幼いアミーナを抱いて一晩中子守歌を歌っていたという。"),
      L("アミーナ", "小さい頃、わたしは体が弱くて、砂漠の熱で何度も倒れました。母はそのたびに、わたしを抱いてオアシスまで走ったそうです"),
      L("レイ", "だから女王様は、アミーナを外に出すのが怖いんだね"),
      L("アミーナ", "はい。でも、わたしは砂漠の子たちと旅がしたかった。母と喧嘩をして、内緒で手紙を出したんです"),
      L("", "商人の一人が、震える声で話し始めた。数日前、黒いカードを持った女王が一人で隊商宿を通り、ピラミッドの方へ歩いていったという。"),
      L("ルミ", "黒いカード……。変な匂い、破れたカードの欠片と似てるけど、もっと重たいよ"),
      L("チュリア", "呪いのカードね。邪霊化の騒ぎで封印が弱まって、邪気を吸ったカードが、人の強い気持ちにつけ込むのよ"),
      L("アミーナ", "あのカードは、旅の商人が母に渡したんです。『娘を永遠に守る力が手に入る』と言って……"),
      L("レイ", "永遠に守る、か。女王様は、アミーナを守りたくてカードに魅入られたんだ"),
      L("アミーナ", "カードは母に囁いたそうです。ピラミッドの封印の中なら、わたしは永遠に安全だって。誰にも奪われないって"),
      L("チュリア", "大事な人を守りたい気持ちは、本物よ。だからこそ、邪気はそこを掴んで離さないの"),
      L("", "その時、宿の荷物がざわめいた。女王が通った時に残した呪いの匂いに惹かれ、隊商の荷物のモンスターが凶暴になって飛び出してきた。"),
      L("レイ", "来たか！　商人さんたちと泉を守るよ、みんな！"),
      L("アミーナ", "わたしも戦います。母の残した騒ぎは、わたしが鎮めます"),
      L("チュリア", "ええ、マスター。あの子たちをカードに戻してあげて。女王様の話は、その後よ"),
    ],
    post: (p) => [
      L("", "モンスターがカードに戻ると、商人たちがほっと息をついた。宿のおばあさんが、小さな包みをアミーナに渡した。"),
      L("", "包みの中は、女王が落としていった髪飾りと、書きかけの手紙だった。『アミーナ、ごめんね。お母さんは、あなたを失うのが怖くて』と書かれている。"),
      L("アミーナ", "母は、わたしを封印に閉じ込めようとしてるんじゃない。……怖くて、怖くて、カードの声にすがっただけなんだ"),
      L("レイ", "うん。女王様の気持ちは本物だよ。だから、カードの呪いだけを解いてあげよう"),
      L("ルミ", "アミーナ、泣いてるけど、目が強いよ。レイ、あたしたちも行こう"),
      L("チュリア", "ピラミッドの最奥に、女王様と呪いのカードがいるわ。マスター、覚悟はいい？"),
      L("アミーナ", "母を助けて、封印を取り戻します。わたしは、閉じ込められるためじゃなく、帰ってくるために旅をします"),
      L("", "泉の水面に、ピラミッドの金色の頂点が映っていた。隊商宿の商人たちが、水筒と干し果物をそっと手渡してくれた。"),
    ],
  },
  {
    // nda-story-hadi-oasis-v1 旧第18話から繰り下げ。最終ウェーブは
    // 呪いのカードに魅入られた女王ハディオパトラとの決戦。
    n: 19, title: "ピラミッド", place: "ピラミッド", area: "pyramid", bg: bgPyramid,
    lv: 57, cp: 8000, tickets: 60,
    summary: "ピラミッド最奥で、呪いのカードに魅入られた女王ハディオパトラと戦う。",
    pre: (p) => [
      L("", "ピラミッド。白い斜面の頂点が金色に輝き、入口の両脇では石像が静かに立っていた。"),
      L("レイ", "石像の模様、広場の石像と本当に同じだ。……ここも、繋がってるんだね"),
      L("アミーナ", "封印の石扉から、邪気が漏れています。このままでは、オアシスの水も砂漠の子たちも……"),
      L("ルミ", "レイ、匂いがすごく強いよ。甘くて重たい匂いも、奥からする"),
      L("チュリア", "女王様の匂いと、呪いのカードの匂いが混ざってるわ。マスター、集中して"),
      L("", "石扉の奥から、女の人の歌声がかすかに聞こえた。アミーナが、はっと顔を上げた。"),
      L("アミーナ", "この歌……母の子守歌です。母が、最奥でわたしを呼んでいます"),
      L("レイ", "行こう、アミーナ。女王様を助けて、封印を取り戻すんだ"),
      L("", "石扉が震え、封印を守るモンスターが紫色の霧をまとって現れた。石像の目が、一瞬だけ光った気がした。"),
      L("アミーナ", "わたしも一緒に戦います。ハディ王国の王女として、母の娘として、逃げません"),
      L("チュリア", "ええ。アタシも最後までそばにいるわ。行って、マスター！"),
    ],
    post: (p) => [
      L("", "黒いカードにひびが入り、紫色の霧がほどけるように消えた。蛇の冠が光の粒になって散り、女王が膝をついた。", "queen-free"),
      L("ハディオパトラ", "……アミーナ。わたしは、何をしていたの。あなたを守るために、あなたを閉じ込めようとして……", "queen-free"),
      L("アミーナ", "お母さん！　よかった、本当によかった。わたしはここにいるよ、無事だよ"),
      L("ハディオパトラ", "ごめんね、アミーナ。大事で、大事でたまらなくて、失うのが怖くて、カードの声にすがってしまったの", "queen-free"),
      L("アミーナ", "わたしもごめんなさい。内緒で旅に出て、心配をかけました。でも、わたしは砂漠の子たちと、世界を見たいんです"),
      L("ハディオパトラ", "……そうね。あなたはもう、わたしの腕の中だけの子じゃない。自由に旅をして、帰ってきてちょうだい"),
      L("レイ", "女王様、アミーナは強かったよ。隊商宿でも、ピラミッドでも、ずっとみんなを守ってた"),
      L("ルミ", "甘くて重たい匂い、優しい匂いに戻ったよ。よかったね、レイ"),
      L("チュリア", "封印も戻ったわ。呪いのカードは、ただの破れたカードに戻ったみたいね。……ふふ、愛情って、強いものね"),
      L("", "石扉の模様が静かに光を取り戻し、遠くでオアシスの水音が聞こえた。女王はアミーナを抱きしめ、小さく子守歌を歌った。"),
      L("アミーナ", "今度はわたしが、アリーナ王国へ遊びに行きます。母も一緒に、案内してくださいね"),
      L("ハディオパトラ", "ええ。ハディ王国の女王として、そしてアミーナの母として、お礼を言わせてちょうだい。ありがとう"),
      L("チュリア", "ふふ、楽しみにしててね、アミーナ。……マスター、帰りましょ"),
      L("", "アミーナと女王は宮殿の前で、姿が見えなくなるまで手を振って見送ってくれた。旅は、まだ続く――。", "amina-out"),
    ],
  },
  {
    // nda-story-grandprix-v1 第20〜24話アリーナバトルグランプリ編。
    // 各話バトル1ウェーブ（計5回）。砂漠編の約束どおりアミーナが
    // アリーナ王国へ来て、カイル・メリアも合流する。
    n: 20, title: "グランプリ開幕", place: "アリーナ王国・アリーナ", area: "castle", bg: bgKingdom,
    lv: 57, cp: 8500, tickets: 62, waves: 1,
    summary: "アリーナ王国で大会が開幕。予選の相手と戦う。",
    pre: (p) => [
      L("", "ハディ王国から戻って数日後、アリーナ王国は祭りの熱気に包まれていた。城下町には各地から集まったマスターと、カードの子たちの歓声があふれている。"),
      L("レイ", "すごい人だね！　アリーナバトルグランプリ、こんなに大きな大会だったんだ"),
      L("ルミ", "レイ、あっちでカードの子が芸をしてるよ！　お祭りみたいで楽しいね"),
      L("チュリア", "各地の騒ぎが収まってきたお祝いに、王国が開いた大会よ。優勝者には、王宮で保管してた破れたカードの調査を任せるんですって"),
      L("レイ", "破れたカード……。森の祠や砂漠で見た、あの欠片みたいなものか"),
      L("チュリア", "ええ。優勝杯と一緒に飾られてるわ。……ふふ、いい匂いがするのよねぇ"),
      L("???", "お待たせしました！　約束どおり、アリーナ王国へ遊びに来ましたよ", "amina-in"),
      L("", "人混みを抜けて、空色の宝石のティアラをつけた少女が駆け寄ってきた。腰にはカードケースがある。"),
      L("アミーナ", "アミーナです。母も元気にしています。わたしも大会に出場しますから、手加減はなしですよ"),
      L("レイ", "アミーナ！　本当に来てくれたんだね。ぼくも出場するよ。決勝で会おう！"),
      L("???", "おい、お前たち。やっぱり出場するのか"),
      L("レイ", "あ、その声は……！"),
      L("カイル", "カイルだ。俺も大会に出る。王都のガチャと、優勝杯の破れたカードを確かめるためにな"),
      L("メリア", "あたしも一緒だよ！　みんなで大会、楽しみだね！"),
      L("チュリア", "あらあら、役者が揃ったわね。マスター、まずは予選を勝ち抜きましょ"),
      L("", "予選の対戦相手がアリーナへ上がった。旅のマスターのカードたちが、観客の声援を受けて光を放つ。"),
      L("レイ", "いよいよだね。あの人のデッキ、見せてもらおう！"),
      L("チュリア", "行って、マスター。アタシはずっとそばで見てるから♡"),
    ],
    post: (p) => [
      L("", "予選を勝ち抜き、観客席から大きな拍手が沸き起こった。相手のマスターも、清々しい顔で手を差し出してくれた。"),
      L("レイ", "勝った！　さすがだね。ぼくも予選、勝ち抜いてきたよ！"),
      L("アミーナ", "わたしも勝ちました。次の対戦表を見てください。わたしたち、直接当たるんです"),
      L("ルミ", "レイ、次の相手は誰なの？　あたし、応援の練習しとくね"),
      L("カイル", "俺も勝ち上がった。準決勝の山は、レイとお前だ。……面白くなってきたな"),
      L("メリア", "みんな勝ち残ってる！　すごい大会になりそうだね！"),
      L("チュリア", "ふふ、次の相手はアミーナね。マスター、油断は禁物よ"),
      L("", "優勝杯の飾られた台座で、破れたカードが一瞬だけかすかに光った気がした。"),
    ],
  },
  {
    n: 21, title: "王女との二回戦", place: "アリーナ王国・アリーナ", area: "pyramid", bg: bgKingdom,
    lv: 59, cp: 9000, tickets: 65, waves: 1,
    summary: "二回戦の相手は、ハディ王国の王女アミーナ。",
    pre: (p) => [
      L("", "二回戦の日。アリーナの観客席は、砂漠の国の王女の登場に沸いていた。"),
      L("アミーナ", "母から手紙が届きました。『負けても勝っても、帰ってくる場所はここにある』って。だから、思いきり戦えます"),
      L("レイ", "アミーナ、いい顔してる。ぼくは観客席で応援してるよ、二人とも！"),
      L("ルミ", "どっちを応援したらいいの、レイ？　あたし、両方応援するね！"),
      L("チュリア", "アミーナのカード、砂漠の子たちね。いい匂いがするわ。大事にされてる証拠よ"),
      L("アミーナ", "ピラミッドでは助けてもらいました。でも今日は、王女としてではなく、一人のマスターとして勝ちにいきます"),
      L("", "アミーナがカードを掲げると、砂漠の子たちが光の中から現れた。観客席のカードたちが、一斉に小さく震えた気がした。"),
      L("チュリア", "……あら。今の、気のせいかしら。マスター、集中して"),
      L("アミーナ", "行きますよ。わたしの旅の力、見てください！"),
    ],
    post: (p) => [
      L("", "決着がつき、アミーナのカードたちは光の粒になって戻っていった。アミーナは深く息をついて、笑った。"),
      L("アミーナ", "負けました。……でも、悔しくないんです。母に、胸を張って報告できます"),
      L("レイ", "アミーナ、すごかったよ！　砂漠の子たち、最後まで諦めなかったもん"),
      L("ルミ", "あたし、感動しちゃった。アミーナの匂い、優しくて強い匂いだね"),
      L("アミーナ", "次は準決勝ですね。わたしは観客席から、あなたたちを応援します"),
      L("チュリア", "ふふ、いい勝負だったわ。マスターのカードも、また強くなったみたいね"),
      L("カイル", "準決勝の相手はレイだ。あの少年、予選も二回戦も勝ち上がってきたぞ"),
      L("メリア", "レイと対決だね！　あたし、どっちも応援しちゃう！"),
      L("", "実況が勝者の名前を読み上げた。その瞬間、優勝杯の破れたカードが、またかすかに光った。"),
    ],
  },
  {
    n: 22, title: "レイとの準決勝", place: "アリーナ王国・アリーナ", area: "castle", bg: bgKingdom,
    lv: 61, cp: 9500, tickets: 68, waves: 1,
    summary: "準決勝。共に旅したレイと、真剣勝負に挑む。",
    pre: (p) => [
      L("", "準決勝。アリーナに上がると、向かい側でレイがカードを握りしめていた。デミラの森で出会った頃とは、目つきが違う。"),
      L("レイ", "やっとここまで来たね。ぼく、ずっとこの日を待ってたんだ"),
      L("ルミ", "レイの相棒はあたしだよ。今日はあの人の応援じゃなくて、レイの応援をするね！"),
      L("チュリア", "あら、ルミまで本気ね。マスター、レイはもう坊やじゃないわよ"),
      L("レイ", "森で勝負した時、ぼくは負けた。でも、あの日からずっと強くなってきたつもりだよ"),
      L("アミーナ", "観客席から応援しています。お二人とも、悔いのない勝負をしてくださいね"),
      L("カイル", "決勝で待ってる。どちらが来ても、全力で迎え撃つ"),
      L("レイ", "タートルキング、お祭り男、ウルトラバード。ぼくの本気の3枚だよ。いくよ！"),
      L("チュリア", "行って、マスター。レイの本気に、本気で応えてあげて"),
    ],
    post: (p) => [
      L("", "最後のカードが光の粒になって戻り、アリーナに大きな拍手が響いた。レイは汗を拭って、清々しく笑った。"),
      L("レイ", "……負けた。でも、今度は前よりずっと近づけた気がする。ありがとう、最高の勝負だったよ"),
      L("ルミ", "レイ、かっこよかったよ！　あたし、レイの相棒でよかった！"),
      L("チュリア", "ふふ、レイもルミも一人前ね。マスターも、よく応えたわ"),
      L("アミーナ", "決勝は、カイルさんですね。わたしたちも観客席で応援します"),
      L("レイ", "決勝、絶対勝ってね。ぼくたちの分まで、優勝杯を持って帰ってきて！"),
      L("カイル", "決勝で待つ。……お前の名前が実況で呼ばれるたび、優勝杯の破れたカードが光る。気づいていたか"),
      L("メリア", "カイル、大会中ずっと優勝杯を見てたもんね。何かあるのかな"),
      L("チュリア", "……気のせいよ、きっと。さあマスター、決勝の支度をしましょ"),
    ],
  },
  {
    n: 23, title: "カイルとの決勝", place: "アリーナ王国・アリーナ", area: "gacha-room", bg: bgKingdom,
    lv: 63, cp: 10500, tickets: 72, waves: 1,
    summary: "決勝の相手はカイル。優勝をかけて戦う。",
    pre: (p) => [
      L("", "決勝の日。アリーナは満員で、優勝杯と破れたカードが金色の台座の上で光っていた。"),
      L("カイル", "来たか。俺は大会に出た理由が二つある。一つは、お前と本気で戦うためだ"),
      L("メリア", "もう一つは、優勝杯の破れたカードの調査だよ。カイル、ずっと気にしてたんだ"),
      L("レイ", "カイルさんも、あの人のことも、どっちも応援してるよ！　最高の決勝にしてね！"),
      L("アミーナ", "母も、遠い砂漠から応援しています。お二人とも、頑張ってください"),
      L("チュリア", "カイルのカード、相変わらずいい匂いね。各地を回って、たくさんの子を戻してきた匂いよ"),
      L("カイル", "各地の騒ぎは収まった。だが、破れたカードだけは、まだ何か隠している気がする"),
      L("カイル", "勝った者が調査を任される。なら、俺が勝って確かめるまでだ。行くぞ！"),
      L("", "カイルがカードを掲げると、鍛え抜かれたカードたちが光の中から現れた。実況が二人の名前を読み上げ、観客席が揺れた。"),
      L("チュリア", "マスター、行って。アタシはずっと、あなたのそばにいるから"),
    ],
    post: (p) => [
      L("", "決着の瞬間、アリーナ中が歓声に包まれた。カイルはカードを戻し、静かに手を差し出した。"),
      L("カイル", "……見事だ。優勝はお前のものだ。破れたカードの調査も、お前に任せる"),
      L("レイ", "やった、優勝だ！　ぼくたちの旅の力、見せつけたね！"),
      L("ルミ", "すごいすごい！　あたし、嬉しくて飛び跳ねちゃう！"),
      L("アミーナ", "おめでとうございます。母にも、すぐに手紙で知らせますね"),
      L("メリア", "優勝おめでとう！　ねえねえ、優勝杯、持ってみて！"),
      L("チュリア", "ふふ、マスター。優勝杯を受け取って。……あら、破れたカードの匂いが、急に濃く"),
      L("", "優勝杯に触れた瞬間、破れたカードが紫色に光り、アリーナ中のカードが一斉に震え始めた。"),
      L("カイル", "来るぞ！　観客を下がらせろ。メリア、避難の案内だ！"),
    ],
  },
  {
    // nda-story-grandprix-v1 真・決勝はボス戦だが1ウェーブのみ。
    n: 24, title: "優勝杯の影", place: "アリーナ王国・アリーナ", area: "gacha-room", bg: bgGachaRoom,
    lv: 65, cp: 12000, tickets: 80, waves: 1,
    summary: "優勝杯の破れたカードから影が現れた。真の決戦に挑む。",
    pre: (p) => [
      L("", "紫色の霧が優勝杯から噴き上がり、破れたカードの影がアリーナの真ん中で形を成した。観客席のカードたちが、怯えるように震えている。"),
      L("レイ", "なんだ、あの影は！　優勝杯の破れたカードから出てきたのか"),
      L("ルミ", "変な匂いだよ、レイ。欠片の匂いと、破れたカードの匂いが混ざってる！"),
      L("カイル", "観客の避難は終わった。アリーナの結界も張った。ここからは、俺たちが引き受ける"),
      L("メリア", "みんな無事だよ！　あとはあの影を鎮めるだけだね！"),
      L("アミーナ", "わたしも戦います。砂漠の子たちも、観客席の子たちも、守ってみせます"),
      L("チュリア", "破れたカードに残ってた邪気が、大会の熱気と、たくさんのカードの力に当てられて目覚めたのね"),
      L("レイ", "じゃあ、いつもどおりだね。あの影を鎮めて、カードに戻してあげよう！"),
      L("", "影が大きく膨らみ、紫色の霧をまとって襲いかかってきた。実況の声が、震えながら名前を読み上げた。"),
      L("チュリア", "マスター、今よ。優勝した力で、あの子を眠らせてあげて！"),
    ],
    post: (p) => [
      L("", "影が光の粒になってほどけ、破れたカードは静かに台座へ落ちた。アリーナに、ほっとした歓声と拍手が戻ってきた。"),
      L("レイ", "終わった……。優勝して、影まで鎮めちゃうなんて、すごい大会だったね"),
      L("ルミ", "変な匂い、消えたよ。あの人のカード、またいい匂いがするようになったね"),
      L("アミーナ", "観客の皆さんも無事です。母に報告したら、きっと驚きますね"),
      L("カイル", "各地から報告が届いている。影が目覚めた時刻、各地のガチャが一斉に震えたらしい"),
      L("メリア", "えっ、各地のガチャが？　それって、まだ何か起きてるってことだよね"),
      L("チュリア", "破れたカードは、アタシが預かっておくわ。……ふふ、ただの破れたカードに戻ったみたいね"),
      L("カイル", "次は王都のガチャの地下記録庫だ。古い記録に、破れたカードと石像の模様の手がかりがあるはずだ"),
      L("アミーナ", "わたしは一度、ハディ王国へ帰ります。母と相談して、また必ず来ますね"),
      L("レイ", "ぼくもルミも一緒に行くよ。旅はまだ続くんだね"),
      L("チュリア", "ええ。マスター、アタシはずっとあなたのそばにいるから。……さあ、優勝杯を持って帰りましょ"),
      L("", "夕日のアリーナで、優勝杯が金色に輝いた。地下記録庫への扉が、静かに開こうとしていた――。"),
    ],
  },
];

// nda-story-map-places-v1 (2026-12-29 未來指示): ストーリー選択マップ一新。
// ひとつの場所にメイン1話、場所によって2話（デミラの森=2・3話、
// ルーガリア城=9・10話）。場所タップでエリア詳細を開き、メイン／
// サブのタブで話を選ぶ。次の目的地は赤、サブストーリーは水色、
// クリア済みは金色、未解放は灰色。既存14話・解放・報酬・
// あいことば「ストーリーかいほう」は不変。サブは会話のみの短編で
// 本編進行・報酬に影響せず、読了はセーブのsubClearedに残る。
type SubStory = {
  id: string; title: string; req: number; bg: string; summary: string;
  lines: (p: string) => Line[];
};
type StoryPlace = {
  id: string; name: string; x: number; y: number; eps: number[];
  subs: SubStory[];
};
const STORY_PLACES: StoryPlace[] = [
  { id: "plaza", name: "広場・アリーナ王国", x: 20, y: 92, eps: [1], subs: [] },
  { id: "forest", name: "デミラの森", x: 20, y: 75, eps: [2, 3], subs: [
    { id: "forest-onsen", title: "森の温泉", req: 3, bg: bgForestDeep,
      summary: "邪気が晴れた森の奥で、小さな温泉を見つけた。",
      lines: () => [
        L("", "森の奥、祠の裏手に湯気が立っていた。小さな温泉だ。"),
        L("レイ", "わあ、温泉だ！　森の奥の邪気が晴れてから、村の温泉が澄んできたって聞いたけど、ここもだね"),
        L("チュリア", "カードの子たちも湯気でくつろいでるわ。マスター、少し休んでいきましょ"),
        C("チュリア", "マスター、足だけでも浸かる？", ["浸かる", "見てるだけ"],
          [[L("レイ", "あったかい！　疲れが溶けてくみたいだね")],
           [L("チュリア", "ふふ、見てるだけでも癒やされるわよねぇ")]]),
        L("レイ", "また来ようね。騒ぎが全部終わったら、みんなでゆっくりさ"),
      ] },
  ] },
  { id: "nidia", name: "ニディア草原", x: 64, y: 87, eps: [4], subs: [
    { id: "nidia-market", title: "草原の商人市", req: 4, bg: bgGrassland,
      summary: "助けた商人たちが、草原で小さな市を開いた。",
      lines: () => [
        L("", "ニディア草原の街道沿いに、商人たちの屋台が並んでいた。"),
        L("レイ", "すごい、助けた商人さんたちが市を開いてる！　あの人、ほら、向こうで手を振ってるよ"),
        L("チュリア", "マスターのおかげで街道が安全になったのよ。お礼に何かくれるみたいね"),
        C("レイ", "何をもらう？　甘いものと、カードの子のおやつ、どっちがいい？", ["甘いもの", "カードのおやつ"],
          [[L("レイ", "やった！　ぼくも一口もらっていい？")],
           [L("チュリア", "ふふ、マスターは本当にカードの子が好きねぇ")]]),
        L("", "草原の風に、商人たちの笑い声が混じっていた。"),
      ] },
  ] },
  { id: "gloria", name: "グロリア山", x: 56, y: 67, eps: [5], subs: [] },
  { id: "gari", name: "ガリ雪原", x: 13, y: 37, eps: [6], subs: [] },
  { id: "rugaria-mt", name: "ルーガリア山地", x: 76, y: 25, eps: [7], subs: [] },
  { id: "rugaria", name: "ルーガリア王国", x: 27, y: 23, eps: [8], subs: [
    { id: "rugaria-market", title: "王都の市場", req: 8, bg: bgIceCapital,
      summary: "騒ぎの合間の、氷の王都の市場めぐり。",
      lines: () => [
        L("", "ルーガリア王国の市場は、氷細工と温かい飲み物の屋台で賑わっていた。"),
        L("ルミ", "レイ、あれ見て！　氷でできたカードの子だよ！　キラキラしてる！"),
        L("レイ", "本当だ。……街の人たち、笑ってる。守れてよかったなあ"),
        L("チュリア", "マスター、あの屋台の温かいミルク、レイに買ってあげたら？"),
        C("レイ", "え、いいの？　じゃあ、みんなの分も……", ["みんなの分買う", "レイの分だけ"],
          [[L("ルミ", "やったー！　あの人、太っ腹だね！")],
           [L("レイ", "ありがとう。……半分こしようね、ルミ")]]),
        L("", "氷の王都に、ほんの少しだけ穏やかな時間が流れた。"),
      ] },
  ] },
  { id: "castle", name: "ルーガリア城", x: 81, y: 44, eps: [9, 10], subs: [] },
  { id: "ice-cave", name: "氷の洞窟", x: 52, y: 41, eps: [11], subs: [] },
  { id: "port", name: "港町ミナト", x: 82, y: 67, eps: [12], subs: [
    { id: "port-lighthouse", title: "港の灯台", req: 12, bg: bgPort,
      summary: "夕景の港で、灯台守と海を眺めた。",
      lines: () => [
        L("", "港町ミナトの灯台は、夕日に染まる海を静かに見守っていた。"),
        L("レイ", "灯台守のおじいさんが言ってたよ。海の影がいた夜も、灯りだけは消さなかったって"),
        L("ルミ", "船の明かりをカードの光と間違えてたんだよね、海の子。もう大丈夫かな"),
        L("チュリア", "ええ。マスターが鎮めてくれたもの。……ねえ、夕日が綺麗よ"),
        C("レイ", "ねえ、灯台のてっぺんまで登ってみる？", ["登る", "ここで見る"],
          [[L("ルミ", "わあ、海が全部見える！　すごいすごい！")],
           [L("レイ", "うん、ここからでも十分綺麗だね")]]),
        L("", "灯台の明かりが、帰る船をそっと迎えていた。"),
      ] },
  ] },
  { id: "volcano", name: "火山地帯", x: 29, y: 59, eps: [13], subs: [
    { id: "volcano-onsen", title: "火山の足湯", req: 13, bg: bgVolcano,
      summary: "火山の麓の村で、足湯に浸かって一休み。",
      lines: () => [
        L("", "火山地帯の麓の村に、湯気の立つ足湯があった。"),
        L("レイ", "村の温泉、少し澄んできたって。よかった……あ、足湯だ！"),
        L("チュリア", "アタシは熱いのが苦手なのよ。マスターとレイで入ってらっしゃい"),
        C("レイ", "ねえ、入るよね？", ["入る", "チュリアと見てる"],
          [[L("レイ", "あったか〜い。空島は寒いってチュリアさんが言ってたし、今のうちに温まっとこう")],
           [L("チュリア", "ふふ、優しいのねマスター。……でも、足くらい浸けてもいいのよ？")]]),
        L("レイ", "よし、温まった！　空島、行こう！"),
      ] },
  ] },
  { id: "sky", name: "空島スカイア", x: 78, y: 8, eps: [14], subs: [] },
  // nda-story-hadi-v1 新スポット。砂漠は火山地帯（x29,y59）の左側。
  // 王国は白いドーム、砂漠はオアシス、洞窟は砂丘の入口、
  // ピラミッドは砂漠の北西。既存スポットと重ならない位置。
  { id: "hadi-kingdom", name: "ハディ王国", x: 18, y: 32, eps: [15], subs: [
    { id: "hadi-oasis", title: "王宮のオアシス", req: 15, bg: bgHadiKingdom,
      summary: "アミーナと王宮前のオアシスを眺めた。",
      lines: () => [
        L("", "ハディ王国の王宮前。オアシスの水面に、白いドームと金の尖塔が映っていた。"),
        L("アミーナ", "このオアシスは、国の宝物です。子どもの頃、ここでカードの子たちと遊んでいました"),
        L("レイ", "綺麗な場所だね。守れてよかった"),
        L("チュリア", "ふふ、水の匂いが澄んでるわ。マスターも少し休んでいきましょ"),
        C("アミーナ", "オアシスの水、飲んでみますか？　冷たくておいしいですよ", ["飲む", "眺めてる"],
          [[L("レイ", "わあ、冷たい！　砂漠の水って、こんなにおいしいんだ")],
           [L("アミーナ", "ふふ、眺めているだけでも癒やされますよね")]]),
        L("", "椰子の葉が風に揺れ、オアシスに穏やかな時間が流れた。"),
      ] },
  ] },
  { id: "hadi-desert", name: "ハディ砂漠", x: 26, y: 44, eps: [16], subs: [
    { id: "hadi-stars", title: "砂漠の星空", req: 16, bg: bgHadiDesert,
      summary: "砂丘の上で、アミーナと星空を眺めた。",
      lines: () => [
        L("", "夕方のハディ砂漠。砂丘の影が長く伸び、空の端に一番星が光っていた。"),
        L("アミーナ", "砂漠の夜は、星がとても近く見えるんです。旅の人たちは、星を目印に道を探します"),
        L("レイ", "すごい……。空島の星とも、また違う綺麗さだね"),
        L("ルミ", "レイ、あの星、カードの光みたいだよ"),
        C("アミーナ", "もう少し、ここで星を眺めていきますか？", ["眺める", "王国へ戻る"],
          [[L("チュリア", "ふふ、いい時間ね。マスターのそばは落ち着くわ")],
           [L("アミーナ", "はい、夜の砂漠は冷えます。王国へ戻りましょう")]]),
        L("", "砂丘の上に、静かな星明かりが降り注いでいた。"),
      ] },
  ] },
  { id: "quicksand-cave", name: "流砂の洞窟", x: 8, y: 55, eps: [17], subs: [] },
  // nda-story-hadi-oasis-v1 隊商宿は洞窟とピラミッドの間、砂漠の西側
  { id: "caravan-oasis", name: "隊商宿のオアシス", x: 6, y: 40, eps: [18], subs: [] },
  { id: "pyramid", name: "ピラミッド", x: 8, y: 21, eps: [19], subs: [
    { id: "pyramid-morning", title: "ピラミッドの朝", req: 19, bg: bgPyramid,
      summary: "朝日に輝くピラミッドと石像を眺めた。",
      lines: () => [
        L("", "朝のピラミッド。頂点が金色に輝き、石像が静かに砂漠を見守っていた。"),
        L("アミーナ", "封印が戻ってから、石像の模様が朝日に光るようになりました。母も、朝の散歩に付き合ってくれるんです"),
        L("レイ", "広場の石像も、こんなふうに光るのかな"),
        L("チュリア", "……さあね。でも、綺麗なものは綺麗でいいじゃない"),
        C("レイ", "ねえ、石像の前で記念にカードを並べてみる？", ["並べる", "眺めてる"],
          [[L("ルミ", "わあ、みんな嬉しそうだよ、レイ！")],
           [L("アミーナ", "ふふ、静かに眺めるのも、いい時間ですね")]]),
        L("", "砂漠の朝日が、ピラミッドと石像を金色に染めていた。"),
      ] },
  ] },
  // nda-story-grandprix-v1 アリーナ王国の大会スポット（第20〜24話）。
  // 広場スポット（x20,y92）の東隣に置き、道はピラミッドから戻る形。
  { id: "arena-grandprix", name: "アリーナ王国・アリーナ", x: 36, y: 93, eps: [20, 21, 22, 23, 24], subs: [
    { id: "grandprix-eve", title: "大会前夜の城下町", req: 20, bg: bgKingdom,
      summary: "大会前夜、城下町の屋台をみんなで回った。",
      lines: () => [
        L("", "大会前夜のアリーナ王国。城下町の屋台には、各地のマスターとカードの子たちが集まっていた。"),
        L("レイ", "屋台がすごいね！　あっちではカードの子が輪投げをしてるよ"),
        L("アミーナ", "砂漠にはない賑わいです。母にも、この景色を見せてあげたいですね"),
        L("チュリア", "マスター、明日の予選の前に、少しだけ羽を伸ばしましょ"),
        C("レイ", "ねえ、何を食べる？　甘いものと、温かいスープ、どっちがいい？", ["甘いもの", "温かいスープ"],
          [[L("ルミ", "甘い匂いだね、レイ！　あたしも一口ほしいな")],
           [L("アミーナ", "温かいスープ、体に染みますね。明日も頑張れそうです")]]),
        L("", "城下町の明かりが、大会前夜の空を温かく照らしていた。"),
      ] },
  ] },
];

// ボス話は3ウェーブ、それ以外は2ウェーブ（未來指示）
// ボス話は第10・14・19話（第14話は増設後も3ウェーブ維持）
// nda-story-hadi-oasis-v1 ピラミッドは第19話へ繰り下げ、最終ウェーブは女王ハディオパトラ戦
// nda-story-grandprix-v1 第24話はボス戦だが話指定で1ウェーブ。
// 第20〜24話は全て1ウェーブ（計5回）。
const isBossEp = (ep: Episode) => ep.n === 10 || ep.n === 14 || ep.n === 19 || ep.n === 24;
const wavesOf = (ep: Episode) => (ep.noBattle ? 0 : ep.waves ?? (isBossEp(ep) ? 3 : 2));
// ウェーブ間の中会話（通常話1回・ボス話2回）
const MID_LINES: Record<number, ((p: string) => Line[])[]> = {
  2: [(p) => [L("レイ", "まだまだ！　ぼくのデッキはここからが本番だよ！"), L("チュリア", "あら、元気ねぇ。マスター、油断しないで"), L("レイ", "いくよ、タートルキング、お祭り男、ウルトラバード！　ぼくの本気の3枚だ！")]], // nda-ep2-wave2-v1 nda-ep1-ep2-rewrite-v1
  3: [(p) => [L("チュリア", "霧が濃くなってきたわね。マスター、カードの子たちの様子は？"), L("レイ", "大丈夫、まだ戦える"), L("", "祠の奥から、地響きのような唸り声が聞こえた。")]],
  4: [(p) => [L("", "商人たちは荷馬車の陰で震えている。まだ影が近づいてくる。"), L("チュリア", "マスター、右からも来てるわ！"), L("レイ", "任せて。ここは通さない！")]],
  5: [(p) => [L("レイ", "岩場は足場が悪いね……"), L("チュリア", "ぼうぎょの高い子を前に出すと安定するわよ"), L("", "山の上から、さらに影が駆け下りてきた。")]],
  6: [(p) => [L("レイ", "吹雪で視界が悪い……！"), L("チュリア", "カードの子たちは匂いで敵を感じてるわ。信じてあげて"), L("", "雪煙を割って、新たな影が躍り出た。")]],
  7: [(p) => [L("レイ", "氷の上は滑るね……。カードのみんなも気をつけて"), L("チュリア", "アイス属性の子が活躍しそうね"), L("", "氷の割れる音とともに、新たな影が現れた。")]],
  8: [(p) => [L("レイ", "街のモンスターも、カードに戻してあげないと"), L("チュリア", "ええ。でも、城に近づくほど数が増えてるわ"), L("", "広場の噴水の向こうから、新たな群れが現れた。")]],
  9: [(p) => [L("レイ", "霧が濃い……。ガチャの間に近づいてる証拠だね"), L("ルミ", "レイ、怖くない？　あたしはちょっと怖いよ"), L("チュリア", "……ねえマスター。もし、ガチャを止められなかったら、どうする？"), L("レイ", "あの人は止めるまでやるって顔してる。ぼくも同じだよ、ルミ"), L("チュリア", "……ふふ。そうね。二人らしいわ")]],
  10: [
    (p) => [L("レイ", "倒しても、また生まれてくる……！"), L("チュリア", "大丈夫、ガチャのオーラが少し弱まってるわ。このまま押し切って！"), L("", "ガチャマシンが唸り、新たな群れを吐き出した。")],
    (p) => [L("", "ガチャマシンのオーラが、ひび割れるように揺らいだ。"), L("チュリア", "今よ、マスター！　最後の力を振り絞って！"), L("レイ", "うん！　これで終わりだ！")],
  ],
  11: [(p) => [L("", "氷の結晶が共鳴するように震え、洞窟の奥で紫色の光が強くなった。"), L("チュリア", "欠片が近づいてるわ。マスター、足元に気をつけて"), L("レイ", "うん。あと一息だ、行こう！")]],
  12: [(p) => [L("カイル", "港の避難は終わった。海の方は任せたぞ！"), L("メリア", "船はあたしたちが守るから、思いっきり戦って！"), L("レイ", "ありがとう、二人とも。ここで終わらせよう！")]],
  13: [(p) => [L("", "溶岩の川がうねり、火の粉が渦を巻いて舞い上がった。"), L("チュリア", "熱いわね……。でも欠片の匂いは、もうすぐそこよ"), L("レイ", "みんな、最後まで頼んだよ！")]],
  14: [
    (p) => [L("カイル", "援護する。足場は俺に任せろ！"), L("メリア", "雲の上でもあたしは平気だよ！　頑張って！"), L("レイ", "うん。欠片の力も、弱まってきたはずだ")],
    (p) => [L("", "神殿の塔が震え、紫色の渦が最後の力を振り絞るように膨らんだ。"), L("チュリア", "マスター、今よ！　あの子をカードに戻してあげて！"), L("レイ", "これで、本当に最後だ！")],
  ],
  16: [(p) => [L("アミーナ", "砂丘の向こうからも来ています。オアシスを守ってください"), L("レイ", "任せて、アミーナ。ここは通さないよ！"), L("", "砂煙を割って、新たな影が躍り出た。")]],
  17: [(p) => [L("", "流砂の滝がうねり、石扉の模様がかすかに光った。"), L("チュリア", "封印が近づいてるわ。マスター、足元に気をつけて"), L("アミーナ", "あと少しです。お願いします")]],
  18: [(p) => [L("アミーナ", "荷物の子たちが、まだ暴れています。商人さんたちを守ってください"), L("レイ", "任せて、アミーナ。泉も宿も通さないよ！"), L("", "テントの陰から、新たな影が躍り出た。")]],
  19: [
    (p) => [L("", "回廊の奥で、子守歌が少しずつ大きくなった。壁画の女王の目が、紫色に光った気がした。"), L("アミーナ", "お母さん、聞こえますか。わたしです、アミーナです"), L("レイ", "返事がない……。呪いのカードが、女王様の声を塞いでるんだ"), L("チュリア", "最奥はもうすぐよ。マスター、カードの子たちを信じて")],
    (p) => [L("", "最奥の間。封印の石扉の前に、蛇の冠をかぶった女王が立っていた。手には黒いカード、瞳は紫色に光っている。", "queen-boss"), L("ハディオパトラ", "アミーナ……。ここにいれば永遠に安全よ。誰にも渡さない、砂漠にも、旅にも", "queen-boss"), L("アミーナ", "お母さん、違うよ。わたしは閉じ込められたくない。帰ってくる場所があるから、旅ができるんだよ"), L("チュリア", "マスター、狙うのは女王様じゃないわ。呪いのカードの力を、カードの子たちで押し切って！"), L("レイ", "うん。女王様を助けるために、戦うよ！")],
  ],
};

// ---- 深堀り会話（nda-story-deep-v7） ----
// 前会話は最後の2行の手前、後会話は最後の1行の手前に差し込む。
// 邪霊化の進行とカイルの調査を各地で積み重ね、チュリアの
// 違和感は「匂い」「懐かしい」「知ってるはずのないことを知ってる」
// 程度に留める（黒幕・目的は明かさない）。
const DEEP_PRE: Record<number, (p: string) => Line[]> = {
  2: (p) => [], // nda-ep1-ep2-rewrite-v1 深堀りは第2話本文へ統合
  3: (p) => [
    L("レイ", "破れたカードの欠片、まだ新しい。最近ここで何かあったんだ"),
    L("チュリア", "カードが壊れるなんて、普通はありえないのよ。誰かが、無理に引き剥がしたみたい"),
    L("レイ", "引き剥がす……？　モンスターをカードから無理やり出すってことか"),
    L("チュリア", "……さあね。アタシの勘よ。マスター、欠片は踏まないであげてね"),
  ],
  4: (p) => [
    L("レイ", "商人たちの荷物、カードの箱が山積みだよ。あれも狙われてるのか"),
    L("チュリア", "カードの匂いに惹かれてるのね。暴れてる子たちは、帰る場所を探してるだけなのに"),
    L("レイ", "帰る場所……。じゃあ、カードに戻してあげるのが一番の助けになる"),
    L("チュリア", "その通りよ、レイ。マスターも分かってきたじゃない♡"),
  ],
  5: (p) => [
    L("レイ", "山小屋の貼り紙、見たか？　『モンスターを見たら近づくな』だって"),
    L("チュリア", "山の人たちも困ってるのね。昔はカードの子と一緒に荷物を運んでたのに"),
    L("レイ", "昔は、モンスターと人が一緒に暮らしてたのか"),
    L("チュリア", "ええ、ずーっと前はね。……ふふ、アタシが知ってるのは、その頃の話よ"),
  ],
  6: (p) => [
    L("レイ", "雪の上に、誰かの足跡が続いてる。カイルたちじゃないか？"),
    L("チュリア", "ううん、カイルの匂いじゃないわ。もっと古い、知らない匂い"),
    L("レイ", "古い足跡が、ルーガリアの方へ真っ直ぐ続いてる……"),
    L("チュリア", "……気にしすぎよ、レイ。ほら、吹雪が強くなってきたわ"),
  ],
  7: (p) => [
    L("レイ", "凍った湖の下に、カードが何枚も沈んでる……"),
    L("チュリア", "逃げてきた人たちが、落としていったのかしらね"),
    L("レイ", "中の子たちは、ずっと冷たい水の中で眠ってるのか。……終わらせよう、この騒ぎを"),
    L("チュリア", "ええ、レイ。その気持ち、マスターも同じ顔してるわ。アタシは好きよ"),
  ],
  8: (p) => [
    L("レイ", "街の掲示板に、カイルの名前がある。『ネームドマスター・カイル、調査中』だって"),
    L("チュリア", "あら、人気者ねぇ。あの子、昔から真面目一筋なのよ"),
    L("レイ", "チュリアさんはカイルと昔から知り合いなのか？"),
    L("チュリア", "ふふ、どうだったかしら。……ほらレイ、マスター、城の方が騒がしいわ"),
  ],
  9: (p) => [
    L("レイ", "壁の肖像画、歴代の王様か。……一番奥の絵だけ、布が掛けられてる"),
    L("チュリア", "触っちゃダメよ、レイ。城の人にも、触れたくない思い出があるの"),
    L("レイ", "チュリアさんは、この城に来たことがあるみたいだね"),
    L("チュリア", "……さあね。アタシはカードの妖精よ。カードのある所なら、どこへでも行くの"),
  ],
  10: (p) => [
    L("レイ", "ガチャマシン、こんなに大きかったのか。王都のガチャとは全然違う"),
    L("チュリア", "ルーガリアのガチャは、氷山の力を借りて動いてるの。だから、邪気に染まると手がつけられないのよ"),
    L("レイ", "止める方法は、モンスターをカードに戻し続けて力を弱めること。それでいいんだね"),
    L("チュリア", "ええ。マスターとレイのカードの子たちなら、きっとできるわ。アタシが保証する♡"),
  ],
  11: (p) => [
    L("レイ", "カイルの手紙、もう一度読むよ。『欠片は四つ。氷・海・火・空に散った』か"),
    L("チュリア", "四つの欠片が揃うと、またガチャが目覚めるかもしれないの。だから全部、鎮めなきゃ"),
    L("レイ", "氷の洞窟が最初の一つ目だね。……チュリアさん、欠片の数は、どうして分かったんだ？"),
    L("チュリア", "匂いよ、匂い。アタシの鼻は正確なの♡　ほら、奥が光ってるわ"),
  ],
  12: (p) => [
    L("レイ", "港の人たちが言ってた。海の影は、夜になると船の明かりに集まってくるって"),
    L("チュリア", "欠片の力に惹かれて、帰る場所を探してるのね。明かりを、カードの光と間違えてるの"),
    L("カイル", "……なるほどな。チュリアはよく見ている。ルミも、レイをよく見てるな"),
    L("チュリア", "あら、カイルに褒められるなんて。明日は雪かしらねぇ"),
  ],
  13: (p) => [
    L("レイ", "火山の麓の村、みんな避難してた。温泉も真っ黒に濁ってるって"),
    L("チュリア", "欠片の邪気が、地下の水脈まで染めてるのね。早く鎮めないと、村に戻れないわ"),
    L("レイ", "うん。でもチュリアさん、さっきから少し元気がないな。大丈夫か"),
    L("チュリア", "……平気よ。熱いのが苦手なだけ。マスターこそ、無理しないでね"),
  ],
  15: (p) => [
    L("レイ", "カイルの手紙にも書いてあったよ。ハディ王国の騒ぎは、欠片の騒ぎと似てるって"),
    L("チュリア", "カイルの調査は相変わらず正確ね。……でも、匂いは少し違うのよねぇ"),
  ],
  16: (p) => [
    L("アミーナ", "砂漠の子たちは、普段は商人たちの荷物を運んでくれる優しい子たちなんです"),
    L("レイ", "帰る場所を探して暴れてるだけなんだね。カードに戻してあげよう"),
  ],
  17: (p) => [
    L("レイ", "石扉の模様、祠の台座の文字と並びが似てる気がする"),
    L("チュリア", "……レイはよく見てるわねぇ。マスターも、見覚えがある顔してるわ"),
  ],
  18: (p) => [
    L("レイ", "商人さんたちが言ってたよ。女王様は、隊商宿の子たちにもいつも優しかったって"),
    L("アミーナ", "母は、国のみんなの母みたいな人なんです。だからこそ、わたしを失うのが怖かったんだと思います"),
    L("チュリア", "強い愛情ほど、邪気には甘い匂いなのよ。……マスターも、気をつけてね"),
  ],
  20: (p) => [
    L("レイ", "大会の優勝者には、破れたカードの調査が任されるんだって。カイルさんも狙ってるのかな"),
    L("チュリア", "破れたカードの匂い、優勝杯の方からするわ。……マスター、勝ち進みましょ"),
  ],
  21: (p) => [
    L("アミーナ", "母は、わたしが旅をすることを認めてくれました。だから今日は、怖くありません"),
    L("レイ", "アミーナの目、砂漠の時より強くなってるね"),
  ],
  22: (p) => [
    L("レイ", "ぼくのデッキ、旅の間に何度も組み直したんだ。今日が集大成だよ"),
    L("ルミ", "レイのカードたち、みんないい匂いだよ。あたしが保証するね"),
  ],
  23: (p) => [
    L("カイル", "破れたカードの模様は、広場の石像や各地の祠と同じ並びだ。偶然とは思えん"),
    L("チュリア", "……カイルはよく調べるわねぇ。マスター、決勝に集中して"),
  ],
  24: (p) => [
    L("カイル", "影の中心は破れたカードだ。カードそのものを壊すな。邪気だけを鎮めろ"),
    L("チュリア", "ええ。あの子は、帰る場所を失って暴れてるだけよ"),
  ],
  19: (p) => [
    L("アミーナ", "ピラミッドは、昔カードの神様を祀っていた場所だと言われています"),
    L("レイ", "カードの神様……。森の祠の言い伝えと同じだ"),
    L("チュリア", "言い伝えは、どこでも似た形で残るものよ。……ふふ"),
  ],
  14: (p) => [
    L("レイ", "神殿の柱に、広場の石像と同じ模様が刻まれてる。……やっぱり繋がってるのか"),
    L("チュリア", "……レイはよく見てるわねぇ。マスター、最初の広場のこと、覚えてる？"),
    L("レイ", "あの人が最初に見た景色だもんね。忘れるわけないよ"),
    L("チュリア", "ふふ。……ねえマスター、この旅が終わったら、アタシに何を聞きたい？"),
    L("レイ", "ぼくなら、チュリアさんが何者なのか、かな。あの人も、きっと同じだよ"),
    L("チュリア", "……いつかね。ほら、霧が濃くなってきたわ。集中して、マスター"),
  ],
};
const DEEP_POST: Record<number, (p: string) => Line[]> = {
  2: (p) => [], // nda-ep1-ep2-rewrite-v1 深堀りは第2話本文へ統合
  3: (p) => [
    L("レイ", "祠の石像、やっぱり広場の石像と似てる。同じ人が作ったのかな"),
    L("チュリア", "昔の人は、カードの神様を祀ってたのよ。……なんてね、言い伝えよ"),
    L("レイ", "カードの神様か。……なんだか、胸がざわつくな"),
    L("チュリア", "気のせいよ、レイ。……マスターは、どう思う？　ほら、草原の風が呼んでるわ"),
  ],
  4: (p) => [
    L("レイ", "商人さんたちが、干し肉をくれた。ありがたいな"),
    L("チュリア", "レイは人に好かれるのねぇ。マスターの匂いも、カードの子たちに伝わってるのよ"),
    L("レイ", "匂いの話、チュリアさんはよくするな"),
    L("チュリア", "妖精は匂いで世界を見るの。マスターの匂いは、特別なのよ♡"),
  ],
  5: (p) => [
    L("レイ", "山小屋の人が、温かいスープをくれた。生き返る……"),
    L("チュリア", "よかったわね。人の温かさは、カードの子たちにも伝わるのよ"),
    L("レイ", "次は雪原か。寒さ対策、しっかりしないとな"),
    L("チュリア", "アタシがくっついて温めてあげる♡　……冗談よ、レイ。マスターは特別よ"),
  ],
  6: (p) => [
    L("レイ", "さっきの古い足跡、吹雪で消えちゃったな"),
    L("チュリア", "……ええ。消えて、よかったのかもしれないわね"),
    L("レイ", "ん？　何か言ったか、チュリア"),
    L("チュリア", "何も。ほらレイ、マスター、ルーガリアの山が見えてきたわよ"),
  ],
  7: (p) => [
    L("レイ", "王国の街明かりが見える。でも、半分くらい消えてる"),
    L("チュリア", "みんな息を潜めて暮らしてるのね。早く終わらせてあげましょ"),
    L("レイ", "うん。カイルも、きっとこの国のどこかにいるはずだ"),
    L("チュリア", "ええ。あの子の匂いも、近づいてるわ"),
  ],
  8: (p) => [
    L("カイル", "城の中は霧が濃い。無理だと思ったら、すぐ引け。命あってのマスターだ"),
    L("レイ", "ありがとう、カイルさん。でも、引くつもりはないよ"),
    L("メリア", "カイルは心配性なんだよ。でも、あたしは信じてるからね！"),
    L("チュリア", "ふふ、いい子たちね。マスター、行きましょ"),
  ],
  9: (p) => [
    L("レイ", "大広間の扉の向こう、すごい圧だ……"),
    L("チュリア", "レイの手、震えてるわ。……ほら、ルミもいるし、アタシの手も握って"),
    L("レイ", "……ありがとう。少し落ち着いた"),
    L("チュリア", "いつでも頼ってね、レイ。マスターもね♡"),
  ],
  10: (p) => [
    L("レイ", "街の人たちが、城の前に集まってる。みんな笑ってるよ"),
    L("チュリア", "マスターとレイ、ルミのおかげよ。……ねえ、少しだけ休みましょ。アタシも疲れちゃった"),
    L("レイ", "チュリアさんが疲れるなんて、珍しいな"),
    L("チュリア", "ふふ、妖精だって疲れるのよ。……マスターのそばが、一番落ち着くわ"),
  ],
  11: (p) => [
    L("レイ", "欠片、四つのうち一つ目を鎮めた。残りは海・火・空か"),
    L("チュリア", "ええ。カイルの調査通りね。あの子、よく調べたわ"),
    L("レイ", "チュリアさんの匂いと、カイルの調査。両方あれば、きっと全部見つかる"),
    L("チュリア", "ふふ、マスターは頼もしいわね。レイも、よく頑張ってるわ。さあ、港へ急ぎましょ"),
  ],
  12: (p) => [
    L("カイル", "火山の欠片は、熱で近づくのも大変だと聞く。水のカードを用意しておけ"),
    L("レイ", "分かった。ありがとう、カイルさん"),
    L("メリア", "あたしたちは空島の方を調べてくるね！　最後の欠片の手がかり、見つけてくる！"),
    L("チュリア", "気をつけてね、メリア。……ふふ、いいチームになってきたわね、マスター"),
  ],
  13: (p) => [
    L("レイ", "村の温泉、少し澄んできたって。よかった"),
    L("チュリア", "マスターが鎮めてくれたおかげよ。……ねえ、空島は寒いわよ。覚悟してね"),
    L("レイ", "火山の次は空の上か。あの人とチュリアさん、ルミと一緒なら、どこへでも行ける気がする"),
    L("チュリア", "……ふふ。そういうところよ、レイ。マスターの特別な匂いもね"),
  ],
  15: (p) => [
    L("アミーナ", "王国のみんなも、あなたたちが来てくれて安心しています"),
    L("レイ", "ぼくたちも、アミーナが案内してくれるなら心強いよ"),
  ],
  16: (p) => [
    L("アミーナ", "商人さんたちが、干し果物をくれました。砂漠の恵みです"),
    L("レイ", "甘い！　ありがとう。洞窟の前に、力をつけよう"),
    L("", "商人の一人が、女王様が夜に砂漠を歩いていたと囁いた。アミーナは、聞こえないふりをした。"),
  ],
  17: (p) => [
    L("レイ", "石扉の向こう、隊商宿の明かりが見える"),
    L("アミーナ", "あそこで休んでから、ピラミッドへ向かいます。……商人さんたちに、聞きたいこともあります"),
  ],
  18: (p) => [
    L("アミーナ", "宿のおばあさんが、母の子守歌を教えてくれました。わたしも、歌えるようになりたいです"),
    L("レイ", "女王様を助けたら、一緒に歌おうね、アミーナ"),
  ],
  20: (p) => [
    L("アミーナ", "城下町の屋台、すごい賑わいでした。母へのお土産も買いましたよ"),
    L("レイ", "明日は二回戦だね。ぼくも勝ち残れるよう頑張るよ"),
  ],
  21: (p) => [
    L("アミーナ", "負けたのに、こんなに清々しいのは初めてです。旅をしてよかった"),
    L("チュリア", "ふふ、アミーナは強くなったわね。マスターもね"),
  ],
  22: (p) => [
    L("レイ", "決勝は観客席の一番前で応援するよ。ルミも一緒にね"),
    L("ルミ", "任せて！　応援の声、誰にも負けないよ"),
  ],
  23: (p) => [
    L("レイ", "優勝だ、優勝！　ねえ、優勝杯を持ってみせて！"),
    L("アミーナ", "おめでとうございます。砂漠の子たちも喜んでいますよ"),
  ],
  24: (p) => [
    L("カイル", "地下記録庫の鍵は、王宮から借りてきた。準備ができたら声をかけろ"),
    L("レイ", "新しい旅の始まりだね。ぼくもルミも、ついていくよ"),
  ],
  19: (p) => [
    L("アミーナ", "カイルさんにも、封印が戻ったと手紙を書きます。母のことも、ちゃんと書きます"),
    L("レイ", "うん。各地の騒ぎも、これでまた一つ収まったね"),
  ],
  14: (p) => [
    L("カイル", "欠片は全部鎮まった。各地の報告も、これで終わりにできる"),
    L("レイ", "カイルさん、メリア、本当にありがとう"),
    L("メリア", "また一緒に冒険しようね！　約束だよ！"),
    L("チュリア", "ええ、約束よ。……マスター、帰りましょ。アリーナ王国へ"),
  ],
};
const MID_EXTRA: Record<number, string> = {
  2: "鳥の声が、少しだけ戻ってきた気がする",
  3: "破れたカードの欠片が、霧の中でかすかに光った",
  4: "商人たちの声援が、風に乗って届いた",
  5: "山小屋の明かりが、遠くで小さく揺れている",
  6: "吹雪の向こうに、ルーガリアの山影が見えた",
  7: "凍った湖のカードたちが、静かに眠っている",
  8: "家の窓から、子供たちが手を振っている",
  9: "布の掛かった肖像画が、霧の中で揺れた気がした",
  10: "ガチャマシンの唸りが、少しだけ弱くなった",
  11: "氷の結晶に、自分の姿が映って揺れた",
  12: "灯台の明かりが、港をぐるりと照らした",
  13: "火の粉の中に、紫色の光が混じっている",
  14: "雲海の向こうに、アリーナ王国の方角が見えた",
  16: "オアシスの水面が、砂煙の中で揺れている",
  17: "流砂の滝の音が、洞窟に響いている",
  18: "泉の水面に、ピラミッドの頂点が映っている",
  19: "子守歌が、石扉の奥から聞こえる",
};
// 旅の記録（選択マップ詳細・タイトル画面の伏線メモ）
const EP_NOTES: Record<number, string> = {
  1: "石像の台座の古い文字。どこかで見た気がする。",
  2: "広場での戦いを見ていた少年レイが同行。騒ぎの中心はルーガリア。",
  3: "破れたカードと、広場の石像に似た祠。カードの神様の言い伝え。",
  4: "暴れる子たちは、帰る場所を探している。",
  5: "昔は人とカードの子が一緒に暮らしていたという。",
  6: "雪原に残る、古くて知らない匂いの足跡。",
  7: "凍った湖に沈むカードたち。騒ぎを終わらせる決意。",
  8: "カイルの調査と、チュリアの昔の記憶。城へ急ぐ。",
  9: "布の掛かった肖像画。チュリアは城を知っている？",
  10: "邪霊化ガチャとの決戦。騒ぎの元を止める。",
  11: "欠片は四つ。氷・海・火・空に散った。",
  12: "海の影は、船の明かりをカードの光と間違えている。",
  13: "チュリアは熱いのが苦手。空島の懐かしい匂い。",
  14: "神殿の模様と広場の石像。チュリアへの質問は、いつか。",
  15: "ハディ王国の王女アミーナと出会い、ピラミッドの封印の依頼を受ける。",
  16: "オアシスの水が減り、砂漠の子たちが凶暴になっている。",
  17: "流砂の洞窟の模様は、祠や神殿と同じ並び。",
  18: "女王ハディオパトラは呪いのカードに魅入られ、ピラミッドへ向かった。",
  19: "呪いが解け、女王とアミーナは和解した。封印も戻った。",
  20: "アリーナバトルグランプリ開幕。優勝者には破れたカードの調査が任される。",
  21: "アミーナとの二回戦。観客席のカードが一瞬震えた。",
  22: "レイとの準決勝。名前が呼ばれるたび、破れたカードが光る。",
  23: "カイルとの決勝に勝ち優勝。優勝杯の破れたカードが紫色に光った。",
  24: "優勝杯の影を鎮めた。次は王都のガチャの地下記録庫へ。",
};
const EP_HINTS: Record<number, string> = {
  2: "ヒント：HPはウェーブ間で引き継がれるよ。回復わざを温存してね",
  3: "ヒント：ぼうぎょの高いカードを前に出すと安定するよ",
  4: "ヒント：全体わざで群れをまとめて削ると楽だよ",
  5: "ヒント：すばやさの高いカードで先手を取ろう",
  6: "ヒント：アイスに強い属性のわざを用意しよう",
  7: "ヒント：最終ウェーブに強いわざを残しておこう",
  8: "ヒント：SPカードは2ターン目のSPチャンスで使えるよ",
  9: "ヒント：状態異常で敵の動きを止めると安全だよ",
  10: "ヒント：ボス戦は3ウェーブ。回復とSPカードの使い所が鍵だよ",
  11: "ヒント：カードLvを上げてから挑むのも手だよ",
  12: "ヒント：ウォータに強いリーフ属性がおすすめだよ",
  13: "ヒント：ヒートに強いウォータ属性がおすすめだよ",
  14: "ヒント：最後の決戦。デッキを整えて、回復を温存しよう",
  16: "ヒント：砂漠の敵はグラウンド属性が多いよ。リーフやウォータがおすすめ",
  17: "ヒント：HPはウェーブ間で引き継がれるよ。回復わざを温存してね",
  18: "ヒント：HPはウェーブ間で引き継がれるよ。回復わざを温存してね",
  19: "ヒント：ボス戦は3ウェーブ。回復とアイテムの使い所が鍵だよ",
  20: "ヒント：大会は1試合勝負だよ。最初から強いわざで攻めよう",
  21: "ヒント：アミーナの砂漠の子はグラウンド属性が多いよ",
  22: "ヒント：レイのデッキは全体わざに注意だよ。回復を温存しよう",
  23: "ヒント：決勝は1試合勝負だよ。SPカードの使い所が鍵だよ",
  24: "ヒント：真・決勝は1試合勝負だよ。回復とSPカードを惜しまず使おう",
};
const EP_EPITHETS: Record<number, string> = {
  2: "レイの自慢のデッキ", 3: "祠に巣食う邪気", 4: "街道を塞ぐ群れ",
  5: "山道の主", 6: "吹雪に潜む瞳", 7: "凍湖の番人",
  8: "王都をうろつく影", 9: "城内の霧の守り手",
  10: "邪霊化ガチャの眷属", 11: "氷の欠片の守り手",
  12: "港を襲う海の影", 13: "燃える欠片の炎",
  14: "最後の欠片を宿す者",
  16: "オアシスを襲う砂の群れ", 17: "石扉を守る者たち",
  18: "隊商宿を襲う荷物の群れ",
  19: "呪いのカードに魅入られた女王",
  20: "予選の旅のマスター", 21: "砂漠の王女アミーナ",
  22: "レイの本気のデッキ", 23: "調査を任されたマスター・カイル",
  24: "優勝杯の破れたカードの影",
};

// 主人公の選択肢（各話1回、ボス話は後会話にもう1回）。
// どちらでも短く分岐して進行は止まらない。
const EP_CHOICES: Record<number, Line> = {
  3: C("レイ", "ねえ、祠に近づいてみる？", ["近づく", "やめておく"], [[L("レイ", "うん、そっとね。……うわ、霧が濃いや")], [L("レイ", "そうだね、安全第一。チュリアさん、どう思う？"), L("チュリア", "賢い判断ね、坊や")]]),
  4: C("レイ", "商人さんたち、助けに行くよね？", ["もちろん", "様子を見る"], [[L("レイ", "だよね！　ぼくも行く！")], [L("レイ", "様子見……って、もう襲われてるよ！　行こう！")]]),
  5: C("チュリア", "マスター、山小屋で少し休む？", ["休む", "先を急ぐ"], [[L("レイ", "やった、温かいもの飲みたい！")], [L("レイ", "えー、ぼくは平気だけど……チュリアさんは？"), L("チュリア", "アタシは平気よ。行きましょ")]]),
  6: C("レイ", "寒いよ……。ぼくのスカーフ、半分貸そうか？", ["ありがとう", "大丈夫"], [[L("レイ", "へへ、どういたしまして！")], [L("レイ", "そっか。じゃあ、ぼくが風よけになるね！")]]),
  7: C("レイ", "凍った湖、渡ってみる？", ["渡る", "回り道する"], [[L("レイ", "滑らないように、そっとね……")], [L("レイ", "回り道かあ。でも安全だね")]]),
  8: C("レイ", "カイルさんと一緒に戦いたい？", ["戦いたい", "城を優先"], [[L("カイル", "気持ちは嬉しいが、城を頼む。街は俺が守る")], [L("レイ", "うん、城が先だね。カイルさん、街をお願い！")]]),
  9: C("チュリア", "マスター、怖くない？", ["怖くない", "少し怖い"], [[L("レイ", "すごいなあ……。ぼくも頑張る！")], [L("レイ", "ぼくも少し怖い。でも、一緒なら大丈夫だよ")]]),
  10: C("レイ", "ねえ、勝てるよね？", ["勝てる", "分からない"], [[L("レイ", "うん！　ぼくも信じてる！")], [L("レイ", "分からなくても、やるしかないよね。いこう！")]]),
  11: C("レイ", "洞窟、入る？", ["入る", "少し待つ"], [[L("レイ", "うん、足元気をつけてね")], [L("チュリア", "待っても匂いは消えないわ。行きましょ、マスター")]]),
  12: C("レイ", "船に乗るの、楽しみ？", ["楽しみ", "少し不安"], [[L("レイ", "ぼくも！　海の上ってどんな感じだろう")], [L("レイ", "大丈夫、ぼくが隣にいるよ。……たぶん酔わない、たぶん")]]),
  13: C("チュリア", "マスター、熱くない？", ["熱い", "平気"], [[L("レイ", "だよね！　水、水どこ！？")], [L("レイ", "すごいなあ。ぼくはもう汗だくだよ")]]),
  14: C("レイ", "最後の欠片、鎮められるよね？", ["鎮められる", "やってみる"], [[L("レイ", "うん！　ここまで来たんだもん！")], [L("レイ", "そうだね。やってみなきゃ分からない！")]]),
  15: C("アミーナ", "どうか、ハディ王国に力を貸していただけますか？", ["力を貸す", "話を聞く"], [[L("アミーナ", "ありがとうございます！　砂漠はわたしが案内します")], [L("アミーナ", "はい。砂漠のオアシスから、流砂の洞窟を通ってピラミッドへ向かいます"), L("レイ", "よし、行こう。ぼくたちに任せて、アミーナ")]]),
  16: C("アミーナ", "砂漠の暑さは大丈夫ですか？　水を飲んでいきますか？", ["水を飲む", "大丈夫"], [[L("レイ", "ぼくも飲む！　冷たくておいしいね")], [L("アミーナ", "無理はしないでくださいね。オアシスはもうすぐです")]]),
  17: C("レイ", "流砂の滝、近づいてみる？", ["近づく", "やめておく"], [[L("アミーナ", "足元に気をつけてください。砂に足を取られますよ")], [L("レイ", "そうだね、安全第一。石扉へ行こう")]]),
  18: C("アミーナ", "母を、助けられますか？　わたしは、母を失いたくないんです", ["助ける", "一緒に助ける"], [[L("アミーナ", "ありがとうございます。わたしも、母を信じています")], [L("レイ", "そうだね。一緒なら、きっと大丈夫だよ")]]),
  19: C("アミーナ", "封印を取り戻せると、信じていますか？", ["信じてる", "やってみる"], [[L("アミーナ", "ありがとうございます。わたしも信じています")], [L("レイ", "そうだね。やってみなきゃ分からない。行こう！")]]),
  20: C("レイ", "ねえ、大会に出るよね？　優勝、狙うよね？", ["狙う", "楽しむ"], [[L("レイ", "だよね！　ぼくも優勝狙うよ。決勝で会おう！")], [L("チュリア", "ふふ、楽しむのも大事よ。でもマスター、勝つ気はあるみたいね")]]),
  21: C("アミーナ", "手加減は、しないでくださいね？", ["しない", "本気でいく"], [[L("アミーナ", "ありがとうございます。それが、わたしへの敬意です")], [L("レイ", "二人とも本気だね。すごい試合になりそう！")]]),
  22: C("レイ", "ねえ、本気で来てくれるよね？", ["本気でいく", "もちろん"], [[L("レイ", "うん！　ぼくも本気だよ。いこう！")], [L("ルミ", "レイもあの人も、本気の匂いがするよ！")]]),
  23: C("カイル", "決勝だ。悔いのない戦いにしよう", ["うん", "勝つ"], [[L("カイル", "いい目だ。行くぞ")], [L("メリア", "カイルもあの人も、どっちも頑張って！")]]),
  24: C("レイ", "ねえ、影を鎮められるよね？　優勝したんだもん", ["鎮める", "やってみる"], [[L("レイ", "うん！　みんなで力を合わせよう！")], [L("カイル", "その意気だ。俺たちも援護する")]]),
};
const EP_CHOICES_POST: Record<number, Line> = {
  10: C("レイ", "ねえ、これで終わり……だよね？", ["終わりだよ", "まだ分からない"], [[L("レイ", "うん、街の人たちも笑ってるもんね")], [L("チュリア", "……ふふ。マスターは勘がいいわね")]]),
  14: C("レイ", "旅、楽しかった？", ["楽しかった", "大変だった"], [[L("レイ", "ぼくも！　また一緒に旅しようね！")], [L("レイ", "大変だったけど、ぼくは楽しかったよ！")]]),
  19: C("ハディオパトラ", "アミーナを、よろしくお願いできますか？", ["任せて", "一緒に守る"], [[L("アミーナ", "ふふ、母も安心したみたいです。今度は星空も見に来てくださいね")], [L("レイ", "ぼくたちも一緒だよ、女王様。アミーナは、もう一人じゃない")]]),
};
// nda-memory-foreshadow-v1: 主人公の記憶喪失の伏線。
// 場所・物・言葉に触れるたび断片がよぎるが、原因と過去はまだ明かさない。
// チュリアは知っている素振りを時々見せるが、正体・目的は明かさない。
const MEMORY_PRE: Record<number, Line[]> = {
  2: [], // nda-ep1-ep2-rewrite-v1 記憶伏線は第2話本文へ統合（控えめ）
  3: [L("", "祠の台座の文字を見た瞬間、頭の奥がチクリと痛んだ。広場の石像と同じ、見覚えのある並びだった。"), L("チュリア", "……マスター、大丈夫？　無理に思い出そうとしなくていいのよ")],
  4: [L("", "草原の風の匂いに、懐かしい気持ちがした。こんな場所に、前に来たことがある気がする。"), L("レイ", "あの人、遠くを見てる。何か思い出しそうなのかな")],
  5: [L("", "山道の石積みを見て、手が勝手に形をなぞっていた。誰かに教わった動きの気がする。"), L("チュリア", "体は覚えてるものね、マスター。……ふふ、いい兆しよ")],
  6: [L("", "雪原の古い足跡。なぜか、自分の足跡と重なって見えた。"), L("レイ", "あの人の足跡と、同じ大きさだ……。気のせい、だよね")],
  7: [L("", "凍った湖に映る自分の顔が、一瞬だけ知らない顔に見えた。"), L("チュリア", "……マスター。今の顔、忘れないでね")],
  8: [L("ルミ", "あの人の匂い、なんか懐かしい。ずっと前に嗅いだことがあるみたい"), L("チュリア", "……ルミは鼻がいいのねぇ。ふふ")],
  9: [L("", "布の掛かった肖像画の前で、足が止まった。布の向こうを、知っている気がした。"), L("レイ", "あの人、肖像画から目が離せないみたいだ"), L("ルミ", "レイ、そっとしとこ")],
  10: [L("", "ガチャマシンの回る音に、胸がざわついた。この音を、前に聞いたことがある。"), L("チュリア", "マスター、集中して。答えは、まだ先よ")],
  11: [L("", "氷の結晶に映る姿の向こうに、誰かの影が重なって見えた気がした。"), L("ルミ", "あの人、今なにか見えた？　匂いが揺れたよ")],
  12: [L("", "港の鐘の音で、頭の奥が鳴った。出航の合図を、知っている気がする。"), L("レイ", "あの人、海を見ると落ち着くんだね")],
  13: [L("", "溶岩の熱に、古い火傷の跡みたいな痛みがよぎった。腕には、何もないのに。"), L("チュリア", "……マスター、無理しないで。思い出は逃げないわ")],
  14: [L("", "神殿の模様を見た瞬間、広場の石像・祠・肖像画が一本の線で繋がった気がした。"), L("レイ", "あの人の記憶、ここに何かあるのかな"), L("ルミ", "匂いが一番強いよ、ここ。あの人の匂いと、似てる")],
  15: [L("", "宮殿のタイル模様を見た瞬間、頭の奥がチクリと痛んだ。広場の石像の台座と、同じ並びだった。"), L("チュリア", "……マスター、大丈夫？　無理に思い出そうとしなくていいのよ")],
  16: [L("", "砂丘の風紋を見て、前にこの道を歩いた気がした。足跡は、すぐに風で消えていった。"), L("アミーナ", "砂漠の道は、毎日形が変わります。でも、星の位置は変わりませんよ")],
  17: [L("", "石扉の模様に触れると、指先が温かくなった。開け方を、体が覚えている気がした。"), L("レイ", "あの人、石扉の前で立ち止まってる。何か思い出しそうなのかな")],
  18: [L("", "隊商宿の子守歌を聞くと、誰かに抱かれて眠った記憶がよぎった。名前以外を忘れたはずなのに、温かさだけ覚えている。"), L("チュリア", "……マスター、大事な人を思う気持ちは、忘れても残るものよ")],
  19: [L("", "石像の顔を見上げると、遠い昔にここへ来た気がした。答えは、まだ砂の中に埋もれている。"), L("チュリア", "……いつかね、マスター。ほら、封印が待ってるわ")],
  20: [L("", "アリーナの歓声を聞くと、前に大勢の前で戦った記憶がよぎった。名前を呼ばれる感覚だけが、妙に懐かしい。"), L("チュリア", "……マスター、大丈夫？　ほら、予選が始まるわ")],
  21: [L("", "アミーナのカードの光に、砂漠の星空と、誰かと約束した夜の記憶が重なった。"), L("レイ", "あの人、少し遠くを見てる。大会の緊張かな")],
  22: [L("", "実況が自分の名前を呼ぶたび、頭の奥がチクリと痛んだ。優勝杯の破れたカードも、同じ拍子で光っている気がした。"), L("チュリア", "……マスター、集中して。答えは、まだ先よ")],
  23: [L("", "決勝のアリーナで、カイルと向き合うと、遠い昔に誰かと真剣勝負をした記憶がよぎった。相手の顔は、思い出せない。"), L("カイル", "いい目をしている。今は決勝に集中しろ")],
  24: [L("", "影の紫色の霧の中で、自分の名前を呼ぶ声が聞こえた気がした。振り返っても、誰もいなかった。"), L("チュリア", "……マスター、今の声は忘れて。影を鎮めるのが先よ")],
};
// nda-story-cast-two-v4: 差し込み位置は話ごとの明示アンカー。
// 深堀り・記憶は場面説明の後〜山場（敵出現・決戦宣言）の前、
// 選択肢は返信が次行へ自然につながる位置に置く。後会話も
// 前半〜中盤に入れ、締めの台詞は必ず最後に残す。
const PRE_EXTRA_AT: Record<number, number> = { 2: 6, 3: 5, 4: 4, 5: 3, 6: 3, 7: 3, 8: 8, 9: 4, 10: 4, 11: 5, 12: 10, 13: 6, 14: 8, 15: 4, 16: 5, 17: 5, 18: 6, 19: 4, 20: 6, 21: 5, 22: 5, 23: 6, 24: 6 };
const PRE_CHOICE_AT: Record<number, number> = { 3: 5, 4: 4, 5: 3, 6: 3, 7: 3, 8: 14, 9: 4, 10: 4, 11: 5, 12: 4, 13: 6, 14: 8, 15: 16, 16: 5, 17: 4, 18: 18, 19: 5, 20: 14, 21: 6, 22: 7, 23: 8, 24: 8 };
const POST_EXTRA_AT: Record<number, number> = { 2: 6, 3: 4, 4: 4, 5: 2, 6: 3, 7: 3, 8: 3, 9: 2, 10: 4, 11: 5, 12: 6, 13: 4, 14: 6, 15: 3, 16: 3, 17: 3, 18: 4, 19: 8, 20: 6, 21: 6, 22: 6, 23: 6, 24: 9 };
const POST_CHOICE_AT: Record<number, number> = { 10: 7, 14: 10, 19: 10 };
function insertAt(base: Line[], blocks: { at: number; lines: Line[] }[]): Line[] {
  const out: Line[] = [];
  for (let i = 0; i <= base.length; i++) {
    for (const b of blocks) if (Math.min(b.at, base.length) === i) out.push(...b.lines);
    if (i < base.length) out.push(base[i]!);
  }
  return out;
}
function deepPre(ep: Episode, p: string): Line[] {
  const base = ep.pre(p); const extra = [...(DEEP_PRE[ep.n]?.(p) ?? []), ...(MEMORY_PRE[ep.n] ?? [])];
  const choice = EP_CHOICES[ep.n] ? [EP_CHOICES[ep.n]!] : [];
  return insertAt(base, [
    { at: PRE_EXTRA_AT[ep.n] ?? Math.max(0, base.length - 2), lines: extra },
    { at: PRE_CHOICE_AT[ep.n] ?? Math.max(0, base.length - 2), lines: choice },
  ]);
}
function deepPost(ep: Episode, p: string): Line[] {
  const base = ep.post(p); const extra = DEEP_POST[ep.n]?.(p) ?? [];
  const choice = EP_CHOICES_POST[ep.n] ? [EP_CHOICES_POST[ep.n]!] : [];
  return insertAt(base, [
    { at: POST_EXTRA_AT[ep.n] ?? Math.max(0, base.length - 1), lines: extra },
    { at: POST_CHOICE_AT[ep.n] ?? Math.max(0, base.length - 1), lines: choice },
  ]);
}
function deepMid(ep: Episode, wave: number, p: string): Line[] {
  const base = (MID_LINES[ep.n]?.[wave - 1] ?? (() => []))(p);
  const note = MID_EXTRA[ep.n];
  // 場面転換の地の文は中会話の前半へ。最後の決戦宣言を割らない。
  return note && base.length ? insertAt(base, [{ at: Math.min(1, base.length), lines: [L("", note)] }]) : base;
}

// ---- セーブ（旧マップ進行から移行） ----
type Save = {
  introDone?: boolean; openingDone?: boolean; opening?: string;
  cleared?: number; resume?: { ep: number; wave?: number } | null; // waveは旧ウェーブ制セーブ互換（無視）
  hp?: Record<string, { hp: number; maxHp: number }>; deckId?: number;
  areaId?: string; unlocked?: number; rewardClaimed?: number[];
  ep1ChestCp?: boolean; // 第1話宝箱300ジュエル取得済み（サーバー側でも二重防止）
  storyUnlockAll?: boolean; // nda-story-unlock-password-v1 あいことば「ストーリーかいほう」で全話解放（nda-story-grandprix-v1 新話含め全24話。クリア扱いにはしない）
  hadiOasisV1?: boolean; // nda-story-hadi-oasis-v1 第18話挿入のセーブ移行済み印
  subCleared?: string[]; // nda-story-map-places-v1 サブストーリー読了ID（本編進行・報酬には影響しない）
  pendingReward?: number | null; // nda-story-save-atomic-v1 最終ウェーブ勝利時点で確定した初回報酬の話（受取完了で消す）
  [k: string]: unknown;
};
const SAVE_KEY = "nda-story-v2";
// 旧マップで到達していたエリア → クリア済み話数（後退させない）
const AREA_CLEARED: Record<string, number> = {
  plaza: 0, forest: 1, world: 1, nidia: 3, gloria: 4, gari: 5,
  "rugaria-mt": 6, rugaria: 7, castle: 8, "gacha-room": 9,
  "ice-cave": 10, port: 11, volcano: 12, sky: 13,
  "hadi-kingdom": 14, "hadi-desert": 15, "quicksand-cave": 16, "caravan-oasis": 17, pyramid: 17,
  "arena-grandprix": 19, // nda-story-grandprix-v1
};
function loadSave(): Save {
  try {
    const v = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (v && typeof v === "object") return migrateHadiOasis(v as Save);
  } catch { /* ignore */ }
  return { hadiOasisV1: true };
}
// nda-story-hadi-oasis-v1: 第18話「隊商宿のオアシス」挿入で
// ピラミッドが旧18話→19話へ繰り下がったため、旧セーブを一度だけ
// 移行する。ピラミッドクリア済み(cleared>=18)は19へ進め、報酬
// 受取済み(18)と再開位置(18)も19へ移す。隊商宿(新18話)は
// 未クリア・報酬未受取のまま遊べる。移行後は印を付けて再実行
// しない(新18話クリア後に19へ誤って進めない)。
function migrateHadiOasis(s: Save): Save {
  if (s.hadiOasisV1) return s;
  const ns: Save = { ...s, hadiOasisV1: true };
  if (typeof ns.cleared === "number" && ns.cleared >= 18) ns.cleared = 19;
  if (Array.isArray(ns.rewardClaimed)) {
    ns.rewardClaimed = Array.from(new Set(ns.rewardClaimed.map((n) => (n === 18 ? 19 : n))));
  }
  if (ns.resume && ns.resume.ep === 18) ns.resume = { ...ns.resume, ep: 19 };
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(ns)); } catch { /* ignore */ }
  return ns;
}
function clearedOf(s: Save): number {
  let c = typeof s.cleared === "number" ? s.cleared : 0;
  if (s.openingDone || s.introDone) c = Math.max(c, 1);
  if (s.areaId && AREA_CLEARED[s.areaId] != null) c = Math.max(c, AREA_CLEARED[s.areaId]!);
  try { if (loadTutorialState().welcomed) c = Math.max(c, 1); } catch { /* ignore */ }
  return Math.min(EPISODES.length, c);
}

// ---- 第1話オープニング原稿 ----
const darkLines = (): Line[] => [
  L("", "……。", "dark"),
  L("", "まぶたが重い。指先に触れるのは、冷たい石と、乾いた土の感触だった。", "dark"),
  L("", "ここは……どこだ。さっきまで、確かに別の場所にいたはずなのに。", "dark"),
  L("", "思い出そうとするほど、頭の中の霧は濃くなっていく。名前以外の何もかもが、遠い。", "dark"),
  L("", "それでも不思議と、怖くはなかった。風の匂いと、鳥の声がする。", "dark"),
  L("", "……まずは起き上がろう。自分の名前だけは、思い出せるはずだ。", "dark"),
];
const afterProfileLines = (p: string): Line[] => [
  // nda-name-to-fadein-silence-v1 (2026-12-29 未來指示): 名前を
  // 決めてから明転するまでは暗転＋BGMなし。目を開ける前の
  // 2行は暗転のままにし、「目を開けると」行で明転して
  // 広場（平原）BGMが鳴り始める。
  L("", "名前だけは思い出せる。それだけは、はっきりしている。", "dark"),
  L("", "けれど、ここがどこで、どうしてここにいるのか。名前以外、何も思い出せない。", "dark"),
  L("", "目を開けると、温かい日がさす木漏れ日の広場だった。円形の石畳、ベンチ、花壇。右手には、蔦の絡んだボロボロの機械が立っている。"), // nda-ancient-plaza-gacha-v1
  L("", "錆びてひび割れて、ずっと昔から眠っているみたいな機械だ。なのに、ほんのり温かい気がした。"),
  L("", "危ない場所じゃなさそうだ。広場の真ん中の石像が気になり、近づいて調べることにした。"),
];
const statueLines = (p: string): Line[] => [
  L("", "よくできた石像だ。誰をかたどったものなのだろうか。", "statue"),
  L("", "台座に古い文字が刻まれている。読めないが、どこかで見た気がする。", "statue"),
  L("", "石像の後ろで、何かが動いた気がした。", "statue"),
  L("???", "あんらまあ。あんた、イイ匂いするわね", "hide"),
  L("", "石像が喋ったのかと、思わず身構えた。", "hide"),
  L("???", "ふふ、ビックリさせちゃったかしら。ほら、こっちよ、マスター", "pop"),
  L("チュリア", "アタシの名前はチュリア。カードの妖精よ", "pop"),
  L("", "石像の後ろから、小さな妖精がひらりと現れた。"),
  // nda-ancient-plaza-gacha-v1 / nda-churia-secret-v1
  // (2026-12-29 未來指示): 設定は、黙示録に「主人公の名前は
  // 神を降臨させるための鍵を呼び出す」と書かれていたので、
  // チュリアが実行して森広場のボロボロ古ガチャから主人公を
  // 呼び出し、ガチャは力を使い果たした。主人公の名前自体が
  // 鍵。ただしチュリアは知っていて隠している。会話では
  // 主人公がガチャから出たことも、名前が鍵なことも、
  // 黒幕性・神降臨目的も明かさず、はぐらかす伏線のみ。
  L("チュリア", "隠れてたんじゃないわ。あんたが目を覚ますのを、ここで待ってたの"),
  L("", "ここはどこで、自分はどうしてここにいるのか。答えが欲しかった。"),
  L("チュリア", "ふふ、いい顔するじゃない。……でも、その顔で聞かれても、アタシにも分からないことはあるのよ"),
  L("", "はぐらかされた気がした。妖精は、どこか楽しそうに笑っている。"),
  L("チュリア", "右手のボロボロの機械、あれがネームドガチャ。何百年も眠ってた、とても古いガチャよ"),
  L("チュリア", "名前を書いたチケットをガチャに入れると、その名前のカードが生まれるの。王都のガチャで見せてあげるわ"),
  L("", "台座の文字を指でなぞると、頭の奥がチクリと痛んだ。名前だけは思い出せるのに、それ以外が何も出てこない。"),
  L("チュリア", "あら、名前は思い出せるのね。……ふふ、それで十分よ、今はね"),
  L("", "言い方が、どこか引っかかった。けれど妖精は、もう次の話を始めていた。"),
  L("チュリア", "あの古いガチャは、もう動かないわ。残ってた力を、全部使い果たしちゃったみたい"),
  L("", "機械に触れると、冷たくて静かだった。さっき感じた温かさは、最後の力の名残だったのかもしれない。"),
  L("チュリア", "壊れたんじゃないのよ。力を果たして、眠りについただけ。……長い間、お疲れさまね"),
  L("チュリア", "ネームドマスターには1人1匹、カードの妖精がつくのがこの世の常識よ"),
  L("チュリア", "あんたからは特別な匂いがするの。その匂いの主が、アタシのご主人ってワ・ケ"),
  L("チュリア", "ここは王都の外れの広場よ。名前なんてない、ただの広場。先の道が、デミラの森へ続いてるの"),
  L("チュリア", "森を抜けた先がアリーナ王国。そっちのガチャは現役で、名前を入れてカードを作って戦えるのよ"),
  L("チュリア", "生まれたカードはモンスターとして戦ってくれる。同じ名前なら、必ず同じ子が生まれるの"),
  L("チュリア", "ところが近頃、各地でカードからモンスターが飛び出して暴れ回る騒ぎが起きてるの"),
  L("チュリア", "原因はまだ分かってない。でも、あんたみたいなマスターの力があれば、きっと止められる"),
  L("チュリア", "だからマスター、あんたに頼みたいの。王国のガチャで仲間を集めて、一緒にこの世界の混乱を止めてほしいの"),
  C("チュリア", "ねえマスター、アタシについてきてくれる？", ["はい", "いいえ"],
    [[L("チュリア", "ふふ、いい返事ね、マスター。まずは王国へ案内するわ。あんたの仲間は、王都のガチャで集めましょ")],
     [L("チュリア", "あら、つれないわね。でも、あんたにはアタシが必要なの。……ほら、こっちよ"),
      L("", "断る間もなく、チュリアは先を歩き出した。ついていくしかなさそうだ。")]]),
  L("チュリア", "まあそういうワケで、これからよろしくね、マスター"),
  L("", "眠りについた古いガチャを振り返った。もう二度と動かない気がした。なぜ自分がここにいるのか、その答えもまだ分からない。王国へ行って、現役のガチャを確かめることにした。"),
  L("チュリア", "いいわね、マスター。森の道を進んでみましょ。アタシもついていくわ"),
];
const movieLines = (p: string): Line[] => [
  L("", "デミラの森の道を進むと、木漏れ日の中に真新しい宝箱が置かれていた。虹色に光って、まるで置かれたばかりみたいだ。", "chest"),
  L("チュリア", "あら、マスター。真新しい宝箱よ。開けてみましょ♡", "chest"),
  L("", "宝箱を開けると、中から青い宝石が光った。300ジュエルを手に入れた！", "chest-open"),
  L("チュリア", "ジュエルはこの世界の通貨よ。王国に戻ったら、ショップでスリーブなどを買うときに使えるの", "chest-open"),
  L("チュリア", "大事に使ってね、マスター♡", "chest-open"),
  L("", "……ガサッ。鳥の声が止んで、茂みが大きく揺れた。", "rustle"),
  L("チュリア", "マ、マスター……！　何か来る……！", "rustle"),
  L("", "カードから飛び出したモンスターが、凶暴になって襲いかかってきた！", "ambush"), // nda-ferocious-monsters-v1
  L("チュリア", "マスター、まだカードを持ってないから戦えないわ……！", "pinch"),
  L("", "囲まれてしまった", "pinch"),
  L("???", "危ない、下がってろ！", "kyle-in"),
  L("", "駆け込んだ男がカードを掲げると光が溢れ、召喚されたモンスターの影に、襲ってきたモンスターたちは森の奥へ逃げていった。", "talk"),
  L("カイル", "ふう……間に合った。俺はカイル、ネームドマスターだ。王国に用があって向かっているところだ。", "talk"),
  L("メリア", "あたしはメリア！カイルのカードの妖精だよ！　はじめまして！", "meria"),
  L("チュリア", "あら、カイルにメリアじゃない。……久しぶりねぇ♡", "talk"),
  L("カイル", "チュリア……？　お前がついてるってことは、こいつが新しいマスターか。……今はいい、王国まで案内する。ついて来い。", "escort"),
  L("", "カイルがアリーナ王国へ向かう理由が気になった", "escort"),
  L("カイル", "俺はネームドマスターとして、各地でカードからモンスターが飛び出す騒ぎを調べている。王都へ戻って、集めた情報を報告するのが目的だ。", "escort"),
  L("メリア", "カイルのお仕事は、暴れたモンスターを元のカードに戻すことだよ。あたしも一緒に各地を回ってるの！", "escort"),
  L("カイル", "森の道はこっちだ。足元に気をつけろ。", "escort"),
  L("", "さっきのモンスターが凶暴になっていたのが、騒ぎの正体なのだろうか", "escort"), // nda-ferocious-monsters-v1
  L("カイル", "ああ。カードから飛び出した上に、邪気に当てられて暴れてる。元のカードに戻せば、大人しく眠るんだがな", "escort"),
  L("メリア", "でもね、最近は戻してもすぐ飛び出しちゃう子もいるの。カイルはそれを調べてるんだよ", "escort"),
  L("チュリア", "……へえ。そうなのねぇ", "escort"),
  L("カイル", "このデミラの森を抜けた先がアリーナ王国だ。王都の広場にはネームドガチャがあって、名前を入れてカードを作って戦える。", "escort"),
  L("チュリア", "あんたの最初の仲間も、王都のガチャから生まれるのよ。楽しみにしててね♡", "escort"), // nda-churia-secret-v1 主人公と古いガチャの関連はチュリアが隠している（明かさない）
  L("カイル", "アリーナ王国は、マスターとカードの妖精が集まる国だ。ガチャで集めたカードでデッキを組み、アリーナで戦うのが王都の日常だ。", "escort"),
  L("メリア", "あたしが先を見てくるね！　こっち、こっち！", "escort"),
  L("", "王国でも、同じ騒ぎが起きているのだろうか", "escort"),
  L("カイル", "ああ。だから急いでいる。王都のネームドガチャだけは正常だと聞くが、無事かどうか自分の目で確かめたい。", "escort"),
  L("チュリア", "マスター、もう少しよ。ついていきましょ♡", "escort"),
  L("カイル", "門をくぐれば城下町だ。店も、カードで戦うアリーナもある。まずはチュリアについて、王都のガチャへ行け。", "escort"),
  L("カイル", "見えたぞ。あれがアリーナ王国だ。", "arrive"),
  L("", "カイルに案内され、森を抜けてアリーナ王国の門へたどり着いた。", "arrive"),
  L("カイル", "ここまで来れば大丈夫だ。俺は先に行く。ここで別れよう", "farewell"),
  L("メリア", "えー、もうお別れ？　チュリア、また会おうね！", "farewell"),
  L("チュリア", "ええ、メリア。またどこかでね。カイル、助けてくれてありがとう", "farewell"),
  L("", "カイルへの感謝を伝えた。案内してもらえたおかげで、助かった", "farewell"),
  L("カイル", "礼はいらない。……だが、気をつけろ。カードからモンスターが飛び出す騒ぎは、王国でも起きているらしい", "farewell"),
  L("カイル", "また会うこともあるだろう。その時は、もっと強くなっていろよ", "farewell"),
  L("", "門をくぐると、カイルとメリアは王国の人混みへ消えていった。", "farewell"),
];

// ---- ADV部品 ----
function TypeText({ text, forceFull, onDone, dark, speed = 1, onProgress }: { text: string; forceFull: boolean; onDone: (d: boolean) => void; dark?: boolean; speed?: number; onProgress?: (shown: number) => void }) { // nda-story-skip-speed-v1 / nda-rei-mouth-v1
  const [shown, setShown] = useState(0);
  const done = shown >= text.length;
  useEffect(() => { onDone(done); }, [done]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (forceFull) { setShown(text.length); onProgress?.(text.length); } }, [forceFull, text]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    setShown(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(text.length); onProgress?.(text.length); return; }
    let n = 0;
    const id = window.setInterval(() => {
      n = Math.min(text.length, n + 1);
      setShown(n); onProgress?.(n); // nda-rei-mouth-v1 文字送りと口パク同期
      const ch = text[n - 1];
      if (ch && ch !== " " && ch !== "　") { try { playTypeBlip(); } catch { /* ignore */ } }
      if (n >= text.length) window.clearInterval(id);
    }, speed >= 2 ? 13 : 26); // nda-story-skip-speed-v1 2倍速は文字送りも倍速
    return () => window.clearInterval(id);
  }, [text, speed]);
  return <>{renderConvText(text.slice(0, shown), dark)}{!done && <span aria-hidden="true">▌</span>}</>; // nda-story-name-color-v1 地名赤・人名緑
}

const ADV_CSS = `
@keyframes ndaAdvIn { from { opacity:0; transform:translateY(14px);} to { opacity:1; transform:none;} }
@keyframes ndaAdvPop { 0% { opacity:0; transform:translateY(46%) scale(.7);} 60% { opacity:1; transform:translateY(-4%) scale(1.04);} 100% { opacity:1; transform:none;} }
@keyframes ndaAdvFloat { 0%,100% { transform:translateY(0);} 50% { transform:translateY(-8px);} }
@keyframes ndaReiSway { 0%,100% { transform:translateY(0) rotate(-.7deg);} 25% { transform:translateY(-4px) rotate(.2deg);} 50% { transform:translateY(-7px) rotate(.8deg);} 75% { transform:translateY(-3px) rotate(-.1deg);} } /* nda-rei-sway-v1 */
@keyframes ndaAdvBob { 0%,100% { transform:translateY(0);} 50% { transform:translateY(-5px);} }
@keyframes ndaAdvScroll { from { background-position:50% 100%; transform:scale(1.12);} to { background-position:50% 0%; transform:scale(1.12);} }
@keyframes ndaAdvWave { 0% { opacity:0; transform:scale(1.6); letter-spacing:.4em;} 30% { opacity:1; transform:scale(1);} 80% { opacity:1;} 100% { opacity:0; transform:scale(.96);} }
@keyframes ndaAdvNext { 0%,100% { transform:translateY(0);} 50% { transform:translateY(5px);} }
@keyframes ndaAdvPinch { 0%,100% { box-shadow:inset 0 0 90px 30px rgba(190,20,40,.0);} 50% { box-shadow:inset 0 0 110px 44px rgba(190,20,40,.55);} }
@keyframes ndaAdvRustle { 0%,100% { transform:translateX(0) rotate(0);} 25% { transform:translateX(-4px) rotate(-1.2deg);} 75% { transform:translateX(4px) rotate(1.2deg);} }
@keyframes ndaAdvClear { 0% { opacity:0; transform:scale(.6) rotate(-6deg);} 60% { opacity:1; transform:scale(1.12) rotate(2deg);} 100% { opacity:1; transform:scale(1) rotate(-2deg);} }
@keyframes ndaAdvFade { from { opacity:0;} to { opacity:1;} }
@keyframes ndaAdvShake { 0%,100% { transform:translate(0,0);} 20% { transform:translate(-7px,2px);} 40% { transform:translate(6px,-2px);} 60% { transform:translate(-4px,-1px);} 80% { transform:translate(3px,1px);} }
@keyframes ndaAdvSlam { 0% { opacity:0; transform:scale(2.4) rotate(-4deg);} 55% { opacity:1; transform:scale(.94) rotate(1deg);} 75% { transform:scale(1.06);} 100% { opacity:1; transform:scale(1) rotate(-1deg);} }
@keyframes ndaAdvSpin { from { transform:rotate(0);} to { transform:rotate(360deg);} }
@keyframes ndaAdvConfetti { 0% { opacity:0; transform:scale(.3) rotate(-14deg);} 55% { opacity:1; transform:scale(1.18) rotate(5deg);} 100% { opacity:.95; transform:scale(1.05) rotate(0);} }
@keyframes ndaAdvChest { 0% { transform:translateY(26px) scale(.6); opacity:0;} 35% { transform:translateY(0) scale(1.08); opacity:1;} 50% { transform:rotate(-4deg) scale(1.04);} 65% { transform:rotate(4deg) scale(1.1);} 80% { transform:rotate(-2deg) scale(1.16);} 100% { transform:rotate(0) scale(1.12); opacity:1;} }
@keyframes ndaAdvCoinPop { 0% { opacity:0; transform:translateY(34px) scale(.4) rotate(-18deg);} 60% { opacity:1; transform:translateY(-10px) scale(1.22) rotate(6deg);} 100% { opacity:1; transform:translateY(0) scale(1) rotate(0);} }
@keyframes ndaAdvUnlock { 0% { opacity:0; transform:translateY(30px) scale(.8);} 60% { opacity:1; transform:translateY(-6px) scale(1.05);} 100% { opacity:1; transform:none;} }
@keyframes ndaAdvGlowPulse { 0%,100% { box-shadow:0 10px 26px rgba(244,185,47,.45);} 50% { box-shadow:0 10px 40px rgba(244,185,47,.95);} }
@keyframes ndaAdvStamp { 0% { opacity:0; transform:scale(2) rotate(14deg);} 60% { opacity:1; transform:scale(.92) rotate(-8deg);} 100% { opacity:1; transform:scale(1) rotate(-10deg);} }
@keyframes ndaAdvNamePop { 0% { transform:translateY(8px) scale(.85);} 60% { transform:translateY(-2px) scale(1.06);} 100% { transform:none;} }
@keyframes ndaAdvEnterLeft { 0% { opacity:0; transform:translateX(-16%) translateY(3%) scale(.96);} 100% { opacity:1; transform:none;} }
@keyframes ndaAdvEnterRight { 0% { opacity:0; transform:translateX(16%) translateY(3%) scale(.96);} 100% { opacity:1; transform:none;} }
@keyframes ndaAdvKenBurns { from { transform:scale(1.09) translateX(1.2%);} to { transform:scale(1.16) translateX(-1.2%);} }
/* nda-plaza-gacha-natural-v2: 広場新絵は縦長で石像・円形石畳・
   ベンチ・右手の機械が全部画面内。動きは機械が端で切れない
   緩い寄りだけにする */
@keyframes ndaAdvKenBurnsPlaza { from { transform:scale(1) translateX(.2%);} to { transform:scale(1.015) translateX(-.2%);} }
@keyframes ndaAdvKenBurnsFast { from { transform:scale(1.12) translateX(2.6%);} to { transform:scale(1.12) translateX(-2.6%);} }
@keyframes ndaAdvZoomIn { from { transform:scale(1.02);} to { transform:scale(1.22);} }
@keyframes ndaAdvParticle { 0% { opacity:0; transform:translate(0,-4vh);} 12% { opacity:.85;} 88% { opacity:.7;} 100% { opacity:0; transform:translate(var(--nda-drift,20px),108vh);} }
@keyframes ndaAdvSlash { 0% { opacity:0; transform:translateX(-46%) rotate(-24deg) scaleX(.2);} 35% { opacity:1;} 100% { opacity:0; transform:translateX(46%) rotate(-24deg) scaleX(1.15);} }
@keyframes ndaAdvWarning { 0% { transform:translateX(-104%);} 55% { transform:translateX(0);} 100% { transform:translateX(0);} }
@keyframes ndaAdvCurtainTop { from { transform:translateY(0);} to { transform:translateY(-101%);} }
@keyframes ndaAdvCurtainBottom { from { transform:translateY(0);} to { transform:translateY(101%);} }
@keyframes ndaAdvVignettePulse { 0%,100% { opacity:.45;} 50% { opacity:.95;} }
@keyframes ndaAdvFlash { 0% { opacity:.85;} 100% { opacity:0;} }
@keyframes ndaAdvRise { from { opacity:0; transform:translateY(10px);} to { opacity:1; transform:none;} }
@keyframes ndaAdvCardIn { from { opacity:0; transform:translateY(16px) scale(.98);} to { opacity:1; transform:none;} }
@keyframes ndaAdvSweep { 0% { transform:translateX(-130%) skewX(-18deg);} 100% { transform:translateX(230%) skewX(-18deg);} }
@keyframes ndaAdvPipPulse { 0%,100% { transform:scale(1);} 50% { transform:scale(1.35);} }
@keyframes ndaAdvStampIn { 0% { opacity:0; transform:scale(2.2) rotate(16deg);} 60% { opacity:1; transform:scale(.94) rotate(-9deg);} 100% { opacity:1; transform:scale(1) rotate(-11deg);} }
@media (prefers-reduced-motion: reduce) { * { animation-duration:.01s !important; animation-iteration-count:1 !important; } }
.nda-adv-btn { font-family:inherit; cursor:pointer; }
.nda-clamp2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
.nda-clamp1 { display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden; }
.nda-adv-btn:active { transform:translateY(2px); }
/* nda-story-map-clamp-dot-v1: ストーリーマップ上部UIのシンプルドット
   （白＋空色＋金、階段角、太輪郭、硬い段差影、四角。羊皮紙・丸ピルなし） */
.nda-story-top-plate{border:3px solid #14506e;border-radius:0;background:radial-gradient(rgba(124,199,255,.35) 1.4px,transparent 1.5px) 0 0/9px 9px,linear-gradient(180deg,#ffffff 0 48%,#dff2ff 49% 100%);box-shadow:0 4px 0 #14506e,4px 4px 0 rgba(10,50,80,.28),inset 0 0 0 2px #ffffff;color:#083a5c;clip-path:polygon(0 6px,3px 6px,3px 3px,6px 3px,6px 0,calc(100% - 6px) 0,calc(100% - 6px) 3px,calc(100% - 3px) 3px,calc(100% - 3px) 6px,100% 6px,100% calc(100% - 6px),calc(100% - 3px) calc(100% - 6px),calc(100% - 3px) calc(100% - 3px),calc(100% - 6px) calc(100% - 3px),calc(100% - 6px) 100%,6px 100%,6px calc(100% - 3px),3px calc(100% - 3px),3px calc(100% - 6px),0 calc(100% - 6px))}
.nda-story-top-plate:active{box-shadow:0 2px 0 #14506e,2px 2px 0 rgba(10,50,80,.28),inset 0 0 0 2px #ffffff}
.nda-story-top-gold{border:3px solid #5a3a00;border-radius:0;background:radial-gradient(rgba(255,255,255,.5) 1.4px,transparent 1.5px) 0 0/9px 9px,linear-gradient(180deg,#ffe97a 0 48%,#f4c92f 49% 100%);box-shadow:0 4px 0 #5a3a00,4px 4px 0 rgba(43,28,8,.28),inset 0 0 0 2px #fff3cf;color:#5a3a00;text-shadow:1px 1px 0 rgba(255,255,255,.6);clip-path:polygon(0 6px,3px 6px,3px 3px,6px 3px,6px 0,calc(100% - 6px) 0,calc(100% - 6px) 3px,calc(100% - 3px) 3px,calc(100% - 3px) 6px,100% 6px,100% calc(100% - 6px),calc(100% - 3px) calc(100% - 6px),calc(100% - 3px) calc(100% - 3px),calc(100% - 6px) calc(100% - 3px),calc(100% - 6px) 100%,6px 100%,6px calc(100% - 3px),3px calc(100% - 3px),3px calc(100% - 6px),0 calc(100% - 6px))}
.nda-story-top-next{border:3px solid #6e0d02;border-radius:0;background:linear-gradient(180deg,#ff7a66 0 48%,#e8321e 49% 100%);box-shadow:0 4px 0 #6e0d02,4px 4px 0 rgba(80,10,2,.3),inset 0 0 0 2px rgba(255,255,255,.85);color:#ffffff;text-shadow:1px 1px 0 #6e0d02;clip-path:polygon(0 6px,3px 6px,3px 3px,6px 3px,6px 0,calc(100% - 6px) 0,calc(100% - 6px) 3px,calc(100% - 3px) 3px,calc(100% - 3px) 6px,100% 6px,100% calc(100% - 6px),calc(100% - 3px) calc(100% - 6px),calc(100% - 3px) calc(100% - 3px),calc(100% - 6px) calc(100% - 3px),calc(100% - 6px) 100%,6px 100%,6px calc(100% - 3px),3px calc(100% - 3px),3px calc(100% - 6px),0 calc(100% - 6px))}
.nda-story-top-next--done{background:linear-gradient(180deg,#ffe97a 0 48%,#d99a00 49% 100%);border-color:#5a3a00;box-shadow:0 4px 0 #5a3a00,4px 4px 0 rgba(43,28,8,.28),inset 0 0 0 2px #fff3cf;color:#5a3a00;text-shadow:1px 1px 0 rgba(255,255,255,.6)}
.nda-story-top-legend{border:2px solid #14506e;border-radius:0;background:linear-gradient(180deg,#ffffff 0 48%,#dff2ff 49% 100%);box-shadow:3px 3px 0 rgba(10,50,80,.3);color:#083a5c}
.nda-story-top-progress{border:3px solid #14506e;border-radius:0;background:#ffffff;box-shadow:0 3px 0 #14506e,3px 3px 0 rgba(10,50,80,.25)}
.nda-story-top-progress>div{background:repeating-linear-gradient(90deg,transparent 0 14px,rgba(90,58,0,.35) 14px 16px),linear-gradient(180deg,#ffe97a 0 48%,#f4b92f 49% 100%)}
.nda-story-top-credit{border:2px solid #14506e;border-radius:0;background:rgba(255,255,255,.92);box-shadow:3px 3px 0 rgba(10,50,80,.3);color:#14506e}
/* nda-story-choice-dot-v1 (2027-01-01 未來指示): ストーリーのはい・いいえ／選択肢UIをゲーム風ドットに。丸ピル・滑らかグラデをやめ、階段角・ドット柄・二段塗り・硬い段差影。はい=赤／いいえ=青は維持。 */
.nda-story-choice-btn{border-radius:0 !important;image-rendering:pixelated;clip-path:polygon(0 9px,3px 9px,3px 6px,6px 6px,6px 3px,9px 3px,9px 0,calc(100% - 9px) 0,calc(100% - 9px) 3px,calc(100% - 6px) 3px,calc(100% - 6px) 6px,calc(100% - 3px) 6px,calc(100% - 3px) 9px,100% 9px,100% calc(100% - 9px),calc(100% - 3px) calc(100% - 9px),calc(100% - 3px) calc(100% - 6px),calc(100% - 6px) calc(100% - 6px),calc(100% - 6px) calc(100% - 3px),calc(100% - 9px) calc(100% - 3px),calc(100% - 9px) 100%,9px 100%,9px calc(100% - 3px),6px calc(100% - 3px),6px calc(100% - 6px),3px calc(100% - 6px),3px calc(100% - 9px),0 calc(100% - 9px))}
.nda-story-choice-btn:active{transform:translateY(3px)}
`;

// nda-story-map-clamp-dot-v1: マップ寸法は必ず画面以上にし（余白なし）、
// パンは画像四辺で止める。倍率は従来どおり横185%・縦170%目安だが、
// PC大画面でも上限で画面より小さくならないよう画面寸法を下限にする。
type StoryMapSize = { vw: number; vh: number; w: number; h: number };
const storyMapSize = (vw: number, vh: number): StoryMapSize => ({
  vw, vh,
  w: Math.max(vw, Math.min(Math.max(vw * 1.85, 720), 1500)),
  h: Math.max(vh, Math.min(Math.max(vh * 1.7, 1020), 1600)),
});
const clampStoryMapOffset = (x: number, y: number, s: StoryMapSize) => ({
  x: Math.min(0, Math.max(s.vw - s.w, x)),
  y: Math.min(0, Math.max(s.vh - s.h, y)),
});

type Cast = { who: string; img: string; side: "left" | "right"; small?: boolean };
export function StoryView({ onClose, cards, onBattleActiveChange, avatarId, playerName, openingEligible, onRequestProfile, onOpeningComplete, onStoryBgmChange }: {
  onClose: () => void; cards: Card[]; onBattleActiveChange?: (active: boolean) => void;
  // nda-name-to-fadein-silence-v1: "" は明示的な無音（App側で
  // ホームBGMへ落とさない）、null はホーム（王国）BGMへ戻す合図。
  onStoryBgmChange?: (url: string | null) => void;
  avatarId?: string | null; playerName?: string | null; openingEligible?: boolean;
  onRequestProfile?: () => void; onOpeningComplete?: () => void;
}) {
  void avatarId; // 主人公は一人称で姿を出さない（アバター作成画面でのみ表示）
  const pName = playerName || "あなた";
  const [save, setSave] = useState<Save>(loadSave);
  const saveRef = useRef(save); saveRef.current = save;
  const persist = useCallback((patch: Partial<Save>) => {
    const ns = { ...saveRef.current, ...patch };
    saveRef.current = ns; setSave(ns);
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(ns)); } catch { /* ignore */ }
    return ns;
  }, []);
  const cleared = clearedOf(save);
  const openingActive = !!openingEligible && !save.openingDone && !save.introDone;
  const [, setSheetTick] = useState(0);
  useEffect(() => {
    const onSheet = () => setSheetTick((t) => t + 1);
    window.addEventListener("nda-story-sheet", onSheet);
    const idle = window.setTimeout(() => preloadStorySheets(), 400);
    // 重さ対策：全話背景は先読みせず、次に遊ぶ話周辺だけ
    // （話選択サムネは loading=lazy、他話は開始時に読む）
    const c0 = clearedOf(saveRef.current);
    for (const ep of EPISODES.filter((e) => e.n >= c0 && e.n <= c0 + 2)) {
      const im = new Image(); im.decoding = "async"; im.src = ep.bg;
    }
    const idle2 = window.setTimeout(() => {
      for (const src of [dopaBurst, dopaConfetti, dopaBossAura, dopaLaurel, dopaFrame, dopaUnlock, chestGold, cpCoin, gachaTicket, faceChuriaHappy, faceChuriaWorry, faceChuriaShock, faceChuriaSly, faceChuriaThink, faceChuriaSilly, faceChuriaSad, faceChuriaLaugh, faceChuriaSerious, faceKyleSerious, faceKyleShout, faceKyleSmile, faceKyleShock, faceKyleThink, faceKyleSad, faceKyleLaugh, faceKyleCards, faceKyleSummon, faceMeriaHappy, bgKyleFarewell, bgDemiraForest, bgForestShrine, bgNidiaPlains, bgEp2Forest]) {
        const im = new Image(); im.decoding = "async"; im.src = src;
      }
    }, 1200);
    void idle2;
    return () => { window.removeEventListener("nda-story-sheet", onSheet); window.clearTimeout(idle); };
  }, []);

  // デッキ（保存デッキ優先、なければ強い3枚）
  const queryClient = useQueryClient();
  const decksQuery = useQuery({ queryKey: ["decks"], queryFn: () => api.listDecks({}) });
  const deck = useMemo(() => {
    const byId = new Map(cards.map((c) => [c.id, c]));
    const all = decksQuery.data?.decks ?? [];
    const saved = all.find((d) => d.id === save.deckId && d.cardIds.length > 0) ?? all.find((d) => d.cardIds.length > 0);
    const fromDeck = (saved?.cardIds ?? []).map((id) => byId.get(id)).filter((c): c is Card => !!c && c.classId !== "item").slice(0, 3);
    const chosen = fromDeck.length ? fromDeck : cards.filter((c) => c.classId !== "item").sort((a, b) => b.hp - a.hp).slice(0, 3);
    const itemIds = (saved?.itemIds ?? []).filter((id) => byId.get(id)?.classId === "item").slice(0, 3);
    return { cards: chosen, cardIds: chosen.map((c) => c.id), itemIds, deckName: saved?.name ?? null, deckId: saved?.id ?? null };
  }, [cards, decksQuery.data, save.deckId]);

  // ---- ADVランナー ----
  const [adv, setAdv] = useState<{ lines: Line[]; idx: number; bg: string; cast: Cast[]; dark?: boolean; skippable?: boolean; picked?: Record<number, number> } | null>(null);
  const advDoneRef = useRef<(() => void) | null>(null);
  const [lineDone, setLineDone] = useState(false);
  const [forceFull, setForceFull] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(false); // nda-rei-mouth-v1 / nda-kyle-mouth-v1
  // 会話AUTO：オン中は1行約5秒で自動送り（選択肢では止まる）
  const [autoAdv, setAutoAdv] = useState(() => {
    try { return localStorage.getItem("nda-story-auto-v1") === "1"; } catch { return false; }
  });
  // nda-story-skip-speed-v1: 会話の倍速（1倍/2倍）。最初の会話から
  // 使えて、端末に残る。AUTOの送り間隔も倍速になる。
  const [advSpeed, setAdvSpeed] = useState<1 | 2>(() => {
    try { return localStorage.getItem("nda-story-speed-v1") === "2" ? 2 : 1; } catch { return 1; }
  });
  const advLineStartRef = useRef(0);
  const toggleAdvSpeed = useCallback(() => {
    setAdvSpeed((v) => {
      const nv = v === 1 ? 2 : 1;
      try { localStorage.setItem("nda-story-speed-v1", String(nv)); } catch { /* ignore */ }
      advLineStartRef.current = Date.now();
      return nv as 1 | 2;
    });
  }, []);
  const toggleAutoAdv = useCallback(() => {
    setAutoAdv((v) => {
      const nv = !v;
      try { localStorage.setItem("nda-story-auto-v1", nv ? "1" : "0"); } catch { /* ignore */ }
      if (nv) advLineStartRef.current = Date.now();
      return nv;
    });
  }, []);
  useEffect(() => { // nda-rei-mouth-v1 / nda-kyle-mouth-v1 口開閉でちらつかないよう先読み
    if (!adv?.cast.some((c) => c.who === "レイ" || c.who === "カイル")) return;
    for (const f of [...Object.values(REI_FACES), ...Object.values(KYLE_FACES)]) { const a = new Image(); a.src = f.closed; const b = new Image(); b.src = f.open; }
  }, [adv?.cast]);
  const startAdv = useCallback((lines: Line[], bg: string, cast: Cast[], onDone: () => void, opts?: { dark?: boolean; skippable?: boolean }) => {
    advDoneRef.current = onDone;
    setForceFull(false); setLineDone(false);
    setAdv({ lines, idx: 0, bg, cast, dark: opts?.dark, skippable: opts?.skippable });
  }, []);
  const pickChoice = useCallback((opt: number) => {
    if (!adv) return;
    const line = adv.lines[adv.idx];
    if (!line?.choice || adv.picked?.[adv.idx] != null) return;
    const replies = line.choice.replies[opt] ?? [];
    const lines = [...adv.lines.slice(0, adv.idx + 1), ...replies, ...adv.lines.slice(adv.idx + 1)];
    // 選択肢行のキャストに返信話者がいなければ足す
    const cast = [...adv.cast];
    for (const r of replies) {
      if (r.who && !cast.some((c) => c.who === r.who)) {
        if (r.who === "レイ") cast.unshift({ who: "レイ", img: reiNormal, side: "left" });
        if (r.who === "カイル") cast.push({ who: "カイル", img: kyleSerious, side: "right" });
        if (r.who === "アミーナ") cast.push({ who: "アミーナ", img: aminaNormal, side: "right" });
        if (r.who === "ハディオパトラ") cast.push({ who: "ハディオパトラ", img: hadiopatraFreed, side: "right" });
      }
    }
    setForceFull(false); setLineDone(false);
    setAdv({ ...adv, lines, cast, picked: { ...(adv.picked ?? {}), [adv.idx]: opt }, idx: adv.idx + 1 });
  }, [adv]);
  const advanceAdv = useCallback(() => {
    if (!adv) return;
    if (!lineDone) { setForceFull(true); return; }
    const cur = adv.lines[adv.idx];
    if (cur?.choice && adv.picked?.[adv.idx] == null) return; // 選択肢が主人公の唯一の操作
    setForceFull(false);
    if (adv.idx + 1 < adv.lines.length) { setAdv({ ...adv, idx: adv.idx + 1 }); return; }
    const done = advDoneRef.current; advDoneRef.current = null;
    setAdv(null);
    done?.();
  }, [adv, lineDone]);
  // nda-story-skip-speed-v1: スキップは最初の会話（オープニング）から
  // 常に使える。オープニング中は会話を飛ばして操作チュートリアルへ
  // 直行する（名前未作成ならアバター作成を挟む。宝箱300ジュエルは
  // 飛ばしても受け取れるよう finishOpening 側で請求する）。
  const openingSkipRef = useRef<(() => void) | null>(null);
  const skipAdv = useCallback(() => {
    if (openingActive && openingSkipRef.current) { openingSkipRef.current(); return; }
    const done = advDoneRef.current; advDoneRef.current = null;
    setAdv(null); done?.();
  }, [openingActive]);
  // AUTO自動送り：行の表示開始から約5秒（文字送り込み）で次へ。
  // 選択肢が出ている間は止まり、選んだ後の行から再開する。
  useEffect(() => { advLineStartRef.current = Date.now(); }, [adv?.idx, adv?.lines]);
  useEffect(() => {
    if (!autoAdv || !adv || !lineDone) return;
    const cur = adv.lines[adv.idx];
    if (!cur || (cur.choice && adv.picked?.[adv.idx] == null)) return;
    const elapsed = Date.now() - advLineStartRef.current;
    const baseMs = advSpeed >= 2 ? 2500 : 5000; // nda-story-skip-speed-v1
    const delay = Math.min(baseMs, Math.max(750, baseMs - elapsed));
    const id = window.setTimeout(() => advanceAdv(), delay);
    return () => window.clearTimeout(id);
  }, [autoAdv, adv, lineDone, advanceAdv, advSpeed]);

  // 場面転換SE：茂みの揺れ・襲撃・カイル登場・チュリア出現・
  // 王国到着・別れの山場だけに短く重ねる（通常行では鳴らさない）
  const advSceneKeyRef = useRef("");
  useEffect(() => {
    if (!adv) { advSceneKeyRef.current = ""; return; }
    const line = adv.lines[Math.min(adv.idx, adv.lines.length - 1)]!;
    const key = `${adv.idx}:${line.scene ?? ""}:${line.who}`;
    if (advSceneKeyRef.current === key) return;
    const first = advSceneKeyRef.current === "";
    advSceneKeyRef.current = key;
    if (first && adv.idx === 0 && !line.scene) return;
    switch (line.scene) {
      case "rustle": playWhooshSe(); break;
      case "ambush": playSlamSe(); playBossSe(); break;
      case "pinch": if (line.who === "チュリア") playWarningSe(); break;
      case "kyle-in": playWhooshSe(); window.setTimeout(playSlamSe, 180); break;
      case "pop": if (line.who === "チュリア") playSparkleSe(); break;
      case "chest": if (!line.who) playSparkleSe(); break;
      case "chest-open": if (!line.who) { try { playFileSe(chestOpenSe, 0.95); } catch { /* ignore */ } window.setTimeout(() => { try { playFileSe(cardGetCoinSe, 0.9); } catch { /* ignore */ } playCoinFanfare(); }, 420); try { navigator.vibrate?.([50, 40, 90]); } catch { /* ignore */ } } break;
      case "meria": playSparkleSe(); break;
      case "arrive": if (!line.who) playSparkleSe(); break;
      case "farewell": if (!line.who) toneSeq([[659, 0, "triangle", 0.4], [523, 0.22, "triangle", 0.55]], 0.08); break;
      default: break;
    }
  }, [adv]);

  // 第1話宝箱300ジュエル：開けた場面で1回だけ付与する。
  // サーバー（questClaims）／ローカル両方で二重取得を防ぐ。
  const ep1ChestClaimingRef = useRef(false);
  useEffect(() => {
    if (!adv || saveRef.current.ep1ChestCp || ep1ChestClaimingRef.current) return;
    const line = adv.lines[Math.min(adv.idx, adv.lines.length - 1)];
    if (line?.scene !== "chest-open") return;
    ep1ChestClaimingRef.current = true;
    void (async () => {
      try {
        await (api as unknown as { claimStoryReward: (a: { episode: number }) => Promise<{ rewardLabel: string }> }).claimStoryReward({ episode: 1 });
        persist({ ep1ChestCp: true, rewardClaimed: Array.from(new Set([...(saveRef.current.rewardClaimed ?? []), 1])) });
        void queryClient.invalidateQueries();
      } catch (e) {
        // 取得済みなら二度と呼ばない。通信失敗等は次の行で再試行する。
        if (String(e).includes("もう受け取っている")) persist({ ep1ChestCp: true });
        else ep1ChestClaimingRef.current = false;
      }
    })();
  }, [adv, persist, queryClient]);

  const castFor = useCallback((lines: Line[]): Cast[] => {
    const speakers = new Set(lines.map((l) => l.who));
    const cast: Cast[] = [];
    // 主人公は一人称のため立ち絵を出さない。レイは第2話から同行。
    // nda-story-cast-sides-v1: 立ち位置・大きさは描画側の左右スロットで
    // 一元管理する（全キャラ左右両対応・妖精も中央上固定なし。
    // sideは絵の本来の向きで、反対側では反転する）。
    if (speakers.has("レイ")) cast.push({ who: "レイ", img: reiNormal, side: "left" });
    if (speakers.has("カイル")) cast.push({ who: "カイル", img: kyleSerious, side: "right" });
    // チュリアは妖精らしく小さく、浮いて表示。第1話の広場など
    // まだ登場していない場面（台詞なし）では立ち絵を出さない。
    if (speakers.has("チュリア")) cast.push({ who: "チュリア", img: faceChuriaHappy, side: "right", small: true });
    if (speakers.has("メリア")) cast.push({ who: "メリア", img: faceMeriaHappy, side: "right", small: true });
    // nda-lumi-v1: ルミは第8話でレイについて以降ずっと同行（レイの肩の上）
    if (speakers.has("ルミ")) cast.push({ who: "ルミ", img: faceLumiHappy, side: "left", small: true });
    // nda-story-hadi-v1 王女アミーナ（人間・レイと同等身）
    if (speakers.has("アミーナ")) cast.push({ who: "アミーナ", img: aminaNormal, side: "right" });
    // nda-story-hadi-oasis-v1 女王ハディオパトラ。魅入られた場面
    // (queen-boss)を含む会話ではボス姿、それ以外は通常姿を土台にし、
    // 話者の間は faceFor が場面ごとに差分を切り替える。
    if (speakers.has("ハディオパトラ")) {
      const bossScene = lines.some((l) => l.scene === "queen-boss");
      cast.push({ who: "ハディオパトラ", img: bossScene ? hadiopatraBoss : hadiopatraNormal, side: "right" });
    }
    return cast;
  }, []);

  // ---- 第1話オープニング ----
  const [opStage, setOpStage] = useState<string | null>(null);
  const opStartedRef = useRef(false);
  const finishOpening = useCallback(() => {
    // nda-story-skip-speed-v1: 会話スキップで宝箱場面を飛ばしても
    // 300ジュエルを取りこぼさない（サーバー側で二重取得防止）。
    if (!saveRef.current.ep1ChestCp) {
      void (async () => {
        try {
          await (api as unknown as { claimStoryReward: (a: { episode: number }) => Promise<{ rewardLabel: string }> }).claimStoryReward({ episode: 1 });
          persist({ ep1ChestCp: true, rewardClaimed: Array.from(new Set([...(saveRef.current.rewardClaimed ?? []), 1])) });
          void queryClient.invalidateQueries();
        } catch (e) {
          if (String(e).includes("もう受け取っている")) persist({ ep1ChestCp: true });
        }
      })();
    }
    persist({ opening: "done", openingDone: true, introDone: true, cleared: Math.max(clearedOf(saveRef.current), 0) });
    try { window.localStorage.setItem("nda-home-arrival-v1", "1"); } catch { /* ignore */ }
    setOpStage(null);
    onOpeningComplete?.();
  }, [persist, onOpeningComplete]);
  // nda-story-skip-speed-v1: オープニング会話スキップの行き先。
  // 名前がなければアバター作成へ、あれば操作チュートリアルへ直行。
  openingSkipRef.current = () => {
    advDoneRef.current = null;
    setAdv(null);
    if (!playerName) {
      persist({ opening: "profile" }); setOpStage("profile"); onRequestProfile?.();
    } else {
      finishOpening();
    }
  };
  const runMovie = useCallback(() => {
    persist({ opening: "movie" }); setOpStage("movie");
    const lines = movieLines(pName);
    startAdv(lines, bgDemiraForest, castFor(lines), finishOpening); // nda-demira-forest-bg-v1 第1話の森だけ専用背景
  }, [persist, pName, castFor, startAdv, finishOpening]);
  const runStatue = useCallback(() => {
    persist({ opening: "statue" }); setOpStage("statue");
    const lines = statueLines(pName);
    startAdv(lines, bgPlaza, castFor(lines), () => { persist({ opening: "forest-btn" }); setOpStage("forest-btn"); });
  }, [persist, pName, castFor, startAdv]);
  const runPlaza = useCallback(() => {
    persist({ opening: "plaza" }); setOpStage("plaza");
    const lines = afterProfileLines(pName);
    startAdv(lines, bgPlaza, castFor(lines), () => { persist({ opening: "statue-btn" }); setOpStage("statue-btn"); });
  }, [persist, pName, castFor, startAdv]);
  useEffect(() => {
    if (!openingActive || opStartedRef.current) return;
    opStartedRef.current = true;
    const stage = saveRef.current.opening;
    if (stage === "movie") runMovie();
    else if (stage === "forest-btn") setOpStage("forest-btn");
    else if (stage === "statue") runStatue();
    else if (stage === "statue-btn") setOpStage("statue-btn");
    else if (stage === "plaza" || (stage === "profile" && playerName)) runPlaza();
    else if (stage === "profile") { setOpStage("profile"); onRequestProfile?.(); }
    else {
      persist({ opening: "dark" }); setOpStage("dark");
      startAdv(darkLines(), "", [], () => {
        if (playerName) runPlaza();
        else { persist({ opening: "profile" }); setOpStage("profile"); onRequestProfile?.(); }
      }, { dark: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openingActive]);
  // プロフィール作成完了で広場へ
  useEffect(() => {
    if (openingActive && opStage === "profile" && playerName) runPlaza();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerName, opStage, openingActive]);

  // ---- 話プレイ（通常話2ウェーブ・ボス話3ウェーブ） ----
  type Play = { ep: Episode; wave: number };
  const [play, setPlay] = useState<Play | null>(null);
  const [screen, setScreen] = useState<"select" | "title" | "encounter" | "waveclear" | "battle" | "defeat" | "clear">("select");
  const afterWaveClearRef = useRef<(() => void) | null>(null);
  const waveStartHpRef = useRef<Record<string, { hp: number; maxHp: number }>>({});
  const [clearFirst, setClearFirst] = useState(false);
  const [battleNonce, setBattleNonce] = useState(0);
  const [attemptSeed] = useState(() => Math.floor(Math.random() * 100000));
  const [rewardMsg, setRewardMsg] = useState<string | null>(null);
  const [fled, setFled] = useState(false);
  // 決戦導入の段階（0幕／シルエット→1斬撃・姿公開→2名前／決戦）
  const [encPhase, setEncPhase] = useState(0);
  // クリア演出の段階表示が終わるまで次話ボタンを出さない
  const [clearReady, setClearReady] = useState(false);
  const [selEpN, setSelEpN] = useState<number | null>(null); // マップで選択中の話
  // nda-story-map-places-v1: 選択中のエリアとメイン／サブタブ
  const [selPlaceId, setSelPlaceId] = useState<string | null>(null);
  const [selTab, setSelTab] = useState<"main" | "sub">("main");
  const [selSubId, setSelSubId] = useState<string | null>(null);
  const [mapWide, setMapWide] = useState(true); // nda-story-map-fullscreen-v1 初期はマップを広く、詳細はシートで開く
  // nda-story-map-pan-v1 (2026-12-29 未來指示「スワイプで遠いエリア
  // 見渡せるように、1枚で終わらせない感じ。冒険感」「スワイプ範囲は
  // 縦だけじゃない方が」): マップを画面より縦横に大きくし、縦横
  // スワイプ／ドラッグで見渡す。初期位置は次の目的地を中心に。
  // nda-story-map-clamp-dot-v1: transformパン＋四辺クランプ。
  // 画像外の背景は初期表示でもスワイプでも見えない。
  const mapBoxRef = useRef<HTMLDivElement | null>(null);
  const mapInnerRef = useRef<HTMLDivElement | null>(null);
  const mapDragRef = useRef<{ id: number; x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);
  const mapDraggedAtRef = useRef(0);
  const [mapSize, setMapSize] = useState<StoryMapSize>(() =>
    storyMapSize(
      typeof window !== "undefined" ? window.innerWidth : 390,
      typeof window !== "undefined" ? window.innerHeight : 844,
    ));
  const mapSizeRef = useRef(mapSize);
  const mapOffsetRef = useRef<{ x: number; y: number } | null>(null);
  if (mapOffsetRef.current === null) {
    // 初期位置は次の目的地を中心に（四辺クランプ済み＝余白なし）
    const next = EPISODES.find((e) => e.n > 1 && cleared < e.n);
    const place = (next && STORY_PLACES.find((pl) => pl.eps.includes(next.n))) || STORY_PLACES[0]!;
    mapOffsetRef.current = clampStoryMapOffset(
      mapSize.vw / 2 - (place.x / 100) * mapSize.w,
      mapSize.vh / 2 - (place.y / 100) * mapSize.h,
      mapSize,
    );
  }
  const applyMapOffset = (x: number, y: number) => {
    const c = clampStoryMapOffset(x, y, mapSizeRef.current);
    mapOffsetRef.current = c;
    const inner = mapInnerRef.current;
    if (inner) inner.style.transform = `translate3d(${c.x}px, ${c.y}px, 0)`;
    return c;
  };
  const moveMapDrag = (clientX: number, clientY: number, pointerId: number) => {
    const d = mapDragRef.current;
    if (!d || d.id !== pointerId) return;
    const dx = clientX - d.x; const dy = clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) d.moved = true;
    if (d.moved) applyMapOffset(d.ox + dx, d.oy + dy);
  };
  const endMapDrag = (pointerId: number) => {
    const d = mapDragRef.current;
    if (!d || d.id !== pointerId) return;
    if (d.moved) mapDraggedAtRef.current = Date.now();
    mapDragRef.current = null;
    if (mapBoxRef.current) mapBoxRef.current.style.cursor = "grab";
  };
  // 画面寸法を測ってマップ寸法を決め直し、回転・リサイズでも
  // 四辺クランプを保つ。ドラッグ終了は画面外で離しても拾う。
  useEffect(() => {
    const el = mapBoxRef.current;
    if (!el) return;
    const measure = () => {
      const vw = el.clientWidth; const vh = el.clientHeight;
      if (!vw || !vh) return;
      const s = storyMapSize(vw, vh);
      const prev = mapSizeRef.current;
      if (prev.vw !== vw || prev.vh !== vh || prev.w !== s.w || prev.h !== s.h) {
        mapSizeRef.current = s;
        setMapSize(s);
      }
      const o = mapOffsetRef.current ?? { x: 0, y: 0 };
      applyMapOffset(o.x, o.y);
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    const onMove = (e: PointerEvent) => moveMapDrag(e.clientX, e.clientY, e.pointerId);
    const onUp = (e: PointerEvent) => endMapDrag(e.pointerId);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      ro?.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  });

  // ウェーブ敵：進むほど強く、最終ウェーブが決戦級
  const enemyFor = useCallback((ep: Episode, wave: number) => {
    if (ep.n === 2) {
      // 第2話はレイ戦：WAVE1 もぐらねこ／つよつよドラゴン／さいきょーペンギン
      // WAVE2 タートルキング／お祭り男／ウルトラバード (nda-ep2-wave2-v1)
      const kind = pickStoryEnemyKind(ep.area, attemptSeed + ep.n * 1009 + wave * 131);
      return {
        kind: { ...kind, name: "レイのデッキ" }, lv: wave === 1 ? 2 : 4,
        hp: wave === 1 ? 520 : 760, atk: wave === 1 ? 26 : 32,
        minions: [] as string[], minionKinds: [] as typeof kind[],
        foeCardNames: wave === 1 ? ["もぐらねこ", "つよつよドラゴン", "さいきょーペンギン"] : ["タートルキング", "お祭り男", "ウルトラバード"],
        foeScale: wave === 1 ? 0.55 : 0.8, foeName: "レイ" as string | undefined, foeArt: reiNormal as string | undefined,
      };
    }
    // nda-story-grandprix-v1 大会の相手。21話アミーナ・23話カイルは
    // 本人ポートレート＋専用プール、22話レイは本気デッキ固定、
    // 24話は優勝杯の影（ボス・1ウェーブ）。
    if (ep.n >= 20 && ep.n <= 24) {
      if (ep.n === 22) {
        const kind = pickStoryEnemyKind(ep.area, attemptSeed + ep.n * 1009 + wave * 131);
        return {
          kind: { ...kind, name: "レイのデッキ" }, lv: ep.lv,
          hp: 1250, atk: 58,
          minions: [] as string[], minionKinds: [] as typeof kind[],
          foeCardNames: ["タートルキング", "お祭り男", "ウルトラバード"],
          foeScale: 1.25, foeName: "レイ", foeArt: reiNormal as string | undefined,
        };
      }
      const trio = pickStoryEnemyKinds(ep.area, attemptSeed + ep.n * 1009 + wave * 131, 3);
      const base = trio[0]!;
      const lv = ep.lv + (ep.n === 24 ? 2 : 0);
      const kind = ep.n === 24 ? { ...base, name: "優勝杯の影" } : base;
      return {
        kind, lv,
        hp: Math.round((600 + lv * 8) * kind.hp * 1.15),
        atk: Math.round((24 + lv * 0.7) * kind.atk),
        minions: trio.slice(1).map((k) => k.id),
        minionKinds: trio.slice(1),
        foeCardNames: undefined as string[] | undefined,
        foeScale: undefined as number | undefined,
        foeName: (ep.n === 20 ? "予選のマスター" : ep.n === 21 ? "アミーナ" : ep.n === 23 ? "カイル" : undefined) as string | undefined,
        foeArt: (ep.n === 21 ? aminaSerious : ep.n === 23 ? faceKyleCards : undefined) as string | undefined,
      };
    }
    // nda-story-hadi-oasis-v1 ピラミッド最終ウェーブは女王
    // ハディオパトラが主敵（取り巻きはピラミッドの守り手2種）。
    if (ep.n === 19 && wave >= wavesOf(ep)) {
      const trio = pickStoryEnemyKinds(ep.area, attemptSeed + ep.n * 1009 + wave * 131, 3);
      const boss = pickStoryEnemyKind("pyramid-boss", 1);
      const lv = ep.lv + (wave - 1) * 2 + 2;
      return {
        kind: boss, lv,
        hp: Math.round((600 + lv * 8) * boss.hp * 1.15),
        atk: Math.round((24 + lv * 0.7) * boss.atk),
        minions: trio.slice(0, 2).map((k) => k.id),
        minionKinds: trio.slice(0, 2),
        foeCardNames: undefined as string[] | undefined,
        foeScale: undefined as number | undefined,
        foeName: undefined as string | undefined, foeArt: undefined as string | undefined,
      };
    }
    const trio = pickStoryEnemyKinds(ep.area, attemptSeed + ep.n * 1009 + wave * 131, 3);
    const kind = trio[0]!;
    const lv = ep.lv + (wave - 1) * 2 + (isBossEp(ep) && wave >= wavesOf(ep) ? 2 : 0);
    const minionKinds = trio.slice(1);
    return {
      kind, lv,
      // nda-enemy-hp-gentle-v1: LvでHPが上がりすぎないよう緩やかに
      // （旧 620+Lv×47 → 600+Lv×8。Lv45でも基礎960、味方の成長と釣り合う）
      hp: Math.round((600 + lv * 8) * kind.hp * (wave >= wavesOf(ep) ? 1.15 : wave === 1 ? 0.92 : 1)),
      atk: Math.round((24 + lv * 0.7) * kind.atk),
      minions: minionKinds.map((k) => k.id),
      minionKinds,
      foeCardNames: undefined as string[] | undefined,
      foeScale: undefined as number | undefined,
      foeName: undefined as string | undefined, foeArt: undefined as string | undefined,
    };
  }, [attemptSeed]);

  const startEncounter = useCallback((ep: Episode, wave = 1) => {
    waveStartHpRef.current = { ...(saveRef.current.hp ?? {}) };
    persist({ resume: { ep: ep.n, wave } });
    setPlay({ ep, wave });
    setEncPhase(0);
    setScreen("encounter");
    try { navigator.vibrate?.(wave >= wavesOf(ep) ? [90, 50, 90, 50, 180] : [50, 40, 100]); } catch { /* ignore */ }
  }, [persist]);

  const startEpisode = useCallback((ep: Episode, resumeWave = 0) => {
    if (!ep.noBattle && deck.cards.length === 0) return;
    setRewardMsg(null); setFled(false);
    if (resumeWave > 0 && !ep.noBattle) { startEncounter(ep, Math.min(resumeWave, wavesOf(ep))); return; }
    persist({ hp: {}, resume: { ep: ep.n, wave: 1 } });
    setPlay({ ep, wave: 1 });
    setScreen("title");
  }, [deck.cards.length, persist, startEncounter]);

  // nda-story-tdz-fix-v1 (2026-12-29 緊急修正): finishEpisode は
  // afterTitle の依存配列で参照されるため、afterTitle より前に
  // 宣言する。後ろにあると描画のたび TDZ で落ち、ストーリー
  // 入口が「読み込みに失敗」になっていた。
  // クリア確定（戦闘話の最終ウェーブ突破と戦闘なし話で共通）。
  // 初回だけ報酬を受け取り、解放・再開・セーブは従来どおり。
  const finishEpisode = useCallback(async (ep: Episode, wave: number) => {
    // nda-story-save-atomic-v1: 最終ウェーブ勝利時点で cleared は
    // 保存済み。初回かどうかは pendingReward で判定する。
    const firstClear = saveRef.current.pendingReward === ep.n || clearedOf(saveRef.current) < ep.n;
    persist({ cleared: Math.max(clearedOf(saveRef.current), ep.n), resume: null, hp: {}, pendingReward: firstClear && ep.n >= 2 ? ep.n : saveRef.current.pendingReward ?? null });
    setClearFirst(firstClear);
    setClearReady(false);
    setPlay({ ep, wave });
    setScreen("clear");
    playClearSe();
    if (firstClear && ep.n >= 2) {
      window.setTimeout(() => { try { playFileSe(chestOpenSe, 0.95); } catch { /* ignore */ } }, 350);
      window.setTimeout(() => { try { playFileSe(cardGetCoinSe, 0.9); } catch { /* ignore */ } playCoinFanfare(); }, 1050);
      try { navigator.vibrate?.([60, 40, 60, 40, 160]); } catch { /* ignore */ }
    }
    if (firstClear && ep.n >= 2) {
      setRewardMsg("報酬を反映中…"); // nda-clear-reward-pending-v1
      try {
        const res = await (api as unknown as { claimStoryReward: (a: { episode: number }) => Promise<{ rewardLabel: string }> }).claimStoryReward({ episode: ep.n });
        persist({ rewardClaimed: Array.from(new Set([...(saveRef.current.rewardClaimed ?? []), ep.n])), pendingReward: null });
        setRewardMsg(res.rewardLabel);
        void queryClient.invalidateQueries();
      } catch (e) {
        if (String(e).includes("もう受け取っている")) {
          // nda-story-reward-claimed-sync-v1: サーバー受取済みなら
          // ローカルも受取済みに揃え、ボタンを残さない
          persist({ rewardClaimed: Array.from(new Set([...(saveRef.current.rewardClaimed ?? []), ep.n])), pendingReward: null });
          setRewardMsg("初回クリア報酬は受取済みだよ");
        } else {
          setRewardMsg(`初回クリア報酬 ${ep.cp.toLocaleString()}ジュエル・チケット${ep.tickets}枚はマップから受け取れるよ`);
        }
      }
    } else if (ep.n >= 2) {
      setRewardMsg("クリア済みです（報酬は初回のみ）");
    }
  }, [persist, queryClient]);

  const afterTitle = useCallback(() => {
    if (!play) return;
    playWhooshSe();
    const { ep } = play;
    const lines = deepPre(ep, pName);
    setScreen("select");
    if (ep.noBattle) {
      // 戦闘なし話：前会話→後会話→クリア（報酬・解放は共通処理）
      startAdv(lines, ep.bg, castFor(lines), () => {
        const post = deepPost(ep, pName);
        if (post.length) startAdv(post, ep.bg, castFor(post), () => { void finishEpisode(ep, 1); }, { skippable: true });
        else void finishEpisode(ep, 1);
      }, { skippable: true });
      return;
    }
    startAdv(lines, ep.bg, castFor(lines), () => startEncounter(ep), { skippable: true });
  }, [play, pName, castFor, startAdv, startEncounter, finishEpisode]);

  const onBattleEnd = useCallback((won: boolean, info?: { fled?: boolean; partyHp?: { id: number; hp: number; maxHp: number }[] }) => {
    onBattleActiveChange?.(false);
    if (!play) { setScreen("select"); return; }
    const { ep, wave } = play;
    if (!won) {
      // 敗北・逃走: ウェーブ開始時のHPに戻して再挑戦できる
      persist({ hp: waveStartHpRef.current, resume: { ep: ep.n, wave } });
      setFled(!!info?.fled);
      setScreen("defeat");
      return;
    }
    const hp: Record<string, { hp: number; maxHp: number }> = { ...(saveRef.current.hp ?? {}) };
    for (const q of info?.partyHp ?? []) hp[String(q.id)] = { hp: q.hp, maxHp: q.maxHp };
    // nda-story-save-atomic-v1: 戦闘結果・進行を勝利時点でまとめて
    // 保存する。ウェーブ勝利なら再開位置を次ウェーブへ、最終
    // ウェーブなら cleared＋初回報酬pendingまで確定させる。
    // 勝利後会話中に切断・自動更新が入っても巻き戻らない。
    if (wave < wavesOf(ep)) {
      persist({ hp, resume: { ep: ep.n, wave: wave + 1 } });
    } else {
      const firstClear = clearedOf(saveRef.current) < ep.n;
      persist({
        hp: {}, resume: null,
        cleared: Math.max(clearedOf(saveRef.current), ep.n),
        pendingReward: firstClear && ep.n >= 2 ? ep.n : saveRef.current.pendingReward ?? null,
      });
    }
    if (wave < wavesOf(ep)) {
      const lines = deepMid(ep, wave, pName);
      afterWaveClearRef.current = () => {
        setScreen("select");
        if (lines.length) startAdv(lines, ep.bg, castFor(lines), () => startEncounter(ep, wave + 1), { skippable: true });
        else startEncounter(ep, wave + 1);
      };
      setPlay({ ep, wave });
      setScreen("waveclear");
      playCoinFanfare();
      try { navigator.vibrate?.([40, 30, 80]); } catch { /* ignore */ }
      return;
    }
    // 最終ウェーブ突破 → 後会話 → クリア
    const lines = deepPost(ep, pName);
    setScreen("select");
    if (lines.length) startAdv(lines, ep.bg, castFor(lines), () => { void finishEpisode(ep, wave); }, { skippable: true });
    else void finishEpisode(ep, wave);
  }, [play, pName, castFor, startAdv, startEncounter, persist, onBattleActiveChange, finishEpisode]);

  // ウェーブ導入は段階カットイン→自動でバトルへ（タップでも進む）。
  // 最終ウェーブは警告帯を先に流し、間を長く取る。ボス話最終は最長。
  useEffect(() => {
    if (screen !== "encounter" || !play) return;
    const isFinal = play.wave >= wavesOf(play.ep);
    const isGrand = isFinal && isBossEp(play.ep);
    setEncPhase(0);
    const timers: number[] = [];
    if (isFinal) { playWarningSe(); timers.push(window.setTimeout(playBossSe, 520)); }
    else playWhooshSe();
    timers.push(window.setTimeout(() => { setEncPhase(1); playSlamSe(); if (!isFinal) playEncounterSe(); }, isGrand ? 950 : isFinal ? 780 : 460));
    timers.push(window.setTimeout(() => { setEncPhase(2); toneSeq([[523, 0, "square", 0.14], [784, 0.1, "square", 0.2]], 0.09); }, isGrand ? 1650 : isFinal ? 1400 : 980));
    timers.push(window.setTimeout(() => { setBattleNonce(Date.now()); setScreen("battle"); onBattleActiveChange?.(true); }, isGrand ? 3400 : isFinal ? 3000 : 2150));
    return () => { for (const t of timers) window.clearTimeout(t); };
  }, [screen, play?.wave, play?.ep.n]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (screen !== "waveclear") return;
    const go = () => { const f = afterWaveClearRef.current; afterWaveClearRef.current = null; f?.(); };
    const t2 = window.setTimeout(playSparkleSe, 520);
    const t = window.setTimeout(go, 1750);
    return () => { window.clearTimeout(t); window.clearTimeout(t2); };
  }, [screen, play?.wave, play?.ep.n]); // eslint-disable-line react-hooks/exhaustive-deps
  // クリア段階表示：宝箱→報酬カウント→次話解放→ボタン。
  // 演出中の誤タップで次話へ飛ばないよう、終わるまで
  // ボタンを伏せる（画面タップで早送りできる）。
  useEffect(() => {
    if (screen !== "clear" || !play) return;
    const first = clearFirst && play.ep.n >= 2;
    const timers: number[] = [];
    if (first) {
      timers.push(window.setTimeout(playSparkleSe, 980));
      if (play.ep.n < EPISODES.length) timers.push(window.setTimeout(playUnlockSe, 1420));
      else timers.push(window.setTimeout(playClearSe, 1420));
    }
    timers.push(window.setTimeout(() => setClearReady(true), first ? 2050 : 650));
    return () => { for (const t of timers) window.clearTimeout(t); };
  }, [screen, play?.ep.n, clearFirst]); // eslint-disable-line react-hooks/exhaustive-deps

  const inOpening = openingActive && opStage !== null;
  // nda-firstflow-bgm-v1 (2026-12-29 未來指示「初回、タイトル画面
  // タップでBGM消えるように。アバター作成完了で森のBGM流れる
  // ように」): 初回オープニングは開始タップでタイトルBGMが止まり
  // (App側)、暗転独白〜アバター作成中は無音("")。アバター作成
  // 完了(playerName入り)した瞬間から森BGM「翠の迷い森」を流し、
  // 広場・石像・森を通して継続する。王国到着・別れ場面はnullで
  // ホーム（王国／城下町）BGMへ戻す。バトル中はバトルBGM(null)。
  // 名前決定後〜明転の無音(nda-name-to-fadein-silence-v1)と
  // 広場の平原BGMはオープニングではこれで上書き。
  // オープニング以外の話プレイは従来どおり場面連動。
  useEffect(() => {
    let url: string | null = null;
    if (screen !== "battle") {
      if (openingActive) {
        const line = adv?.lines[Math.min(adv.idx, adv.lines.length - 1)];
        const scene = line?.scene ?? "";
        if (scene === "arrive" || scene === "farewell") url = null; // 王国BGM（ホームBGM）
        else if (playerName) url = storyBgmForestUrl; // アバター作成完了〜森BGM
        else {
          url = ""; // タイトルタップ後〜アバター作成完了まで無音
          // 完了した瞬間に遅れず鳴るよう取得＋デコードだけ済ませる
          void loadAudioBuffer(storyBgmForestUrl);
        }
      } else if (screen === "select") url = storyBgmMapUrl; // nda-story-map-bgm-v1 マップ画面
      else if (adv && (adv.bg === bgForest || adv.bg === bgForestDeep || adv.bg === bgDemiraForest || adv.bg === bgForestShrine || adv.bg === bgEp2Forest)) url = storyBgmForestUrl;
      else if (adv && (adv.bg === bgGrassland || adv.bg === bgNidiaPlains)) url = storyBgmPlainsUrl;
      else if (play && screen !== "select") {
        if (play.ep.n === 2 || play.ep.n === 3) url = storyBgmForestUrl;
        else if (play.ep.n === 4) url = storyBgmPlainsUrl;
      }
    }
    onStoryBgmChange?.(url);
  }, [adv, play, screen, openingActive, opStage, playerName, onStoryBgmChange]); // nda-firstflow-bgm-v1 アバター作成完了の瞬間に森BGMへ
  useEffect(() => () => onStoryBgmChange?.(null), [onStoryBgmChange]);
  const currentEnemyRaw = play ? enemyFor(play.ep, play.wave) : null;
  // nda-story-enemy-preview-v1: 出現画面のHP/こうげき/Lvは実戦値と
  // 同じ計算で出す。実戦は battle.tsx が enemyAtk×0.65→種類倍率→
  // Lv適用（HP上昇は半分、敵Lvは味方平均-5との高い方）するため、
  // 事前表示も同じ式を通す（女王HP1714/攻撃80→実戦1857/60の差）。
  const currentEnemy = (() => {
    if (!currentEnemyRaw) return null;
    const e = currentEnemyRaw;
    if (e.foeCardNames?.length) return e;
    const partyAvgLv = Math.max(1, Math.round(
      deck.cards.reduce((a, c) => a + getCardLevel(c.id).lv, 0) / Math.max(1, deck.cards.length),
    ));
    const enemyLv = clampLv(Math.max(e.lv, partyAvgLv - 5));
    const atkBase = Math.max(18, Math.min(48, Math.round(e.atk * 0.65)));
    const atkMain = Math.max(14, Math.min(52, Math.round(atkBase * (e.kind.atk ?? 1))));
    const scaled = scaledStats({ hp: e.hp, atk: atkMain, spd: e.kind.spd ?? 34 }, enemyLv);
    return {
      ...e,
      dispLv: enemyLv,
      dispHp: Math.round(e.hp + (scaled.hp - e.hp) * 0.5),
      dispAtk: scaled.atk,
    };
  })();

  // nda-conv-dot-grad-v1: 会話窓のキャラごと基調色
  const convPalette = (who: string) => {
    switch (who) {
      case "チュリア": return { body: "linear-gradient(180deg,#f0f7ff,#d6e4ff 45%,#e3d4ff 100%)", plate: "linear-gradient(90deg,#2563eb,#7c3aed)", edge: "#6d28d9", dot: "rgba(109,40,217,.16)", shade: "rgba(37,99,235,.20)" }; // 青と紫
      case "レイ": return { body: "linear-gradient(180deg,#ffffff,#eafff2 50%,#c8f7d4)", plate: "linear-gradient(180deg,#22c55e,#15803d)", edge: "#16a34a", dot: "rgba(22,163,74,.16)", shade: "rgba(22,163,74,.18)" }; // 緑と白
      case "カイル": return { body: "linear-gradient(180deg,#fff8f2,#ffe3d3 50%,#f3d9c2)", plate: "linear-gradient(90deg,#dc2626,#92400e)", edge: "#b45309", dot: "rgba(180,83,9,.16)", shade: "rgba(220,38,38,.16)" }; // 赤と茶
      case "メリア": return { body: "linear-gradient(180deg,#fdfff0,#f0f9b8 55%,#dff28a)", plate: "linear-gradient(180deg,#a3c614,#65a30d)", edge: "#84cc16", dot: "rgba(101,163,13,.16)", shade: "rgba(101,163,13,.18)" };
      case "アミーナ": return { body: "linear-gradient(180deg,#ffffff,#e0f2fe 50%,#bae6fd)", plate: "linear-gradient(90deg,#0284c7,#d9a83c)", edge: "#0284c7", dot: "rgba(2,132,199,.16)", shade: "rgba(217,168,60,.20)" }; // 空色と金
      case "ハディオパトラ": return { body: "linear-gradient(180deg,#fffbeb,#fef3c7 50%,#fde68a)", plate: "linear-gradient(90deg,#b45309,#0284c7)", edge: "#b45309", dot: "rgba(180,83,9,.16)", shade: "rgba(2,132,199,.18)" }; // 金と空色（女王）
      case "ルミ": return { body: "linear-gradient(180deg,#f4fbff,#d3efff 55%,#a8dcff)", plate: "linear-gradient(180deg,#38bdf8,#0369a1)", edge: "#0284c7", dot: "rgba(2,132,199,.16)", shade: "rgba(2,132,199,.18)" };
      case "???": return { body: "linear-gradient(180deg,#faf5ff,#e9d5ff 55%,#d8b4fe)", plate: "linear-gradient(180deg,#a855f7,#6d28d9)", edge: "#7c3aed", dot: "rgba(124,58,237,.16)", shade: "rgba(124,58,237,.18)" };
      default: return { body: "linear-gradient(180deg,#ffffff,#e8f4ff 55%,#cfe8ff)", plate: "linear-gradient(180deg,#d9a83c,#a87b14)", edge: "#c9962e", dot: "rgba(201,150,46,.15)", shade: "rgba(56,150,220,.16)" };
    }
  };
  const renderAdv = () => {
    if (!adv) return null;
    const line = adv.lines[Math.min(adv.idx, adv.lines.length - 1)]!;
    const scene = line.scene ?? "";
    const isDark = adv.dark || scene === "dark";
    // nda-kyle-farewell-bg-v1: 別れ場面だけ専用背景。到着は従来の王国門
    const bg = scene === "farewell" ? bgKyleFarewell : scene === "arrive" ? bgKingdom : adv.bg;
    const showCast = !isDark && scene !== "statue" && scene !== "hide";
    const ambush = scene === "ambush" || scene === "pinch" || scene === "rustle";
    // 背景スクロール速度は場面で変える：案内中は歩く速さ、
    // 襲撃は寄り、別れ・通常会話はゆっくり漂う
    // nda-plaza-gacha-natural-v2 (2026-12-29 未來スクショ指摘
    // 「ガチャの位置とサイズおかしい」): 根本は元絵で、機械が
    // 右端に巨大に貼られ、絵も3:4でスマホ縦coverでは左右が
    // 大きく切れていた。元絵を縦長(1:2)に描き直し、機械は
    // 石像の右手に石像と釣り合う大きさ(高さ約14%)で画面内に
    // 余白を持って立たせた。表示は通常の単一cover・中央で、
    // 96%寄せやcontain等の小手先はしない。
    // 森背景は森シーン（bgForest/bgForestDeep）だけのまま。
    const isPlazaBg = bg === bgPlaza;
    const isFarewellBg = bg === bgKyleFarewell;
    const isDemiraBg = bg === bgDemiraForest;
    const isShrineBg = bg === bgForestShrine;
    const isPlainsBg = bg === bgNidiaPlains;
    const isEp2ForestBg = bg === bgEp2Forest;
    const bgAnim = isPlazaBg ? "ndaAdvKenBurnsPlaza 26s ease-in-out infinite alternate"
      // 別れ背景は縦長で城・城門・アリーナ・分かれ道を全部見せたいので緩い寄りだけ
      : isFarewellBg || isPlainsBg ? "ndaAdvKenBurnsPlaza 34s ease-in-out infinite alternate"
      : scene === "escort" ? "ndaAdvKenBurnsFast 9s ease-in-out infinite alternate"
      : scene === "ambush" || scene === "pinch" ? "ndaAdvZoomIn 2.6s ease-out both"
      : scene === "arrive" ? "ndaAdvKenBurns 34s ease-in-out infinite alternate"
      : "ndaAdvKenBurns 26s ease-in-out infinite alternate";
    const panX = ((adv.idx % 5) - 2) * 0.55; // 行が進むごとにカメラが少しずつ寄る
    // nda-story-cast-two-v4: 表示は現在話者＋直前の別話者の最大2体。
    // 地の文では直近の話者1体だけ。???は実話者へ解決して数え、
    // 選択肢の返信でキャストは増やさない（返信行が進んだ時点で
    // その話者＋直前話者の2体に切り替わる）。
    const resolveWho = (l: Line): string => l.who === "???"
      ? (l.scene === "hide" || l.scene === "pop" ? "チュリア"
        : l.scene === "kyle-in" ? "カイル"
        : l.scene === "amina-in" ? "アミーナ"
        : /待って|マスターさん/.test(l.text) ? "レイ" : "カイル")
      : l.who;
    const recentSpeakers: string[] = [];
    for (let j = Math.min(adv.idx, adv.lines.length - 1); j >= 0 && recentSpeakers.length < 2; j--) {
      const w = resolveWho(adv.lines[j]!);
      if (w && !recentSpeakers.includes(w)) recentSpeakers.push(w);
    }
    const visibleWho = new Set(line.who ? recentSpeakers : recentSpeakers.slice(0, 1));
    const prevSpeaker = line.who ? (recentSpeakers[1] ?? "") : "";
    // nda-story-cast-sides-v1: 全キャラ（チュリア等の妖精含む）を
    // 左右どちらにも置けるよう、登場順に左→右と割り当てる。
    // 新しい話者は直前話者の反対側へ入り、その側の旧保持者と
    // 入れ替わる。中央上固定のスロットは使わない。
    const castWho = new Set(adv.cast.map((c) => c.who));
    const sideOf = new Map<string, "left" | "right">();
    let lastSpeaker = "";
    for (let j = 0; j <= Math.min(adv.idx, adv.lines.length - 1); j++) {
      const l = adv.lines[j]!;
      const w = resolveWho(l);
      if (!l.who || !w || !castWho.has(w)) continue;
      if (!sideOf.has(w)) {
        const side: "left" | "right" = !lastSpeaker || !sideOf.has(lastSpeaker)
          ? "left"
          : sideOf.get(lastSpeaker) === "left" ? "right" : "left";
        for (const [k, v] of Array.from(sideOf)) {
          if (v === side && k !== lastSpeaker) sideOf.delete(k);
        }
        sideOf.set(w, side);
      }
      lastSpeaker = w;
    }
    return (
      <div className="font-dot fixed inset-0 z-40 overflow-hidden"
        data-nda-plaza-bg={isPlazaBg && !isDark ? "ancient-v5" : undefined}
        data-nda-kyle-farewell-bg={isFarewellBg && !isDark ? "v1" : undefined}
        data-nda-demira-forest-bg={isDemiraBg && !isDark ? "v1" : undefined}
        data-nda-forest-shrine-bg={isShrineBg && !isDark ? "v1" : undefined}
        data-nda-nidia-plains-bg={isPlainsBg && !isDark ? "v1" : undefined}
        data-nda-ep2-forest-bg={isEp2ForestBg && !isDark ? "v1" : undefined}
        style={{ background: "#1a1206" }}
        onClick={advanceAdv} role="button" aria-label="会話を進める">
        {(scene === "ambush" || scene === "kyle-in") && (
          <div key={`shake-${adv.idx}`} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]"
            style={{ animation: "ndaAdvShake .45s ease both", boxShadow: "inset 0 0 120px rgba(0,0,0,.55)" }} />
        )}
        {!isDark && bg && (
          <>
            {/* 遠景：ぼかして大きく、近景より遅く動く二層パララックス */}
            <div key={`far-${bg}`} aria-hidden="true" className="absolute -inset-[4%]"
              style={{
                backgroundImage: `url(${bg})`,
                backgroundSize: "cover",
                backgroundPosition: isPlazaBg ? "50% 50%" : isFarewellBg ? "50% 22%" : isPlainsBg ? "58% 30%" : "50% 30%", backgroundRepeat: "no-repeat",
                filter: "blur(7px) brightness(.82) saturate(1.1)",
                opacity: 0.75,
                transform: `translateX(${-panX * 0.4}%)`, transition: "transform 1.4s ease",
                animation: "ndaAdvFade .7s ease both",
              }} />
            <div key={`near-${bg}`} aria-hidden="true" className="absolute inset-0 overflow-hidden"
              style={{ transform: `translateX(${isPlazaBg ? panX * 0.3 : panX}%)`, transition: "transform 1.4s ease", animation: "ndaAdvFade .7s ease both" }}>
              <div aria-hidden="true" className="absolute -inset-[3%]"
                style={{
                  backgroundImage: `url(${bg})`,
                  // 広場新絵は機械まで画面内なので通常の中央cover
                  // (PC横でも石像・機械が切れないよう縦は中央)
                  backgroundSize: "cover",
                  backgroundPosition: isPlazaBg ? "50% 50%" : isFarewellBg ? "50% 22%" : isPlainsBg ? "58% 30%" : "50% 30%", backgroundRepeat: "no-repeat",
                  animation: bgAnim,
                }} />
            </div>
            <StoryParticles kind={scene === "ambush" || scene === "pinch" ? "mist" : particleKindForBg(bg)} count={scene === "escort" ? 9 : 12} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(180deg, rgba(26,16,2,.18), transparent 30%, transparent 62%, rgba(26,16,2,.42))" }} />
          </>
        )}
        {isDark && <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 45%, #241a0c 0%, #000 72%)" }} />}
        {scene === "pinch" && <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ animation: "ndaAdvPinch .55s linear infinite" }} />}
        <div className="relative mx-auto flex h-full w-full max-w-[680px] flex-col" style={{ height: "100dvh" }}>
          {/* 立ち絵・敵の舞台: nda-story-cast-behind-v3 会話窓(z-20)
              より必ず後ろ。舞台に z-0 の重なり文脈を作り、話者の
              zIndex 30/31 が窓の上へ出ないようにする */}
          <div className="relative z-0 min-h-0 flex-1" data-nda-story-stage="behind-window">
            {ambush && (
              <img src={dopaBossAura} alt="" draggable={false} aria-hidden="true"
                className="pointer-events-none absolute select-none"
                style={{ width: "min(560px,96vw)", aspectRatio: "1", left: "50%", bottom: "4%", marginLeft: "min(-280px,-48vw)", opacity: 0.8, animation: "ndaAdvSpin 16s linear infinite" }} />
            )}
            {ambush && pickStoryEnemyKinds("forest", 5000, 3).map((kind, i) => {
              return (
                <span key={i} aria-hidden="true" className="absolute block"
                  style={{
                    width: i === 1 ? "34%" : "27%", aspectRatio: "1", bottom: i === 1 ? "16%" : "8%",
                    left: i === 0 ? "4%" : i === 1 ? "33%" : "68%",
                    ...enemySpriteStyle(kind),
                    filter: `${kind.hue ? `hue-rotate(${kind.hue}deg) ` : ""}drop-shadow(0 10px 14px rgba(0,0,0,.55))`,
                    animation: scene === "rustle" ? "ndaAdvRustle .4s linear infinite" : "ndaAdvBob 1.6s ease-in-out infinite",
                  }} />
              );
            })}
            {(scene === "chest" || scene === "chest-open") && (
              <div aria-hidden="true" className="pointer-events-none absolute z-[4] flex flex-col items-center"
                style={{ left: "50%", bottom: "6%", transform: "translateX(-50%)" }}>
                {scene === "chest-open" && (
                  <div className="mb-1 flex items-center gap-2 rounded-full px-5 py-1.5"
                    style={{ background: "rgba(90,58,0,.88)", border: "2.5px solid #ffd978", animation: "ndaAdvCoinPop .6s cubic-bezier(.2,1.6,.4,1) both" }}>
                    <img src={cpCoin} alt="" draggable={false} className="select-none" style={{ width: 30, height: 28, objectFit: "contain" }} />
                    <span className="text-[24px] font-black leading-none" style={{ color: "#ffe27a" }}>+300ジュエル</span>
                  </div>
                )}
                <img src={chestGold} alt="" draggable={false} className="select-none"
                  style={{ width: "min(240px,52vw)", objectFit: "contain", filter: "drop-shadow(0 14px 22px rgba(0,0,0,.55)) drop-shadow(0 0 26px rgba(167,139,250,.85))", animation: scene === "chest-open" ? "ndaAdvChest .8s cubic-bezier(.2,1.4,.4,1) both" : "ndaAdvBob 1.8s ease-in-out infinite" }} />
              </div>
            )}
            {adv.cast.map((c, i) => {
              const speaking = resolveWho(line) === c.who && !!line.who;
              // チュリア・カイルは他者・地の文の間もシーンに反応して表情を変える
              const reiExpr = c.who === "レイ" && speaking ? reiExprFor(line.text) : null; // nda-rei-mouth-v1
              const kyleExpr = c.who === "カイル" ? kyleExprFor(line.who, line.text, scene) : null; // nda-kyle-mouth-v1 他者の台詞でも表情反応、口パクは本人の台詞だけ
              const face = c.who === "チュリア"
                ? churiaFaceFor(line.who, line.text, scene)
                : kyleExpr
                  ? (speaking && mouthOpen ? KYLE_FACES[kyleExpr].open : KYLE_FACES[kyleExpr].closed)
                  : reiExpr
                    ? (mouthOpen ? REI_FACES[reiExpr].open : REI_FACES[reiExpr].closed)
                    : speaking ? (faceFor(line.who, line.text, scene) ?? c.img) : c.img;
              // カイル・メリアは実際に登場する行より前は一切出さない。
              // 登場行＝本人の初台詞／カイルはkyle-in／メリアはmeria
              // 場面／レイが名前を呼んで気づく行、のうち最も早いもの。
              // 第1話では暗転・広場・石像・チュリア会話・宝箱・襲撃の
              // 間は2人とも非表示で、カイルは助けに入る行、メリアは
              // 自己紹介の行から現れる。再会話でも同じ扱い。
              const appearIdx = (who: string, sceneName: string) => adv.lines.findIndex((l) =>
                l.who === who || l.scene === sceneName
                || (l.who === "レイ" && l.text.includes(who)));
              const kyleIdx = appearIdx("カイル", "kyle-in");
              const meriaIdx = appearIdx("メリア", "meria");
              const lumiIdx = adv.lines.findIndex((l) => l.who === "ルミ");
              const lumiNotYet = c.who === "ルミ" && lumiIdx >= 0 && adv.idx < lumiIdx;
              // nda-story-cast-big-v1: レイは自己紹介の行から（第2話「待って！」の声だけでは出さず、チュリアも大きく見せない）
              const reiIdx = adv.lines.findIndex((l) => l.who === "レイ");
              const reiNotYet = c.who === "レイ" && reiIdx >= 0 && adv.idx < reiIdx;
              const kyleNotYet = c.who === "カイル" && kyleIdx >= 0 && adv.idx < kyleIdx;
              // アミーナは登場する行（amina-in／本人の初台詞）より前は出さない
              const aminaIdx = adv.lines.findIndex((l) => l.who === "アミーナ" || l.scene === "amina-in");
              const aminaNotYet = c.who === "アミーナ" && aminaIdx >= 0 && adv.idx < aminaIdx;
              // 女王ハディオパトラは登場する行（本人の初台詞／queen-boss・queen-free場面）より前は出さない
              const queenIdx = adv.lines.findIndex((l) => l.who === "ハディオパトラ" || l.scene === "queen-boss" || l.scene === "queen-free");
              const queenNotYet = c.who === "ハディオパトラ" && queenIdx >= 0 && adv.idx < queenIdx;
              const meriaNotYet = c.who === "メリア" && meriaIdx >= 0 && adv.idx < meriaIdx;
              // 第1話の別れ：人混みへ消えていく地の文では2人とも退場
              const vanished = ((c.who === "カイル" || c.who === "メリア")
                && scene === "farewell" && !line.who && line.text.includes("消えていった"))
                || ((c.who === "アミーナ" || c.who === "ハディオパトラ") && scene === "amina-out" && !line.who);
              // チュリアは石像を調べた後のpop場面で初めて現れる。
              // それより前の行では立ち絵を一切出さない。
              const churiaPopIdx = adv.lines.findIndex((l) => l.scene === "pop");
              const churiaNotYet = c.who === "チュリア" && churiaPopIdx >= 0 && adv.idx < churiaPopIdx;
              // 退場も一瞬で消さず、横へ下がりながらフェードアウト
              const onStage = showCast && visibleWho.has(c.who) && !churiaNotYet && !kyleNotYet && !meriaNotYet && !lumiNotYet && !reiNotYet && !aminaNotYet && !queenNotYet && !vanished;
              // nda-story-cast-sides-v1: 左右どちらのスロットにも置ける。
              // 人間は大きく、妖精（チュリア・ルミ・メリア）は小さく低く。
              // 1体だけの時は少し中央寄りの左右どちらか（中央固定なし）。
              // 本来の向き（c.side）と反対側では反転して内側を向かせる。
              const side = sideOf.get(c.who) ?? c.side;
              const flip = side !== c.side;
              const alone = visibleWho.size <= 1;
              const humanWidth = c.who === "カイル" ? 62 : c.who === "レイ" ? 52 : 56; // nda-rei-mouth-v1 レイ新絵は縦長
              const slot = c.small
                ? side === "left"
                  ? { left: alone ? "16%" : "5%", bottom: "22%", width: "18%" }
                  : { left: alone ? "66%" : "77%", bottom: "22%", width: "18%" }
                : side === "left"
                  ? { left: alone ? "6%" : "-2%", bottom: "-14%", width: `${humanWidth}%` }
                  : { left: `${(alone ? 94 : 102) - humanWidth}%`, bottom: "-14%", width: `${humanWidth}%` };
              // 直前話者（2体目の聞き手）は後ろで暗く下げる
              const wasPrev = !speaking && prevSpeaker === c.who;
              const narration = !line.who;
              const towardCenter = parseFloat(slot.left) + parseFloat(slot.width) / 2 < 50 ? 1 : -1;
              return (
                <div key={`${c.who}-${i}`} aria-hidden="true"
                  data-nda-story-cast="v3-two" data-who={c.who} data-side={side}
                  data-speaking={speaking && onStage ? "1" : wasPrev && onStage ? "prev" : "0"}
                  data-nda-rei-mouth={reiExpr ? (mouthOpen ? "open" : "closed") : undefined}
                  data-nda-rei-expr={reiExpr ?? undefined}
                  data-nda-kyle-mouth={kyleExpr && speaking ? (mouthOpen ? "open" : "closed") : undefined}
                  data-nda-kyle-expr={kyleExpr ?? undefined}
                  className="pointer-events-none absolute select-none"
                  style={{
                    left: slot.left, bottom: slot.bottom, width: slot.width,
                    opacity: onStage ? 1 : 0,
                    visibility: onStage ? "visible" : "hidden",
                    // 話者は前へ・少し大きく、聞き手は後ろへ、直前話者は
                    // さらに後ろへ。退場時は来た側へ下がりながら消える
                    transform: (!onStage
                      ? `translateX(${towardCenter > 0 ? "-34%" : "34%"}) translateY(4%) scale(.94)`
                      : speaking
                        ? `translateX(${towardCenter * (c.small ? 2 : 3)}%) translateY(${c.small ? "-3%" : "-1.2%"}) scale(${c.small ? 1.12 : 1.06})`
                        : wasPrev
                          ? "translateX(0) translateY(2.5%) scale(.93)"
                          : narration
                            ? "translateX(0) translateY(1%) scale(.98)"
                            : "translateX(0) translateY(1.5%) scale(.96)")
                      + (flip ? " scaleX(-1)" : ""),
                    transformOrigin: "50% 100%",
                    filter: !onStage || speaking
                      ? "brightness(1.06) saturate(1.06) drop-shadow(0 10px 18px rgba(0,0,0,.55))"
                      : wasPrev
                        ? "brightness(.45) saturate(.62) drop-shadow(0 6px 12px rgba(0,0,0,.5))"
                        : narration
                          ? "brightness(.8) saturate(.85) drop-shadow(0 8px 16px rgba(0,0,0,.5))"
                          : "brightness(.58) saturate(.72) drop-shadow(0 8px 16px rgba(0,0,0,.5))",
                    transition: "filter .3s ease, transform .45s cubic-bezier(.2,1.2,.3,1), opacity .45s ease, visibility .45s, left .45s ease, bottom .45s ease, width .45s ease",
                    // 話者が最前面。妖精は自分の主人より前だが、話者には
                    // 必ず後ろ。直前話者は全員の一番後ろ
                    zIndex: speaking ? (c.small ? 31 : 30) : wasPrev ? 8 : c.small ? 12 : 10,
                  }}>
                  <img src={face} alt="" draggable={false} decoding="async"
                    className="block h-auto w-full select-none"
                    style={{
                      // 浮遊・登場アニメは内側imgだけに付け、外側の話者
                      // transform/filterを上書きさせない
                      animation: !onStage ? undefined
                        : scene === "pop" && c.who === "チュリア" && line.who === "チュリア" ? "ndaAdvPop .55s cubic-bezier(.2,1.6,.4,1)"
                        : c.who === "レイ" || c.who === "カイル" ? "ndaReiSway 2.6s ease-in-out infinite" // nda-rei-sway-v1 / nda-kyle-mouth-v1 会話時gif風揺れ
                        : c.small ? `ndaAdvFloat 2.2s ease-in-out ${i * 0.35}s infinite`
                        : side === "left" ? "ndaAdvEnterLeft .5s ease" : "ndaAdvEnterRight .5s ease",
                      transformOrigin: c.who === "レイ" || c.who === "カイル" ? "50% 100%" : undefined,
                    }} />
                </div>
              );
            })}
            <button type="button" data-nda-story-auto="v2" aria-pressed={autoAdv}
              aria-label={autoAdv ? "AUTOを解除" : "AUTOで会話を自動送り"}
              className="nda-adv-btn absolute left-3 z-20 rounded-full px-4 py-2 text-[14px] font-black"
              style={{ top: "max(2.5rem, calc(env(safe-area-inset-top, 0px) + 0.75rem))", ...(autoAdv
                ? { background: "linear-gradient(180deg,#ffe27a,#f4b92f)", color: "#5a3a00", border: "2px solid #a87b14", boxShadow: "0 4px 16px rgba(244,185,47,.65)" }
                : { background: "rgba(43,28,8,.72)", color: "#ffe9a8", border: "2px solid rgba(255,217,120,.75)" }) }}
              onClick={(e) => { e.stopPropagation(); toggleAutoAdv(); }}>
              {autoAdv ? "AUTO中" : "AUTO"}
            </button>
            <button type="button" data-nda-story-speed="v1" aria-pressed={advSpeed === 2}
              aria-label={advSpeed === 2 ? "会話を通常速度に戻す" : "会話を2倍速にする"}
              className="nda-adv-btn absolute left-3 z-20 rounded-full px-4 py-2 text-[14px] font-black"
              style={{ top: "calc(max(2.5rem, calc(env(safe-area-inset-top, 0px) + 0.75rem)) + 3rem)", ...(advSpeed === 2
                ? { background: "linear-gradient(180deg,#ffe27a,#f4b92f)", color: "#5a3a00", border: "2px solid #a87b14", boxShadow: "0 4px 16px rgba(244,185,47,.65)" }
                : { background: "rgba(43,28,8,.72)", color: "#ffe9a8", border: "2px solid rgba(255,217,120,.75)" }) }}
              onClick={(e) => { e.stopPropagation(); toggleAdvSpeed(); }}>
              {advSpeed === 2 ? "2倍速中" : "2倍速"}
            </button>
            {(
              <button type="button" aria-label={openingActive ? "ストーリーをスキップして操作チュートリアルへ進む" : "会話をスキップ"} data-nda-story-skip="v3"
                className="nda-adv-btn absolute right-3 z-10 rounded-full px-4 py-2 text-[14px] font-black"
                style={{ top: "max(2.5rem, calc(env(safe-area-inset-top, 0px) + 0.75rem))", background: "rgba(43,28,8,.72)", color: "#ffe9a8", border: "2px solid rgba(255,217,120,.75)" }}
                onClick={(e) => { e.stopPropagation(); skipAdv(); }}>
                スキップ
              </button>
            )}
            {/* nda-story-choice-overlay-v1: 選択肢は舞台内の絶対配置
                オーバーレイ。通常フローに入れると舞台が縮んで立ち絵・
                妖精が上へずれるため、配置計算に一切影響させない。
                会話窓の上（舞台下端）に重ね、顔・妖精には被らない。 */}
            {line.choice && adv.picked?.[adv.idx] == null && lineDone && (
              <div data-nda-story-choice="overlay-v1" className="absolute inset-x-0 bottom-3 z-30 flex flex-col items-center gap-3 px-6" style={{ animation: "ndaAdvRise .3s ease both" }}>
                {line.choice.options.map((opt, i) => (
                  <button key={opt} type="button" aria-label={`選択肢：${opt}`}
                    className="nda-adv-btn nda-story-choice-btn font-dot w-[min(360px,86vw)] px-6 py-3.5 text-[19px] font-black"
                    data-nda-story-choice-btn="dot-v1"
                    style={opt === "はい"
                      ? { background: "radial-gradient(rgba(255,255,255,.45) 1.4px,transparent 1.6px) 0 0/9px 9px,linear-gradient(180deg,#ff8a7a 0 48%,#e8321e 49% 100%)", color: "#ffffff", border: "none", boxShadow: "inset 0 0 0 3px #5f0d04,inset 0 0 0 5px rgba(255,255,255,.85)", textShadow: "2px 2px 0 rgba(90,10,0,.9)" }
                      : opt === "いいえ"
                        ? { background: "radial-gradient(rgba(255,255,255,.45) 1.4px,transparent 1.6px) 0 0/9px 9px,linear-gradient(180deg,#7cc7ff 0 48%,#1e6fe8 49% 100%)", color: "#ffffff", border: "none", boxShadow: "inset 0 0 0 3px #062a5f,inset 0 0 0 5px rgba(255,255,255,.85)", textShadow: "2px 2px 0 rgba(0,30,90,.9)" }
                        : { background: "radial-gradient(rgba(217,154,18,.35) 1.4px,transparent 1.6px) 0 0/9px 9px,linear-gradient(180deg,#ffffff 0 48%,#dff1ff 49% 100%)", color: "#4a3200", border: "none", boxShadow: "inset 0 0 0 3px #5a3a00,inset 0 0 0 5px #fff3cf", textShadow: "1px 1px 0 rgba(255,255,255,.7)" }}
                    onClick={(e) => { e.stopPropagation(); pickChoice(i); }}>
                    {renderConvText(opt)}
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* 会話窓（nda-conv-dot-grad-v1: 高ドット質感＋キャラごと基調グラデ。
              生成画像風装飾なし・文字は濃色で読みやすさ維持） */}
          <div className="relative z-20 px-3 pb-4" data-nda-conv-window="dot-grad-v1" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
            {line.who && (
              <div key={line.who} className="relative z-10 ml-4 inline-block rounded-t-2xl px-5 py-1.5 text-[17px] font-black"
                style={{ animation: "ndaAdvNamePop .35s cubic-bezier(.2,1.6,.4,1) both", background: convPalette(line.who).plate, color: "#ffffff", border: `2.5px solid ${convPalette(line.who).edge}`, borderBottom: "none", textShadow: "0 2px 0 rgba(0,0,0,.45)", boxShadow: "inset 0 2px 0 rgba(255,255,255,.45), 3px 0 0 rgba(0,0,0,.18)" }}>
                {line.who}
              </div>
            )}
            <div data-nda-conv="dot-grad-v1" className="relative overflow-hidden rounded-3xl px-7 pb-7 pt-5"
              style={{
                // 高ドット: 細かいドット格子＋キャラ基調グラデ（地の文は白＋空色）
                background: isDark
                  ? `radial-gradient(rgba(255,255,255,.14) 1.1px, transparent 1.5px) 0 0 / 7px 7px, linear-gradient(180deg, rgba(24,16,40,.92), rgba(8,6,18,.94))`
                  : `radial-gradient(${convPalette(line.who).dot} 1.2px, transparent 1.6px) 0 0 / 7px 7px, ${convPalette(line.who).body}`,
                border: `3px solid ${convPalette(line.who).edge}`,
                boxShadow: `0 12px 32px rgba(0,0,0,.5), inset 0 0 0 2px rgba(255,255,255,.6), inset 0 -10px 18px ${convPalette(line.who).shade}, 4px 4px 0 rgba(0,0,0,.22)`,
                minHeight: 118,
                transition: "background .35s ease, border-color .35s ease",
              }}>
              {/* 上端のドット帯（キャラ基調色・生成装飾なし） */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 block h-[7px]"
                style={{ background: `repeating-linear-gradient(90deg, ${convPalette(line.who).edge} 0 7px, rgba(255,255,255,.85) 7px 14px)`, opacity: isDark ? 0.5 : 0.9 }} />
              <p key={`line-${adv.idx}`} className="relative text-[19px] font-bold leading-[1.65]"
                style={{ color: isDark ? "#f3e5c0" : "#4a3200", animation: "ndaAdvRise .28s ease both" }}>
                <TypeText key={`${adv.idx}-${line.text}`} text={line.text} forceFull={forceFull} onDone={setLineDone} dark={isDark} speed={advSpeed}
                  onProgress={(shown) => { // nda-rei-mouth-v1 / nda-kyle-mouth-v1 レイ・カイルの台詞だけ、文字送り3文字ごとに口を開閉（句読点・空白・表示完了では閉じる）
                    if ((line.who !== "レイ" && line.who !== "カイル" && !(line.who === "???" && line.scene === "kyle-in")) || shown <= 0 || shown >= line.text.length) { setMouthOpen(false); return; }
                    const ch = line.text[shown - 1];
                    setMouthOpen(!/[、。！？…・\s「」『』]/.test(ch) && Math.floor((shown - 1) / 3) % 2 === 0);
                  }} />
              </p>
              {lineDone && !(line.choice && adv.picked?.[adv.idx] == null) && (
                <span aria-hidden="true" className="absolute bottom-2 right-5 text-[18px] font-black"
                  style={{ color: "#b97e14", animation: "ndaAdvNext .8s ease-in-out infinite" }}>▼</span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const bigButton = (label: string, onClick: () => void, sub?: string) => (
    <button type="button" onClick={onClick}
      className="nda-adv-btn font-dot w-full rounded-3xl px-6 py-4 text-[20px] font-black"
      style={{ background: "linear-gradient(180deg,#ffe27a,#f4b92f)", color: "#5a3a00", border: "3px solid #a87b14", boxShadow: "0 8px 22px rgba(122,82,0,.45)" }}>
      {label}
      {sub && <span className="block text-[13px] font-bold" style={{ color: "#8a5f10" }}>{sub}</span>}
    </button>
  );

  // オープニングの場面ボタン（石像を調べる／森へ進む）
  if (inOpening && !adv && (opStage === "statue-btn" || opStage === "forest-btn")) {
    const statue = opStage === "statue-btn";
    return (
      <div className="font-dot fixed inset-0 z-40 overflow-hidden"
        data-nda-plaza-bg={statue ? "ancient-v5" : undefined}
        data-nda-demira-forest-bg={!statue ? "v1" : undefined}
        style={{ background: "#1a1206" }}>
        <style>{ADV_CSS}</style>
        <div aria-hidden="true" className="absolute inset-0"
          style={{
            backgroundImage: `url(${statue ? bgPlaza : bgDemiraForest})`,
            // nda-plaza-gacha-natural-v2: 石像画面も通常の中央cover
            // （機械まで画面内）。森へ進む画面は第1話専用の森背景。
            backgroundSize: "cover",
            backgroundPosition: statue ? "50% 50%" : "50% 30%", backgroundRepeat: "no-repeat",
            animation: statue ? "ndaAdvFade .6s ease both" : "ndaAdvScroll 7s ease-in-out infinite alternate",
          }} />
        <StoryParticles kind={statue ? "spark" : "leaf"} count={10} />
        {statue && (
          <span aria-hidden="true" className="pointer-events-none absolute block rounded-full"
            style={{ width: "min(300px,72vw)", aspectRatio: "1", left: "50%", top: "16%", marginLeft: "min(-150px,-36vw)", background: "radial-gradient(circle,rgba(255,233,168,.5) 0%,rgba(255,233,168,0) 68%)", animation: "ndaAdvVignettePulse 2.2s ease-in-out infinite" }} />
        )}
        {!statue && (
          <img src={faceChuriaHappy} alt="" draggable={false} aria-hidden="true" decoding="async"
            className="absolute select-none"
            style={{ right: "5%", bottom: "20%", height: "34%", maxWidth: "34%", objectFit: "contain", objectPosition: "bottom", filter: "drop-shadow(0 8px 18px rgba(0,0,0,.5))", animation: "ndaAdvBob 1.8s ease-in-out infinite" }} />
        )}
        <div className="relative mx-auto flex h-full w-full max-w-[680px] flex-col justify-end px-4"
          style={{ height: "100dvh", paddingBottom: "max(1.4rem, env(safe-area-inset-bottom))" }}>
          <p className="mb-3 text-center text-[17px] font-black"
            style={{ color: "#fff8e2", textShadow: "0 2px 0 rgba(58,38,0,.9), 0 0 18px rgba(0,0,0,.6)" }}>
            {statue ? "広場の真ん中に、石像がある" : "チュリアと一緒に、森の道を進もう"}
          </p>
          {bigButton(statue ? "石像を調べる" : "森へ進む", () => { playWhooshSe(); if (statue) runStatue(); else runMovie(); })}
          <button type="button" data-nda-story-skip="v3" aria-label="ストーリーをスキップして操作チュートリアルへ進む"
            className="nda-adv-btn font-dot mt-3 min-h-[48px] w-full rounded-3xl px-6 py-3 text-[16px] font-black"
            style={{ background: "rgba(43,28,8,.78)", color: "#ffe9a8", border: "2.5px solid rgba(255,217,120,.85)" }}
            onClick={() => openingSkipRef.current?.()}>
            ストーリースキップ（操作チュートリアルへ）
          </button>
        </div>
      </div>
    );
  }
  if (adv) return (<><style>{ADV_CSS}</style>{renderAdv()}</>);
  if (inOpening) {
    // プロフィール作成待ち（キャンセルされても詰まらないよう再表示ボタン）
    return (
      <div className="font-dot fixed inset-0 z-40 overflow-hidden" data-nda-plaza-bg="ancient-v5"
        style={{ background: "#1a1206" }}>
        <style>{ADV_CSS}</style>
        <div aria-hidden="true" className="absolute inset-0"
          style={{ backgroundImage: `url(${bgPlaza})`, backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat" }} />
        <div className="relative mx-auto flex h-full w-full max-w-[680px] flex-col justify-end px-4"
          style={{ height: "100dvh", paddingBottom: "max(1.4rem, env(safe-area-inset-bottom))" }}>
          {bigButton("アバターと名前を作る", () => onRequestProfile?.())}
        </div>
      </div>
    );
  }

  // ---- バトル ----
  if (screen === "battle" && play && currentEnemy) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto" style={{ background: "#120c04" }}>
        <Suspense fallback={<div className="font-dot nda-chunk-loading p-10 text-center text-[17px] font-black" style={{ color: "#ffe9a8" }}>バトル準備中…</div>}>
          <BattleView
            key={battleNonce}
            cards={cards}
            initialCardId={null}
            initialMode="cpu"
            initialDeck={{ cardIds: deck.cardIds, itemIds: deck.itemIds, nonce: battleNonce }}
            onGoSummon={() => {}}
            onBattleActiveChange={onBattleActiveChange}
            storyBattle={{
              nonce: battleNonce,
              enemyName: currentEnemy.kind.name,
              enemySprite: currentEnemy.kind.idx,
              enemyKindId: currentEnemy.kind.id,
              minionKindIds: currentEnemy.minions,
              enemyHp: currentEnemy.hp,
              enemyAtk: currentEnemy.atk,
              enemyLv: currentEnemy.lv,
              foeCardNames: currentEnemy.foeCardNames,
              foeScale: currentEnemy.foeScale,
              foeName: currentEnemy.foeName, // nda-story-grandprix-v1 大会相手名
              reiSupport: play.ep.n >= 3 && play.ep.n !== 22, // nda-companion-support-v1 レイ同行中1ターン目「レイの応援」（第22話レイ戦では出さない）
              kyleSupport: [8, 12, 14, 24].includes(play.ep.n), // nda-companion-support-v1 カイル援護（第8/12/14話＋第24話真・決勝）2ターン目
              startHp: Object.fromEntries(Object.entries(save.hp ?? {}).map(([k, v]) => [Number(k), v])), // HPはウェーブ間引き継ぎ
              areaId: play.ep.area,
              battleBg: BATTLE_BG_BY_EP[play.ep.n], // nda-story-battle-bg-v1 シーン別背景
              deckCardIds: deck.cardIds,
              deckItemIds: deck.itemIds,
              onEnd: onBattleEnd,
            }}
          />
        </Suspense>
      </div>
    );
  }

  // ---- 話タイトル／ウェーブ導入／ウェーブクリア／敗北／クリア ----
  if (play && (screen === "title" || screen === "encounter" || screen === "waveclear" || screen === "defeat" || screen === "clear")) {
    const ep = play.ep;
    return (
      <div className="font-dot fixed inset-0 z-40 overflow-hidden"
        data-nda-plaza-bg={ep.bg === bgPlaza ? "ancient-v5" : undefined}
        data-nda-nidia-plains-bg={ep.bg === bgNidiaPlains ? "v1" : undefined}
        data-nda-ep2-forest-bg={ep.bg === bgEp2Forest ? "v1" : undefined}
        style={{ background: "#1a1206" }}>
        <style>{ADV_CSS}</style>
        <div aria-hidden="true" className="absolute inset-0"
          style={{
            backgroundImage: `url(${ep.bg})`,
            // nda-plaza-gacha-natural-v2: 第1話タイトル等も通常の中央cover
            backgroundSize: "cover",
            backgroundPosition: ep.bg === bgPlaza ? "50% 50%" : ep.bg === bgNidiaPlains ? "58% 30%" : "50% 30%", backgroundRepeat: "no-repeat",
            animation: ep.bg === bgPlaza || (ep.bg === bgNidiaPlains && screen !== "encounter") ? "ndaAdvKenBurnsPlaza 30s ease-in-out infinite alternate"
              : screen === "encounter"
              ? (play.wave >= wavesOf(ep) ? "ndaAdvZoomIn 3.4s ease-out both" : "ndaAdvKenBurnsFast 2.6s ease-out both")
              : screen === "title" ? "ndaAdvKenBurns 30s ease-in-out infinite alternate"
              : screen === "clear" ? "ndaAdvKenBurns 36s ease-in-out infinite alternate"
              : "ndaAdvFade .6s ease both",
            filter: screen === "defeat" ? "grayscale(.55) brightness(.75)" : undefined,
          }} />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(26,16,2,.34), transparent 34%, transparent 58%, rgba(26,16,2,.55))" }} />
        {(screen === "title" || screen === "clear") && <StoryParticles kind={particleKindForBg(ep.bg)} count={10} />}
        <div className={`relative mx-auto flex h-full w-full max-w-[680px] flex-col items-center px-5 text-center ${screen === "clear" ? "justify-start overflow-y-auto py-6" : "justify-center"}`}
          style={{ height: "100dvh", paddingBottom: "max(1.2rem, env(safe-area-inset-bottom))" }}
          onClick={screen === "encounter" ? () => { setBattleNonce(Date.now()); setScreen("battle"); onBattleActiveChange?.(true); }
            : screen === "waveclear" ? () => { const f = afterWaveClearRef.current; afterWaveClearRef.current = null; f?.(); }
            : screen === "clear" && !clearReady ? () => setClearReady(true) : undefined}>
          {screen === "title" && (
            // nda-story-title-dot-v1 (2026-12-29 未來指示「ストーリー
            // 開始画面が微妙すぎる」): 白＋空色＋金のシンプルドット札へ
            // 作り直し。題名と地名の重複・飾り枠の文字被り・黒い丸ピル・
            // 間延びした中央配置をやめ、上部に章札、中央に白札
            // （題名・あらすじ・条件・初回報酬）、下部にはじめる／
            // マップへ戻るを safe-area 内に置く。導線は従来どおり。
            <div data-nda-story-title="dot-v1" className="flex h-full w-full max-w-[440px] flex-col items-center"
              style={{ animation: "ndaAdvIn .55s ease both", paddingTop: "max(.8rem, env(safe-area-inset-top))", paddingBottom: "max(.8rem, env(safe-area-inset-bottom))" }}>
              <p className="nda-story-top-gold shrink-0 whitespace-nowrap px-5 py-1.5 text-[15px] font-black">
                {ep.n <= 10 ? "第1章 ルーガリア編" : ep.n <= 14 ? "第2章 邪霊の欠片編" : ep.n <= 19 ? "第3章 ハディ編" : "第4章 アリーナバトルグランプリ編"}
              </p>
              <div className="nda-story-top-plate mt-auto w-full px-5 py-5">
                {ep.place !== ep.title && (
                  <p className="text-[14px] font-black" style={{ color: "#0284c7" }}>{ep.place}</p>
                )}
                <h2 className="font-black leading-tight" style={{ fontSize: "clamp(30px,9vw,40px)", overflowWrap: "anywhere", color: "#083a5c", animation: "ndaAdvSlam .6s cubic-bezier(.2,1.6,.4,1) .12s both" }}>{ep.title}</h2>
                <p className="mx-auto mt-2 max-w-[360px] text-[14px] font-bold leading-snug" style={{ color: "#155e75" }}>{ep.summary}</p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <span className="nda-story-top-legend whitespace-nowrap px-3 py-1 text-[13px] font-black">
                    {ep.noBattle ? "戦闘なし・会話のみ" : isBossEp(ep) ? `ボス戦・全${wavesOf(ep)}ウェーブ` : `全${wavesOf(ep)}ウェーブ`}
                  </span>
                  {!ep.noBattle && (
                    <span className="nda-story-top-legend whitespace-nowrap px-3 py-1 text-[13px] font-black">敵Lv{ep.lv}〜</span>
                  )}
                  {!ep.noBattle && (
                    <span className="nda-story-top-legend whitespace-nowrap px-3 py-1 text-[13px] font-black" data-nda-story-recommended="v1">
                      推奨Lv{ep.lv}・デッキ合計HP{deck.cards.reduce((a, c) => a + leveledHp(c), 0).toLocaleString()}（平均Lv{deck.cards.length ? Math.round(deck.cards.reduce((a, c) => a + getCardLevel(c.id).lv, 0) / deck.cards.length) : 0}）
                    </span>
                  )}
                  {isBossEp(ep) && (
                    <span className="nda-story-top-next whitespace-nowrap px-3 py-1 text-[13px] font-black">ボス戦</span>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <span className="nda-story-top-legend flex items-center gap-1.5 whitespace-nowrap px-3 py-1 text-[13px] font-black">
                    <img src={cpCoin} alt="" draggable={false} aria-hidden="true" className="select-none" style={{ width: 22, height: 20, objectFit: "contain" }} />
                    初回 {ep.cp.toLocaleString()}ジュエル
                  </span>
                  <span className="nda-story-top-legend flex items-center gap-1.5 whitespace-nowrap px-3 py-1 text-[13px] font-black">
                    <img src={gachaTicket} alt="" draggable={false} aria-hidden="true" className="select-none" style={{ width: 34, height: 18, objectFit: "contain" }} />
                    チケット{ep.tickets}枚
                  </span>
                </div>
              </div>
              <div className="mt-auto w-full pt-5" style={{ animation: "ndaAdvRise .5s ease .45s both" }}>
                <button type="button" onClick={afterTitle}
                  className="nda-adv-btn nda-story-top-gold font-dot min-h-[60px] w-full px-6 py-3 text-[22px] font-black">
                  はじめる
                </button>
                <button type="button" className="nda-adv-btn nda-story-top-plate font-dot mt-3 min-h-[48px] w-full px-5 py-2 text-[16px] font-black"
                  onClick={() => { setPlay(null); setScreen("select"); }}>マップへ戻る</button>
              </div>
            </div>
          )}
          {screen === "encounter" && currentEnemy && (() => {
            const isFinal = play.wave >= wavesOf(ep);
            const revealed = encPhase >= 1;
            const named = encPhase >= 2;
            return (
            <>
              {/* 幕：上下の黒帯が開いて敵カットインが始まる */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20 block"
                style={{ height: "13%", background: "#12081f", animation: `ndaAdvCurtainTop .55s ease ${isFinal ? ".45s" : ".08s"} both` }} />
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 block"
                style={{ height: "13%", background: "#12081f", animation: `ndaAdvCurtainBottom .55s ease ${isFinal ? ".45s" : ".08s"} both` }} />
              {isFinal && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] block"
                  style={{ boxShadow: "inset 0 0 130px 44px rgba(124,29,158,.75)", animation: "ndaAdvVignettePulse 1.1s ease-in-out infinite" }} />
              )}
              <StoryParticles kind={isFinal ? "mist" : particleKindForBg(ep.bg)} count={isFinal ? 12 : 8} />
              {isFinal && (
                <img src={dopaBossAura} alt="" draggable={false} aria-hidden="true" decoding="async"
                  className="pointer-events-none absolute select-none"
                  style={{ width: "min(600px,110vw)", aspectRatio: "1", left: "50%", marginLeft: "min(-300px,-55vw)", top: "6%", opacity: revealed ? 0.9 : 0.35, transition: "opacity .5s ease", animation: "ndaAdvSpin 14s linear infinite" }} />
              )}
              {!isFinal && (
                <img src={dopaBurst} alt="" draggable={false} aria-hidden="true" decoding="async"
                  className="pointer-events-none absolute select-none"
                  style={{ width: "min(540px,104vw)", aspectRatio: "1", left: "50%", marginLeft: "min(-270px,-52vw)", top: "8%", opacity: revealed ? 0.75 : 0.3, transition: "opacity .5s ease", animation: "ndaAdvSpin 22s linear infinite" }} />
              )}
              {/* 警告帯：最終ウェーブだけ、敵より先に流れる */}
              {isFinal && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[15%] z-10 block overflow-hidden py-1.5"
                  style={{
                    background: "repeating-linear-gradient(45deg,#4a0e63 0 22px,#7c1d9e 22px 44px)",
                    borderTop: "2.5px solid #e879f9", borderBottom: "2.5px solid #e879f9",
                    animation: "ndaAdvWarning .6s cubic-bezier(.2,1.2,.3,1) both",
                  }}>
                  <span className="block text-center text-[15px] font-black tracking-[.45em]" style={{ color: "#ffd9ff", textShadow: "0 2px 0 rgba(40,0,60,.9)" }}>
                    {ep.n === 10 ? "邪霊化ガチャ" : ep.n === 14 ? "空島の邪霊" : ep.n === 18 ? "ピラミッドの封印" : ep.n === 24 ? "優勝杯の影" : "WARNING"}
                  </span>
                </span>
              )}
              <p className="relative text-[15px] font-black tracking-[.3em]" style={{ color: "#ffe9a8", textShadow: "0 2px 0 rgba(58,38,0,.95)", animation: "ndaAdvRise .4s ease both" }}>{ep.place}「{ep.title}」</p>
              {isFinal && named && (
                <p className="relative mt-2 rounded-full px-5 py-1 text-[16px] font-black tracking-[.25em]"
                  style={{ background: "linear-gradient(180deg,#7c1d9e,#4a0e63)", color: "#ffd9ff", border: "2.5px solid #e879f9", boxShadow: "0 0 26px rgba(217,70,239,.8)", animation: "ndaAdvSlam .55s cubic-bezier(.2,1.6,.4,1) both" }}>
                  {ep.n === 10 ? "邪霊化ガチャ・最終ウェーブ" : ep.n === 14 ? "最後の欠片・最終ウェーブ" : ep.n === 18 ? "封印の影・最終ウェーブ" : ep.n === 24 ? "真・決勝" : wavesOf(ep) === 1 ? "1試合勝負" : "最終ウェーブ"}
                  {EP_EPITHETS[ep.n] ? `・${EP_EPITHETS[ep.n]}` : ""}
                </p>
              )}
              {/* 敵カットイン：シルエット→斬撃閃光→姿公開。随伴敵は左右から */}
              <span className="relative mt-2 block" style={{ width: isFinal ? "min(340px,70vw)" : "min(300px,62vw)", aspectRatio: "1" }}>
                {currentEnemy.minionKinds.map((mk, i) => (
                  <span key={mk.id + i} aria-hidden="true" className="absolute block"
                    style={{
                      width: "46%", aspectRatio: "1", bottom: "2%",
                      [i === 0 ? "left" : "right"]: "-30%",
                      ...enemySpriteStyle(mk),
                      opacity: revealed ? 0.92 : 0,
                      transform: revealed ? "translateX(0) scale(1)" : `translateX(${i === 0 ? "-36%" : "36%"}) scale(.9)`,
                      filter: `${mk.hue ? `hue-rotate(${mk.hue}deg) ` : ""}brightness(.88) drop-shadow(0 10px 16px rgba(0,0,0,.55))`,
                      transition: "opacity .45s ease .12s, transform .5s cubic-bezier(.2,1.4,.3,1) .12s",
                    }} />
                ))}
                {currentEnemy.foeArt ? (
                  <img src={currentEnemy.foeArt} alt="" draggable={false} aria-hidden="true" data-nda-foe-portrait="v1"
                    className="absolute inset-0 block h-full w-full select-none"
                    style={{ objectFit: "contain", filter: revealed ? "drop-shadow(0 14px 22px rgba(0,0,0,.6))" : "brightness(0) drop-shadow(0 0 26px rgba(190,80,255,.9))", transform: revealed ? "scale(1)" : "scale(1.07)", transition: "filter .45s ease, transform .5s cubic-bezier(.2,1.4,.3,1)" }} />
                ) : (
                <span aria-hidden="true" className="absolute inset-0 block"
                  style={{
                    ...enemySpriteStyle(currentEnemy.kind),
                    filter: revealed
                      ? `${currentEnemy.kind.hue ? `hue-rotate(${currentEnemy.kind.hue}deg) ` : ""}drop-shadow(0 14px 22px rgba(0,0,0,.6))`
                      : "brightness(0) drop-shadow(0 0 26px rgba(190,80,255,.9))",
                    transform: revealed ? "scale(1)" : "scale(1.07)",
                    transition: "filter .45s ease, transform .5s cubic-bezier(.2,1.4,.3,1)",
                  }} />
                )}
                {revealed && (
                  <span key={`slash-${ep.n}`} aria-hidden="true" className="pointer-events-none absolute block"
                    style={{
                      left: "-12%", top: "46%", width: "124%", height: 7, borderRadius: 999,
                      background: "linear-gradient(90deg,transparent,#fff 30%,#ffd9ff 55%,transparent)",
                      boxShadow: "0 0 22px rgba(255,180,255,.95)",
                      animation: "ndaAdvSlash .42s ease-out both",
                    }} />
                )}
              </span>
              <p className="relative mt-1 text-[26px] font-black"
                style={{
                  color: "#fff8e2", textShadow: "0 3px 0 rgba(58,0,60,.9), 0 0 24px rgba(220,120,255,.8)",
                  opacity: named ? 1 : 0, transform: named ? "none" : "translateY(10px)",
                  transition: "opacity .35s ease, transform .4s cubic-bezier(.2,1.6,.4,1)",
                }}>{currentEnemy.kind.name}</p>
              <p className="relative flex items-center gap-2 text-[14px] font-black"
                style={{ opacity: named ? 1 : 0, transform: named ? "none" : "translateY(8px)", transition: "opacity .35s ease .08s, transform .4s ease .08s" }}>
                <span className="rounded-full px-3 py-0.5" style={{ background: "rgba(43,28,8,.82)", color: "#ffd9ff", border: "2px solid rgba(232,121,249,.8)" }}>Lv{(currentEnemy as { dispLv?: number }).dispLv ?? currentEnemy.lv}</span>
                <span className="rounded-full px-3 py-0.5" style={{ background: "rgba(43,28,8,.82)", color: "#ffe9a8", border: "2px solid rgba(255,217,120,.8)" }}>HP {((currentEnemy as { dispHp?: number }).dispHp ?? currentEnemy.hp).toLocaleString()}</span>
                <span className="rounded-full px-3 py-0.5" style={{ background: "rgba(43,28,8,.82)", color: "#ffe9a8", border: "2px solid rgba(255,217,120,.8)" }}>こうげき {(currentEnemy as { dispAtk?: number }).dispAtk ?? currentEnemy.atk}</span>
              </p>
              {named && (
                <p key={`battle-${ep.n}`} className="relative mt-3 font-black"
                  style={{ fontSize: "clamp(34px,10vw,48px)", color: "#fff", textShadow: "0 4px 0 #6b21a8, 0 0 38px rgba(217,70,239,.95)", animation: "ndaAdvSlam .6s cubic-bezier(.2,1.6,.4,1) both" }}>
                  WAVE {play.wave}/{wavesOf(ep)}{isFinal ? "・決戦！" : ""}
                </p>
              )}
              <span aria-hidden="true" className="relative mt-3 flex items-center gap-2">
                {Array.from({ length: wavesOf(ep) }, (_, i) => (
                  <span key={i} className="block rounded-full"
                    style={{
                      width: i + 1 === play.wave ? 18 : 12, height: i + 1 === play.wave ? 18 : 12,
                      background: i + 1 < play.wave ? "#3f9e4d" : i + 1 === play.wave ? "#f4b92f" : "rgba(255,248,226,.45)",
                      border: "2px solid rgba(58,38,0,.8)",
                      boxShadow: i + 1 === play.wave ? "0 0 16px rgba(244,185,47,.95)" : undefined,
                      animation: i + 1 === play.wave ? "ndaAdvPipPulse .9s ease-in-out infinite" : undefined,
                    }} />
                ))}
              </span>
            </>
            );
          })()}
          {screen === "waveclear" && (
            <div className="relative" style={{ animation: "ndaAdvIn .3s ease both" }}>
              <img src={dopaConfetti} alt="" draggable={false} aria-hidden="true" decoding="async"
                className="pointer-events-none absolute select-none"
                style={{ width: "min(520px,100vw)", aspectRatio: "1", left: "50%", top: "50%", marginLeft: "min(-260px,-50vw)", marginTop: "min(-260px,-50vw)", animation: "ndaAdvConfetti .7s cubic-bezier(.2,1.6,.4,1) both" }} />
              <img src={dopaLaurel} alt="" draggable={false} aria-hidden="true" decoding="async"
                className="relative mx-auto block select-none"
                style={{ width: "min(190px,44vw)", aspectRatio: "1", objectFit: "contain", animation: "ndaAdvCoinPop .55s cubic-bezier(.2,1.6,.4,1) both" }} />
              <h2 className="relative mt-1 font-black"
                style={{ fontSize: "clamp(32px,9vw,44px)", color: "#fff", textShadow: "0 4px 0 #8a5a00, 0 0 36px rgba(255,190,60,.95)", animation: "ndaAdvSlam .55s cubic-bezier(.2,1.6,.4,1) .08s both" }}>
                WAVE {play.wave} クリア！
              </h2>
              <p className="relative mt-2 text-[16px] font-black" style={{ color: "#ffe9a8", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>
                次は WAVE {play.wave + 1}/{wavesOf(ep)}{play.wave + 1 >= wavesOf(ep) ? "・最終ウェーブ" : ""}
              </p>
              {ep.n === 2 ? (
                <img src={reiNormal} alt="" draggable={false} aria-hidden="true" data-nda-ep2-rei-icon="v1"
                  className="relative mx-auto mt-3 block select-none"
                  style={{ width: "min(120px,30vw)", aspectRatio: "1", objectFit: "contain", filter: "brightness(0) drop-shadow(0 0 18px rgba(190,80,255,.85))", opacity: 0.85, animation: "ndaAdvBob 1.5s ease-in-out infinite" }} />
              ) : (
              <span aria-hidden="true" className="relative mx-auto mt-3 block"
                style={{
                  width: "min(120px,30vw)", aspectRatio: "1",
                  ...enemySpriteStyle(enemyFor(ep, play.wave + 1).kind),
                  filter: "brightness(0) drop-shadow(0 0 18px rgba(190,80,255,.85))",
                  opacity: 0.85, animation: "ndaAdvBob 1.5s ease-in-out infinite",
                }} />
              )}
              <p className="relative text-[13px] font-black tracking-[.35em]" style={{ color: "#ffd9ff", textShadow: "0 2px 0 rgba(58,0,60,.9)" }}>NEXT</p>
            </div>
          )}
          {screen === "defeat" && (
            <div className="relative" style={{ animation: "ndaAdvIn .5s ease both" }}>
              <img src={faceChuriaWorry} alt="" draggable={false} aria-hidden="true" decoding="async"
                className="mx-auto block select-none"
                style={{ width: "min(150px,36vw)", aspectRatio: "1", objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(0,0,0,.55))", animation: "ndaAdvBob 1.8s ease-in-out infinite" }} />
              <h2 className="text-[36px] font-black" style={{ color: "#fff8e2", textShadow: "0 3px 0 rgba(58,38,0,.95)" }}>{fled ? "逃げ切った……" : "負けてしまった……"}</h2>
              <p className="mt-3 text-[16px] font-bold" style={{ color: "#ffedb5", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>
                WAVE {play.wave}/{wavesOf(ep)}・再挑戦はこのウェーブの開始HPからだよ（ウェーブ間はHP引き継ぎ）
              </p>
              {EP_HINTS[ep.n] && <p className="mx-auto mt-2 w-[min(400px,88vw)] rounded-2xl px-4 py-2 text-[14px] font-black" style={{ background: "rgba(43,28,8,.78)", color: "#ffe9a8", border: "2px solid rgba(255,217,120,.75)" }}>{EP_HINTS[ep.n]}</p>}
              <div className="mx-auto mt-7 grid w-[min(340px,86vw)] gap-3">
                {bigButton("もう一度挑む", () => startEncounter(ep, play.wave))}
                <button type="button" className="nda-adv-btn rounded-3xl px-6 py-3.5 text-[17px] font-black"
                  style={{ background: "rgba(255,248,226,.94)", color: "#5a3a00", border: "3px solid #c9962e" }}
                  onClick={() => { setPlay(null); setScreen("select"); }}>マップへ戻る（続きは保存済み）</button>
              </div>
            </div>
          )}
          {screen === "clear" && (
            <div className="relative w-full" style={{ animation: "ndaAdvIn .5s ease both" }}>
              <img src={dopaBurst} alt="" draggable={false} aria-hidden="true" decoding="async"
                className="pointer-events-none absolute select-none"
                style={{ width: "min(620px,118vw)", aspectRatio: "1", left: "50%", top: "-16%", marginLeft: "min(-310px,-59vw)", opacity: 0.8, animation: "ndaAdvSpin 24s linear infinite" }} />
              <img src={dopaConfetti} alt="" draggable={false} aria-hidden="true" decoding="async"
                className="pointer-events-none absolute select-none"
                style={{ width: "min(560px,108vw)", aspectRatio: "1", left: "50%", top: "-10%", marginLeft: "min(-280px,-54vw)", animation: "ndaAdvConfetti .8s cubic-bezier(.2,1.6,.4,1) both" }} />
              <p className="relative text-[17px] font-black tracking-[.35em]" style={{ color: "#ffe9a8", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>{ep.place}「{ep.title}」</p>
              <img src={dopaLaurel} alt="" draggable={false} aria-hidden="true" decoding="async"
                className="relative mx-auto mt-1 block select-none"
                style={{ width: "min(118px,30vw)", aspectRatio: "1", objectFit: "contain", animation: "ndaAdvCoinPop .6s cubic-bezier(.2,1.6,.4,1) both" }} />
              <h2 className="relative -mt-4 inline-block rounded-3xl px-10 py-3 text-[44px] font-black"
                style={{ color: "#b97e14", background: "linear-gradient(180deg,#fff8e2,#f7e7bd)", border: "4px solid #c9962e", boxShadow: "0 14px 34px rgba(0,0,0,.5)", animation: "ndaAdvClear .7s cubic-bezier(.2,1.6,.4,1) .1s both" }}>
                クリア！
              </h2>
              {ep.n === EPISODES.length && (
                <p className="relative mx-auto mt-3 w-fit rounded-2xl px-6 py-2 text-[22px] font-black"
                  style={{ color: "#fff", background: "linear-gradient(180deg,#e11d48,#9f1239)", border: "3px solid #fecdd3", boxShadow: "0 10px 28px rgba(225,29,72,.55)", animation: "ndaAdvStampIn .65s cubic-bezier(.2,1.6,.4,1) 1.15s both" }}>
                  ぜんぶクリア！
                </p>
              )}
              {clearFirst && ep.n >= 2 ? (
                <div className="relative mx-auto mt-4 w-[min(380px,90vw)]">
                  <img src={chestGold} alt="" draggable={false} aria-hidden="true" decoding="async"
                    className="mx-auto block select-none"
                    style={{ width: "min(122px,32vw)", objectFit: "contain", filter: "drop-shadow(0 14px 22px rgba(0,0,0,.55))", animation: "ndaAdvChest .95s cubic-bezier(.2,1.6,.4,1) .25s both" }} />
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <div className="rounded-3xl px-3 py-3" style={{ background: "rgba(43,28,8,.82)", border: "2.5px solid #f4b92f", boxShadow: "0 0 24px rgba(244,185,47,.55)", animation: "ndaAdvCoinPop .55s cubic-bezier(.2,1.6,.4,1) .95s both" }}>
                      <img src={cpCoin} alt="" draggable={false} aria-hidden="true" decoding="async" className="mx-auto block select-none" style={{ width: 54, height: 50, objectFit: "contain" }} />
                      <p className="mt-1 text-[24px] font-black leading-none" style={{ color: "#ffe27a" }}>+<CountUp to={ep.cp} delayMs={350} /></p>
                      <p className="mt-1 text-[13px] font-black tracking-widest" style={{ color: "#ffe9a8" }}>ジュエル</p>
                      
                    </div>
                    <div className="rounded-3xl px-3 py-3" style={{ background: "rgba(43,28,8,.82)", border: "2.5px solid #f4b92f", boxShadow: "0 0 24px rgba(244,185,47,.55)", animation: "ndaAdvCoinPop .55s cubic-bezier(.2,1.6,.4,1) 1.1s both" }}>
                      <img src={gachaTicket} alt="" draggable={false} aria-hidden="true" decoding="async" className="mx-auto block select-none" style={{ width: 92, height: 50, objectFit: "contain" }} />
                      <p className="mt-1 text-[24px] font-black leading-none" style={{ color: "#ffe27a" }}>+<CountUp to={ep.tickets} delayMs={500} /></p>
                      <p className="mt-1 text-[13px] font-black tracking-widest" style={{ color: "#ffe9a8" }}>チケット</p>
                    </div>
                  </div>
                  {rewardMsg && (
                    <p className="mx-auto mt-3 w-fit rounded-full px-5 py-2 text-[14px] font-black"
                      style={{ background: "rgba(43,28,8,.8)", color: "#ffe9a8", border: "2px solid rgba(255,217,120,.8)" }}>{rewardMsg}</p>
                  )}
                </div>
              ) : rewardMsg ? (
                <p className="relative mx-auto mt-6 w-fit rounded-full px-5 py-2 text-[16px] font-black"
                  style={{ background: "rgba(43,28,8,.8)", color: "#ffe9a8", border: "2px solid rgba(255,217,120,.8)" }}>{rewardMsg}</p>
              ) : null}
              {clearFirst && ep.n < EPISODES.length && (
                <div className="relative mx-auto mt-5 w-[min(380px,90vw)] overflow-hidden rounded-3xl text-left"
                  style={{ border: "3px solid #f4b92f", boxShadow: "0 12px 32px rgba(244,185,47,.6)", animation: "ndaAdvUnlock .65s cubic-bezier(.2,1.6,.4,1) 1.35s both" }}>
                  <img src={EPISODES[ep.n]!.bg} alt="" draggable={false} aria-hidden="true" decoding="async"
                    className="absolute inset-0 h-full w-full select-none" style={{ objectFit: "cover", objectPosition: "50% 32%" }} />
                  <span aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(26,16,2,.82), rgba(26,16,2,.35))" }} />
                  <span className="relative flex items-center gap-3 px-4 py-3">
                    <img src={dopaUnlock} alt="" draggable={false} aria-hidden="true" decoding="async" className="select-none" style={{ width: 58, height: 58, objectFit: "contain" }} />
                    <span>
                      <span className="block text-[13px] font-black tracking-[.3em]" style={{ color: "#ffe27a" }}>新しい場所が解放！</span>
                      <span className="block text-[20px] font-black leading-tight" style={{ color: "#fff8e2", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>
                        「{EPISODES[ep.n]!.title}」
                      </span>
                      <span className="block text-[13px] font-bold" style={{ color: "#ffedb5" }}>{EPISODES[ep.n]!.place}</span>
                      <span className="nda-clamp2 block text-[12.5px] font-bold" style={{ color: "#fff3cf" }}>{EPISODES[ep.n]!.summary}</span>
                    </span>
                  </span>
                </div>
              )}
              <div className="relative mx-auto mt-6 grid w-[min(340px,86vw)] gap-3"
                style={{
                  opacity: clearReady ? 1 : 0,
                  transform: clearReady ? "none" : "translateY(14px)",
                  pointerEvents: clearReady ? "auto" : "none",
                  transition: "opacity .45s ease, transform .5s cubic-bezier(.2,1.4,.3,1)",
                }}>
                {ep.n < EPISODES.length && cleared >= ep.n && bigButton(`「${EPISODES[ep.n]!.title}」へ`, () => startEpisode(EPISODES[ep.n]!))}
                <button type="button" className="nda-adv-btn rounded-3xl px-6 py-3.5 text-[17px] font-black"
                  style={{ background: "rgba(255,248,226,.94)", color: "#5a3a00", border: "3px solid #c9962e" }}
                  onClick={() => { setPlay(null); setScreen("select"); }}>マップへ戻る</button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ---- 話選択：場所スポット式ワールドマップ（nda-story-map-places-v1） ----
  // ひとつの場所にメイン1話、場所によって2話。場所タップでエリア
  // 詳細を開き、メイン／サブのタブで話を選ぶ。色の優先順位は
  // 次の目的地=赤 ＞ サブストーリー残り=水色 ＞ 全てクリア=金ピカピカ
  // ＞ 未解放=灰色。歩行ではなくタップ選択方式（マップ歩行は復活させない）。
  const resume = save.resume && save.resume.ep >= 2 && save.resume.ep <= EPISODES.length ? save.resume : null;
  const tutorialPending = save.openingDone && cleared < 1;
  const nextEp = EPISODES.find((e) => e.n > 1 && cleared < e.n) ?? null;
  const selEp = EPISODES.find((e) => e.n === selEpN) ?? nextEp ?? EPISODES[EPISODES.length - 1]!;
  const selClear = cleared >= selEp.n;
  const selUnlocked = selEp.n === 1 || cleared >= selEp.n - 1 || !!save.storyUnlockAll;
  const selRewardDone = (save.rewardClaimed ?? []).includes(selEp.n);
  const epUnlocked = (n: number) => n === 1 || cleared >= n - 1 || !!save.storyUnlockAll;
  const subDone = (sub: SubStory) => (save.subCleared ?? []).includes(sub.id);
  const subUnlocked = (sub: SubStory) => cleared >= sub.req || !!save.storyUnlockAll;
  // 場所の色（優先順位：目的地赤＞サブ残り水色＞全クリア金＞未解放灰）
  const placeState = (place: StoryPlace): "next" | "sub" | "gold" | "open" | "locked" => {
    if (nextEp && place.eps.includes(nextEp.n)) return "next";
    if (place.subs.some((sub) => !subDone(sub) && subUnlocked(sub))) return "sub";
    if (place.eps.every((n) => cleared >= n)) return "gold";
    if (place.eps.some((n) => epUnlocked(n))) return "open";
    return "locked";
  };
  const placeColors = {
    next: { pin: "#e8321e", ring: "#ff6b57", plate: "#e8321e", label: "つぎはここ" },
    sub: { pin: "#38bdf8", ring: "#7dd3fc", plate: "#0284c7", label: "サブあり" },
    gold: { pin: "#f4b92f", ring: "#ffd968", plate: "#b8860b", label: "全クリア" },
    open: { pin: "#fff8e2", ring: "#c9962e", plate: "rgba(43,28,8,.88)", label: "" },
    locked: { pin: "#9a958c", ring: "#c9c4ba", plate: "rgba(70,64,54,.9)", label: "" },
  } as const;
  const selPlace = STORY_PLACES.find((pl) => pl.id === selPlaceId)
    ?? STORY_PLACES.find((pl) => pl.eps.includes(selEp.n)) ?? STORY_PLACES[0]!;
  const selSub = selPlace.subs.find((sub) => sub.id === selSubId) ?? selPlace.subs[0] ?? null;
  const pickPlace = (place: StoryPlace) => {
    setSelPlaceId(place.id);
    const target = place.eps.find((n) => nextEp?.n === n)
      ?? place.eps.find((n) => cleared < n && epUnlocked(n)) ?? place.eps[0]!;
    setSelEpN(target);
    if (place.subs[0]) setSelSubId(place.subs[0].id);
    try { playSparkleSe(); } catch { /* ignore */ }
  };
  const startSub = (sub: SubStory) => {
    const lines = sub.lines(pName);
    startAdv(lines, sub.bg, castFor(lines), () => {
      persist({ subCleared: Array.from(new Set([...(saveRef.current.subCleared ?? []), sub.id])) });
    }, { skippable: true });
  };
  // 冒険の道は場所スポットを話順につなぐ
  const routePts = STORY_PLACES.map((pl) => [pl.x, pl.y] as [number, number]);
  // nda-story-map-locked-hide-v1 (2026-12-29 未來指示「解放されて
  // ないところのルートやアイコン等々見られないように」): 道は
  // 次の目的地までだけ描き、未解放先のルートは見せない。
  const nextPlaceIdx = nextEp ? STORY_PLACES.findIndex((pl) => pl.eps.includes(nextEp.n)) : STORY_PLACES.length - 1;
  const visibleRoutePts = routePts.slice(0, Math.max(1, nextPlaceIdx + 1));
  const routePath = visibleRoutePts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const clearedPlaceCount = STORY_PLACES.filter((pl) => pl.eps.every((n) => cleared >= n)).length;
  const clearedPts = routePts.slice(0, Math.max(1, Math.min(clearedPlaceCount + 1, STORY_PLACES.length)));
  const clearedPath = clearedPts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  // nda-story-deck-select-v1: 話選択の詳細（出発前）で保存デッキを選べる
  const savedDecks = decksQuery.data?.decks ?? [];
  const cardById = new Map(cards.map((c) => [c.id, c]));
  const epTitle = (n: number) => EPISODES.find((e) => e.n === n)?.title ?? "";
  const nextPlace = nextEp ? STORY_PLACES.find((pl) => pl.eps.includes(nextEp.n)) : null;
  const canDepart = selTab === "main"
    ? selEp.n >= 2 && selUnlocked && (selEp.noBattle || deck.cards.length > 0)
    : !!selSub && subUnlocked(selSub);
  const departLabel = selTab === "main"
    ? selEp.n === 1 ? "オープニング" : !selUnlocked ? "未解放" : !selEp.noBattle && deck.cards.length === 0 ? "デッキなし"
      : resume && resume.ep === selEp.n ? "続きから出発！" : "出発！"
    : !selSub ? "サブなし" : subUnlocked(selSub) ? "読む" : "未解放";
  const depart = () => {
    if (!canDepart) return;
    // nda-story-deck-warn-v1: 3枚そろっていないデッキは警告してから出発
    if (selTab === "main" && !selEp.noBattle && deck.cards.length < 3) {
      const ok = window.confirm(`デッキが${deck.cards.length}枚しかないよ（おすすめは3枚）。このまま出発する？`);
      if (!ok) return;
    }
    if (selTab === "main") startEpisode(selEp, resume && resume.ep === selEp.n ? (resume.wave ?? 1) : 0);
    else if (selSub) startSub(selSub);
  };
  const chip = (label: string, bg: string, color = "#fff") => (
    <span className="rounded-full px-2.5 py-0.5 text-[12px] font-black" style={{ background: bg, color }}>{label}</span>
  );
  return (
    <div data-nda-story="map-fullscreen-v1" className="font-dot fixed inset-0 z-40 overflow-hidden" style={{ background: "#79b5d9", height: "100dvh", overscrollBehavior: "none" }}>
      <style>{ADV_CSS}</style>
      {/* 全画面ワールドマップ（nda-story-map-fullscreen-v1）: 絵は画面いっぱい、
          地点は上部UIと下部シートに被らない範囲へ配置する。タップ選択のまま。 */}
      {/* nda-story-map-clamp-dot-v1: スクロールではなくtransformパン。
          マップは画面以上・パンは画像四辺で止まるので背景は見えない。 */}
      <div ref={mapBoxRef} className="absolute inset-0 overflow-hidden" data-nda-story-map="clamp-v2"
        style={{ touchAction: "none", overscrollBehavior: "none", cursor: "grab", background: "#79b5d9" }}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          const o = mapOffsetRef.current ?? { x: 0, y: 0 };
          mapDragRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY, ox: o.x, oy: o.y, moved: false };
          if (mapBoxRef.current) mapBoxRef.current.style.cursor = "grabbing";
        }}
        onPointerMove={(e) => moveMapDrag(e.clientX, e.clientY, e.pointerId)}
        onPointerUp={(e) => endMapDrag(e.pointerId)}
        onPointerCancel={(e) => endMapDrag(e.pointerId)}
        onWheel={(e) => {
          const o = mapOffsetRef.current ?? { x: 0, y: 0 };
          const unit = e.deltaMode === 1 ? 16 : 1;
          applyMapOffset(o.x - e.deltaX * unit, o.y - e.deltaY * unit);
        }}
        onClickCapture={(e) => { if (Date.now() - mapDraggedAtRef.current < 250) { e.preventDefault(); e.stopPropagation(); } }}>
        <div ref={mapInnerRef} className="absolute left-0 top-0"
          style={{
            width: mapSize.w, height: mapSize.h, willChange: "transform",
            transform: `translate3d(${mapOffsetRef.current?.x ?? 0}px, ${mapOffsetRef.current?.y ?? 0}px, 0)`,
          }}>
        <img src={worldMap} alt="" draggable={false} aria-hidden="true" decoding="async"
          className="absolute inset-0 h-full w-full select-none"
          style={{ objectFit: "cover", objectPosition: "50% 50%" }} />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(43,28,8,.30), transparent 18%, transparent 82%, rgba(43,28,8,.30))" }} />
        <StoryParticles kind="spark" count={8} />
        {/* 地点レイヤー: 上部オーバーレイと下部シートの間。シートを開くと縮み、
            マップを広くすると地点も広がる。PCでは右の詳細パネル分を空ける。 */}
        <div className="absolute" style={{ left: "4%", right: "4%", top: "5%", bottom: "6%" }}>
          {/* 冒険の道：砂色の点線＋クリア済み区間は金の光 */}
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d={routePath} fill="none" stroke="rgba(90,58,0,.5)" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 7 }} />
            <path d={routePath} fill="none" stroke="#f7e3ac" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 5, strokeDasharray: "1 9" }} />
            {cleared >= 1 && (
              <path d={clearedPath} fill="none" stroke="#ffb703" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: 5, strokeDasharray: "1 9", filter: "drop-shadow(0 0 5px rgba(255,183,3,.95))" }} />
            )}
          </svg>
          {STORY_PLACES.map((place) => {
            const state = placeState(place);
            const col = placeColors[state];
            const isSel = selPlace.id === place.id;
            const size = state === "next" ? 56 : isSel ? 50 : 44;
            const firstEp = EPISODES.find((e) => e.n === place.eps[0])!;
            return (
              <button key={place.id} type="button"
                aria-label={state === "locked" ? "未解放の場所" : `${place.name}（${place.eps.map((n) => `「${epTitle(n)}」`).join("")}${place.subs.length ? "・サブストーリーあり" : ""}）${state === "next" ? "次の目的地" : state === "sub" ? "サブストーリーが残っている" : state === "gold" ? "全てクリア済み" : ""}`}
                data-nda-story-place={place.id} data-state={state}
                onClick={() => pickPlace(place)}
                className="nda-adv-btn absolute z-10"
                style={{
                  left: `${place.x}%`, top: `${place.y}%`, width: size, height: size,
                  marginLeft: -size / 2, marginTop: -size / 2,
                  animation: state === "next" ? "ndaAdvBob 1.15s ease-in-out infinite" : undefined,
                }}>
                {(state === "next" || state === "gold") && (
                  <span aria-hidden="true" className="pointer-events-none absolute rounded-full"
                    style={{ inset: -12, border: `3px solid ${col.ring}`, boxShadow: `0 0 22px ${col.ring}`, animation: "ndaAdvPipPulse 1.15s ease-in-out infinite" }} />
                )}
                {state === "next" && (
                  <span aria-hidden="true" className="pointer-events-none absolute left-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-black"
                    style={{ top: place.y <= 14 ? size + 26 : -34, transform: "translateX(-50%)", background: "#e8321e", color: "#fff", border: "2px solid #fff", boxShadow: "0 5px 14px rgba(0,0,0,.4)", animation: "ndaAdvBob 1.15s ease-in-out infinite" }}>
                    つぎはここ
                  </span>
                )}
                <span className="relative block h-full w-full overflow-hidden rounded-full"
                  style={{
                    background: state === "locked" ? "linear-gradient(180deg,#4a4a52,#2c2c34)" : undefined,
                    border: `3.5px solid ${col.pin}`,
                    boxShadow: state === "gold"
                      ? "0 0 18px rgba(255,183,3,.95), 0 6px 16px rgba(26,16,2,.5)"
                      : state === "next" ? "0 8px 22px rgba(232,50,30,.8)"
                      : state === "sub" ? "0 8px 20px rgba(56,189,248,.8)" : "0 6px 16px rgba(26,16,2,.5)",
                    outline: isSel ? "2.5px solid #fff" : undefined,
                    animation: state === "gold" ? "ndaAdvPipPulse 1.6s ease-in-out infinite" : undefined,
                  }}>
                  {state === "locked" ? (
                    <span aria-hidden="true" className="flex h-full w-full items-center justify-center font-black text-[#c9c4ba]" style={{ fontSize: 22, textShadow: "2px 2px 0 #000" }}>？</span>
                  ) : (
                  <img src={firstEp.bg} alt="" draggable={false} aria-hidden="true" loading="lazy" decoding="async"
                    className="h-full w-full select-none"
                    style={{ objectFit: "cover", objectPosition: "50% 32%" }} />
                  )}
                </span>
                {/* 場所名プレート（端の地点は横へ寄せて見切れさせない） */}
                <span aria-hidden="true" className="absolute left-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11.5px] font-black"
                  style={{ top: size + 3, transform: `translateX(${place.x <= 20 ? -18 : place.x >= 76 ? -82 : -50}%)`, background: col.plate, color: "#fff", border: "1.5px solid #fff", boxShadow: "0 3px 8px rgba(0,0,0,.35)" }}>
                  {state === "locked" ? "？？？" : place.name}
                </span>
                {state === "gold" && (
                  <img src={dopaLaurel} alt="" draggable={false} aria-hidden="true" loading="lazy" decoding="async"
                    className="pointer-events-none absolute select-none"
                    style={{ width: 30, height: 30, objectFit: "contain", right: -10, top: -10, filter: "drop-shadow(0 0 6px rgba(255,183,3,.95))" }} />
                )}
                {state === "locked" && (
                  <img src={dopaUnlock} alt="" draggable={false} aria-hidden="true" loading="lazy" decoding="async"
                    className="pointer-events-none absolute select-none"
                    style={{ width: 26, height: 26, objectFit: "contain", right: -8, top: -8, filter: "grayscale(.75) brightness(.9) drop-shadow(0 3px 6px rgba(0,0,0,.5))" }} />
                )}
              </button>
            );
          })}
        </div>
        </div>
      </div>
      {/* 上部オーバーレイ: 戻る・進捗・目的地・色の凡例（safe-area内側） */}
      {/* nda-story-map-clamp-dot-v1: 上部UIは白＋空色＋金のシンプルドット。
          戻る以外はタップを透過し、マップ上端までスワイプできる。 */}
      <div data-nda-story-top="dot-v1" className="pointer-events-none absolute inset-x-0 top-0 z-20 px-3" style={{ paddingTop: "max(.55rem, env(safe-area-inset-top))" }}>
        <div className="mx-auto flex w-full max-w-[760px] items-center gap-2 sm:mx-0">
          <button type="button" aria-label="ホームへ戻る" onClick={onClose}
            className="nda-adv-btn nda-story-top-plate pointer-events-auto min-h-[44px] shrink-0 px-4 py-2 text-[15px] font-black">← 戻る</button>
          <h2 className="nda-story-top-gold shrink-0 whitespace-nowrap px-4 py-1.5 font-black" style={{ fontSize: "clamp(18px,5vw,24px)" }}>ストーリー</h2>
          <span className="nda-story-top-plate ml-auto shrink-0 whitespace-nowrap px-3 py-1.5 text-[13px] font-black">{cleared}/{EPISODES.length} クリア</span>
        </div>
        <div aria-hidden="true" className="nda-story-top-progress mx-auto mt-2.5 h-3.5 w-full max-w-[760px] overflow-hidden sm:mx-0">
          <div className="h-full" style={{ width: `${Math.round((cleared / EPISODES.length) * 100)}%`, transition: "width .6s ease" }} />
        </div>
        <div className="mx-auto mt-2.5 flex w-full max-w-[760px] flex-wrap items-center gap-1.5 sm:mx-0">
          <span className={`nda-story-top-next${nextEp ? "" : " nda-story-top-next--done"} max-w-full shrink-0 whitespace-nowrap px-3 py-1 text-[13px] font-black`}>
            {nextEp ? `つぎは ${nextPlace?.name ?? nextEp.place}「${nextEp.title}」` : "ぜんぶクリア！ 好きな場所へ行けるよ"}
          </span>
          {/* 色の凡例：赤=次の目的地／水色=サブ残り／金=全クリア／灰=未解放（見切れさせず折り返す） */}
          <span className="flex flex-wrap gap-1" data-nda-story-map-legend="v4">
            {([["#e8321e", "赤：つぎ"], ["#0284c7", "水色：サブあり"], ["#b8860b", "金：ぜんぶクリア"], ["#6b655a", "灰：未解放"]] as const).map(([bg, label]) => (
              <span key={label} className="nda-story-top-legend whitespace-nowrap px-2 py-0.5 text-[11px] font-black">
                <span aria-hidden="true" className="mr-1 inline-block align-middle" style={{ width: 9, height: 9, background: bg, border: "1.5px solid rgba(10,40,60,.55)" }} />{label}
              </span>
            ))}
          </span>
        </div>
        <p className="mt-1.5 text-right"><span className="nda-story-top-credit inline-block px-2 py-0.5 text-[10px] font-bold">音楽：Otomusu「竜の森へつづく小道」</span></p>
      </div>
      {/* 下部シート: 初期は場所名・メイン／サブ・出発だけ。「詳しく」で
          一覧・詳細・デッキ・報酬を開く。PCでは右パネル。 */}
      <div data-nda-story-sheet={mapWide ? "compact" : "open"}
        className="absolute inset-x-2 z-20 flex flex-col overflow-hidden rounded-[26px] sm:left-auto sm:right-4 sm:w-[420px]"
        style={{
          bottom: "max(.5rem, env(safe-area-inset-bottom))",
          top: undefined,
          background: "linear-gradient(180deg,#ffffff,#eaf6ff)", border: "3px solid #7dd3fc",
          boxShadow: "0 16px 40px rgba(2,132,199,.35), inset 0 3px 0 #f4c92f", animation: "ndaAdvCardIn .35s ease both",
        }}>
        <div className="px-3.5 pt-2.5">
          <span aria-hidden="true" className="mx-auto mb-1.5 block h-1.5 w-12 rounded-full sm:hidden" style={{ background: "rgba(56,189,248,.55)" }} />
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-black" style={{ fontSize: "clamp(19px,5.5vw,23px)", color: "#4a3200" }}>{selPlace.name}</span>
            {placeState(selPlace) === "next" && chip("次の目的地", "#e8321e")}
            {placeState(selPlace) === "sub" && chip("サブが残ってる", "#0284c7")}
            {placeState(selPlace) === "gold" && chip("この場所ぜんぶクリア", "#b8860b")}
            {placeState(selPlace) === "locked" && chip("未解放", "#6b655a")}
            <button type="button" aria-expanded={!mapWide} onClick={() => setMapWide((w) => !w)}
              className="nda-adv-btn ml-auto min-h-[44px] rounded-full px-3.5 py-1.5 text-[14px] font-black"
              style={{ background: "#fff", color: "#8a5f10", border: "2px solid #d9b96a" }}>
              {mapWide ? "詳しく" : "マップを広く"}
            </button>
          </div>
          <div className="mt-2 flex items-stretch gap-2">
            <div className="flex shrink-0 gap-1 rounded-2xl p-1" role="tablist" aria-label="メインとサブの切り替え" style={{ background: "#e0f2fe", border: "2px solid #7dd3fc" }}>
              <button type="button" role="tab" aria-selected={selTab === "main"} onClick={() => setSelTab("main")}
                className="nda-adv-btn min-h-[44px] rounded-xl px-3 py-1.5 text-[15px] font-black"
                style={selTab === "main" ? { background: "linear-gradient(180deg,#ffe27a,#f4b92f)", color: "#5a3a00", border: "2px solid #a87b14" } : { background: "transparent", color: "#8a5f10", border: "2px solid transparent" }}>
                メイン
              </button>
              <button type="button" role="tab" aria-selected={selTab === "sub"} onClick={() => setSelTab("sub")}
                className="nda-adv-btn min-h-[44px] rounded-xl px-3 py-1.5 text-[15px] font-black"
                style={selTab === "sub" ? { background: "linear-gradient(180deg,#7dd3fc,#0284c7)", color: "#fff", border: "2px solid #075985" } : { background: "transparent", color: "#075985", border: "2px solid transparent" }}>
                サブ{selPlace.subs.length ? `・${selPlace.subs.length}` : ""}
              </button>
            </div>
            <span className="nda-clamp2 min-w-0 flex-1 self-center text-[14px] font-black leading-tight" style={{ color: "#5a440f" }}>
              {selTab === "main" ? `「${selEp.title}」` : selSub ? `サブ「${selSub.title}」` : "サブはまだないよ"}
            </span>
            <button type="button" disabled={!canDepart} onClick={depart}
              aria-label={canDepart ? `${selTab === "main" ? `「${selEp.title}」へ` : `サブ「${selSub?.title ?? ""}」を`}${departLabel}` : departLabel}
              className="nda-adv-btn min-h-[48px] shrink-0 rounded-2xl px-4 py-2 text-[16px] font-black disabled:opacity-55"
              style={selTab === "sub"
                ? { background: "linear-gradient(180deg,#7dd3fc,#0284c7)", color: "#fff", border: "2.5px solid #075985", boxShadow: "0 6px 16px rgba(2,132,199,.45)" }
                : { background: "linear-gradient(180deg,#ff8a7a,#e8321e)", color: "#fff", border: "2.5px solid #8f1408", boxShadow: "0 6px 16px rgba(232,50,30,.45)" }}>
              {departLabel}
            </button>
          </div>
        </div>
        {selTab === "main" && !selEp.noBattle && selEp.n >= 2 && (
          <p className="px-3.5 pb-2 text-[12.5px] font-black" style={{ color: "#8a5f10" }} data-nda-story-recommended="v1" role="status">
            推奨Lv{selEp.lv}・敵Lv{selEp.lv}〜／デッキ{deck.cards.length}枚・合計HP{deck.cards.reduce((a, c) => a + leveledHp(c), 0).toLocaleString()}・平均Lv{deck.cards.length ? Math.round(deck.cards.reduce((a, c) => a + getCardLevel(c.id).lv, 0) / deck.cards.length) : 0}
            {deck.cards.length < 3 ? "（3枚そろえると安心）" : ""}
          </p>
        )}
        {!mapWide && (
        <div className="overflow-y-auto px-3 pb-4" style={{ maxHeight: "min(40dvh, 460px)" }}>
        {/* エリア詳細：一覧（メイン／サブはシート上部で切り替え） */}
        <div key={selPlace.id} className="relative mt-3" data-nda-story-area={selPlace.id}>
          <div className="grid gap-2">
            {selTab === "main" ? selPlace.eps.map((n) => {
              const ep = EPISODES.find((e) => e.n === n)!;
              const isNext = nextEp?.n === n;
              const isClear = cleared >= n;
              const unlocked = epUnlocked(n);
              const selected = selEp.n === n;
              return (
                <button key={n} type="button" aria-pressed={selected}
                  aria-label={`「${ep.title}」${isNext ? "（次の目的地）" : isClear ? "（クリア済み）" : unlocked ? "" : "（未解放）"}`}
                  onClick={() => setSelEpN(n)}
                  className="nda-adv-btn min-h-[52px] rounded-2xl px-3.5 py-2 text-left"
                  style={{
                    background: isNext ? "linear-gradient(180deg,#ff8a7a,#e8321e)" : isClear ? "linear-gradient(180deg,#ffe27a,#f4b92f)" : unlocked ? "#fff" : "#e8e2d4",
                    color: isNext ? "#fff" : isClear ? "#5a3a00" : unlocked ? "#5a3a00" : "#8a8172",
                    border: selected ? "3px solid #5a3a00" : `2.5px solid ${isNext ? "#8f1408" : isClear ? "#a87b14" : "#d9b96a"}`,
                    boxShadow: isClear ? "0 0 14px rgba(255,183,3,.7)" : undefined,
                  }}>
                  <span className="block text-[16px] font-black">「{ep.title}」{isNext ? "・次の目的地" : isClear ? "・クリア済み" : unlocked ? "" : `・「${epTitle(n - 1)}」クリアで解放`}</span>
                  <span className="nda-clamp1 block text-[13px] font-bold" style={{ opacity: .85 }}>{ep.summary}</span>
                </button>
              );
            }) : selPlace.subs.length ? selPlace.subs.map((sub) => {
              const done = subDone(sub);
              const unlocked = subUnlocked(sub);
              const selected = selSub?.id === sub.id;
              return (
                <button key={sub.id} type="button" aria-pressed={selected}
                  aria-label={`サブストーリー「${sub.title}」${done ? "（読了）" : unlocked ? "" : `（「${epTitle(sub.req)}」クリアで解放）`}`}
                  onClick={() => setSelSubId(sub.id)}
                  className="nda-adv-btn min-h-[52px] rounded-2xl px-3.5 py-2 text-left"
                  style={{
                    background: done ? "linear-gradient(180deg,#ffe27a,#f4b92f)" : unlocked ? "linear-gradient(180deg,#bae6fd,#38bdf8)" : "#e8e2d4",
                    color: done ? "#5a3a00" : unlocked ? "#083344" : "#8a8172",
                    border: selected ? "3px solid #075985" : `2.5px solid ${done ? "#a87b14" : "#0284c7"}`,
                    boxShadow: done ? "0 0 14px rgba(255,183,3,.7)" : undefined,
                  }}>
                  <span className="block text-[16px] font-black">サブ「{sub.title}」{done ? "・読了" : unlocked ? "" : `・「${epTitle(sub.req)}」クリアで解放`}</span>
                  <span className="nda-clamp1 block text-[13px] font-bold" style={{ opacity: .85 }}>{sub.summary}</span>
                </button>
              );
            }) : (
              <p className="rounded-2xl px-4 py-3 text-center text-[14px] font-black" style={{ background: "rgba(56,189,248,.14)", color: "#075985" }}>
                この場所のサブストーリーはまだないよ
              </p>
            )}
          </div>
        </div>
        {/* サブストーリー詳細（サブのタブ） */}
        {selTab === "sub" && selSub && (
          <div key={selSub.id} className="relative mt-3 overflow-hidden rounded-3xl" data-nda-story-sub={selSub.id}
            style={{ background: "rgba(240,249,255,.97)", border: "3px solid #38bdf8", boxShadow: "0 10px 26px rgba(2,132,199,.3)", animation: "ndaAdvCardIn .35s ease both" }}>
            <div className="flex items-stretch">
              <span className="relative block shrink-0 overflow-hidden" style={{ width: "clamp(92px,28vw,140px)", minHeight: 110 }}>
                <img src={selSub.bg} alt="" draggable={false} aria-hidden="true" decoding="async"
                  className="absolute inset-0 h-full w-full select-none"
                  style={{ objectFit: "cover", objectPosition: "50% 32%", filter: subUnlocked(selSub) ? undefined : "grayscale(.85) brightness(.75)" }} />
                <span className="absolute bottom-1.5 left-1.5 rounded-full px-2 py-0.5 text-[12px] font-black" style={{ background: "#0284c7", color: "#fff" }}>サブ</span>
              </span>
              <span className="block min-w-0 flex-1 px-3.5 py-3">
                <span className="flex flex-wrap items-center gap-1.5">
                  {subDone(selSub) ? chip("読了・金", "#b8860b") : chip("サブストーリー", "#0284c7")}
                  {!subUnlocked(selSub) && chip(`「${epTitle(selSub.req)}」クリアで解放`, "#6b655a", "#fff3cf")}
                </span>
                <span className="mt-1 block font-black leading-tight" style={{ fontSize: "clamp(20px,6vw,25px)", color: "#083344" }}>{selSub.title}</span>
                <span className="block text-[13px] font-bold" style={{ color: "#0369a1" }}>{selPlace.name}</span>
                <span className="mt-0.5 block text-[13.5px] font-bold leading-snug" style={{ color: "#155e75" }}>{selSub.summary}</span>
                <span className="mt-1 block text-[12.5px] font-black" style={{ color: "#0369a1" }}>読むだけの短編だよ。本編の進行には影響しないよ</span>
              </span>
            </div>
            {!subUnlocked(selSub) && (
              <div className="px-3.5 pb-3.5">
                <p className="rounded-2xl px-4 py-3 text-center text-[14px] font-black" style={{ background: "rgba(107,90,58,.16)", color: "#6b5a3a" }}>「{epTitle(selSub.req)}」をクリアすると解放されるよ</p>
              </div>
            )}
          </div>
        )}
        {/* 選択中メイン話の詳細（メインのタブ） */}
        {selTab === "main" && (
        <div key={selEp.n} className="relative mt-3 overflow-hidden rounded-3xl"
          style={{ background: "linear-gradient(180deg,#ffffff,#eaf6ff)", border: "3px solid #7dd3fc", boxShadow: "0 10px 26px rgba(2,132,199,.28), inset 0 3px 0 #f4c92f", animation: "ndaAdvCardIn .35s ease both" }}>
          <div className="flex items-stretch">
            <span className="relative block shrink-0 overflow-hidden" style={{ width: "clamp(92px,28vw,140px)", minHeight: 128 }}>
              <img src={selEp.bg} alt="" draggable={false} aria-hidden="true" decoding="async"
                className="absolute inset-0 h-full w-full select-none"
                style={{ objectFit: "cover", objectPosition: "50% 32%", filter: selUnlocked ? undefined : "grayscale(.85) brightness(.75)" }} />
              <span aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg,transparent 55%,rgba(26,16,2,.5))" }} />
              <span className="absolute bottom-1.5 left-1.5 rounded-full px-2 py-0.5 text-[12px] font-black" style={{ background: "rgba(43,28,8,.85)", color: "#ffe9a8" }}>メイン</span>
            </span>
            <span className="block min-w-0 flex-1 px-3.5 py-3">
              <span className="flex flex-wrap items-center gap-1.5">
                {selClear && chip("クリア済み", "#3f9e4d")}
                {nextEp?.n === selEp.n && chip("NEW・つぎはここ", "#e11d48")}
                {!selUnlocked && chip(`「${epTitle(selEp.n - 1)}」クリアで解放`, "#6b5a3a", "#fff3cf")}
                {selEp.n === 1 && tutorialPending && chip("進行中", "#e11d48")}
                {selEp.n === EPISODES.length && chip("ラスト", "#7c1d9e", "#ffd9ff")}
                {isBossEp(selEp) && chip(`ボス戦・${wavesOf(selEp)}ウェーブ`, "#7c1d9e", "#ffd9ff")}
                {selEp.noBattle && chip("戦闘なし", "#0284c7", "#e0f2fe")}
                <span className="text-[12px] font-black" style={{ color: "#8a6a24" }}>{selEp.n <= 10 ? "第1章 ルーガリア編" : selEp.n <= 14 ? "第2章 邪霊の欠片編" : selEp.n <= 19 ? "第3章 ハディ編" : "第4章 アリーナバトルグランプリ編"}</span>
              </span>
              <span className="nda-clamp1 mt-1 block font-black leading-tight" style={{ fontSize: "clamp(20px,6vw,25px)", color: "#4a3200" }}>{selEp.title}</span>
              <span className="nda-clamp1 block text-[13px] font-bold" style={{ color: "#7a5510" }}>{selEp.place}</span>
              <span className="nda-clamp2 mt-0.5 block text-[13.5px] font-bold leading-snug" style={{ color: "#5a440f" }}>{selEp.summary}</span>
              {EP_NOTES[selEp.n] && selUnlocked && (
                <span className="mt-1.5 block rounded-xl px-2.5 py-1.5 text-[12.5px] font-black" style={{ background: "rgba(138,90,30,.13)", color: "#7a5510" }}>旅の記録：{EP_NOTES[selEp.n]}</span>
              )}
              {selEp.n === 1 ? (
                <span className="mt-1.5 block text-[12.5px] font-black" style={{ color: "#8a5f10" }}>オープニング＋チュートリアル</span>
              ) : (
                <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] font-black" style={{ color: "#8a5f10" }}>
                  <span className="flex items-center gap-1">{selEp.noBattle ? "戦闘なし・会話のみ" : isBossEp(selEp) ? `ボス戦・全${wavesOf(selEp)}ウェーブ` : `全${wavesOf(selEp)}ウェーブ`}
                    <span aria-hidden="true" className="flex items-center gap-1">{Array.from({ length: wavesOf(selEp) }, (_, i) => (
                      <span key={i} className="block rounded-full" style={{ width: 10, height: 10, background: selClear ? "#3f9e4d" : "#f4b92f", border: "1.5px solid rgba(58,38,0,.7)" }} />
                    ))}</span>
                    {selEp.noBattle ? "" : `敵Lv${selEp.lv}〜`}</span>
                  <span className="flex items-center gap-1">
                    <img src={cpCoin} alt="" draggable={false} aria-hidden="true" loading="lazy" decoding="async" className="select-none" style={{ width: 20, height: 19, objectFit: "contain" }} />
                    {selEp.cp.toLocaleString()}ジュエル
                  </span>
                  <span className="flex items-center gap-1">
                    <img src={gachaTicket} alt="" draggable={false} aria-hidden="true" loading="lazy" decoding="async" className="select-none" style={{ width: 30, height: 17, objectFit: "contain" }} />
                    チケット{selEp.tickets}枚
                  </span>
                  <span style={{ color: selRewardDone ? "#3f9e4d" : "#b3541e" }}>{selRewardDone ? "報酬受取済み" : "初回報酬あり"}</span>
                </span>
              )}
            </span>
          </div>
          <div className="px-3.5 pb-3.5">
            {selEp.n >= 2 && selUnlocked && !selEp.noBattle && (
              <div data-nda-story-deck-select="v1" className="mb-3 rounded-2xl p-3" style={{ background: "rgba(138,90,30,.10)", border: "2px solid rgba(201,150,46,.65)" }}>
                <p className="text-[12px] font-black tracking-widest" style={{ color: "#8a5f10" }}>使用デッキを選ぶ（HPはウェーブ間引き継ぎ）</p>
                {savedDecks.length ? (
                  <div className="mt-2 grid gap-2">
                    {savedDecks.map((d) => {
                      const names = d.cardIds.map((id) => cardById.get(id)).filter((c): c is Card => !!c && c.classId !== "item").slice(0, 3).map((c) => c.name);
                      const selected = deck.deckId === d.id;
                      return (
                        <button key={d.id} type="button" disabled={names.length === 0} aria-pressed={selected}
                          aria-label={`デッキ「${d.name}」${names.length ? `（${names.join("、")}）` : "（空）"}を選ぶ`}
                          onClick={() => persist({ deckId: d.id })}
                          className="nda-adv-btn min-h-[48px] rounded-2xl px-3 py-2 text-left disabled:opacity-45"
                          style={selected
                            ? { background: "#f4b92f", color: "#5a3a00", border: "2.5px solid #a87b14", boxShadow: "0 4px 14px rgba(244,185,47,.55)" }
                            : { background: "#fff", color: "#8a5f10", border: "2px solid #d9b96a" }}>
                          <span className="block text-[15px] font-black">{selected ? "選択中：" : ""}{d.name}</span>
                          <span className="nda-clamp1 block text-[13px] font-bold">{names.length ? names.join(" / ") : "空のデッキ（カード画面でカードを入れてね）"}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-1.5 text-[14px] font-bold" style={{ color: "#8a3b12" }}>
                    保存デッキがないよ。カード画面でデッキを作ってね{deck.cards.length ? `。今は強い3枚（${deck.cards.map((c) => c.name).join(" / ")}）で出撃するよ` : ""}
                  </p>
                )}
                {savedDecks.length > 0 && deck.deckId == null && deck.cards.length > 0 && (
                  <p className="mt-1.5 text-[13px] font-bold" style={{ color: "#8a3b12" }}>使える保存デッキがないので、強い3枚（{deck.cards.map((c) => c.name).join(" / ")}）で出撃するよ</p>
                )}
              </div>
            )}
            {selEp.n === 1 ? (
              <p className="rounded-2xl px-4 py-3 text-center text-[14px] font-black" style={{ background: "rgba(138,90,30,.14)", color: "#7a5510" }}>はじまりはオープニングとチュートリアルだよ</p>
            ) : !selUnlocked ? (
              <p className="rounded-2xl px-4 py-3 text-center text-[14px] font-black" style={{ background: "rgba(107,90,58,.16)", color: "#6b5a3a" }}>「{epTitle(selEp.n - 1)}」をクリアすると解放されるよ</p>
            ) : !selEp.noBattle && deck.cards.length === 0 ? (
              <p className="rounded-2xl px-4 py-3 text-center text-[14px] font-black" style={{ background: "rgba(179,84,30,.14)", color: "#8a3b12" }}>デッキにカードがないよ。ガチャでカードを手に入れてね</p>
            ) : (
              <p className="rounded-2xl px-4 py-3 text-center text-[14px] font-black" style={{ background: "rgba(232,50,30,.12)", color: "#8f1408" }}>
                {resume && resume.ep === selEp.n && !selEp.noBattle ? `続きから「${selEp.title}」` : `「${selEp.title}」`}・{selEp.noBattle ? "戦闘なし・会話のみ" : `${isBossEp(selEp) ? `ボス戦${wavesOf(selEp)}ウェーブ` : `${wavesOf(selEp)}ウェーブ`}・敵Lv${selEp.lv}〜`}
              </p>
            )}
          </div>
        </div>
        )}
        {EPISODES.filter((ep) => ep.n >= 2 && cleared >= ep.n && !(save.rewardClaimed ?? []).includes(ep.n)).map((ep) => (
          <div key={`reward-${ep.n}`} className="mt-3">
            {bigButton(`「${ep.title}」の初回クリア報酬を受け取る`, async () => {
              try {
                const res = await (api as unknown as { claimStoryReward: (a: { episode: number }) => Promise<{ rewardLabel: string }> }).claimStoryReward({ episode: ep.n });
                persist({ rewardClaimed: Array.from(new Set([...(saveRef.current.rewardClaimed ?? []), ep.n])), pendingReward: saveRef.current.pendingReward === ep.n ? null : saveRef.current.pendingReward ?? null });
                setRewardMsg(res.rewardLabel);
                void queryClient.invalidateQueries();
              } catch (e) {
                if (String(e).includes("もう受け取っている")) {
                  persist({ rewardClaimed: Array.from(new Set([...(saveRef.current.rewardClaimed ?? []), ep.n])), pendingReward: saveRef.current.pendingReward === ep.n ? null : saveRef.current.pendingReward ?? null });
                  setRewardMsg("初回クリア報酬は受取済みだよ");
                } else {
                  setRewardMsg("まだ受け取れなかった。少し待って、もう一度押してね");
                }
              }
            }, `${ep.cp.toLocaleString()}ジュエル・チケット${ep.tickets}枚`)}
          </div>
        ))}
        {rewardMsg && screen === "select" && (
          <p className="mt-3 rounded-full px-4 py-2 text-center text-[14px] font-black" style={{ background: "#8a5a1e", color: "#fff3cf" }}>{rewardMsg}</p>
        )}
        <p className="mt-5 text-center text-[12.5px] font-bold" style={{ color: "#8a6a24" }}>
          通常は2ウェーブ、ボス戦は3ウェーブ、大会は1試合勝負だよ。HPはウェーブ間で引き継がれるよ
        </p>
        </div>
        )}
      </div>
    </div>
  );
}
