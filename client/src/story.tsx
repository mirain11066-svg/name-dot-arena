// nda-story-v3: 縦画面全画面方式（上部エリア名＋メニュー／
// 中央マップ／下部ミニマップ＋デッキ枠、ドラクエスーパー
// ライト風）。敵と当たるとエンカウント演出→既存バトル仕様
// そのまま（BattleView、セット済みデッキ）で戦い、リザルトを
// 閉じるとマップへ戻る。導入会話（はい/いいえ無限ループ）→
// 森→ワールドマップ→ニディア草原→グロリア山→ガリ雪原→
// ルーガリア山地→ルーガリア王国。進行はlocalStorageに保存。
// マップのオブジェクト・キャラ・敵スプライトは Pixel Grove
// (https://github.com/goemon-labs/pixel-grove 、CC0 1.0) の
// 16bitスプライトを必要な分だけ画像化して同梱。使用分:
// knight / witch / slime / mushroom / iceslime / bat /
// broadleaf / pinetree / rock / signpost / treasurechest /
// house / mountain / grass / bush / book / villager / wizard
// nda-story-v5: マップはタイル敷き詰めをやめ、判定グリッドから
// 1枚絵キャンバスを描いて表示（壁・木・岩・水・建物の判定は
// 1マスごと）。端の大きな矢印で別マップへ。ワールドマップは
// 解放済みエリアを選ぶ選択画面（点線＋青い台座ノード）。
// nda-story-v6: 大きなマップ＋カメラ追従（矢印は同じマップの
// 別カメラ区画へ）、十字キー操作、会話の文字送り＋ピコピコ音
// （チュートリアル流用）。マップ素材にドット絵世界
// (https://yms.main.jp 、利用規約: ゲーム制作可・改変可・
// 商用可・著作権表示必須・二次配布禁止・ツクール用表記素材は
// 不使用) の森タイルセット切り抜きシート story-yms.webp を追加。
// nda-story-v4 超絶クオリティ化: Pixel Grove 16bitスプライト
// 72種×2フレーム（story-decor.webp、約58KB）を追加同梱し、
// 各エリアに動物・NPC・建物・装飾・調べものを細かく配置。
// 地面バリエーション／道縁取り／影／水氷きらめき／環境
// パーティクル／エリア別ライティングも追加。
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import churiaGuide from "./assets/churia-guide-v3.webp";
import storySprites from "./assets/story-sprites.webp";
import storyObjects from "./assets/story-objects.webp"; // Pixel Grove (CC0)
import storyDecor from "./assets/story-decor.webp"; // Pixel Grove (CC0) 72種x2フレーム
import storyYms from "./assets/story-yms.webp"; // ドット絵世界 https://yms.main.jp
import { playTypeBlip } from "./audio";
import { avatarById } from "./avatars"; // nda-story-v8 プレイヤーアバターそのまま // nda-story-v6 チュートリアルのピコピコ音流用
import { api } from "./api";
import type { Card } from "./game";
import { getCardLevel, scaledStats } from "./card-level"; // nda-story-party-hp-v1
import { FULL_CARD_ART } from "./sprite"; // nda-story-party-art-v1 左上小さいカード絵
import { pickStoryEnemyKind, preloadStorySheets, storySheetUrl } from "./story-enemies"; // nda-story-enemies-v1 208種
import { audioCtx, seBus, unlockAudio } from "./audio";

const BattleView = lazy(() => import("./battle").then((m) => ({ default: m.BattleView }))); // nda-story-v3 既存バトル

// エンカウント音：矩形波の上昇スイープ（レトロ風）。
function playEncounterSe() {
  try {
    unlockAudio();
    const ctx = audioCtx();
    if (!ctx) return;
    const notes = [392, 523, 659, 784, 1047];
    notes.forEach((freq, i) => {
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

const BLOCKED = new Set(["T", "W", "R", "Y", "M", "H", "O", "N", "C"]);
// スプライト4x2: 0主人公前 1主人公後 2チュリア前 3チュリア後
// 4邪霊スライム 5キノコ 6雪だるま 7コウモリ
function sheetStyle(sheet: string, cols: number, rows: number, idx: number): React.CSSProperties {
  const x = idx % cols, y = Math.floor(idx / cols);
  return {
    backgroundImage: `url(${sheet})`,
    backgroundSize: `${cols * 100}% ${rows * 100}%`,
    backgroundPosition: `${cols > 1 ? (x / (cols - 1)) * 100 : 0}% ${rows > 1 ? (y / (rows - 1)) * 100 : 0}%`,
    imageRendering: "pixelated",
  };
}


// ---- nda-story-v4: Pixel Grove 装飾スプライト (72種x2フレーム) ----
// シート16列x9行。種iのフレーム0は列(i%8)*2、フレーム1は+1、行floor(i/8)。
const DECOR_NAMES = [
  "fox","rabbit","squirrel","owl","deer","sheep","horse","cow",
  "chicken","duck","butterfly","bee","frog","goat","hedgehog","kingfisher",
  "windmill","fence","stump","log","crate","barrel","bridge","pond",
  "cave","waterfall","well","fountain","castle","shop","door","lantern",
  "campfire","torch","crystal","igloo","tent","flag","drawbridge","clocktower",
  "farmer","merchant","soldier","child","healer","villager","fisher","hunter",
  "sunflower","tulip","daisy","rose","willow","bamboo","fern","moss",
  "acorn","herb","diamond","ruby","sapphire","mushroom","pinecone","snowflake",
  "barn","marketstall","bakery","treehouse","cablebridge","firtree","cherryblossom","maple",
] as const;
type DecorName = (typeof DECOR_NAMES)[number];
const DECOR_IDX = new Map<string, number>(DECOR_NAMES.map((n, i) => [n, i]));
// 小さく歩いて重なれる装飾（花・草・小物）
const DECOR_SMALL = new Set(["butterfly","bee","sunflower","tulip","daisy","rose","fern","moss","acorn","herb","pinecone","snowflake","mushroom","lantern","torch","flag","bridge","drawbridge","diamond","ruby","sapphire"]);
type DecorDef = { x: number; y: number; s: DecorName; msg?: string; block?: boolean; scale?: number };
const D = (x: number, y: number, s: DecorName, msg?: string, block?: boolean, scale?: number): DecorDef =>
  ({ x, y, s, msg, block: block ?? !DECOR_SMALL.has(s), scale });

function decorStyle(name: DecorName, seed: number): React.CSSProperties {
  const i = DECOR_IDX.get(name) ?? 0;
  const col = (i % 8) * 2, row = Math.floor(i / 8);
  const px = (c: number) => `${(c / 15) * 100}%`;
  return {
    backgroundImage: `url(${storyDecor})`,
    backgroundSize: "1600% 900%",
    backgroundPosition: `${px(col)} ${(row / 8) * 100}%`,
    imageRendering: "pixelated",
    // @ts-expect-error CSSカスタムプロパティ
    "--dx0": px(col), "--dx1": px(col + 1), "--dy": `${(row / 8) * 100}%`,
    animation: `nda-decor-flip ${1.1 + (seed % 5) * 0.17}s steps(1) infinite`,
    animationDelay: `${(seed % 7) * 0.13}s`,
  };
}
// 固定シード散布: 地面タイルに小さな装飾を決定的に置く
function scatterDecor(areaId: string, ch: string, x: number, y: number): DecorName | null {
  const h = (x * 73856093 ^ y * 19349663 ^ areaId.length * 83492791) >>> 0;
  const r = h % 100;
  if (ch === "F") return r < 55 ? (["sunflower","tulip","daisy","rose"] as const)[h % 4] : r < 75 ? "butterfly" : null;
  if (ch === "W" || ch === "P") return null;
  if (ch === "I") return r < 30 ? "snowflake" : null;
  if (ch === "s") return r < 16 ? "snowflake" : r < 22 ? "pinecone" : null;
  if (ch === "a") return r < 14 ? "pinecone" : r < 20 ? "moss" : null;
  if (ch === "P") return r < 8 ? "moss" : null;
  if (ch !== ".") return null;
  if (areaId === "forest") return r < 20 ? (["fern","moss","herb","mushroom","acorn"] as const)[h % 5] : r < 27 ? "butterfly" : r < 31 ? "bee" : null;
  if (areaId === "nidia") return r < 24 ? (["daisy","tulip","herb","sunflower"] as const)[h % 4] : r < 32 ? "butterfly" : r < 36 ? "bee" : null;
  if (areaId === "world") return r < 16 ? (["fern","herb","daisy"] as const)[h % 3] : r < 21 ? "butterfly" : null;
  if (areaId === "rugaria") return r < 14 ? (["rose","tulip","snowflake"] as const)[h % 3] : null;
  return r < 14 ? (["fern","moss","herb"] as const)[h % 3] : null;
}
const AREA_LIGHT: Record<string, string> = {
  forest: "radial-gradient(ellipse at 50% 38%, transparent 46%, rgba(10,40,14,0.42) 100%)",
  world: "linear-gradient(180deg, rgba(255,214,120,0.10), transparent 42%, rgba(30,50,20,0.20))",
  nidia: "radial-gradient(ellipse at 50% 30%, rgba(255,240,170,0.16), transparent 55%, rgba(60,80,20,0.18) 100%)",
  gloria: "linear-gradient(180deg, rgba(255,170,90,0.12), transparent 45%, rgba(60,30,10,0.26))",
  gari: "radial-gradient(ellipse at 50% 34%, rgba(210,235,255,0.14), transparent 52%, rgba(30,60,110,0.30) 100%)",
  "rugaria-mt": "linear-gradient(180deg, rgba(190,220,255,0.10), transparent 45%, rgba(20,40,80,0.32))",
  rugaria: "radial-gradient(ellipse at 50% 36%, rgba(255,230,180,0.12), transparent 52%, rgba(25,35,80,0.30) 100%)",
};
const AREA_PARTICLE: Record<string, { color: string; label: string }> = {
  forest: { color: "#b7e39a", label: "木漏れ日と葉" },
  world: { color: "#ffffff", label: "雲の影" },
  nidia: { color: "#ffd9ec", label: "花びら" },
  gloria: { color: "#ffcf9a", label: "山の砂塵" },
  gari: { color: "#ffffff", label: "雪" },
  "rugaria-mt": { color: "#eaf6ff", label: "雪" },
  rugaria: { color: "#ffe9a8", label: "街のきらめき" },
};

type EnemyDef = { id: string; x: number; y: number; sprite: number; name: string; hp: number; atk: number; kindId?: string; sheet?: number; hue?: number };
type AreaDef = {
  id: string; name: string; rows: string[];
  entry: [number, number]; exitTile: [number, number]; next: string | null;
  backTile?: [number, number]; enemies: EnemyDef[];
  signs: Record<string, string>; decor: DecorDef[];
};
const E = (id: string, x: number, y: number, sprite: number, name: string, hp: number, atk: number): EnemyDef =>
  ({ id, x, y, sprite, name, hp, atk });

const AREAS: AreaDef[] = [
  {
    id: "forest", name: "アリーナ王国近辺の森", next: "world",
    entry: [9, 12], exitTile: [18, 2], backTile: [9, 13],
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "T....T....TT....T..T",
      "T.TT....T....TT..DGT",
      "T.TT.TT.T.TT.....T.T",
      "T....TT...TT.TTT...T",
      "TT.T....N....T.T.TTT",
      "T..T.TTT.TT....T...T",
      "T....T...T.TTT.TT.TT",
      "T.TT.T.C.T...T.....T",
      "T.TT...T.TT.TT.TTT.T",
      "T....T.....T...T...T",
      "TT.TTT.TTT.T.TT..T.T",
      "T......D...T....T..T",
      "TTTTTTTTTDTTTTTTTTTT",
    ],
    enemies: [
      E("f1", 5, 4, 4, "邪霊スライム", 650, 26),
      E("f2", 12, 7, 5, "暴走キノコ", 780, 30),
      E("f3", 16, 4, 7, "邪霊コウモリ", 720, 34),
    ],
    signs: {
      "9,5": "看板「この先、森の出口。ワールドマップへ。南はアリーナ王国」",
      "7,8": "宝箱だ！　中には回復の木の実。デッキのカードが少し元気になった気がする。",
    },
    decor: [
      D(2,1,"fox","キツネだ。こっちを見て、しっぽを振っている。邪霊化はしていないみたい。",false),
      D(6,1,"cherryblossom","桜の木。花びらがはらはら舞っている。",false),
      D(16,1,"maple","紅葉の木。森の中でもここだけ秋みたいだ。",false),
      D(17,1,"rabbit","ウサギがにんじんをかじっている。のんびりした森の住人だ。",false),
      D(1,4,"willow","しだれ柳。枝が風に揺れて、さわさわ鳴る。",false),
      D(8,4,"stump","切り株だ。年輪を数えると、100年以上生きていたらしい。",false),
      D(17,3,"squirrel","リスがくるみを抱えている。宝物みたいに大事そうだ。",false),
      D(3,6,"owl","フクロウが木の上から見下ろしている。「ホー」と一声。",false),
      D(11,2,"treehouse","木の上の秘密基地だ。誰のものだろう。はしごは外されている。",false),
      D(17,8,"deer","シカだ。角が立派。静かにこっちを見ている。",false),
      D(13,8,"hunter","猟師「森のモンスターが荒れてる。カードから飛び出してきたらしいな。気をつけな」",false),
      D(2,10,"hedgehog","ハリネズミが丸くなっている。驚かせないようにそっと離れよう。",false),
      D(12,10,"mushroom","水玉キノコ。食べられそうにない色をしている。",false),
      D(4,7,"log","倒れた丸太。苔が生えて、森の一部になっている。",false),
      D(10,10,"campfire","焚き火の跡。まだ少し温かい。誰かが休んでいったみたいだ。",false),
      D(11,10,"tent","旅人のテント。中からは寝息が聞こえる。起こさないでおこう。",false),
      D(18,6,"bamboo","竹林だ。風が吹くたび、からからと音がする。",false),
      D(3,7,"barrel","樽だ。中は空っぽ。雨水が少し溜まっている。",false),
      D(10,12,"lantern","道しるべのランタン。王国への帰り道を照らしている。",false),
      D(6,10,"fern","シダの葉が茂っている。森の湿った匂いがする。",false),
    ],
  },
  {
    id: "world", name: "ワールドマップ", next: "nidia",
    entry: [2, 7], exitTile: [18, 7], backTile: [1, 7],
    rows: [
      "TTTT....MMMM....YYYY",
      "TT......MMMM...YYYYY",
      "T..FF.......MM..YYYs",
      "T.FFFF..DD......YYss",
      "T..FF...DD..RR...sss",
      "T.......DD......ssss",
      "T.N.....DD...N..ssss",
      "TDDD....DD......DDDs",
      "T...DD..DD...DDD..ss",
      "T.....DDDDDDD....sss",
      "TT......FF......Ysss",
      "TTT....FFFF....YYsss",
      "TTTT....FF....YYYYss",
      "TTTTTTTTTTTTTTTTTTTT",
    ],
    enemies: [E("w1", 10, 5, 7, "邪霊コウモリ", 800, 36)],
    signs: {
      "2,6": "看板「西：アリーナ王国の森　東：ニディア草原→グロリア山→ガリ雪原→ルーガリア」",
      "14,6": "看板「ルーガリア王国は、氷山の中。邪霊化したガチャが眠っている」",
    },
    decor: [
      D(5,1,"castle","アリーナ王国の城。ここから旅が始まった。"),
      D(2,8,"hunter","猟師「東へ行くほどモンスターが強い。デッキを整えてから進みな」"),
      D(3,5,"deer","シカの群れが草原を横切っていく。"),
      D(7,5,"tent","旅人の野営地。地図が広げられたままになっている。"),
      D(11,3,"crystal","紫の晶洞。魔力が集まっているのか、ほのかに光る。"),
      D(12,2,"windmill","丘の風車小屋。風を受けてゆっくり回っている。"),
      D(9,1,"cave","山肌の洞窟。奥から冷たい風が吹いてくる。今は入らないでおこう。"),
      D(13,2,"waterfall","岩間の滝。水しぶきが虹色に光っている。"),
      D(15,4,"fisher","釣り人「ルーガリアの氷山じゃ、ガチャそのものが邪霊化したって噂だよ」"),
      D(16,9,"pond","小さな池。空を映して青く光っている。"),
      D(4,10,"sheep","羊がのんびり草を食んでいる。"),
      D(6,11,"barn","赤い納屋。干し草の甘い匂いがする。"),
      D(13,10,"horse","馬がたてがみを揺らしている。乗せてはくれなさそうだ。"),
      D(17,7,"flag","ルーガリア方面を示す旗。風に大きくはためいている。"),
      D(9,8,"bridge","木の橋。下を小川がさらさら流れている。"),
    ],
  },
  {
    id: "nidia", name: "ニディア草原", next: "gloria",
    entry: [1, 7], exitTile: [18, 7], backTile: [0, 7],
    rows: [
      "....FF......FF......",
      ".FF....TT......FF...",
      "......TT....R.......",
      "..FF.......RRR..FF..",
      ".....WW..........T..",
      ".FF..WW....FF....TT.",
      ".....WW.............",
      "DDDDDDDDDDDDDDDDDDDG",
      "......FF....TT......",
      "..T......FF...TT..FF",
      ".TT....C......R.....",
      "....FF......RRR.....",
      ".FF......FF......FF.",
      "....FF......FF......",
    ],
    enemies: [
      E("n1", 8, 3, 5, "暴走キノコ", 900, 38),
      E("n2", 13, 9, 4, "邪霊スライム", 950, 40),
      E("n3", 16, 4, 7, "邪霊コウモリ", 880, 44),
    ],
    signs: { "8,10": "宝箱だ！　草原の風の羽根が入っていた。すばやさが上がった気がする。" },
    decor: [
      D(15,1,"windmill","丘の風車小屋。羽根がくるくる回って、粉を挽いている。"),
      D(8,1,"treehouse","木の上の秘密基地。草原の子どもたちのものらしい。"),
      D(17,2,"pond","澄んだ池。アヒルが泳いでいる。"),
      D(6,4,"kingfisher","カワセミだ。青い羽が水面に映って、宝石みたいに光る。"),
      D(7,5,"duck","アヒルだ。があがあ鳴きながら水辺を歩いている。"),
      D(4,6,"frog","カエルが雨宿りしている。草原は晴れているのに。"),
      D(11,6,"villager","村人「ニディア草原へようこそ。最近モンスターが荒れててねえ」"),
      D(10,6,"fence","木の柵。牧場の境目だ。"),
      D(12,6,"fence","木の柵。羊が逃げないようにしてある。"),
      D(13,5,"well","つるべ井戸。冷たい水が汲める。デッキのカードも喉を潤した。"),
      D(9,8,"farmer","農家「今年の花畑は見事だろ。モンスターさえ大人しけりゃなあ」"),
      D(4,8,"sheep","羊がもこもこ歩いている。毛がふわふわだ。"),
      D(14,8,"horse","馬が草原を駆け回っている。気持ちよさそうだ。"),
      D(8,9,"child","子ども「ねえねえ、カードのモンスター見た？　すっごく大きかった！」"),
      D(16,10,"cow","牛がのんびり反芻している。目が優しい。"),
      D(3,11,"barn","赤い納屋。中から動物たちの声が聞こえる。"),
      D(6,11,"chicken","ニワトリが地面をつついている。卵は見当たらない。"),
      D(10,11,"campfire","焚き火。農家の人たちが昼休みに集まる場所らしい。"),
      D(17,11,"shop","草原の小さな店。旅の道具が並んでいる。今は買うものはない。"),
      D(5,7,"bridge","小川に架かる木の橋。渡るたび、とんとんと音がする。"),
      D(2,12,"tent","旅人のテント。草原の風で布がはためいている。"),
    ],
  },
  {
    id: "gloria", name: "グロリア山", next: "gari",
    entry: [1, 12], exitTile: [18, 1], backTile: [0, 12],
    rows: [
      "MMMMMMMMMMMMMMMMMMGM",
      "MMaaaaMMaaaaMMaaaaDM",
      "MaaRRaaaaRRaaaaRRaDM",
      "MaRRaaDDaaaaDDaaRRDM",
      "MMaaaDDaaMMaaDDaaaDM",
      "MaaaDDaaaMMaaaDDaaMM",
      "MaaDDaaRRaaaaRRaDDaM",
      "MaDDaaaRRaNaaRRaaDaM",
      "MDDaaMMaaaaMMaaaDDaM",
      "MDaaaMMaCaaMMaaDDaaM",
      "MDaaRRaaaaRRaaDDaaaM",
      "MDDaaaaDDaaaaDDaaaaM",
      "DDDDDDDDaaaaDDaaaaaM",
      "MMMMMMMMMMMMMMMMMMMM",
    ],
    enemies: [
      E("g1", 6, 6, 7, "邪霊コウモリ", 1050, 48),
      E("g2", 12, 4, 4, "邪霊スライム", 1150, 50),
      E("g3", 15, 9, 5, "暴走キノコ", 1100, 52),
    ],
    signs: {
      "10,7": "看板「グロリア山頂上まであと少し。落石に注意」",
      "8,9": "宝箱だ！　山の守り石が入っていた。ぼうぎょが上がった気がする。",
    },
    decor: [
      D(6,2,"firtree","山のもみの木。標高が高いのに青々としている。"),
      D(5,2,"crystal","紫の晶洞。山の魔力が結晶になったものらしい。"),
      D(13,2,"goat","山羊が崖っぷちに立っている。落ちないのが不思議だ。"),
      D(15,3,"diamond","ダイヤモンドの原石だ！　岩に埋まっていて取れない。"),
      D(10,5,"cave","洞窟の入口。奥は真っ暗で、風の音だけが聞こえる。"),
      D(14,6,"waterfall","岩間の滝。山の雪解け水が流れ落ちている。"),
      D(9,6,"cablebridge","峡谷のつり橋。揺れるけど、しっかりした作りだ。"),
      D(4,6,"torch","たいまつ。登山道の目印に灯されている。"),
      D(17,5,"torch","たいまつ。頂上への道を照らしている。"),
      D(6,9,"hunter","猟師「グロリア山は落石が多い。頭上に気をつけな」"),
      D(4,10,"ruby","ルビーの原石。夕日のように赤く光る。"),
      D(16,10,"sapphire","サファイアの原石。深い青が山の空みたいだ。"),
      D(8,11,"campfire","焚き火。登山者たちの休憩場所だ。温かい。"),
      D(9,11,"tent","登山者のテント。山の夜は冷えるらしい。"),
      D(15,11,"fence","落石よけの柵。ところどころ傷んでいる。"),
      D(3,7,"barrel","樽だ。登山者用の水が入っている。"),
      D(11,8,"lantern","道しるべのランタン。霧の日でも道が分かる。"),
    ],
  },
  {
    id: "gari", name: "ガリ雪原", next: "rugaria-mt",
    entry: [1, 7], exitTile: [18, 7], backTile: [0, 7],
    rows: [
      "ssssYYssssYYssssYYss",
      "sYYssssYYssssYYsssss",
      "sssssIIssssssIIsssss",
      "sYYsIIIIssYYsIIIIsYs",
      "sssssIIssssssIIsssss",
      "ssYYssssYYssssYYssss",
      "ssssssNssssssssssCss",
      "sDDDDDDDDDDDDDDDDDDG",
      "ssssYYssssYYssssYYss",
      "sYYssssYYssssYYsssss",
      "sssssIIssssssIIsssss",
      "ssYYsIIIIsYYsIIIIsYs",
      "sssssIIssssssIIsssss",
      "ssssYYssssYYssssYYss",
    ],
    enemies: [
      E("s1", 7, 4, 6, "邪霊氷スライム", 1250, 56),
      E("s2", 12, 9, 6, "邪霊氷スライム", 1300, 58),
      E("s3", 16, 3, 7, "邪霊コウモリ", 1150, 60),
    ],
    signs: {
      "6,6": "看板「ガリ雪原。氷の上は滑るから気をつけて」",
      "17,6": "宝箱だ！　氷の結晶が入っていた。冷たくてきれいだ。",
    },
    decor: [
      D(3,1,"igloo","雪のかまくら。中は意外と温かいらしい。"),
      D(11,3,"crystal","氷の晶洞。青白く光って、とてもきれいだ。"),
      D(8,5,"firtree","雪をかぶったもみの木。枝が重そうだ。"),
      D(12,6,"hunter","猟師「ガリ雪原は吹雪くと何も見えなくなる。今のうちに進みな」"),
      D(5,8,"fence","雪よけの柵。半分雪に埋まっている。"),
      D(9,8,"campfire","焚き火。雪原の中の小さな温もりだ。"),
      D(10,8,"tent","雪原のテント。風よけに雪の壁が作られている。"),
      D(15,8,"healer","治癒師「寒さで体が冷えたら休んでいきなさい。無理は禁物よ」"),
      D(17,9,"deer","シカが雪原を歩いている。足跡が点々と続いている。"),
      D(12,10,"pond","凍った池。氷の下で魚が泳いでいるのが見える。"),
      D(16,12,"crate","木箱だ。雪に埋もれて、蓋が開かない。"),
      D(17,12,"barrel","樽だ。中身は凍ってしまっている。"),
      D(17,7,"flag","雪原の道しるべの旗。吹雪でも目立つ赤だ。"),
      D(2,9,"rabbit","雪うさぎだ。真っ白で、雪と見分けがつかない。"),
    ],
  },
  {
    id: "rugaria-mt", name: "ルーガリア山地", next: "rugaria",
    entry: [1, 12], exitTile: [18, 1], backTile: [0, 12],
    rows: [
      "MMMMMMMMMMMMMMMMMMGM",
      "MYsssMMssYYssMMsssDM",
      "MssRRssssRRssssRRsDM",
      "MsRRssDDssssDDssRsDM",
      "MMsssDDssMMssDDsssDM",
      "MYssDDsssMMsssDDssMM",
      "MssDDssYYssssYYsDDsM",
      "MsDDsssYYsNssYYssDsM",
      "MDDssMMssssMMsssDDsM",
      "MDsssMMsCssMMssDDssM",
      "MDssYYssssYYssDDsssM",
      "MDDssssDDssssDDssssM",
      "DDDDDDDDssssDDsssssM",
      "MMMMMMMMMMMMMMMMMMMM",
    ],
    enemies: [
      E("r1", 6, 6, 6, "邪霊氷スライム", 1450, 64),
      E("r2", 12, 4, 4, "邪霊スライム", 1500, 66),
      E("r3", 15, 9, 7, "邪霊コウモリ", 1400, 70),
    ],
    signs: {
      "10,7": "看板「ルーガリア王国はこの先。氷山の中の国」",
      "8,9": "宝箱だ！　ルーガリアの紋章が入っていた。",
    },
    decor: [
      D(5,3,"crystal","氷の晶洞。ルーガリアの魔力が濃いのか、強く光る。"),
      D(13,2,"goat","山羊が氷の崖を平気で歩いている。"),
      D(14,3,"diamond","ダイヤモンドの原石。氷山の宝だ。"),
      D(10,5,"cave","氷の洞窟。入口から冷気が流れ出している。"),
      D(9,6,"cablebridge","峡谷のつり橋。下は深い谷。風が強い。"),
      D(14,6,"waterfall","凍りかけの滝。氷の柱がきらきら光る。"),
      D(4,6,"torch","たいまつ。ルーガリアへの道を照らしている。"),
      D(15,4,"soldier","ルーガリアの兵士「この先は王国だ。邪霊化ガチャの封印を守っている」"),
      D(6,9,"hunter","猟師「氷山の国はもうすぐだ。モンスターの気配が濃くなってる」"),
      D(4,10,"sapphire","サファイアの原石。氷のような青だ。"),
      D(16,10,"ruby","ルビーの原石。雪の中で赤が際立つ。"),
      D(3,8,"igloo","雪のかまくら。兵士たちの見張り小屋らしい。"),
      D(8,11,"campfire","焚き火。王国を前に、最後の休憩場所だ。"),
      D(9,11,"tent","旅人のテント。ルーガリアを目指す者が泊まった跡だ。"),
      D(17,7,"flag","ルーガリア王国の旗。氷山の紋章が描かれている。"),
      D(11,8,"lantern","道しるべのランタン。王国まであと少しだ。"),
    ],
  },
  {
    id: "rugaria", name: "ルーガリア王国", next: "castle",
    entry: [9, 12], exitTile: [9, 5], backTile: [9, 13],
    rows: [
      "YYYYYYYYYYYYYYYYYYYY",
      "Yss..OOOOOOOOOO..ssY",
      "Ys...OHHHHHHHHO...sY",
      "Y....OHHHHHHHHO....Y",
      "Yss..OOOOOOOOOO..ssY",
      "Y......PPPPPP......Y",
      "Y..HH..PPPPPP..HH..Y",
      "Y..OO..PPNNPP..OO..Y",
      "Y......PPPPPP......Y",
      "Y..HH..PPPPPP..HH..Y",
      "Y..OO..PPPPPP..OO..Y",
      "Y......PPPPPP......Y",
      "Yss....PPPPPP....ssY",
      "YYYYYYYYYPPYYYYYYYYY",
    ],
    enemies: [E("k1", 9, 8, 4, "邪霊スライム", 1600, 72)],
    signs: {
      "8,7": "看板「ルーガリア王国。邪霊化したガチャは城の奥に封印されている」",
      "9,7": "看板「城門は固く閉ざされている。続きは次の冒険で」",
    },
    decor: [
      D(9,4,"castle","ルーガリア城。邪霊化したガチャは城の奥に封印されている。",true,2.3),
      D(9,5,"drawbridge","城門の跳ね橋。固く閉ざされている。対決は次の冒険で。"),
      D(7,5,"flag","ルーガリア王国の旗。氷山の風にはためいている。"),
      D(12,5,"flag","ルーガリア王国の旗。城を守る兵士たちの誇りだ。"),
      D(3,6,"shop","道具屋。旅の道具がずらりと並んでいる。"),
      D(16,6,"bakery","パン屋。焼きたてのいい匂いが漂ってくる。"),
      D(3,7,"door","家の扉。中からは団らんの声が聞こえる。"),
      D(16,7,"door","家の扉。雪よけの飾りが掛かっている。"),
      D(7,6,"soldier","兵士「城門は封鎖中だ。邪霊化ガチャが目覚めないよう見張っている」"),
      D(12,6,"soldier","兵士「きみが噂のカード使いか。王国を頼むぞ」"),
      D(5,8,"marketstall","朝市の果物屋台。氷山の国でも果物は人気だ。"),
      D(14,8,"villager","村人「ルーガリアへようこそ。氷山の中の国は珍しいでしょう」"),
      D(5,9,"merchant","商人「いいカード持ってるねえ。売る気になったら声をかけてくれ」"),
      D(6,10,"child","子ども「お城のガチャ、ほんとにモンスターが出てくるの？」"),
      D(13,10,"healer","治癒師「旅の疲れを癒していきなさい。デッキも元気になるわ」"),
      D(16,9,"clocktower","街角の時計塔。王国の時を刻んでいる。"),
      D(5,11,"fountain","広場の噴水。氷山の水がきらきら光っている。"),
      D(14,11,"well","つるべ井戸。王国の水は冷たくて美味しい。"),
      D(6,8,"lantern","街灯。雪の夜も街を照らしている。"),
      D(13,8,"lantern","街灯。温かい光が石畳に落ちている。"),
      D(6,11,"lantern","街灯。夕方になると一斉に灯るらしい。"),
      D(13,11,"lantern","街灯。氷の国に温もりを添えている。"),
      D(4,12,"farmer","農家「氷山の中でも作物は育つんだ。温泉の熱のおかげさ」"),
      D(14,5,"campfire","広場の焚き火。街の人たちが集まって暖を取っている。"),
      D(3,11,"rose","雪の中で咲くバラ。王国の自慢の花だ。"),
      D(16,11,"tulip","チューリップの花壇。春の色が雪に映える。"),
    ],
  },
  {
    id: "castle", name: "ルーガリア城内", next: "gacha-room",
    entry: [9, 12], exitTile: [9, 1], backTile: [9, 13],
    rows: [
      "OOOOOOOOOODOOOOOOOOO",
      "O....PPPPPDPPPPP...O",
      "O.HH.PPPPPPPPP.HH..O",
      "O.OO.PP.PPPP.PP.OO.O",
      "O....PP.PPPP.PP....O",
      "O.N..PPPPPPPPPP..N.O",
      "O....PPPPCCPPPP....O",
      "O.HH.PPPPPPPPPP.HH.O",
      "O.OO.PP.PPPP.PP.OO.O",
      "O....PP.PPPP.PP....O",
      "O....PPPPPPPPPP....O",
      "O.HH.PPPPPPPPPP.HH.O",
      "O....PPPPPDPPPPP...O",
      "OOOOOOOOOODOOOOOOOOO",
    ],
    enemies: [E("c1", 5, 5, 4, "邪霊スライム", 1700, 76), E("c2", 14, 8, 7, "邪霊コウモリ", 1650, 80)],
    signs: { "4,5": "看板「城内は邪霊の気配で満ちている。奥の間に封印されたガチャがある」", "15,5": "看板「ワープジュエルは各地の入口近くにある」" },
    decor: [
      D(3,2,"soldier","兵士「城内に入れたのか。奥のガチャの間は、モンスターだらけだ」"),
      D(16,2,"soldier","兵士「頼むぞ、カード使い。ルーガリアを救ってくれ」"),
      D(5,8,"lantern","城内の燭台。炎が青く揺れている。"),
      D(14,8,"lantern","城内の燭台。邪霊の気配で炎が揺れる。"),
      D(9,6,"crystal","封印の結晶。触ると、奥から低い唸りが聞こえた。"),
    ],
  },
  {
    id: "gacha-room", name: "邪霊化ガチャの間", next: "ice-cave",
    entry: [9, 12], exitTile: [18, 7], backTile: [9, 13],
    rows: [
      "MMMMMMMMMMMMMMMMMMMM",
      "M....PPPPPPPPPP....M",
      "M.RR.PP.PPPP.PP.RR.M",
      "M.RR.PP.PPPP.PP.RR.M",
      "M....PPPPCCPPPP....M",
      "M.N..PPPPPPPPPP..N.M",
      "M....PP.PPPP.PP....M",
      "M....PP.PPPP.PPPPPDG",
      "M....PP.PPPP.PP....M",
      "M.N..PPPPPPPPPP..N.M",
      "M....PPPPPPPPPP....M",
      "M.RR.PP.PPPP.PP.RR.M",
      "M....PPPPPDPPPPP...M",
      "MMMMMMMMMMDMMMMMMMMM",
    ],
    enemies: [E("gr1", 9, 4, 4, "邪霊スライム", 1900, 84), E("gr2", 5, 8, 7, "邪霊コウモリ", 1800, 88), E("gr3", 14, 8, 5, "暴走キノコ", 1850, 86)],
    signs: { "4,5": "看板「邪霊化ガチャ封印の間。ダイヤルは勝手に回り続けている」", "15,5": "看板「東の扉は氷の洞窟へ続く」" },
    decor: [
      D(9,5,"crystal","邪霊化したガチャの核。紫の光が脈打っている。近づくとカードが震えた。"),
      D(3,8,"torch","たいまつ。紫の炎が燃えている。"),
      D(16,8,"torch","たいまつ。邪霊の炎は熱くないのに、寒気がする。"),
    ],
  },
  {
    id: "ice-cave", name: "氷の洞窟", next: "port",
    entry: [1, 7], exitTile: [18, 7], backTile: [0, 7],
    rows: [
      "MMMMMMMMMMMMMMMMMMMM",
      "MssIIssMMssIIssMMssM",
      "MsIIIIssMMsIIIIssMsM",
      "MssIIsssDDsssIIsssMM",
      "MMsssssDDssYYsssssMM",
      "MssYYssDDssssDDssYYM",
      "MssssssDDsNssDDssssM",
      "DDDDDDDDDDDDDDDDDDDG",
      "MssssssDDssssDDssssM",
      "MssYYssDDssYYDDssYYM",
      "MMsssssDDssssDDsssMM",
      "MssIIssDDsCssDDsIIsM",
      "MsIIIIsDDssssDDsIIIM",
      "MMMMMMMMMMMMMMMMMMMM",
    ],
    enemies: [E("ic1", 7, 4, 6, "邪霊氷スライム", 2000, 90), E("ic2", 13, 9, 6, "邪霊氷スライム", 2100, 92)],
    signs: { "10,6": "看板「氷の洞窟。抜けると港町ミナトが見える」", "10,11": "宝箱だ！　氷結の守りが入っていた。" },
    decor: [
      D(5,3,"crystal","氷の晶洞。洞窟全体を青く照らしている。"),
      D(14,4,"crystal","氷の晶洞。触ると指先が痺れるほど冷たい。"),
      D(4,9,"campfire","焚き火。旅人が暖を取った跡だ。"),
    ],
  },
  {
    id: "port", name: "港町ミナト", next: "volcano",
    entry: [1, 7], exitTile: [18, 7], backTile: [0, 7],
    rows: [
      "WWWWWWWWWWWWWWWWWWWW",
      "WWWW..PPPPPPPP..WWWW",
      "WWW..HH.PPPP.HH..WWW",
      "WW...OO.PPPP.OO...WW",
      "WW......PPPP......WW",
      "W..HH...PPPP...HH..W",
      "W..OO.N.PPPP.N.OO..W",
      "DDDDDDDDDDDDDDDDDDDG",
      "W......PPPPPP......W",
      "W..HH..PPPPPP..HH..W",
      "W..OO..PPPPPP..OO..W",
      "WW.....PPPPPP.....WW",
      "WWW....PPPPPP....WWW",
      "WWWWWWWWWWWWWWWWWWWW",
    ],
    enemies: [E("po1", 12, 4, 7, "邪霊コウモリ", 2150, 96), E("po2", 15, 9, 4, "邪霊スライム", 2250, 98)],
    signs: { "6,6": "看板「港町ミナト。船は邪霊モンスターのせいで出せない」", "13,6": "看板「東は火山地帯。空島への道はその先」" },
    decor: [
      D(5,5,"fisher","釣り人「海のモンスターまでカードから出てきてよ。船が出せねえ」"),
      D(14,5,"merchant","商人「空島のガチャも邪霊化したって噂だ。行くなら火山を越えるんだ」"),
      D(4,8,"barrel","樽だ。港の荷物が積まれている。"),
      D(15,8,"crate","木箱だ。魚の匂いがする。"),
      D(9,10,"fountain","港の噴水。海風で水しぶきが飛ぶ。"),
    ],
  },
  {
    id: "volcano", name: "火山地帯", next: "sky",
    entry: [1, 12], exitTile: [18, 1], backTile: [0, 12],
    rows: [
      "MMMMMMMMMMMMMMMMMMGM",
      "MaaaaMMaaaaMMaaaaaDM",
      "MaRRaaaaRRaaaaRRaDDM",
      "MaRRaaDDaaaaDDaaRRDM",
      "MMaaaDDaaMMaaDDaaaDM",
      "MaaaDDaaaMMaaaDDaaMM",
      "MaaDDaaRRaaaaRRaDDaM",
      "MaDDaaaRRaNaaRRaaDaM",
      "MDDaaMMaaaaMMaaaDDaM",
      "MDaaaMMaCaaMMaaDDaaM",
      "MDaaRRaaaaRRaaDDaaaM",
      "MDDaaaaDDaaaaDDaaaaM",
      "DDDDDDDDaaaaDDaaaaaM",
      "MMMMMMMMMMMMMMMMMMMM",
    ],
    enemies: [E("vo1", 6, 6, 5, "暴走キノコ", 2400, 104), E("vo2", 13, 4, 7, "邪霊コウモリ", 2350, 108)],
    signs: { "10,7": "看板「火山地帯。頂上の祭壇から空島へ渡れる」", "8,9": "宝箱だ！　炎の守りが入っていた。" },
    decor: [
      D(5,3,"campfire","溶岩の熱で自然に燃えている焚き火。近づくと熱い。"),
      D(14,6,"crystal","火山の晶洞。赤く光っている。"),
      D(6,9,"hunter","猟師「空島のガチャが最後の邪霊化だって話だ。気をつけな」"),
    ],
  },
  {
    id: "sky", name: "空島スカイア", next: null,
    entry: [9, 12], exitTile: [9, 2], backTile: [9, 13],
    rows: [
      "....FF....PP....FF..",
      "..FF......PP......FF",
      "......HH.PP.HH......",
      ".....OO..PP..OO.....",
      "..FF.....PP.....FF..",
      ".....N..PPPP..N.....",
      "....PPPPPPPPPPPP....",
      "..FFPPPPCCCCPPPPFF..",
      "....PPPPPPPPPPPP....",
      ".....N..PPPP..N.....",
      "..FF.....PP.....FF..",
      ".....HH..PP..HH.....",
      "......FF.PP.FF......",
      ".........PP.........",
    ],
    enemies: [E("sk1", 9, 6, 7, "邪霊コウモリ", 2600, 112), E("sk2", 5, 8, 4, "邪霊スライム", 2700, 114)],
    signs: { "5,5": "看板「空島スカイア。邪霊化ガチャの最後の封印地」", "13,5": "看板「中央の祭壇に、空のガチャが眠る」" },
    decor: [
      D(9,7,"crystal","空のガチャの核。雲の上で静かに回っている。対決は次の冒険で。"),
      D(4,9,"villager","島の村人「空まで来てくれたんだね。カードの混乱、止めてほしいな」"),
      D(14,9,"healer","治癒師「ここまでよく来たわね。休んでいきなさい」"),
    ],
  },
];
// nda-story-v6: マップを2倍に拡大（20x14→40x28マス）。一画面に
// 収まらず、カメラで一部を切り取ってスクロールする大きなマップに。
// 判定は拡大後も1マスごと。装飾・敵・入口・出口・看板も2倍座標へ。
function expandArea(a: AreaDef): AreaDef {
  const rows: string[] = [];
  for (const row of a.rows) {
    const wide = [...row].map((ch) => ch + ch).join("");
    rows.push(wide, wide);
  }
  const sc = ([x, y]: [number, number]): [number, number] => [x * 2, y * 2];
  const signs: Record<string, string> = {};
  for (const [k, v] of Object.entries(a.signs)) {
    const [x, y] = k.split(",").map(Number);
    signs[`${x * 2},${y * 2}`] = v;
  }
  const entry = sc(a.entry), exitTile = sc(a.exitTile);
  const backTile = a.backTile ? sc(a.backTile) : undefined;
  const enemies = a.enemies.map((e) => ({ ...e, x: e.x * 2, y: e.y * 2 }));
  // nda-story-v8: マップ上の敵を増やす。歩けるマスへ間隔を空けて追加配置。
  {
    const kinds: [number, string][] = a.id === "gari" || a.id === "rugaria-mt"
      ? [[6, "邪霊氷スライム"], [7, "邪霊コウモリ"], [4, "邪霊スライム"]]
      : [[4, "邪霊スライム"], [5, "暴走キノコ"], [7, "邪霊コウモリ"]];
    const base = enemies[0];
    const taken = new Set(enemies.map((e) => `${e.x},${e.y}`));
    let added = 0;
    for (let y = 3; y < rows.length - 3 && enemies.length < 11; y += 4) {
      for (let x = 3; x < rows[0].length - 3 && enemies.length < 11; x += 5) {
        const xx = x + ((y * 7) % 3), yy = y + ((x * 5) % 3);
        if (BLOCKED.has(rows[yy][xx]) || taken.has(`${xx},${yy}`)) continue;
        if (Math.abs(xx - entry[0]) + Math.abs(yy - entry[1]) < 7) continue;
        if (Math.abs(xx - exitTile[0]) + Math.abs(yy - exitTile[1]) < 4) continue;
        const [sprite, name] = kinds[added % kinds.length];
        enemies.push(E(`${a.id}-x${added}`, xx, yy, sprite, name, (base?.hp ?? 700) + added * 40, (base?.atk ?? 30) + added * 2));
        taken.add(`${xx},${yy}`); added++;
      }
    }
  }
  // nda-story-v7: 見た目と判定を一致させる。壁マス・入口・出口・
  // 戻り・敵・看板と被る装飾は置かない。大きな装飾・NPC・動物は
  // 必ず通行止め（調べものは隣から）、小物だけ重なれる。
  const reserved = new Set<string>([
    `${entry[0]},${entry[1]}`, `${exitTile[0]},${exitTile[1]}`,
    ...(backTile ? [`${backTile[0]},${backTile[1]}`] : []),
    ...enemies.map((e) => `${e.x},${e.y}`), ...Object.keys(signs),
  ]);
  const seen = new Set<string>();
  const decor = a.decor
    .map((d) => ({ ...d, x: d.x * 2, y: d.y * 2, block: !DECOR_SMALL.has(d.s), scale: Math.min(d.scale ?? 1, d.s === "castle" ? 1.5 : 1) }))
    .filter((d) => {
      const k = `${d.x},${d.y}`;
      if (reserved.has(k) || seen.has(k)) return false;
      if (BLOCKED.has(rows[d.y]?.[d.x] ?? "T")) return false;
      seen.add(k);
      return true;
    });
  return { ...a, rows, signs, entry, exitTile, backTile, enemies, decor };
}
const AREAS_BIG = AREAS.map(expandArea);
const AREA_BY_ID = new Map(AREAS_BIG.map((a) => [a.id, a]));
const ORDER = AREAS_BIG.map((a) => a.id);
// nda-story-v5: 実際に歩くエリア（worldは選択画面で、歩くマップではない）
const PLAY_ORDER = ["forest", "nidia", "gloria", "gari", "rugaria-mt", "rugaria", "castle", "gacha-room", "ice-cave", "port", "volcano", "sky"]; // nda-story-v9 5箇所追加（城内・ガチャの間・氷洞窟・港町・火山・空島）

type Line = { speaker: string; text: string };
const INTRO: Line[] = [
  { speaker: "チュリア", text: "たいへん、たいへん！　ガチャ回してるところ、ごめんね！" },
  { speaker: "チュリア", text: "世界のあちこちで、カードからモンスターが飛び出して暴れ回ってるんだ！" },
  { speaker: "チュリア", text: "他のガチャは姿を変えて、邪霊化しちゃってるらしいの。" },
  { speaker: "チュリア", text: "でも、このガチャから出るカードだけは問題がないみたい。" },
  { speaker: "チュリア", text: "だからお願い。そのカードで、世界の混乱を止めてほしいんだ。" },
];
const NO_LINES = [
  "ええっ、そんな……。でも、きみしかいないんだよ？　お願い、助けて？",
  "うう……。モンスターが暴れて、みんな困ってるの。ほんとにお願い！",
  "じゃあ、ぼくがずっとここでお願いし続けるね。助けてくれる？",
  "何回でも聞くよ。世界の混乱、止めるの手伝ってくれる？",
];
const YES_LINES: Line[] = [
  { speaker: "チュリア", text: "やった！　ありがとう！" },
  { speaker: "チュリア", text: "まずはアリーナ王国を出よう。最初に邪霊化したガチャは、氷山の中の国、ルーガリア王国にあるらしいんだ。" },
  { speaker: "チュリア", text: "森を抜けて、草原と山と雪原を越えて……二人でルーガリアを目指そう！" },
  { speaker: "チュリア", text: "デッキはあらかじめセットしたものを使うよ。敵と当たったらバトルだ。行こう！" },
];

// nda-story-resume-v1 / nda-story-hp-v1 / nda-story-respawn-v1:
// 続きの場所・デッキHP・「このマップ滞在中に倒した敵」を保存する。
// 敵はマップ遷移して戻ると復活するので、倒した記録は滞在中の
// マップ分だけ持つ。旧セーブ（defeated全件）は滞在中分へ移行する。
type Save = {
  introDone: boolean; unlocked: number; defeated: string[];
  areaId?: string; pos?: [number, number]; churiaPos?: [number, number];
  hp?: Record<string, { hp: number; maxHp: number }>;
  visitArea?: string; visitDefeated?: string[];
  deckId?: number; // nda-story-jewel-v1 ワープジュエルで選んだバトルデッキ
};
const SAVE_KEY = "nda-story-v2";
function loadSave(): Save {
  try {
    const v = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (v && typeof v === "object") return {
      introDone: !!v.introDone, unlocked: v.unlocked ?? 0, defeated: v.defeated ?? [],
      areaId: v.areaId, pos: v.pos, churiaPos: v.churiaPos, hp: v.hp ?? {},
      visitArea: v.visitArea ?? v.areaId ?? "forest",
      visitDefeated: v.visitDefeated ?? v.defeated ?? [], deckId: v.deckId,
    };
  } catch { /* ignore */ }
  return { introDone: false, unlocked: 0, defeated: [], hp: {}, visitArea: "forest", visitDefeated: [] };
}

function findPath(area: AreaDef, from: [number, number], to: [number, number], blockedExtra: Set<string>): [number, number][] | null {
  const W = area.rows[0].length, H = area.rows.length;
  const walk = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < W && y < H && !BLOCKED.has(area.rows[y][x]) && !blockedExtra.has(`${x},${y}`);
  if (!walk(to[0], to[1])) return null;
  const key = (x: number, y: number) => y * W + x;
  const prev = new Map<number, number>();
  const q: [number, number][] = [from];
  prev.set(key(from[0], from[1]), -1);
  while (q.length) {
    const [x, y] = q.shift()!;
    if (x === to[0] && y === to[1]) break;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
      const nx = x + dx, ny = y + dy;
      if (walk(nx, ny) && !prev.has(key(nx, ny))) { prev.set(key(nx, ny), key(x, y)); q.push([nx, ny]); }
    }
  }
  if (!prev.has(key(to[0], to[1]))) return null;
  const path: [number, number][] = [];
  let cur = key(to[0], to[1]);
  while (cur !== -1 && cur !== key(from[0], from[1])) { path.unshift([cur % W, Math.floor(cur / W)]); cur = prev.get(cur)!; }
  return path;
}



// ---- nda-story-v5: 1枚絵マップ描画 ----
// 判定グリッド（rows）から、タイルの継ぎ目が見えない1枚の
// 背景画像をキャンバスに描く。地面は大きな色面＋まだら模様、
// 道・水・氷はつながった形、木・岩・山・家は判定マスの上に
// スプライトを重ねる。見た目と壁判定が必ず一致する。
function seededRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const AREA_THEME: Record<string, { base: string; dark: string; light: string; path: string }> = {
  forest: { base: "#5da24a", dark: "#4a8a3c", light: "#74bc5c", path: "#c9a86a" },
  world: { base: "#69b455", dark: "#579a47", light: "#82c96c", path: "#c9a86a" },
  nidia: { base: "#74bc55", dark: "#62a548", light: "#8fd16e", path: "#d3b578" },
  gloria: { base: "#c2a06b", dark: "#a98855", light: "#d6ba86", path: "#e0c491" },
  gari: { base: "#e8f1fc", dark: "#cfdff2", light: "#ffffff", path: "#c9a86a" },
  "rugaria-mt": { base: "#dfeaf6", dark: "#bccfe4", light: "#f4f9ff", path: "#b8c4d4" },
  rugaria: { base: "#e3edf7", dark: "#c6d6e8", light: "#f7fbff", path: "#b8a888" },
  castle: { base: "#cfc4ae", dark: "#b3a586", light: "#e8dfc8", path: "#b3a284" },
  "gacha-room": { base: "#4a3a5c", dark: "#382a48", light: "#5f4c78", path: "#6a5584" },
  "ice-cave": { base: "#cfe4f4", dark: "#a9c8e2", light: "#eef7ff", path: "#b8d2e8" },
  port: { base: "#e6d3a3", dark: "#cdb27e", light: "#f7eac4", path: "#c9a86a" },
  volcano: { base: "#8a5a44", dark: "#6e4230", light: "#a87458", path: "#c98a5a" },
  sky: { base: "#bfe3f7", dark: "#97c8e8", light: "#eaf7ff", path: "#e8f2fa" },
};
function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
async function paintAreaMap(area: AreaDef): Promise<string> {
  const CELL = 40;
  const W = area.rows[0].length, H = area.rows.length;
  const canvas = document.createElement("canvas");
  canvas.width = W * CELL; canvas.height = H * CELL;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  const theme = AREA_THEME[area.id] ?? AREA_THEME.forest;
  const rng = seededRng(area.id.split("").reduce((a, c) => a * 31 + c.charCodeAt(0), 7));
  // 地面の大きな色面（ドット絵世界の草テクスチャを敷き、エリア色で染める）
  ctx.fillStyle = theme.base;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // nda-story-v8: マップチップの切り抜きがぐちゃぐちゃの原因だったため、
  // ymsチップは使わず1枚絵として描く（地面・道・水・崖は色面と形でつなぐ）。
  const yms: HTMLImageElement | null = null;
  const ymsCell = (idx: number) => ({ sx: (idx % 4) * (yms!.width / 4), sy: Math.floor(idx / 4) * (yms!.height / 4), sw: yms!.width / 4, sh: yms!.height / 4 });
  if (yms) {
    // 草テクスチャを反転・回転バリエーションで敷く（継ぎ目を目立たせない）
    const g = ymsCell(0);
    const tile = CELL * 2;
    for (let ty = 0; ty < canvas.height / tile; ty++) for (let tx = 0; tx < canvas.width / tile; tx++) {
      ctx.save();
      ctx.translate(tx * tile + tile / 2, ty * tile + tile / 2);
      if ((tx + ty) % 2) ctx.scale(-1, 1);
      if ((tx * 3 + ty) % 3 === 0) ctx.scale(1, -1);
      ctx.drawImage(yms, g.sx, g.sy, g.sw, g.sh, -tile / 2, -tile / 2, tile, tile);
      ctx.restore();
    }
    // エリア色の染め（雪原・山・王国は白く、山は茶色く）
    const tint: Record<string, string> = {
      forest: "rgba(20,70,20,0.10)", nidia: "rgba(255,240,150,0.10)",
      gloria: "rgba(190,140,70,0.42)", gari: "rgba(240,248,255,0.78)",
      "rugaria-mt": "rgba(225,238,252,0.72)", rugaria: "rgba(235,242,252,0.66)",
      world: "rgba(255,230,150,0.06)",
    };
    ctx.fillStyle = tint[area.id] ?? "transparent";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = rng() < 0.5 ? theme.dark : theme.light;
    ctx.globalAlpha = 0.16 + rng() * 0.2;
    ctx.beginPath();
    ctx.ellipse(rng() * canvas.width, rng() * canvas.height, 30 + rng() * 90, 18 + rng() * 50, rng() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const cellFill = (x: number, y: number, color: string, grow = 3) => {
    ctx.fillStyle = color;
    const r = 12;
    ctx.beginPath();
    ctx.roundRect(x * CELL - grow, y * CELL - grow, CELL + grow * 2, CELL + grow * 2, r);
    ctx.fill();
  };
  // 道・水・氷・石畳・砂・花畑・雪（つながった形で）
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = area.rows[y][x];
    if (ch === "D") cellFill(x, y, theme.path);
    else if (ch === "P") cellFill(x, y, "#b3a284");
    else if (ch === "W") cellFill(x, y, "#3a7bd5");
    if (yms && (ch === "D" || ch === "P" || ch === "W")) {
      const c = ymsCell(ch === "D" ? 1 : ch === "P" ? 2 : 3);
      ctx.save();
      ctx.beginPath(); ctx.roundRect(x * CELL - 3, y * CELL - 3, CELL + 6, CELL + 6, 12); ctx.clip();
      ctx.drawImage(yms, c.sx, c.sy, c.sw, c.sh, x * CELL - CELL / 2, y * CELL - CELL / 2, CELL * 2, CELL * 2);
      ctx.restore();
    }
    else if (ch === "I") cellFill(x, y, "#bfe2f2");
    else if (ch === "a") cellFill(x, y, "#d8bd8a");
    else if (ch === "s" && area.id !== "gari" && area.id !== "rugaria-mt" && area.id !== "rugaria") cellFill(x, y, "#eef4ff");
    else if (ch === "F") cellFill(x, y, theme.light, 1);
    else if (ch === "G") cellFill(x, y, "#8fe388", 1);
  }
  // 石畳の目地・水のきらめき・花・地面のまだら
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = area.rows[y][x];
    const r2 = seededRng(x * 73856093 ^ y * 19349663 ^ area.id.length * 97);
    if (ch === "P") {
      ctx.strokeStyle = "rgba(90,75,50,0.35)"; ctx.lineWidth = 2;
      ctx.strokeRect(x * CELL + 2, y * CELL + 2, CELL - 4, CELL - 4);
    }
    if (ch === "W" || ch === "I") {
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      for (let i = 0; i < 3; i++) ctx.fillRect(x * CELL + 4 + r2() * 24, y * CELL + 5 + r2() * 24, 7, 2.5);
    }
    if (ch === "F") {
      const cols = ["#ff8fb5", "#ffd93d", "#ffffff", "#c39bff", "#ff6b6b"];
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = cols[Math.floor(r2() * cols.length)];
        ctx.beginPath(); ctx.arc(x * CELL + 4 + r2() * 28, y * CELL + 4 + r2() * 28, 2.6, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (ch === "." || ch === "s" || ch === "a") {
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = r2() < 0.5 ? theme.dark : theme.light;
        ctx.globalAlpha = 0.5;
        ctx.fillRect(x * CELL + r2() * 32, y * CELL + r2() * 32, 3.4, 2.2);
      }
      ctx.globalAlpha = 1;
      // 草の束
      if (ch === "." && (area.id === "forest" || area.id === "nidia" || area.id === "world")) {
        ctx.strokeStyle = theme.dark; ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) {
          const gx = x * CELL + 6 + r2() * 24, gy = y * CELL + 12 + r2() * 18;
          ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 2.5, gy - 6);
          ctx.moveTo(gx + 3, gy); ctx.lineTo(gx + 5, gy - 6); ctx.stroke();
        }
      }
    }
  }
  // スプライト（木・岩・山・看板・宝箱・散布装飾）を判定マスに重ねる
  try {
    const [objects, decor] = await Promise.all([loadImg(storyObjects), loadImg(storyDecor)]);
    const drawObj = (idx: number, x: number, y: number, scale: number) => {
      const sw = objects.width / 4, sh = objects.height / 3;
      const sx = (idx % 4) * sw, sy = Math.floor(idx / 4) * sh;
      const dw = CELL * scale, dh = CELL * scale;
      ctx.drawImage(objects, sx, sy, sw, sh, x * CELL + CELL / 2 - dw / 2, y * CELL + CELL - dh + 4, dw, dh);
    };
    const drawDecor = (name: DecorName, x: number, y: number, scale: number) => {
      const i = DECOR_IDX.get(name) ?? 0;
      const col = (i % 8) * 2, row = Math.floor(i / 8);
      const sw = decor.width / 16, sh = decor.height / 9;
      const dw = CELL * scale, dh = CELL * scale;
      ctx.drawImage(decor, col * sw, row * sh, sw, sh, x * CELL + CELL / 2 - dw / 2, y * CELL + CELL - dh + 3, dw, dh);
    };
    // 散布装飾を先に（地面の上）
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const ch = area.rows[y][x];
      if (area.decor.some((d) => d.x === x && d.y === y)) continue;
      const sc = null; // nda-story-v8 散布装飾は被りの原因なので置かない
      if (sc) drawDecor(sc, x, y, 0.62);
    }
    // 壁判定マスの見た目（影つき、少し大きく重ねて森らしく）
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const ch = area.rows[y][x];
      if (!BLOCKED.has(ch)) continue;
      if (yms && (ch === "T" || ch === "Y" || ch === "R" || ch === "M")) {
        // ドット絵世界の大きな木・針葉樹・岩・崖（判定マスより大きく重ねる）
        const idx = ch === "T" ? 4 : ch === "Y" ? 13 : ch === "R" ? 7 : 12;
        const c = ymsCell(idx);
        const scale = ch === "M" ? 1.35 : ch === "T" ? 1.3 : ch === "Y" ? 1.2 : 0.95;
        const dw = CELL * scale, dh = CELL * scale;
        // 足元の小さな影だけ（変な大きな影を出さない）
        ctx.fillStyle = "rgba(0,0,0,0.16)";
        ctx.beginPath(); ctx.ellipse(x * CELL + CELL / 2, y * CELL + CELL - 3, CELL * 0.3, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.drawImage(yms, c.sx, c.sy, c.sw, c.sh, x * CELL + CELL / 2 - dw / 2, y * CELL + CELL - dh + 6, dw, dh);
      }
      else if (ch === "T") drawObj(0, x, y, 1.08);
      else if (ch === "Y") drawObj(1, x, y, 1.08);
      else if (ch === "R") drawObj(2, x, y, 0.95);
      else if (ch === "M") drawObj(6, x, y, 1.1);
      else if (ch === "N") drawObj(3, x, y, 0.95);
      else if (ch === "C") drawObj(4, x, y, 0.95);
      else if (ch === "H" || ch === "O") {
        // 家・城壁：壁と屋根を1枚絵として描く
        ctx.fillStyle = ch === "O" ? "#8a4a3a" : "#e8dcc4";
        ctx.fillRect(x * CELL - 2, y * CELL + 8, CELL + 4, CELL - 4);
        ctx.fillStyle = ch === "O" ? "#b85c48" : "#c9b896";
        ctx.fillRect(x * CELL - 4, y * CELL + 2, CELL + 8, 10);
        ctx.fillStyle = "rgba(70,50,30,0.55)";
        ctx.fillRect(x * CELL + 8, y * CELL + 18, 8, 10);
        ctx.fillRect(x * CELL + 22, y * CELL + 18, 8, 10);
      } else if (ch === "W") { /* 水は地面で描画済み */ }
    }
  } catch { /* スプライトが読めなくても地面の1枚絵は出す */ }
  // 出口・戻りマスの門（矢印UIの代わりにマップ上の門で示す）
  const gate = (gx: number, gy: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(gx * CELL + 3, gy * CELL + 6, 6, CELL - 6);
    ctx.fillRect(gx * CELL + CELL - 9, gy * CELL + 6, 6, CELL - 6);
    ctx.fillRect(gx * CELL + 3, gy * CELL + 2, CELL - 6, 7);
  };
  if (area.backTile) gate(area.backTile[0], area.backTile[1], "#7a5a2e");
  gate(area.exitTile[0], area.exitTile[1], "#c9920e");
  // 出口マスの光
  const [ex, ey] = area.exitTile;
  const grad = ctx.createRadialGradient(ex * CELL + CELL / 2, ey * CELL + CELL / 2, 2, ex * CELL + CELL / 2, ey * CELL + CELL / 2, CELL);
  grad.addColorStop(0, "rgba(255,240,150,0.85)");
  grad.addColorStop(1, "rgba(255,240,150,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(ex * CELL - CELL / 2, ey * CELL - CELL / 2, CELL * 2, CELL * 2);
  return canvas.toDataURL("image/webp", 0.88);
}

// nda-story-v6: チュートリアル参照の文字送り。1文字ずつ表示し、
// ピコピコ音はチュートリアルの playTypeBlip を流用。タップで全文。
function TypeText({ text, onDone, forceFull }: { text: string; onDone?: (done: boolean) => void; forceFull?: boolean }) {
  const [shown, setShown] = useState(0);
  const fullRef = useRef(false);
  const done = shown >= text.length;
  useEffect(() => { onDone?.(done); }, [done]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (forceFull) { fullRef.current = true; setShown(text.length); } }, [forceFull, text]);
  useEffect(() => {
    setShown(0);
    fullRef.current = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(text.length); return; }
    let n = 0;
    const id = window.setInterval(() => {
      if (fullRef.current) { window.clearInterval(id); return; }
      n = Math.min(text.length, n + 1);
      setShown(n);
      const ch = text[n - 1];
      if (ch && ch !== " " && ch !== "　") { try { playTypeBlip(); } catch { /* ignore */ } }
      if (n >= text.length) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [text]);
  return (
    <span onClick={(e) => { if (!done) { e.stopPropagation(); fullRef.current = true; setShown(text.length); } }}>
      {text.slice(0, shown)}
      {!done && <span aria-hidden="true">▌</span>}
    </span>
  );
}

export function StoryView({ onClose, cards, onBattleActiveChange, avatarId }: { onClose: () => void; cards: Card[]; onBattleActiveChange?: (active: boolean) => void; avatarId?: string | null }) {
  const playerAvatar = avatarById(avatarId); // nda-story-v8 設定アバターそのまま
  const [save, setSave] = useState<Save>(loadSave);
  const persist = useCallback((s: Save) => {
    setSave(s);
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
  }, []);
  const [phase, setPhase] = useState<"intro" | "map" | "world">(save.introDone ? "map" : "intro");
  const [introIdx, setIntroIdx] = useState(0);
  const [noCount, setNoCount] = useState(0);
  const [asking, setAsking] = useState(false);
  const [yesIdx, setYesIdx] = useState(-1);
  const [lineDone, setLineDone] = useState(false); // nda-story-v6 文字送り完了
  const [forceFull, setForceFull] = useState(false);
  const keysRef = useRef<Set<string>>(new Set()); // nda-story-v6 十字キー
  // nda-story-resume-v1: 森の入口でなく前回の続きの場所から再開
  const resumeArea = save.introDone && save.areaId && AREA_BY_ID.has(save.areaId) ? save.areaId : "forest";
  const resumePos = ((): [number, number] => {
    const a = AREA_BY_ID.get(resumeArea)!;
    const p = save.pos;
    if (save.introDone && p && a.rows[p[1]] && !BLOCKED.has(a.rows[p[1]][p[0]])) return p;
    return a.entry;
  })();
  const [areaId, setAreaId] = useState(resumeArea);
  const area = AREA_BY_ID.get(areaId)!;
  const [pos, setPos] = useState<[number, number]>(resumePos);
  const [churiaPos, setChuriaPos] = useState<[number, number]>(
    save.introDone && save.churiaPos ? save.churiaPos : [resumePos[0], Math.max(0, resumePos[1] - 1)],
  );
  const [facingUp, setFacingUp] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);
  const [fade, setFade] = useState(0); // nda-story-v8 マップ遷移の暗転
  const [enemyPos, setEnemyPos] = useState<Record<string, [number, number]>>({});
  // nda-story-jewel-v1: ワープジュエル→デッキ／ワープ選択
  const [jewel, setJewel] = useState<null | "menu" | "deck" | "warp">(null);
  const [jewelHealed, setJewelHealed] = useState(false);
  const [editIds, setEditIds] = useState<number[] | null>(null);
  const [deckSearch, setDeckSearch] = useState("");
  const [deckBusy, setDeckBusy] = useState(false);
  const [deckNote, setDeckNote] = useState<string | null>(null);
  // nda-story-pad-only-v1: スマホは十字スライドパッドでのみ移動
  const [isPhone, setIsPhone] = useState(() => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const fn = () => setIsPhone(mq.matches);
    mq.addEventListener?.("change", fn);
    return () => mq.removeEventListener?.("change", fn);
  }, []);
  const [tapMark, setTapMark] = useState<[number, number] | null>(null); // nda-story-v10 タップ先マーカー
  const posRef = useRef(pos); posRef.current = pos;
  // nda-story-v12: 連続座標で滑らかに動かす（rAF補間、DOM直接更新）
  const churiaPosRef = useRef(churiaPos); churiaPosRef.current = churiaPos;
  const areaRef = useRef(area); areaRef.current = area;
  const mapWrapRef = useRef<HTMLDivElement | null>(null);
  const playerElRef = useRef<HTMLSpanElement | null>(null);
  const dustElRef = useRef<HTMLSpanElement | null>(null); // nda-story-dust-v1
  const churiaElRef = useRef<HTMLSpanElement | null>(null);
  const enemyElRefs = useRef(new Map<string, HTMLSpanElement>());
  const camRef = useRef({ x: 0, y: 0 });
  const dispRef = useRef<{ px: number; py: number; cx: number; cy: number; foes: Map<string, [number, number]> } | null>(null);
  const [areaTitle, setAreaTitle] = useState<{ name: string; key: number } | null>(null);
  useEffect(() => {
    let raf = 0; let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const a = areaRef.current; const W = a.rows[0].length, H = a.rows.length;
      const [tx, ty] = posRef.current; const [tcx, tcy] = churiaPosRef.current;
      if (!dispRef.current) dispRef.current = { px: tx, py: ty, cx: tcx, cy: tcy, foes: new Map() };
      const d = dispRef.current;
      if (Math.abs(d.px - tx) + Math.abs(d.py - ty) > 4) { d.px = tx; d.py = ty; d.cx = tcx; d.cy = tcy; d.foes.clear(); }
      const lerp = (cur: number, tgt: number, speed: number) => cur + (tgt - cur) * (1 - Math.exp(-dt * speed));
      d.px = lerp(d.px, tx, 10); d.py = lerp(d.py, ty, 10);
      d.cx = lerp(d.cx, tcx, 8); d.cy = lerp(d.cy, tcy, 8);
      const camTX = Math.max(0, Math.min(W - 8, d.px + 0.5 - 4));
      const camTY = Math.max(0, Math.min(H - 11, d.py + 0.5 - 5.5));
      if (Math.abs(camRef.current.x - camTX) + Math.abs(camRef.current.y - camTY) > 4) { camRef.current.x = camTX; camRef.current.y = camTY; }
      camRef.current.x = lerp(camRef.current.x, camTX, 7);
      camRef.current.y = lerp(camRef.current.y, camTY, 7);
      if (mapWrapRef.current) mapWrapRef.current.style.transform = `translate(${(-camRef.current.x / W) * 100}%, ${(-camRef.current.y / H) * 100}%)`;
      if (playerElRef.current) { playerElRef.current.style.left = `${(d.px / W) * 100}%`; playerElRef.current.style.top = `${(d.py / H) * 100}%`; }
      // nda-story-dust-v1: 移動中だけ足元に細かい砂煙、止まると消える
      if (dustElRef.current) {
        const moving = Math.abs(d.px - tx) + Math.abs(d.py - ty) > 0.04;
        dustElRef.current.style.opacity = moving ? "1" : "0";
      }
      if (churiaElRef.current) { churiaElRef.current.style.left = `${(d.cx / W) * 100}%`; churiaElRef.current.style.top = `${(d.cy / H) * 100}%`; }
      for (const e of enemiesRef.current) {
        const el = enemyElRefs.current.get(e.id); if (!el) continue;
        const cur = d.foes.get(e.id) ?? [e.x, e.y] as [number, number];
        const nx = lerp(cur[0], e.x, 5), ny = lerp(cur[1], e.y, 5);
        d.foes.set(e.id, [nx, ny]);
        el.style.left = `${(nx / W) * 100}%`; el.style.top = `${(ny / H) * 100}%`;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const fadeTo = useCallback((fn: () => void) => {
    setFade(1);
    window.setTimeout(() => { fn(); window.setTimeout(() => setFade(0), 60); }, 300);
  }, []);
  const [encounter, setEncounter] = useState<EnemyDef | null>(null); // nda-story-v3 演出中
  const [storyBattleEnemy, setStoryBattleEnemy] = useState<{ enemy: EnemyDef; nonce: number } | null>(null);
  const pathRef = useRef<[number, number][]>([]);
  const pendingMsgRef = useRef<string | null>(null);
  // nda-story-v5: 1枚絵マップ（判定グリッドから描画）
  const [mapImg, setMapImg] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    setMapImg(null);
    paintAreaMap(area).then((url) => { if (alive) setMapImg(url); }).catch(() => {});
    return () => { alive = false; };
  }, [area]);

  const queryClient = useQueryClient();
  const decksQuery = useQuery({ queryKey: ["decks"], queryFn: () => api.listDecks({}) });
  // セット済みデッキ（なければ所持の強い3枚）を既存バトルへ。
  const deck = useMemo(() => {
    const byId = new Map(cards.map((c) => [c.id, c]));
    const allDecks = decksQuery.data?.decks ?? [];
    const saved = allDecks.find((d) => d.id === save.deckId && d.cardIds.length > 0)
      ?? allDecks.find((d) => d.cardIds.length > 0);
    const fromDeck = (saved?.cardIds ?? []).map((id) => byId.get(id)).filter((c): c is Card => !!c && c.classId !== "item").slice(0, 3);
    const chosen = fromDeck.length ? fromDeck : cards.filter((c) => c.classId !== "item").sort((a, b) => b.hp - a.hp).slice(0, 3);
    const itemIds = (saved?.itemIds ?? []).filter((id) => byId.get(id)?.classId === "item").slice(0, 3);
    return { cards: chosen, cardIds: chosen.map((c) => c.id), itemIds };
  }, [cards, decksQuery.data, save.deckId]);

  // nda-story-enemies-v1: 訪問ごとに出現プール16種から抽選（208種）
  const [visitSeed] = useState(() => Math.floor(Math.random() * 100000));
  const [, setSheetTick] = useState(0);
  useEffect(() => {
    const onSheet = () => setSheetTick((t) => t + 1);
    window.addEventListener("nda-story-sheet", onSheet);
    const idle = window.setTimeout(() => preloadStorySheets(), 600);
    return () => { window.removeEventListener("nda-story-sheet", onSheet); window.clearTimeout(idle); };
  }, []);
  // nda-story-respawn-v1: 同じマップ滞在中だけ消え、遷移して戻ると復活
  const enemiesHere = useMemo(
    () => area.enemies.filter((e) => !(save.visitArea === areaId && (save.visitDefeated ?? []).includes(e.id)))
      .map((e, i) => {
        const kind = pickStoryEnemyKind(areaId, visitSeed + i * 131 + areaId.length * 17);
        const base = enemyPos[e.id] ? { ...e, x: enemyPos[e.id][0], y: enemyPos[e.id][1] } : e;
        return { ...base, name: kind.name, hp: Math.round(e.hp * kind.hp), atk: Math.round(e.atk * kind.atk), sprite: kind.idx, kindId: kind.id, sheet: kind.sheet, hue: kind.hue };
      }),
    [area, areaId, save.visitArea, save.visitDefeated, enemyPos, visitSeed],
  );
  const enemiesRef = useRef(enemiesHere); enemiesRef.current = enemiesHere;
  // nda-story-v8: 敵は近づくと追いかけてくる。感知5マス、主人公より遅い。
  useEffect(() => {
    if (phase !== "map") return;
    const id = window.setInterval(() => {
      if (encounter || storyBattleEnemy || msg || jewel) return;
      const [px, py] = posRef.current;
      setEnemyPos((prev) => {
        let changed = false;
        const next = { ...prev };
        for (const e of enemiesRef.current) {
          const home = area.enemies.find((h) => h.id === e.id)!;
          const dist = Math.abs(e.x - px) + Math.abs(e.y - py);
          const target: [number, number] | null = dist <= 5 && dist > 0 ? [px, py]
            : dist > 8 && (e.x !== home.x || e.y !== home.y) ? [home.x, home.y] : null;
          if (!target) continue;
          const blocked = new Set([
            `${crystalPos[0]},${crystalPos[1]}`, // nda-story-jewel-solid-v1 敵も通り抜けない
            ...area.decor.filter((d) => d.block).map((d) => `${d.x},${d.y}`),
            ...enemiesRef.current.filter((o) => o.id !== e.id).map((o) => `${o.x},${o.y}`),
          ]);
          const path = findPath(area, [e.x, e.y], target, blocked);
          if (path && path.length) { next[e.id] = path[0]; changed = true; }
        }
        return changed ? next : prev;
      });
    }, 520);
    return () => window.clearInterval(id);
  }, [phase, area, encounter, storyBattleEnemy, msg, jewel]);
  // 追跡で接触したらエンカウント
  useEffect(() => {
    if (phase !== "map" || encounter || storyBattleEnemy || msg || jewel) return;
    const foe = enemiesHere.find((e) => e.x === pos[0] && e.y === pos[1]);
    if (!foe) return;
    stopWalk();
    if (deck.cards.length === 0) { setMsg("デッキにカードがない。ガチャでカードを手に入れて、デッキをセットしてから来よう。"); return; }
    playEncounterSe();
    try { navigator.vibrate?.([60, 40, 120]); } catch { /* ignore */ }
    onBattleActiveChange?.(true); setEncounter(foe);
  }, [enemiesHere, pos, phase, encounter, storyBattleEnemy, msg]); // eslint-disable-line react-hooks/exhaustive-deps
  const stopWalk = useCallback(() => { pathRef.current = []; }, []);
  // nda-story-v9: ワープジュエルは入口近く。隣で「調べる」を押すとワープUI。
  const crystalPos = useMemo<[number, number]>(() => {
    const [ex, ey] = area.entry;
    for (const [dx, dy] of [[2, 0], [-2, 0], [0, -2], [2, -2], [-2, -2], [3, 0], [0, 2]] as const) {
      const x = ex + dx, y = ey + dy;
      if (area.rows[y] && !BLOCKED.has(area.rows[y][x])) return [x, y];
    }
    return area.entry;
  }, [area]);
  // nda-story-hp-v1: ワープジュエルを調べるとデッキ全回復（倒れたカードも復活）
  const healAtCrystal = useCallback((): boolean => {
    const cur = saveRef.current;
    const damaged = Object.values(cur.hp ?? {}).some((v) => v.hp < v.maxHp);
    if (!damaged) return false;
    const ns = { ...cur, hp: {} };
    saveRef.current = ns;
    persist(ns);
    return true;
  }, [persist]);
  // nda-story-jewel-v1: 調べると全回復してデッキ／ワープ選択メニュー
  const openJewel = useCallback(() => {
    stopWalk();
    setJewelHealed(healAtCrystal());
    setMsg(null);
    setDeckNote(null);
    setJewel("menu");
  }, [healAtCrystal, stopWalk]);
  // nda-story-jewel-hitbox-v1: 判定はジュエルのマスだけ。隣を通っても
  // 開かない（十字5マス判定で入口付近がスタックしていた）。閉じた後は
  // そのマスを離れるまで再オープンしない。調べるボタンは隣でも可。
  // nda-story-jewel-examine-v1: 触れる／ぶつかるだけでは開かない。「調べる」必須。

  const enterAreaRaw = useCallback((id: string) => {
    const a = AREA_BY_ID.get(id)!;
    stopWalk();
    // nda-story-respawn-v1: 別マップへ遷移したら倒した記録をリセット
    // （戻ってくると敵が復活し、EXP稼ぎができる）
    setSave((s) => {
      if (s.visitArea === id) return s;
      const ns = { ...s, visitArea: id, visitDefeated: [], areaId: id, pos: a.entry };
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(ns)); } catch { /* ignore */ }
      return ns;
    });
    setPhase("map");
    setAreaId(id);
    setPos(a.entry);
    setChuriaPos([a.entry[0], Math.max(0, a.entry[1] - 1)]);
    setEnemyPos({});
    setAreaTitle({ name: a.name, key: Date.now() });
    const idx = ORDER.indexOf(id);
    setSave((s) => {
      if (idx <= s.unlocked) return s;
      const ns = { ...s, unlocked: idx };
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(ns)); } catch { /* ignore */ }
      return ns;
    });
  }, [stopWalk]);
  // nda-story-v8: マップ遷移は暗転してから明転
  const enterArea = useCallback((id: string) => { fadeTo(() => enterAreaRaw(id)); }, [fadeTo, enterAreaRaw]);
  useEffect(() => {
    if (!areaTitle) return;
    const t = window.setTimeout(() => setAreaTitle(null), 2700);
    return () => window.clearTimeout(t);
  }, [areaTitle]);
  useEffect(() => { if (save.introDone) setAreaTitle({ name: area.name, key: Date.now() }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // nda-story-resume-v1: 位置を保存（戻る・再読み込みでも続きから）
  const saveRef = useRef(save); saveRef.current = save;
  useEffect(() => {
    if (phase !== "map") return;
    const ns = { ...saveRef.current, areaId, pos, churiaPos };
    saveRef.current = ns;
    setSave(ns);
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(ns)); } catch { /* ignore */ }
  }, [areaId, pos, churiaPos, phase]);

  // nda-story-v5: 解放＋ワールドマップ選択画面
  const unlockArea = useCallback((id: string) => {
    const idx = ORDER.indexOf(id);
    setSave((sv) => {
      if (idx <= sv.unlocked) return sv;
      const ns = { ...sv, unlocked: idx };
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(ns)); } catch { /* ignore */ }
      return ns;
    });
  }, []);
  const openWorld = useCallback((unlockId?: string) => {
    stopWalk();
    fadeTo(() => {
      if (unlockId) unlockArea(unlockId);
      setMsg(null);
      setPhase("world");
    });
  }, [stopWalk, unlockArea, fadeTo]);
  const nextAreaId = PLAY_ORDER[PLAY_ORDER.indexOf(areaId) + 1] ?? null;
  const prevAreaId = PLAY_ORDER[PLAY_ORDER.indexOf(areaId) - 1] ?? null;

  useEffect(() => {
    const timer = window.setInterval(() => {
      const path = pathRef.current;
      if (!path.length || encounter || storyBattleEnemy || msg || jewel) return;
      const next = path[0];
      pathRef.current = path.slice(1);
      setPos((p) => { setChuriaPos(p); setFacingUp(next[1] < p[1]); return next; });
      const foe = enemiesHere.find((e) => e.x === next[0] && e.y === next[1]);
      if (foe) {
        stopWalk();
        if (deck.cards.length === 0) {
          setMsg("デッキにカードがない。ガチャでカードを手に入れて、デッキをセットしてから来よう。");
          return;
        }
        playEncounterSe();
        try { navigator.vibrate?.([60, 40, 120]); } catch { /* ignore */ }
        onBattleActiveChange?.(true); setEncounter(foe);
        return;
      }
      if (next[0] === area.exitTile[0] && next[1] === area.exitTile[1]) {
        // nda-story-v5: 出口はワールドマップ選択へ（次エリア解放）
        if (nextAreaId) { unlockArea(nextAreaId); enterArea(nextAreaId); return; }
        setMsg("封印は固く閉ざされている。対決は次の冒険で。");
        return;
      }
      if (area.backTile && next[0] === area.backTile[0] && next[1] === area.backTile[1]) {
        if (areaId === "forest") { stopWalk(); fadeTo(onClose); return; }
        if (prevAreaId) { enterArea(prevAreaId); return; }
      }
      if (!pathRef.current.length) setTapMark(null);
      if (!pathRef.current.length && pendingMsgRef.current) {
        setMsg(pendingMsgRef.current);
        pendingMsgRef.current = null;
      }
    }, 150);
    return () => window.clearInterval(timer);
  }, [area, areaId, encounter, storyBattleEnemy, msg, enemiesHere, deck.cards.length, enterArea, onClose, stopWalk, openWorld, nextAreaId, prevAreaId]);

  // エンカウント演出（約1.6秒）→既存バトルへ。
  useEffect(() => {
    if (!encounter) return;
    const t = window.setTimeout(() => {
      // nda-story-hp-v1: 全員倒れている時はバトルに入らず回復を促す
      const allDown = deck.cardIds.length > 0 && deck.cardIds.every((id) => (saveRef.current.hp?.[String(id)]?.hp ?? 1) <= 0);
      if (allDown) {
        setEncounter(null);
        onBattleActiveChange?.(false);
        setMsg("デッキが全滅している……。ワープジュエルを調べると全回復できるよ。");
        return;
      }
      setStoryBattleEnemy({ enemy: encounter, nonce: Date.now() });
      setEncounter(null);
    }, 1600);
    return () => window.clearTimeout(t);
  }, [encounter]);

  function onStoryBattleEnd(won: boolean, info?: { fled?: boolean; partyHp?: { id: number; hp: number; maxHp: number }[] }) {
    // nda-victory-no-freeze-v1: 例外が起きても必ずマップへ戻る。
    // nda-story-hp-v1: HPはバトル終了後もそのまま（倒れたらHP0のまま。
    // 復活はワープジュエルの全回復のみ）。全滅でも続きの場所へ戻る。
    // nda-story-flee-v1: 逃げたら当たった敵は消える（滞在中のみ）。
    const foe = storyBattleEnemy?.enemy;
    try {
      setStoryBattleEnemy(null);
      setEncounter(null);
      stopWalk();
      const hp: Record<string, { hp: number; maxHp: number }> = { ...(save.hp ?? {}) };
      for (const q of info?.partyHp ?? []) hp[String(q.id)] = { hp: q.hp, maxHp: q.maxHp };
      if (!foe) { persist({ ...save, hp }); return; }
      if (won || info?.fled) {
        const visitDefeated = Array.from(new Set([...(save.visitArea === areaId ? save.visitDefeated ?? [] : []), foe.id]));
        persist({ ...save, hp, visitArea: areaId, visitDefeated });
        setMsg(info?.fled ? `${foe.name}から逃げ切った！` : `${foe.name}を倒した！　カードに戻っていく……。`);
      } else {
        persist({ ...save, hp });
        setMsg("全滅してしまった……。ワープジュエルを調べると全回復できるよ。");
      }
    } catch {
      try { setStoryBattleEnemy(null); setEncounter(null); } catch { /* 最終手段: 通常画面へ */ onClose(); }
    } finally {
      onBattleActiveChange?.(false);
    }
  }

  // nda-story-v6: 1マス移動（十字キー・画面十字キー共通）。
  // 壁・装飾・敵・出口・戻りの判定はタップ移動と同じ。
  const stepOnce = useCallback((dx: number, dy: number) => {
    if (encounter || storyBattleEnemy || msg || jewel || phase !== "map") return;
    stopWalk();
    const nx = pos[0] + dx, ny = pos[1] + dy;
    const W2 = area.rows[0].length, H2 = area.rows.length;
    if (nx < 0 || ny < 0 || nx >= W2 || ny >= H2) return;
    setFacingUp(dy < 0 ? true : dy > 0 ? false : facingUp);
    const foe = enemiesHere.find((e) => e.x === nx && e.y === ny);
    const decoBlock = area.decor.some((d) => d.block && d.x === nx && d.y === ny);
    // nda-story-jewel-solid-v1: ワープジュエルは見た目の1マスだけ衝突。
    // 通り抜け不可。ぶつかっても開かない（調べる必須）。周囲は通れる。
    if (nx === crystalPos[0] && ny === crystalPos[1] && !(pos[0] === crystalPos[0] && pos[1] === crystalPos[1])) {
      return;
    }
    if (BLOCKED.has(area.rows[ny][nx]) || decoBlock) {
      // 壁に当たったら調べものメッセージ
      tapTileRef.current?.(nx, ny);
      return;
    }
    setChuriaPos(pos);
    setPos([nx, ny]);
    if (foe) {
      if (deck.cards.length === 0) {
        setMsg("デッキにカードがない。ガチャでカードを手に入れて、デッキをセットしてから来よう。");
        return;
      }
      playEncounterSe();
      try { navigator.vibrate?.([60, 40, 120]); } catch { /* ignore */ }
      onBattleActiveChange?.(true); setEncounter(foe);
      return;
    }
    if (nx === area.exitTile[0] && ny === area.exitTile[1]) {
      if (nextAreaId) { unlockArea(nextAreaId); enterArea(nextAreaId); return; }
      setMsg("封印は固く閉ざされている。対決は次の冒険で。");
      return;
    }
    if (area.backTile && nx === area.backTile[0] && ny === area.backTile[1]) {
      if (areaId === "forest") { stopWalk(); fadeTo(onClose); return; }
      if (prevAreaId) { enterArea(prevAreaId); return; }
    }
  }, [encounter, storyBattleEnemy, msg, jewel, phase, pos, area, enemiesHere, deck.cards.length, facingUp, areaId, nextAreaId, prevAreaId, openWorld, enterArea, onClose, stopWalk, crystalPos, openJewel]);
  const tapTileRef = useRef<((x: number, y: number) => void) | null>(null);
  const interactRef = useRef<(() => void) | null>(null); // nda-story-jewel-examine-v1 PCはEnter/Zでも調べる
  const stepRef = useRef(stepOnce);
  stepRef.current = stepOnce;
  // PC矢印キー／WASD（長押し連続移動）
  useEffect(() => {
    const dirOf = (k: string): [number, number] | null =>
      k === "ArrowUp" || k === "w" || k === "W" ? [0, -1] :
      k === "ArrowDown" || k === "s" || k === "S" ? [0, 1] :
      k === "ArrowLeft" || k === "a" || k === "A" ? [-1, 0] :
      k === "ArrowRight" || k === "d" || k === "D" ? [1, 0] : null;
    const down = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "z" || e.key === "Z") { e.preventDefault(); interactRef.current?.(); return; }
      const d = dirOf(e.key);
      if (!d) return;
      e.preventDefault();
      if (!keysRef.current.has(e.key)) { keysRef.current.add(e.key); stepRef.current(d[0], d[1]); }
    };
    const up = (e: KeyboardEvent) => keysRef.current.delete(e.key);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    const id = window.setInterval(() => {
      for (const k of keysRef.current) { const d = dirOf(k); if (d) { stepRef.current(d[0], d[1]); break; } }
    }, 150);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.clearInterval(id); };
  }, []);

  // nda-story-slidepad-v1: 押している間その方向へ歩き続け、離すと止まる。
  // スライドで方向を変えられる。タップ移動とは併用（パッド優先）。
  const padDirRef = useRef<[number, number] | null>(null);
  const padTimerRef = useRef<number | null>(null);
  const padStop = useCallback(() => {
    padDirRef.current = null;
    if (padTimerRef.current != null) { window.clearInterval(padTimerRef.current); padTimerRef.current = null; }
  }, []);
  const padMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    if (Math.abs(dx) < 9 && Math.abs(dy) < 9) { padStop(); return; }
    const dir: [number, number] = Math.abs(dx) > Math.abs(dy) ? [dx > 0 ? 1 : -1, 0] : [0, dy > 0 ? 1 : -1];
    if (padDirRef.current && padDirRef.current[0] === dir[0] && padDirRef.current[1] === dir[1] && padTimerRef.current != null) return;
    padDirRef.current = dir;
    stopWalk(); setTapMark(null);
    stepRef.current(dir[0], dir[1]);
    if (padTimerRef.current != null) window.clearInterval(padTimerRef.current);
    padTimerRef.current = window.setInterval(() => {
      const d = padDirRef.current;
      if (d) stepRef.current(d[0], d[1]);
    }, 165);
  }, [padStop, stopWalk]);
  useEffect(() => () => padStop(), [padStop]);

  function tapTile(x: number, y: number) {
    if (encounter || storyBattleEnemy) return;
    if (x === crystalPos[0] && y === crystalPos[1]) {
      // nda-story-jewel-hitbox-v1: 遠くからタップしたら歩いて行く（瞬間反応なし）
      if (Math.abs(pos[0]-x) + Math.abs(pos[1]-y) <= 1) { return; } // 調べる必須
      const blockedJ = new Set([...enemiesHere.map((e) => `${e.x},${e.y}`), ...area.decor.filter((d) => d.block).map((d) => `${d.x},${d.y}`), `${x},${y}`]);
      // ジュエル自体は衝突するので隣マスまで歩く。着いたら調べるで反応。
      const adjJ: [number, number][] = [[x+1,y],[x-1,y],[x,y+1],[x,y-1]];
      let pathJ: [number, number][] | null = null;
      for (const a of adjJ) { const pp = findPath(area, pos, a, blockedJ); if (pp && (!pathJ || pp.length < pathJ.length)) pathJ = pp; }
      if (pathJ) { pathRef.current = pathJ; setTapMark([x, y]); }
      return;
    }
    if (msg) { setMsg(null); return; }
    const ch = area.rows[y][x];
    // nda-story-v4: 装飾・NPC・動物の調べもの。通行止め装飾は経路探索でも避ける。
    const decorBlocked = new Set(area.decor.filter((d) => d.block).map((d) => `${d.x},${d.y}`));
    const enemyBlocked = new Set([...enemiesHere.map((e) => `${e.x},${e.y}`), ...decorBlocked, `${crystalPos[0]},${crystalPos[1]}`]); // nda-story-jewel-solid-v1
    const PEOPLE = new Set(["farmer","merchant","soldier","child","healer","villager","fisher","hunter"]);
    const deco = area.decor.find((d) => d.x === x && d.y === y && PEOPLE.has(d.s)); // nda-story-v10 木・壁等は調べものにしない
    if (deco && (deco.msg || deco.block)) {
      const text = deco.msg ?? "何かある。";
      if (!deco.block) {
        if (pos[0] === x && pos[1] === y) { setMsg(text); return; }
        const path = findPath(area, pos, [x, y], enemyBlocked);
        if (path) { pathRef.current = path; pendingMsgRef.current = text; return; }
        setMsg(text); return;
      }
      const adj: [number, number][] = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]];
      if (adj.some(([ax, ay]) => ax === pos[0] && ay === pos[1])) { setMsg(text); return; }
      for (const a of adj) {
        const path = findPath(area, pos, a, enemyBlocked);
        if (path) { pathRef.current = path; pendingMsgRef.current = text; return; }
      }
      setMsg(text);
      return;
    }
    const foe = enemiesHere.find((e) => e.x === x && e.y === y);
    if (foe) {
      const path = findPath(area, pos, [x, y], new Set([...enemyBlocked].filter((k) => k !== `${x},${y}`)));
      if (path) { pathRef.current = path; setTapMark([x, y]); }
      return;
    }
    if (BLOCKED.has(ch)) {
      // nda-story-v10: 木・壁・岩・水・家に触れても何も起こらない。
      // 看板・宝箱（signs登録分）だけ反応する。
      const text = area.signs[`${x},${y}`];
      if (!text) return;
      const adj: [number, number][] = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]];
      if (adj.some(([ax, ay]) => ax === pos[0] && ay === pos[1])) { setMsg(text); return; }
      for (const a of adj) {
        const path = findPath(area, pos, a, enemyBlocked);
        if (path) { pathRef.current = path; pendingMsgRef.current = text; setTapMark(a); return; }
      }
      setMsg(text);
      return;
    }
    const path = findPath(area, pos, [x, y], enemyBlocked);
    if (path) pathRef.current = path;
  }
  tapTileRef.current = tapTile;

  // nda-story-v3: 縦画面全画面シェル（ドラクエスーパーライト風）
  const shell = (title: string, children: React.ReactNode) => (
    <section aria-label="ストーリー" className="fixed inset-0 z-40 flex flex-col bg-[#1a1206]"
      style={{ height: "100dvh", paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>
      <style>{`
        @keyframes nda-enc-flash { 0%,100% {opacity:0} 12% {opacity:.95} 24% {opacity:.1} 36% {opacity:.9} 52% {opacity:.15} 68% {opacity:.75} 84% {opacity:.2} }
        @keyframes nda-enc-spin { from {transform:rotate(0deg) scale(.4); opacity:0} 25% {opacity:1} to {transform:rotate(540deg) scale(1.6); opacity:0} }
        @keyframes nda-enc-zoom { 0% {transform:scale(.2); opacity:0} 45% {transform:scale(1.25); opacity:1} 70% {transform:scale(.95)} 100% {transform:scale(1)} }
        @keyframes nda-enc-text { 0% {transform:translateY(26px); opacity:0} 55% {opacity:1} 100% {transform:translateY(0); opacity:1} }
        @keyframes nda-enc-shake { 0%,100% {transform:translate(0,0)} 20% {transform:translate(-7px,3px)} 40% {transform:translate(6px,-4px)} 60% {transform:translate(-5px,-2px)} 80% {transform:translate(4px,3px)} }
        @keyframes nda-decor-flip { 0%,49% {background-position: var(--dx0) var(--dy)} 50%,100% {background-position: var(--dx1) var(--dy)} }
        @keyframes nda-sway { 0%,100% {transform:rotate(-1.6deg)} 50% {transform:rotate(1.6deg)} }
        @keyframes nda-bob { 0%,100% {transform:translateY(0)} 50% {transform:translateY(-4%)} }
        @keyframes nda-sparkle { 0%,100% {opacity:.12} 50% {opacity:.85} }
        @keyframes nda-particle { 0% {transform:translate3d(0,-6vh,0); opacity:0} 12% {opacity:.9} 88% {opacity:.7} 100% {transform:translate3d(4vw,58vh,0); opacity:0} }
        @keyframes nda-glow { 0%,100% {opacity:.35} 50% {opacity:.75} }
        @keyframes nda-dust { 0% {transform:translate(0,0) scale(1); opacity:.85} 100% {transform:translate(var(--ddx),-7px) scale(.4); opacity:0} }
        @keyframes nda-tapmark { 0%,100% {opacity:.45; transform:scale(.86)} 50% {opacity:1; transform:scale(1.04)} }
        @keyframes nda-area-letter { 0% {opacity:0; transform:translateY(16px)} 22% {opacity:1; transform:translateY(0)} 62% {opacity:1; transform:translateX(0) scale(1)} 86% {opacity:.9; transform:translateX(var(--dx)) scale(.94)} 100% {opacity:0; transform:translateX(var(--dx)) scale(.86)} }
        @keyframes nda-area-line { 0% {opacity:0; transform:scaleX(0)} 28% {opacity:1; transform:scaleX(1)} 68% {opacity:1; transform:scaleX(1)} 100% {opacity:0; transform:scaleX(.12)} }
      `}</style>
      <div className="mx-auto flex min-h-0 w-full max-w-[540px] flex-1 flex-col">
        <div className="flex shrink-0 items-center justify-between gap-2 px-3 py-2"
          style={{ background: "linear-gradient(180deg,#3a2a10,#241806)", borderBottom: "3px solid #a87b14" }}>
          <h2 className="font-dot truncate text-[17px] font-black text-[#ffe9a8]">{title}</h2>
          <button type="button" onClick={() => { stopWalk(); onClose(); }}
            className="font-dot min-h-[42px] shrink-0 rounded-full border-2 border-[#ffb46e] px-5 text-[15px] font-black text-white"
            style={{ background: "linear-gradient(180deg,#e84a4a,#a81c1c)", boxShadow: "0 3px 0 #5c0d0d" }}>メニュー</button>
        </div>
        {children}
      </div>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] bg-black"
        style={{ opacity: fade, transition: "opacity 280ms ease" }} />
    </section>
  );

  if (phase === "intro") {
    const line = yesIdx >= 0 ? YES_LINES[Math.min(yesIdx, YES_LINES.length - 1)]
      : asking ? { speaker: "チュリア", text: noCount === 0 ? "助けてくれる？" : NO_LINES[(noCount - 1) % NO_LINES.length] }
      : INTRO[Math.min(introIdx, INTRO.length - 1)];
    const advance = () => {
      if (!lineDone) { setForceFull(true); return; } // nda-story-v6 まず全文表示
      setForceFull(false);
      if (yesIdx >= 0) {
        if (yesIdx + 1 >= YES_LINES.length) {
          persist({ ...save, introDone: true });
          setPhase("map");
          enterArea("forest");
        } else setYesIdx(yesIdx + 1);
      } else if (!asking) {
        if (introIdx + 1 >= INTRO.length) setAsking(true);
        else setIntroIdx(introIdx + 1);
      }
    };
    return shell("第一章　邪霊化したガチャ", (
      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-end overflow-hidden"
        style={{ background: "linear-gradient(180deg,#2c4a7c 0%,#7fb069 70%,#4e7a3a 100%)" }}>
        <img src={churiaGuide} alt="" aria-hidden="true" draggable={false}
          className="pointer-events-none relative mb-[-8px] w-[min(52vw,240px)]"
          style={{ filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.5))" }} />
        <div className="relative w-full shrink-0 px-4 pb-4 pt-3"
          style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)", borderTop: "3px solid #a87b14" }}>
          <span className="font-dot block text-[15px] font-black text-[#8a5a00]">{line.speaker}</span>
          <span className="font-dot mt-1 block min-h-[3.2em] text-[17px] font-bold leading-relaxed text-[#4a3200]">
            <TypeText key={line.text} text={line.text} onDone={setLineDone} forceFull={forceFull} />
          </span>
          {asking && yesIdx < 0 && lineDone ? (
            <div className="mt-2 flex gap-3">
              <button type="button" onClick={() => { setAsking(false); setYesIdx(0); }} className="font-dot min-h-[50px] flex-1 rounded-full border-2 border-[#4e7a3a] bg-[#b7e39a] text-[17px] font-black text-[#23400f]">はい</button>
              <button type="button" onClick={() => setNoCount(noCount + 1)} className="font-dot min-h-[50px] flex-1 rounded-full border-2 border-[#a87b14] bg-[#fffaf0] text-[17px] font-black text-[#5a3d00]">いいえ</button>
            </div>
          ) : (
            <button type="button" onClick={advance} className="font-dot mt-2 block min-h-[44px] w-full text-right text-[14px] font-black text-[#8a6a24]">タップで進む ▼</button>
          )}
        </div>
      </div>
    ));
  }

  // nda-story-v5: ワールドマップ＝解放済みマップの選択画面
  if (phase === "world") {
    const nodes: { id: string; x: number; y: number }[] = [
      { id: "forest", x: 24, y: 86 },
      { id: "nidia", x: 52, y: 70 },
      { id: "gloria", x: 34, y: 54 },
      { id: "gari", x: 60, y: 40 },
      { id: "rugaria-mt", x: 42, y: 26 },
      { id: "rugaria", x: 66, y: 12 },
    ];
    const pathD = nodes.map((n, i) => `${i === 0 ? "M" : "L"} ${n.x} ${n.y}`).join(" ");
    return shell("ワールドマップ", (
      <div className="relative min-h-0 flex-1 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#dceefb 0%,#eef4ff 18%,#a8d8a0 42%,#74bc55 68%,#5da24a 100%)" }}>
        {/* 地形：川・山・森・雪山（Pixel Grove CC0） */}
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M 78 -2 C 70 18, 86 30, 76 46 C 68 58, 80 72, 72 102" fill="none" stroke="#3a7bd5" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
          <path d="M 78 -2 C 70 18, 86 30, 76 46 C 68 58, 80 72, 72 102" fill="none" stroke="#7db8f0" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 4" />
          <path d={pathD} fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="0.1 3.2" />
        </svg>
        {([
          ["mountain", 8, 44, 17], ["mountain", 84, 58, 15], ["castle", 80, 4, 15],
          ["windmill", 70, 66, 11], ["house", 14, 72, 11], ["house", 58, 84, 10],
        ] as const).map(([s2, x, y, w], i) => {
          const idx = s2 === "mountain" ? 6 : s2 === "house" ? 5 : -1;
          return (
            <span key={i} aria-hidden="true" className="pointer-events-none absolute"
              style={{
                left: `${x}%`, top: `${y}%`, width: `${w}%`, aspectRatio: "1",
                ...(idx >= 0 ? sheetStyle(storyObjects, 4, 3, idx) : decorStyle(s2 as DecorName, i)),
                filter: "drop-shadow(0 3px 3px rgba(0,0,0,0.3))",
              }} />
          );
        })}
        {Array.from({ length: 26 }, (_, i) => {
          const hx = (i * 37) % 96, hy = 30 + ((i * 53) % 66);
          return <span key={`t${i}`} aria-hidden="true" className="pointer-events-none absolute"
            style={{ left: `${hx}%`, top: `${hy}%`, width: "7%", aspectRatio: "1",
              ...sheetStyle(storyObjects, 4, 3, hy < 46 ? 1 : 0), opacity: 0.92 }} />;
        })}
        {nodes.map((n) => {
          const a = AREA_BY_ID.get(n.id)!;
          const unlocked = ORDER.indexOf(n.id) <= save.unlocked;
          const current = n.id === areaId;
          return (
            <div key={n.id} className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${n.x}%`, top: `${n.y}%` }}>
              {current && (
                playerAvatar
                  ? <img src={playerAvatar.src} alt="" aria-hidden="true" draggable={false}
                      className="pointer-events-none relative z-10 -mb-3 block h-12 w-12 object-contain"
                      style={{ imageRendering: "pixelated", animation: "nda-bob 1.2s ease-in-out infinite" }} />
                  : <span aria-hidden="true" className="pointer-events-none relative z-10 -mb-3 block h-12 w-12"
                      style={{ ...sheetStyle(storySprites, 4, 2, 1), animation: "nda-bob 1.2s ease-in-out infinite" }} />
              )}
              <button type="button" disabled={!unlocked}
                aria-label={unlocked ? `${a.name}へ行く` : `${a.name}（まだ行けない）`}
                onClick={() => enterArea(n.id)}
                className="block rounded-[50%] border-2"
                style={{
                  width: 76, height: 30,
                  background: unlocked
                    ? "radial-gradient(ellipse at 50% 32%, #9fdcff, #2e9be6 58%, #1473b8)"
                    : "radial-gradient(ellipse at 50% 32%, #c9c9c9, #8a8a8a 58%, #5f5f5f)",
                  borderColor: current ? "#ffe600" : "rgba(255,255,255,0.85)",
                  boxShadow: "0 5px 0 rgba(10,50,90,0.45), 0 8px 14px rgba(0,0,0,0.3)",
                  opacity: unlocked ? 1 : 0.75,
                }} />
              <span className="font-dot mt-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12.5px] font-black"
                style={{
                  background: unlocked ? "rgba(20,40,16,0.82)" : "rgba(50,50,50,0.82)",
                  color: unlocked ? "#ffe9a8" : "#d8d8d8",
                }}>
                {unlocked ? a.name : "まだ行けない"}
              </span>
            </div>
          );
        })}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center gap-2">
          <button type="button" onClick={() => fadeTo(() => setPhase("map"))}
            className="font-dot min-h-[50px] flex-1 rounded-full border-2 border-[#a87b14] text-[16px] font-black text-[#4a3200]"
            style={{ background: "linear-gradient(180deg,#fffaf0,#ecd9a8)", boxShadow: "0 3px 0 #8a6a24" }}>
            もどる（{area.name}）
          </button>
        </div>
        <p className="font-dot absolute left-3 top-2 z-10 rounded-full px-3 py-1 text-[12px] font-black text-[#23400f]"
          style={{ background: "rgba(255,250,240,0.88)" }}>青い台座を押すと、そのマップへ行ける</p>
      </div>
    ));
  }

  // nda-story-v6: 大きなマップ（40x28）をカメラで切り取る。
  // 表示は8x11マスで、キャラ・木が大きく見えるスケール。
  const VW = 8, VH = 11;
  const W = area.rows[0].length, H = area.rows.length;
  const baseCamX = Math.max(0, Math.min(W - VW, pos[0] - Math.floor(VW / 2)));
  const baseCamY = Math.max(0, Math.min(H - VH, pos[1] - Math.floor(VH / 2)));
  const camX = baseCamX;
  const camY = baseCamY;
  const miniColor = (ch: string) =>
    ch === "T" || ch === "Y" ? "#2e6b34" : ch === "W" || ch === "I" ? "#3a7bd5" :
    ch === "M" || ch === "R" ? "#8a7a5c" : ch === "s" ? "#eef4ff" :
    ch === "H" || ch === "O" ? "#c98a4a" : ch === "P" ? "#b8a888" :
    ch === "D" ? "#c9a86a" : ch === "F" ? "#e88bb0" : "#7fb069";

  return shell(area.name, (
    <>
      <div className="relative min-h-0 flex-1 overflow-hidden bg-black"
        style={encounter ? { animation: "nda-enc-shake .55s linear 2" } : undefined}>
        {/* nda-story-v5: 1枚絵マップ＋1マスごとの判定 */}
        <div className="absolute inset-0 overflow-hidden" style={{ background: (AREA_THEME[areaId] ?? AREA_THEME.forest).base }}>
          <div ref={mapWrapRef} className="absolute left-0 top-0"
            style={{
              width: `${(W / VW) * 100}%`, height: `${(H / VH) * 100}%`,
              transform: `translate(${(-camX / W) * 100}%, ${(-camY / H) * 100}%)`,
              willChange: "transform",
            }}>
            {mapImg
              ? <img src={mapImg} alt="" aria-hidden="true" draggable={false}
                  className="absolute inset-0 h-full w-full" style={{ imageRendering: "pixelated" }} />
              : <div className="font-dot absolute inset-0 flex items-center justify-center text-[15px] font-black text-white"
                  style={{ textShadow: "0 2px 0 rgba(0,0,0,0.5)" }}>マップを描いている…</div>}
            {area.decor.map((deco) => {
              const hash = ((deco.x * 73856093) ^ (deco.y * 19349663)) >>> 0;
              const sc = deco.scale ?? 0.95;
              return (
                <span key={`${deco.x}-${deco.y}-${deco.s}`} aria-hidden="true" className="pointer-events-none absolute"
                  style={{
                    left: `${((deco.x + 0.5) / W) * 100}%`, top: `${((deco.y + 1) / H) * 100}%`,
                    width: `${(sc / W) * 100}%`, height: `${(sc / H) * 100}%`,
                    transform: "translate(-50%, -100%)", zIndex: 3,
                  }}>
                  {(deco.s === "campfire" || deco.s === "lantern" || deco.s === "torch") && (
                    <span className="absolute inset-[-30%] rounded-full"
                      style={{ background: "radial-gradient(circle, rgba(255,190,80,0.55), transparent 68%)", animation: "nda-glow 1.8s ease-in-out infinite" }} />
                  )}
                  <span className="absolute inset-0"
                    style={{ ...decorStyle(deco.s, hash) }} />
                </span>
              );
            })}
            {enemiesHere.map((foe) => (
              <span key={foe.id} ref={(el) => { if (el) enemyElRefs.current.set(foe.id, el); else enemyElRefs.current.delete(foe.id); }} aria-hidden="true" className="pointer-events-none absolute"
                style={{
                  left: `${(foe.x / W) * 100}%`, top: `${(foe.y / H) * 100}%`,
                  width: `${(1 / W) * 100}%`, height: `${(1 / H) * 100}%`, zIndex: 4,
                  willChange: "left, top",
                }}>
                <span className="absolute inset-[6%]"
                  style={{ ...sheetStyle((foe.sheet ? storySheetUrl(foe.sheet) : null) ?? storySprites, 4, 2, foe.sheet && !storySheetUrl(foe.sheet) ? 4 : foe.sprite), animation: "nda-bob 1.1s ease-in-out infinite", filter: `hue-rotate(${foe.hue ?? 0}deg) drop-shadow(0 3px 3px rgba(40,0,60,0.55))` }} />
              </span>
            ))}
            {tapMark && (
              <span aria-hidden="true" className="pointer-events-none absolute"
                style={{ left: `${(tapMark[0] / W) * 100}%`, top: `${(tapMark[1] / H) * 100}%`,
                  width: `${(1 / W) * 100}%`, height: `${(1 / H) * 100}%`, zIndex: 3 }}>
                <span className="absolute inset-[5%]"
                  style={{ background: "rgba(255,230,0,0.34)", borderRadius: 3,
                    border: "2px solid rgba(255,220,0,0.85)", boxShadow: "0 0 10px rgba(255,220,0,0.55)", animation: "nda-tapmark 0.9s ease-in-out infinite" }} />
              </span>
            )}
            <span aria-hidden="true" className="pointer-events-none absolute"
              style={{
                left: `${(crystalPos[0] / W) * 100}%`, top: `${(crystalPos[1] / H) * 100}%`,
                width: `${(1 / W) * 100}%`, height: `${(1 / H) * 100}%`, zIndex: 4,
              }}>
              <span className="absolute inset-[0%] rounded-full" style={{ background: "radial-gradient(circle, rgba(140,220,255,0.65), transparent 68%)", animation: "nda-glow 1.6s ease-in-out infinite" }} />
              <span className="absolute inset-[4%]" style={{ ...decorStyle("crystal", 3), animation: "nda-bob 1.4s ease-in-out infinite" }} />
            </span>
            <span ref={churiaElRef} aria-hidden="true" className="pointer-events-none absolute"
              style={{
                left: `${(churiaPos[0] / W) * 100}%`, top: `${(churiaPos[1] / H) * 100}%`,
                width: `${(1 / W) * 100}%`, height: `${(1 / H) * 100}%`, zIndex: 5,
                willChange: "left, top",
              }}>
              {/* nda-story-churia-small-v1: プレイヤーより小さい付き添いサイズ */}
              <img src={churiaGuide} alt="" aria-hidden="true" draggable={false}
                className="absolute object-contain"
                style={{ imageRendering: "pixelated", left: "19%", right: "19%", top: "36%", bottom: 0, width: "62%", height: "64%" }} />
            </span>
            <span ref={playerElRef} aria-hidden="true" className="pointer-events-none absolute"
              style={{
                left: `${(pos[0] / W) * 100}%`, top: `${(pos[1] / H) * 100}%`,
                width: `${(1 / W) * 100}%`, height: `${(1 / H) * 100}%`, zIndex: 6,
                willChange: "left, top",
              }}>
              {/* nda-story-dust-v1: 移動中、足元に細かいドットの砂煙 */}
              <span ref={dustElRef} aria-hidden="true" className="absolute inset-x-0 bottom-0 block h-[30%]"
                style={{ opacity: 0, transition: "opacity 0.18s" }}>
                {Array.from({ length: 7 }, (_, i) => (
                  <span key={i} className="absolute block"
                    style={{ left: `${12 + i * 12}%`, bottom: `${(i % 3) * 22}%`, width: 3, height: 3,
                      background: i % 2 ? "#e8d9b0" : "#cbb98a", imageRendering: "pixelated",
                      ["--ddx" as string]: `${(i - 3) * 3}px`,
                      animation: `nda-dust ${0.42 + (i % 3) * 0.13}s linear ${i * 0.07}s infinite` }} />
                ))}
              </span>
              {playerAvatar
                ? <img src={playerAvatar.src} alt="" aria-hidden="true" draggable={false}
                    className="absolute inset-0 h-full w-full object-contain"
                    style={{ imageRendering: "pixelated", filter: "drop-shadow(0 3px 3px rgba(0,0,0,0.45))" }} />
                : <span className="absolute inset-[6%]"
                    style={{ ...sheetStyle(storySprites, 4, 2, facingUp ? 1 : 0), filter: "drop-shadow(0 3px 3px rgba(0,0,0,0.45))" }} />}
            </span>
          </div>
          {/* タップ判定（連続カメラ座標から1マスを割り出す） */}
          <button type="button" aria-label="マップ" className="absolute inset-0 z-[8] h-full w-full"
            onClick={(e) => {
              if (isPhone) return; // nda-story-pad-only-v1 スマホはタップ移動無効
              const r = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
              const x = Math.max(0, Math.min(W - 1, Math.floor(camRef.current.x + ((e.clientX - r.left) / r.width) * VW)));
              const y = Math.max(0, Math.min(H - 1, Math.floor(camRef.current.y + ((e.clientY - r.top) / r.height) * VH)));
              setTapMark([x, y]);
              tapTile(x, y);
            }} />
        </div>
        {/* nda-story-v4: エリア別ライティング＋環境パーティクル */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10" style={{ background: AREA_LIGHT[areaId] ?? AREA_LIGHT.forest }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {Array.from({ length: 16 }, (_, i) => {
            const px = (i * 61) % 100, sz = 3 + (i % 4) * 2;
            return <span key={i} className="absolute rounded-full"
              style={{ left: `${px}%`, top: "-4%", width: sz, height: sz,
                background: (AREA_PARTICLE[areaId] ?? AREA_PARTICLE.forest).color, opacity: 0,
                boxShadow: `0 0 6px ${(AREA_PARTICLE[areaId] ?? AREA_PARTICLE.forest).color}`,
                animation: `nda-particle ${5 + (i % 5) * 1.4}s linear infinite`,
                animationDelay: `${(i % 8) * 0.9}s` }} />;
          })}
        </div>
        {!encounter && !storyBattleEnemy && (
          <>
          <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 z-[11] rounded-md px-3 py-1"
            style={{ background: "linear-gradient(90deg, rgba(20,12,2,0.88), rgba(20,12,2,0.55) 82%, transparent)", borderBottom: "2px solid rgba(255,217,120,0.9)" }}>
            <span className="font-dot text-[15px] font-black tracking-wide text-[#ffe9a8]" style={{ textShadow: "0 2px 0 rgba(0,0,0,0.65)" }}>{area.name}</span>
          </div>
          {(() => {
            // nda-story-interact-v1: 近くの物・NPC・クリスタルへ
            // ミニマップ上の「調べる／話す」ボタンで反応する
            const PEOPLE = new Set(["farmer","merchant","soldier","child","healer","villager","fisher","hunter"]);
            const adj: [number, number][] = [[pos[0]+1,pos[1]],[pos[0]-1,pos[1]],[pos[0],pos[1]+1],[pos[0],pos[1]-1],[pos[0],pos[1]]];
            const npc = area.decor.find((d) => PEOPLE.has(d.s) && adj.some(([x,y]) => x===d.x && y===d.y));
            const signAt = adj.find(([x,y]) => area.signs[`${x},${y}`]);
            const nearCrystal = Math.abs(pos[0]-crystalPos[0]) + Math.abs(pos[1]-crystalPos[1]) <= 1;
            const label = npc ? "話す" : "調べる";
            const enabled = !!(npc || signAt || nearCrystal);
            interactRef.current = () => {
              if (nearCrystal) { openJewel(); return; }
              if (npc) { tapTile(npc.x, npc.y); return; }
              if (signAt) tapTile(signAt[0], signAt[1]);
            };
            return (
              <button type="button" disabled={!enabled} aria-label={enabled ? `${label}（近くに反応できるものがある）` : "調べる（近くに何もない）"}
                onClick={() => {
                  if (nearCrystal) { openJewel(); return; }
                  if (npc) { tapTile(npc.x, npc.y); return; }
                  if (signAt) tapTile(signAt[0], signAt[1]);
                }}
                className="font-dot absolute bottom-[92px] left-2 z-[11] min-h-[44px] rounded-full px-5 text-[15px] font-black"
                style={{ background: enabled ? "linear-gradient(180deg,#ffe9a8,#e8b84a)" : "rgba(0,0,0,0.42)",
                  color: enabled ? "#4a3200" : "rgba(255,255,255,0.55)",
                  border: enabled ? "2px solid #a87b14" : "1.5px solid rgba(255,255,255,0.3)",
                  boxShadow: enabled ? "0 3px 0 #8a6a24, 0 0 14px rgba(255,217,120,0.65)" : "none" }}>
                {label}
              </button>
            );
          })()}
          {/* nda-story-party-hp-v1: 左上に名前・Lv・HPだけ、枠なし超小さいカード */}
          <div aria-label="デッキのHP" className="pointer-events-none absolute left-2 top-[52px] z-[11] flex flex-col gap-1">
            {deck.cards.map((c) => {
              const li = getCardLevel(c.id);
              const maxHp = scaledStats(c, li.lv).hp;
              const saved = save.hp?.[String(c.id)];
              const hp = !saved || saved.maxHp <= 0 ? maxHp
                : saved.hp <= 0 ? 0 : Math.max(1, Math.min(maxHp, Math.round(maxHp * (saved.hp / saved.maxHp))));
              return (
                <span key={c.id} className="flex items-center gap-1" style={{ opacity: hp <= 0 ? 0.45 : 1 }}>
                  {(() => {
                    // nda-story-party-art-v1: 固定カード絵はFULL_CARD_ART側にあり
                    // artUrlだけでは出なかった。両方引く。失敗しても名前/HPは残る。
                    const species = (c.appearance as { species?: string } | undefined)?.species ?? "";
                    const art = FULL_CARD_ART[species] ?? (c.artUrl ? { src: c.artUrl, objectPosition: "50% 50%" } : undefined);
                    return art
                      ? <img src={art.src} alt="" draggable={false} onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }} style={{ width: 26, height: 36, objectFit: "cover", objectPosition: art.objectPosition, borderRadius: 3, border: "1px solid rgba(255,233,168,0.8)", background: "rgba(0,0,0,0.35)", filter: hp <= 0 ? "grayscale(1)" : "drop-shadow(0 1px 2px rgba(0,0,0,0.7))" }} />
                      : <span style={{ width: 26, height: 36, borderRadius: 3, border: "1px solid rgba(255,233,168,0.5)", background: "rgba(0,0,0,0.35)" }} />;
                  })()}
                  <span className="font-dot font-black leading-tight" style={{ fontSize: 10.5, color: "#fff", textShadow: "0 1px 0 #000, 0 0 6px rgba(0,0,0,0.9)" }}>
                    {c.name}<span style={{ color: "#ffe95e" }}> Lv{li.lv}</span>
                    <span className="block" style={{ color: hp <= 0 ? "#ff9a8a" : hp <= maxHp * 0.3 ? "#ffb26b" : "#8affc9" }}>HP {hp}/{maxHp}</span>
                  </span>
                </span>
              );
            })}
          </div>
          <div aria-label="ミニマップ" className="pointer-events-none absolute bottom-3 left-2 z-[11] overflow-hidden rounded-md"
            style={{ width: 104, aspectRatio: `${W} / ${H}`, background: "rgba(8,12,6,0.78)", border: "2px solid rgba(255,233,168,0.85)", boxShadow: "0 4px 12px rgba(0,0,0,0.5)" }}>
            {area.rows.map((row, ry) => (
              <div key={ry} className="flex" style={{ height: `${100 / H}%` }}>
                {row.split("").map((ch, rx) => <span key={rx} style={{ width: `${100 / W}%`, background: miniColor(ch) }} />)}
              </div>
            ))}
            <span className="absolute rounded-full" style={{ left: `${((area.exitTile[0] + 0.5) / W) * 100}%`, top: `${((area.exitTile[1] + 0.5) / H) * 100}%`, width: 6, height: 6, transform: "translate(-50%,-50%)", background: "#ffd94d", boxShadow: "0 0 5px #ffd94d" }} />
            <span className="absolute rounded-full" style={{ left: `${((crystalPos[0] + 0.5) / W) * 100}%`, top: `${((crystalPos[1] + 0.5) / H) * 100}%`, width: 5, height: 5, transform: "translate(-50%,-50%)", background: "#7fe7ff", boxShadow: "0 0 5px #7fe7ff" }} />
            {enemiesHere.map((foe) => (
              <span key={foe.id} className="absolute rounded-full" style={{ left: `${((foe.x + 0.5) / W) * 100}%`, top: `${((foe.y + 0.5) / H) * 100}%`, width: 4, height: 4, transform: "translate(-50%,-50%)", background: "#ff4d6d" }} />
            ))}
            <span className="absolute rounded-full" style={{ left: `${((pos[0] + 0.5) / W) * 100}%`, top: `${((pos[1] + 0.5) / H) * 100}%`, width: 7, height: 7, transform: "translate(-50%,-50%)", background: "#ffe600", border: "1.5px solid #fff", boxShadow: "0 0 6px #ffe600", zIndex: 2 }} />
          </div>
          </>
        )}
        {areaTitle && !encounter && !storyBattleEnemy && (
          <div key={areaTitle.key} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[14] flex flex-col items-center justify-center">
            <div className="flex" style={{ filter: "drop-shadow(0 3px 0 rgba(0,0,0,0.7)) drop-shadow(0 0 18px rgba(255,220,120,0.55))" }}>
              {areaTitle.name.split("").map((ch, i, arr) => (
                <span key={i} className="font-dot inline-block text-[34px] font-black text-[#fff3c4]"
                  style={{ ["--dx" as string]: `${((arr.length - 1) / 2 - i) * 0.82}em`, animation: `nda-area-letter 2.6s ease-in-out 0s both` /* nda-area-title-simultaneous-v1 左右同時に寄る */ }}>{ch}</span>
              ))}
            </div>
            <div style={{ width: "min(62vw, 300px)", height: 3, marginTop: 8, borderRadius: 2, background: "linear-gradient(90deg, transparent, #ffd978 22%, #fff3c4 50%, #ffd978 78%, transparent)", transformOrigin: "center", animation: "nda-area-line 2.6s ease-in-out both" }} />
          </div>
        )}
        {!encounter && !storyBattleEnemy && (
          <button type="button" onClick={() => fadeTo(onClose)}
            className="font-dot absolute bottom-3 right-3 z-[11] min-h-[40px] rounded-full border-2 border-[#ffe9a8] px-4 text-[13px] font-black text-[#4a3200]"
            style={{ background: "linear-gradient(180deg,#ffe9a8,#e8b84a)", boxShadow: "0 3px 0 #8a6a24" }}>アリーナ王国へ</button>
        )}
        {!encounter && !storyBattleEnemy && phase === "map" && (
          <div aria-label="十字スライドパッド" role="application"
            className="absolute bottom-16 right-3 z-[11] touch-none select-none"
            style={{ width: 152, height: 152, WebkitUserSelect: "none" }}
            onPointerDown={(e) => { (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId); padMove(e); }}
            onPointerMove={(e) => { if (e.buttons) padMove(e); }}
            onPointerUp={padStop} onPointerCancel={padStop} onPointerLeave={padStop}>
            {/* nda-story-slidepad-v1: 黒い半透明の十字。押す／スライドで方向入力 */}
            <span aria-hidden="true" className="absolute left-1/2 top-0 block h-full -translate-x-1/2 rounded-2xl"
              style={{ width: 52, background: "rgba(0,0,0,0.42)", border: "1.5px solid rgba(255,255,255,0.35)", backdropFilter: "blur(1px)" }} />
            <span aria-hidden="true" className="absolute left-0 top-1/2 block w-full -translate-y-1/2 rounded-2xl"
              style={{ height: 52, background: "rgba(0,0,0,0.42)", border: "1.5px solid rgba(255,255,255,0.35)", backdropFilter: "blur(1px)" }} />
            <span aria-hidden="true" className="font-dot absolute left-1/2 top-[7px] -translate-x-1/2 text-[19px] font-black text-white/85">▲</span>
            <span aria-hidden="true" className="font-dot absolute bottom-[7px] left-1/2 -translate-x-1/2 text-[19px] font-black text-white/85">▼</span>
            <span aria-hidden="true" className="font-dot absolute left-[9px] top-1/2 -translate-y-1/2 text-[19px] font-black text-white/85">◀</span>
            <span aria-hidden="true" className="font-dot absolute right-[9px] top-1/2 -translate-y-1/2 text-[19px] font-black text-white/85">▶</span>
            <span aria-hidden="true" className="absolute left-1/2 top-1/2 block h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: "rgba(0,0,0,0.55)", border: "1.5px solid rgba(255,255,255,0.45)" }} />
          </div>
        )}
        {jewel && !encounter && !storyBattleEnemy && (
          <div className="absolute inset-0 z-[16] flex items-start justify-center px-2 pt-10"
            style={{ background: jewel === "menu" ? "transparent" : "rgba(6,10,24,0.55)" }}
            onClick={() => setJewel(null)}>
            {jewel === "menu" && (
              <div className="w-[190px] rounded-xl border-2 border-[#8ad8ff] p-2"
                style={{ background: "rgba(10,24,44,0.94)", boxShadow: "0 6px 18px rgba(0,0,0,0.45)", marginLeft: "auto" }}
                aria-label="ワープジュエル" onClick={(e) => e.stopPropagation()}>
                <p className="font-dot text-[13px] font-black text-[#bfe9ff]">ワープジュエル</p>
                {jewelHealed && <p className="font-dot mt-0.5 text-[11.5px] font-bold text-[#8affc9]">デッキが全回復した！</p>}
                <div className="mt-2 flex flex-col gap-1.5">
                  <button type="button" className="font-dot min-h-[42px] rounded-lg text-[15px] font-black text-[#12304a]"
                    style={{ background: "linear-gradient(180deg,#ffe9a8,#e8b84a)" }}
                    onClick={() => { setEditIds(deck.cardIds); setDeckNote(null); setJewel("deck"); }}>デッキ</button>
                  <button type="button" className="font-dot min-h-[42px] rounded-lg text-[15px] font-black text-[#12304a]"
                    style={{ background: "linear-gradient(180deg,#bfe9ff,#7cc7ff)" }}
                    onClick={() => setJewel("warp")}>ワープ</button>
                  <button type="button" className="font-dot min-h-[34px] rounded-lg text-[12.5px] font-black text-white"
                    style={{ background: "rgba(255,255,255,0.16)" }}
                    onClick={() => setJewel(null)}>閉じる</button>
                </div>
              </div>
            )}
            {jewel === "warp" && (
              <div className="w-full max-w-[420px] rounded-2xl border-2 border-[#8ad8ff] p-3"
                style={{ background: "linear-gradient(180deg,#7ec3ee,#cfeafb 55%,#e8d29a)", boxShadow: "0 10px 28px rgba(0,0,0,0.5)" }}
                aria-label="ワールドマップ" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between">
                  <p className="font-dot text-[16px] font-black text-[#12304a]">ワールドマップ</p>
                  <button type="button" className="font-dot min-h-[34px] rounded-full px-4 text-[12.5px] font-black text-white"
                    style={{ background: "rgba(18,48,74,0.75)" }} onClick={() => setJewel(null)}>閉じる</button>
                </div>
                {/* nda-story-jewel-v1: ワープの時だけワールドマップ。点線の道＋台座ノード */}
                <div className="relative mt-1" style={{ height: "min(58vh, 470px)" }}>
                  <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <polyline fill="none" stroke="#fff" strokeWidth="1.6" strokeDasharray="2.5 2.5" strokeLinecap="round"
                      points={PLAY_ORDER.map((id, i) => `${[50, 78, 50, 22][i % 4]},${5 + i * (90 / (PLAY_ORDER.length - 1))}`).join(" ")} />
                  </svg>
                  {PLAY_ORDER.map((id, i) => {
                    const a = AREA_BY_ID.get(id)!;
                    const unlocked = ORDER.indexOf(id) <= save.unlocked;
                    const x = [50, 78, 50, 22][i % 4];
                    const y = 5 + i * (90 / (PLAY_ORDER.length - 1));
                    const here = id === areaId;
                    return (
                      <button key={id} type="button" disabled={!unlocked || here}
                        onClick={() => { setJewel(null); enterArea(id); }}
                        className="font-dot absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap"
                        style={{ left: `${x}%`, top: `${y}%`, opacity: unlocked ? 1 : 0.65 }}
                        aria-label={unlocked ? `${a.name}へワープ` : "まだ行けない"}>
                        <span aria-hidden="true" className="block shrink-0 rounded-full"
                          style={{ width: here ? 30 : 24, height: here ? 30 : 24,
                            background: here ? "radial-gradient(circle at 50% 35%, #fff3c4, #e8b84a 70%)"
                              : unlocked ? "radial-gradient(circle at 50% 35%, #bfe9ff, #2f7fd0 72%)" : "#8a97a5",
                            border: "2.5px solid #fff", boxShadow: "0 3px 8px rgba(0,0,0,0.4)" }} />
                        <span className="rounded-full px-2 py-0.5 text-[11.5px] font-black"
                          style={{ background: here ? "#ffe9a8" : unlocked ? "rgba(255,255,255,0.92)" : "rgba(70,84,100,0.85)",
                            color: unlocked || here ? "#12304a" : "#c8d4e0" }}>
                          {unlocked || here ? a.name : "まだ行けない"}{here ? "（現在地）" : ""}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {jewel === "deck" && (
              <div className="flex max-h-[86vh] w-full max-w-[440px] flex-col rounded-2xl border-2 border-[#e8b84a] p-3"
                style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0)", boxShadow: "0 10px 28px rgba(0,0,0,0.5)" }}
                aria-label="デッキ編成" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between">
                  <p className="font-dot text-[16px] font-black text-[#4a3200]">デッキ</p>
                  <button type="button" className="font-dot min-h-[34px] rounded-full px-4 text-[12.5px] font-black text-white"
                    style={{ background: "rgba(90,61,5,0.8)" }} onClick={() => setJewel(null)}>閉じる</button>
                </div>
                <p className="font-dot mt-1 text-[12px] font-black text-[#8a6a24]">バトルデッキの選択</p>
                <div className="mt-1 flex max-h-[118px] flex-col gap-1 overflow-y-auto">
                  {(decksQuery.data?.decks ?? []).filter((d) => d.cardIds.length > 0).map((d) => {
                    const names = d.cardIds.map((cid) => cards.find((c) => c.id === cid)?.name ?? "?").join("・");
                    const active = save.deckId === d.id || (!save.deckId && d.cardIds.join() === deck.cardIds.join());
                    return (
                      <button key={d.id} type="button"
                        className="font-dot min-h-[36px] rounded-lg px-2.5 text-left text-[12.5px] font-black"
                        style={{ background: active ? "#ffe9a8" : "#fff", color: "#4a3200",
                          border: active ? "2px solid #a87b14" : "1.5px solid #d8c28a" }}
                        onClick={() => {
                          persist({ ...saveRef.current, deckId: d.id, hp: {} });
                          setEditIds(d.cardIds.slice(0, 3));
                          setDeckNote(`「${d.name}」をバトルデッキにした`);
                        }}>
                        {d.name}<span className="block truncate text-[11px] font-bold text-[#8a6a24]">{names}</span>
                      </button>
                    );
                  })}
                  {(decksQuery.data?.decks ?? []).filter((d) => d.cardIds.length > 0).length === 0 && (
                    <p className="font-dot text-[12px] font-bold text-[#8a6a24]">保存デッキはまだない。下で編成して保存できる</p>
                  )}
                </div>
                <p className="font-dot mt-2 text-[12px] font-black text-[#8a6a24]">編成（3枚まで・LRは1枚まで）</p>
                <div className="mt-1 flex gap-1.5">
                  {[0, 1, 2].map((slot) => {
                    const c = cards.find((x) => x.id === (editIds ?? deck.cardIds)[slot]);
                    return (
                      <span key={slot} className="font-dot flex min-h-[40px] flex-1 items-center justify-center rounded-lg px-1 text-center text-[12px] font-black"
                        style={{ background: c ? "#ffe9a8" : "rgba(255,255,255,0.6)", color: "#4a3200", border: "1.5px dashed #a87b14" }}>
                        {c ? `${c.name} Lv${getCardLevel(c.id).lv}` : "空き"}
                      </span>
                    );
                  })}
                </div>
                <input value={deckSearch} onChange={(e) => setDeckSearch(e.target.value)}
                  placeholder="カード名で探す" aria-label="カード名で探す"
                  className="font-dot mt-2 min-h-[38px] w-full rounded-lg px-3 text-[13px] font-bold"
                  style={{ background: "#fff", border: "1.5px solid #d8c28a", color: "#4a3200" }} />
                <div className="mt-1.5 grid flex-1 grid-cols-2 gap-1 overflow-y-auto" style={{ minHeight: 90 }}>
                  {cards.filter((c) => c.classId !== "item" && (!deckSearch || c.name.includes(deckSearch)))
                    .slice().sort((a, b) => b.hp - a.hp).slice(0, 120).map((c) => {
                      const cur = editIds ?? deck.cardIds;
                      const picked = cur.includes(c.id);
                      return (
                        <button key={c.id} type="button"
                          className="font-dot min-h-[38px] rounded-lg px-2 text-left text-[12px] font-black"
                          style={{ background: picked ? "#ffe9a8" : "#fff", color: "#4a3200",
                            border: picked ? "2px solid #a87b14" : "1.5px solid #e2d2a4" }}
                          onClick={() => {
                            if (picked) { setEditIds(cur.filter((x) => x !== c.id)); return; }
                            if (cur.length >= 3) { setDeckNote("デッキは3枚まで"); return; }
                            const rarity = (c as { rarity?: string }).rarity;
                            if (rarity === "lr" && cur.some((x) => (cards.find((y) => y.id === x) as { rarity?: string } | undefined)?.rarity === "lr")) {
                              setDeckNote("LRは1枚まで"); return;
                            }
                            setEditIds([...cur, c.id]);
                          }}>
                          {c.name}<span className="block text-[10.5px] font-bold text-[#8a6a24]">Lv{getCardLevel(c.id).lv}・HP{scaledStats(c, getCardLevel(c.id).lv).hp}</span>
                        </button>
                      );
                    })}
                </div>
                {deckNote && <p className="font-dot mt-1.5 text-[12px] font-black text-[#7a4a00]">{deckNote}</p>}
                <button type="button" disabled={deckBusy || (editIds ?? deck.cardIds).length === 0}
                  className="font-dot mt-2 min-h-[44px] w-full rounded-lg text-[15px] font-black text-[#12304a]"
                  style={{ background: "linear-gradient(180deg,#ffe9a8,#e8b84a)", opacity: deckBusy ? 0.6 : 1 }}
                  onClick={async () => {
                    const ids = (editIds ?? deck.cardIds).slice(0, 3);
                    const curDeck = (decksQuery.data?.decks ?? []).find((d) => d.id === save.deckId);
                    setDeckBusy(true);
                    try {
                      const r = await api.saveDeck({ id: curDeck?.id, name: curDeck?.name ?? "ストーリーデッキ", cardIds: ids, itemIds: deck.itemIds });
                      persist({ ...saveRef.current, deckId: r.id, hp: {} });
                      await queryClient.invalidateQueries({ queryKey: ["decks"] });
                      setDeckNote("編成を保存した");
                    } catch (e) {
                      setDeckNote(e instanceof Error ? e.message : "保存に失敗した");
                    } finally { setDeckBusy(false); }
                  }}>
                  {deckBusy ? "保存中…" : "この編成で保存"}
                </button>
              </div>
            )}
          </div>
        )}
        {msg && !encounter && !storyBattleEnemy && (
          <button type="button" onClick={() => setMsg(null)} className="absolute inset-x-2 bottom-2 z-[13] rounded-xl border-2 border-[#a87b14] px-4 py-3 text-left" style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0)" }}>
            <span className="font-dot block text-[15px] font-bold leading-relaxed text-[#4a3200]"><TypeText key={msg} text={msg} /></span>
            <span className="font-dot block text-right text-[12px] font-black text-[#8a6a24]">タップで閉じる ▼</span>
          </button>
        )}
        {encounter && (
          <div aria-live="assertive" className="absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden"
            style={{ background: "radial-gradient(circle at 50% 42%, rgba(90,20,120,0.25), rgba(5,0,20,0.88) 78%)", pointerEvents: "auto" }}>
            <div aria-hidden="true" className="absolute inset-0 bg-white" style={{ animation: "nda-enc-flash 1.5s linear both" }} />
            <div aria-hidden="true" className="absolute left-1/2 top-[42%] h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: "repeating-conic-gradient(from 0deg, rgba(190,90,255,0.5) 0 14deg, transparent 14deg 30deg)", animation: "nda-enc-spin 1.5s ease-in both" }} />
            <span className="relative block h-44 w-44"
              style={{ ...sheetStyle((encounter.sheet ? storySheetUrl(encounter.sheet) : null) ?? storySprites, 4, 2, encounter.sheet && !storySheetUrl(encounter.sheet) ? 4 : encounter.sprite), animation: "nda-enc-zoom 1.1s cubic-bezier(.2,1.6,.4,1) both", filter: `hue-rotate(${encounter.hue ?? 0}deg) drop-shadow(0 0 22px rgba(220,120,255,0.95))` }} />
            <p className="font-dot relative mt-3 px-4 text-center text-[26px] font-black leading-tight text-white"
              style={{ textShadow: "0 3px 0 #3a005c, 0 0 22px rgba(220,120,255,0.95)", animation: "nda-enc-text .8s ease-out .35s both" }}>
              モンスターがあらわれた！
            </p>
            <p className="font-dot relative mt-1 text-center text-[19px] font-black text-[#ffd9ff]"
              style={{ textShadow: "0 2px 0 #3a005c", animation: "nda-enc-text .8s ease-out .55s both" }}>
              {encounter.name}
            </p>
          </div>
        )}
      </div>
      {storyBattleEnemy && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#120c04]">
          <Suspense fallback={<div className="font-dot p-10 text-center text-[17px] font-black text-[#ffe9a8]">バトル準備中…</div>}>
            <BattleView
              key={storyBattleEnemy.nonce}
              cards={cards}
              initialCardId={null}
              initialMode="cpu"
              initialDeck={{ cardIds: deck.cardIds, itemIds: deck.itemIds, nonce: storyBattleEnemy.nonce }}
              onGoSummon={() => {}}
              onBattleActiveChange={onBattleActiveChange}
              storyBattle={{
                nonce: storyBattleEnemy.nonce,
                enemyName: storyBattleEnemy.enemy.name,
                enemySprite: storyBattleEnemy.enemy.sprite,
                enemyKindId: storyBattleEnemy.enemy.kindId,
                minionKindIds: [pickStoryEnemyKind(areaId, visitSeed + 901).id, pickStoryEnemyKind(areaId, visitSeed + 1777).id],
                enemyHp: storyBattleEnemy.enemy.hp,
                enemyAtk: storyBattleEnemy.enemy.atk,
                enemyLv: 1 + Math.max(0, PLAY_ORDER.indexOf(areaId)) * 4, // nda-story-enemy-lv-down-v1 エリア基準Lv（下げた帯）
                startHp: Object.fromEntries(Object.entries(save.hp ?? {}).map(([k, v]) => [Number(k), v])),
                areaId,
                deckCardIds: deck.cardIds,
                deckItemIds: deck.itemIds,
                onEnd: onStoryBattleEnd,
              }}
            />
          </Suspense>
        </div>
      )}
    </>
  ));
}
