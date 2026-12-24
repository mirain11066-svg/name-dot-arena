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
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import churiaGuide from "./assets/churia-guide-v3.webp";
import storyTiles from "./assets/story-tiles.webp";
import storySprites from "./assets/story-sprites.webp";
import storyObjects from "./assets/story-objects.webp"; // Pixel Grove (CC0)
import { api } from "./api";
import type { Card } from "./game";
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

// タイルシート4x4: 0草原 1木 2土 3水 4岩 5雪原 6雪の木 7山
// 8家壁 9屋根 10看板 11宝箱 12花畑 13砂地 14氷 15石畳
const TILE: Record<string, number> = {
  ".": 0, T: 1, D: 2, W: 3, R: 4, s: 5, Y: 6, M: 7, H: 8, O: 9,
  N: 10, C: 11, F: 12, a: 13, I: 14, P: 15, G: 0,
};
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

type EnemyDef = { id: string; x: number; y: number; sprite: number; name: string; hp: number; atk: number };
type AreaDef = {
  id: string; name: string; rows: string[];
  entry: [number, number]; exitTile: [number, number]; next: string | null;
  backTile?: [number, number]; enemies: EnemyDef[];
  signs: Record<string, string>;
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
  },
  {
    id: "rugaria", name: "ルーガリア王国", next: null,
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
  },
];
const AREA_BY_ID = new Map(AREAS.map((a) => [a.id, a]));
const ORDER = AREAS.map((a) => a.id);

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

type Save = { introDone: boolean; unlocked: number; defeated: string[] };
const SAVE_KEY = "nda-story-v2";
function loadSave(): Save {
  try {
    const v = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (v && typeof v === "object") return { introDone: !!v.introDone, unlocked: v.unlocked ?? 0, defeated: v.defeated ?? [] };
  } catch { /* ignore */ }
  return { introDone: false, unlocked: 0, defeated: [] };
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


export function StoryView({ onClose, cards }: { onClose: () => void; cards: Card[] }) {
  const [save, setSave] = useState<Save>(loadSave);
  const persist = useCallback((s: Save) => {
    setSave(s);
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
  }, []);
  const [phase, setPhase] = useState<"intro" | "map">(save.introDone ? "map" : "intro");
  const [introIdx, setIntroIdx] = useState(0);
  const [noCount, setNoCount] = useState(0);
  const [asking, setAsking] = useState(false);
  const [yesIdx, setYesIdx] = useState(-1);
  const [areaId, setAreaId] = useState("forest");
  const area = AREA_BY_ID.get(areaId)!;
  const [pos, setPos] = useState<[number, number]>(AREA_BY_ID.get("forest")!.entry);
  const [churiaPos, setChuriaPos] = useState<[number, number]>([9, 11]);
  const [facingUp, setFacingUp] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);
  const [encounter, setEncounter] = useState<EnemyDef | null>(null); // nda-story-v3 演出中
  const [storyBattleEnemy, setStoryBattleEnemy] = useState<{ enemy: EnemyDef; nonce: number } | null>(null);
  const pathRef = useRef<[number, number][]>([]);
  const pendingMsgRef = useRef<string | null>(null);

  const decksQuery = useQuery({ queryKey: ["decks"], queryFn: () => api.listDecks({}) });
  // セット済みデッキ（なければ所持の強い3枚）を既存バトルへ。
  const deck = useMemo(() => {
    const byId = new Map(cards.map((c) => [c.id, c]));
    const saved = (decksQuery.data?.decks ?? []).find((d) => d.cardIds.length > 0);
    const fromDeck = (saved?.cardIds ?? []).map((id) => byId.get(id)).filter((c): c is Card => !!c && c.classId !== "item").slice(0, 3);
    const chosen = fromDeck.length ? fromDeck : cards.filter((c) => c.classId !== "item").sort((a, b) => b.hp - a.hp).slice(0, 3);
    const itemIds = (saved?.itemIds ?? []).filter((id) => byId.get(id)?.classId === "item").slice(0, 3);
    return { cards: chosen, cardIds: chosen.map((c) => c.id), itemIds };
  }, [cards, decksQuery.data]);

  const enemiesHere = useMemo(
    () => area.enemies.filter((e) => !save.defeated.includes(e.id)),
    [area, save.defeated],
  );
  const stopWalk = useCallback(() => { pathRef.current = []; }, []);

  const enterArea = useCallback((id: string) => {
    const a = AREA_BY_ID.get(id)!;
    stopWalk();
    setAreaId(id);
    setPos(a.entry);
    setChuriaPos([a.entry[0], Math.max(0, a.entry[1] - 1)]);
    setMsg(`${a.name}に着いた。`);
    const idx = ORDER.indexOf(id);
    setSave((s) => {
      if (idx <= s.unlocked) return s;
      const ns = { ...s, unlocked: idx };
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(ns)); } catch { /* ignore */ }
      return ns;
    });
  }, [stopWalk]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const path = pathRef.current;
      if (!path.length || encounter || storyBattleEnemy || msg) return;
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
        setEncounter(foe);
        return;
      }
      if (next[0] === area.exitTile[0] && next[1] === area.exitTile[1] && area.next) { enterArea(area.next); return; }
      if (area.backTile && next[0] === area.backTile[0] && next[1] === area.backTile[1]) {
        if (areaId === "forest") { stopWalk(); onClose(); return; }
        const prevId = ORDER[ORDER.indexOf(areaId) - 1];
        if (prevId) { enterArea(prevId); return; }
      }
      if (!pathRef.current.length && pendingMsgRef.current) {
        setMsg(pendingMsgRef.current);
        pendingMsgRef.current = null;
      }
    }, 170);
    return () => window.clearInterval(timer);
  }, [area, areaId, encounter, storyBattleEnemy, msg, enemiesHere, deck.cards.length, enterArea, onClose, stopWalk]);

  // エンカウント演出（約1.6秒）→既存バトルへ。
  useEffect(() => {
    if (!encounter) return;
    const t = window.setTimeout(() => {
      setStoryBattleEnemy({ enemy: encounter, nonce: Date.now() });
      setEncounter(null);
    }, 1600);
    return () => window.clearTimeout(t);
  }, [encounter]);

  function onStoryBattleEnd(won: boolean) {
    const foe = storyBattleEnemy?.enemy;
    setStoryBattleEnemy(null);
    if (!foe) return;
    if (won) {
      persist({ ...save, defeated: [...save.defeated, foe.id] });
      setMsg(`${foe.name}を倒した！　カードに戻っていく……。`);
    } else {
      enterArea("forest");
      setMsg("全滅してしまった……。アリーナ王国の森の入口まで戻された。デッキを強くして再挑戦しよう。");
    }
  }

  function tapTile(x: number, y: number) {
    if (encounter || storyBattleEnemy) return;
    if (msg) { setMsg(null); return; }
    const ch = area.rows[y][x];
    const enemyBlocked = new Set(enemiesHere.map((e) => `${e.x},${e.y}`));
    const foe = enemiesHere.find((e) => e.x === x && e.y === y);
    if (foe) {
      const path = findPath(area, pos, [x, y], new Set([...enemyBlocked].filter((k) => k !== `${x},${y}`)));
      if (path) pathRef.current = path;
      return;
    }
    if (BLOCKED.has(ch)) {
      const text = area.signs[`${x},${y}`] ??
        (ch === "T" || ch === "Y" ? "大きな木だ。葉っぱがざわざわ揺れている。" :
         ch === "W" ? "水が流れている。冷たそうだ。" :
         ch === "R" || ch === "M" ? "大きな岩だ。びくともしない。" :
         ch === "H" || ch === "O" ? "家だ。中からは人の気配がする。" : "何かある。");
      const adj: [number, number][] = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]];
      if (adj.some(([ax, ay]) => ax === pos[0] && ay === pos[1])) { setMsg(text); return; }
      for (const a of adj) {
        const path = findPath(area, pos, a, enemyBlocked);
        if (path) { pathRef.current = path; pendingMsgRef.current = text; return; }
      }
      setMsg(text);
      return;
    }
    const path = findPath(area, pos, [x, y], enemyBlocked);
    if (path) pathRef.current = path;
  }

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
    </section>
  );

  if (phase === "intro") {
    const line = yesIdx >= 0 ? YES_LINES[Math.min(yesIdx, YES_LINES.length - 1)]
      : asking ? { speaker: "チュリア", text: noCount === 0 ? "助けてくれる？" : NO_LINES[(noCount - 1) % NO_LINES.length] }
      : INTRO[Math.min(introIdx, INTRO.length - 1)];
    const advance = () => {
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
          <span className="font-dot mt-1 block min-h-[3.2em] text-[17px] font-bold leading-relaxed text-[#4a3200]">{line.text}</span>
          {asking && yesIdx < 0 ? (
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

  const VW = 11, VH = 13;
  const W = area.rows[0].length, H = area.rows.length;
  const camX = Math.max(0, Math.min(W - VW, pos[0] - Math.floor(VW / 2)));
  const camY = Math.max(0, Math.min(H - VH, pos[1] - Math.floor(VH / 2)));
  const miniColor = (ch: string) =>
    ch === "T" || ch === "Y" ? "#2e6b34" : ch === "W" || ch === "I" ? "#3a7bd5" :
    ch === "M" || ch === "R" ? "#8a7a5c" : ch === "s" ? "#eef4ff" :
    ch === "H" || ch === "O" ? "#c98a4a" : ch === "P" ? "#b8a888" :
    ch === "D" ? "#c9a86a" : ch === "F" ? "#e88bb0" : "#7fb069";

  return shell(area.name, (
    <>
      <div className="relative min-h-0 flex-1 overflow-hidden bg-black"
        style={encounter ? { animation: "nda-enc-shake .55s linear 2" } : undefined}>
        <div className="grid h-full w-full" style={{ gridTemplateColumns: `repeat(${VW}, 1fr)`, gridTemplateRows: `repeat(${VH}, 1fr)` }}>
          {Array.from({ length: VH }, (_, vy) =>
            Array.from({ length: VW }, (_, vx) => {
              const x = camX + vx, y = camY + vy;
              const ch = area.rows[y]?.[x] ?? "T";
              const foe = enemiesHere.find((e) => e.x === x && e.y === y);
              const isPlayer = pos[0] === x && pos[1] === y;
              const isChuria = churiaPos[0] === x && churiaPos[1] === y && !isPlayer;
              return (
                <button key={`${x}-${y}`} type="button" aria-label={`${x},${y}`}
                  onClick={() => tapTile(x, y)}
                  className="relative h-full w-full"
                  style={{ ...sheetStyle(storyTiles, 4, 4, TILE[ch] ?? 0), backgroundSize: "400% 400%" }}>
                  {(() => {
                    // Pixel Grove (CC0) オブジェクトをタイル上に重ねる
                    const obj = ch === "T" ? 0 : ch === "Y" ? 1 : ch === "R" ? 2
                      : ch === "N" ? 3 : ch === "C" ? 4 : ch === "H" ? 5
                      : ch === "M" ? 6
                      : ch === "." && (x * 31 + y * 17) % 7 === 0 ? 7
                      : ch === "." && (x * 13 + y * 29) % 11 === 0 ? 8
                      : -1;
                    return obj >= 0 ? (
                      <span className="pointer-events-none absolute inset-[2%]"
                        style={{ ...sheetStyle(storyObjects, 4, 3, obj), filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.35))" }} />
                    ) : null;
                  })()}
                  {foe && <span className="absolute inset-[6%]" style={sheetStyle(storySprites, 4, 2, foe.sprite)} />}
                  {isChuria && <span className="absolute inset-[10%]" style={sheetStyle(storySprites, 4, 2, facingUp ? 3 : 2)} />}
                  {isPlayer && <span className="absolute inset-[4%]" style={sheetStyle(storySprites, 4, 2, facingUp ? 1 : 0)} />}
                </button>
              );
            }),
          )}
        </div>
        {msg && !encounter && !storyBattleEnemy && (
          <button type="button" onClick={() => setMsg(null)} className="absolute inset-x-2 bottom-2 rounded-xl border-2 border-[#a87b14] px-4 py-3 text-left" style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0)" }}>
            <span className="font-dot block text-[15px] font-bold leading-relaxed text-[#4a3200]">{msg}</span>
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
              style={{ ...sheetStyle(storySprites, 4, 2, encounter.sprite), animation: "nda-enc-zoom 1.1s cubic-bezier(.2,1.6,.4,1) both", filter: "drop-shadow(0 0 22px rgba(220,120,255,0.95))" }} />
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
      <div className="grid shrink-0 grid-cols-[1.15fr_1fr] gap-2 px-2 py-2" style={{ background: "#241806", borderTop: "3px solid #a87b14" }}>
        <div className="rounded-lg border-2 border-[#a87b14] p-1.5" style={{ background: "linear-gradient(180deg,#f3ddae,#e3c88f)" }}>
          <div className="grid w-full" style={{ gridTemplateColumns: `repeat(${W}, 1fr)` }} aria-label="ミニマップ">
            {area.rows.map((row, y) => [...row].map((ch, x) => (
              <span key={`${x}-${y}`} className="aspect-square w-full"
                style={{
                  background: pos[0] === x && pos[1] === y ? "#ffe600"
                    : enemiesHere.some((e) => e.x === x && e.y === y) ? "#e84a4a"
                    : area.exitTile[0] === x && area.exitTile[1] === y ? "#3ecf5a"
                    : miniColor(ch),
                  boxShadow: pos[0] === x && pos[1] === y ? "0 0 0 1.5px #4a3200" : undefined,
                }} />
            )))}
          </div>
          <p className="font-dot mt-1 text-center text-[11px] font-black text-[#5a3d00]">
            {areaId === "forest" ? "南の入口で王国へ／東の出口から先へ" :
             areaId === "rugaria" ? "ルーガリア王国。対決は次の冒険で" : "緑のマスが出口"}
          </p>
        </div>
        <div className="rounded-lg border-2 border-[#8a6a24] px-2.5 py-1.5" style={{ background: "linear-gradient(180deg,#2c2110,#171006)" }}>
          <p className="font-dot text-[12px] font-black text-[#ffe9a8]">ついてくる仲間・デッキ</p>
          <p className="font-dot mt-0.5 truncate text-[13px] font-bold text-white">チュリア</p>
          <p className="font-dot mt-1 text-[10px] font-bold text-[#a88d5a]">素材: Pixel Grove (CC0)</p>
          {deck.cards.length ? deck.cards.map((c) => (
            <p key={c.id} className="font-dot truncate text-[13px] font-bold text-[#d9ecff]">{c.name}　HP{c.hp}</p>
          )) : <p className="font-dot text-[13px] font-bold text-[#ffb4b4]">デッキ未セット</p>}
        </div>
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
              storyBattle={{
                nonce: storyBattleEnemy.nonce,
                enemyName: storyBattleEnemy.enemy.name,
                enemyHp: storyBattleEnemy.enemy.hp,
                enemyAtk: storyBattleEnemy.enemy.atk,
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
