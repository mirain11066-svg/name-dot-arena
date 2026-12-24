// nda-story-v2: ストーリー一新。導入会話（はい/いいえ無限ループ）
// →森マップ探索（タップ十字移動・調べる・敵バトル）→ワールド
// マップ→ニディア草原→グロリア山→ガリ雪原→ルーガリア山地→
// ルーガリア王国。下部ナビ「ストーリー」から開き、上部UI以外を
// 隠す。入口に戻ると通常画面へ。進行はlocalStorageに保存。
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import churiaGuide from "./assets/churia-guide-v3.webp";
import storyTiles from "./assets/story-tiles.webp";
import storySprites from "./assets/story-sprites.webp";
import { api } from "./api";
import { defenseOf, type Card } from "./game";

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
      E("s1", 7, 4, 6, "邪霊雪だるま", 1250, 56),
      E("s2", 12, 9, 6, "邪霊雪だるま", 1300, 58),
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
      E("r1", 6, 6, 6, "邪霊雪だるま", 1450, 64),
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

type FighterState = { name: string; hp: number; maxHp: number; atk: number; def: number; skills: { name: string; power: number }[] };
function toFighter(c: Card): FighterState {
  return {
    name: c.name, hp: c.hp, maxHp: c.hp, atk: c.atk, def: defenseOf(c),
    skills: [
      { name: c.skill1Name || "こうげき", power: c.skill1Power || 120 },
      { name: c.skill2Name || "つよいこうげき", power: c.skill2Power || 180 },
    ],
  };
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
  const [battle, setBattle] = useState<{ enemy: EnemyDef; enemyHp: number; party: FighterState[]; log: string } | null>(null);
  const pathRef = useRef<[number, number][]>([]);
  const pendingMsgRef = useRef<string | null>(null);

  const decksQuery = useQuery({ queryKey: ["decks"], queryFn: () => api.listDecks({}) });
  const party = useMemo<FighterState[]>(() => {
    const byId = new Map(cards.map((c) => [c.id, c]));
    const deck = (decksQuery.data?.decks ?? []).find((d) => d.cardIds.length > 0);
    const fromDeck = (deck?.cardIds ?? []).map((id) => byId.get(id)).filter((c): c is Card => !!c && c.classId !== "item").slice(0, 3);
    const chosen = fromDeck.length ? fromDeck : cards.filter((c) => c.classId !== "item").sort((a, b) => b.hp - a.hp).slice(0, 3);
    if (chosen.length) return chosen.map(toFighter);
    return [{ name: "チュリア", hp: 900, maxHp: 900, atk: 38, def: 30, skills: [{ name: "ひかりのページ", power: 200 }, { name: "黄緑の魔法", power: 260 }] }];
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
      if (!path.length || battle || msg) return;
      const next = path[0];
      pathRef.current = path.slice(1);
      setPos((p) => { setChuriaPos(p); setFacingUp(next[1] < p[1]); return next; });
      const foe = enemiesHere.find((e) => e.x === next[0] && e.y === next[1]);
      if (foe) {
        stopWalk();
        setBattle({ enemy: foe, enemyHp: foe.hp, party: party.map((f) => ({ ...f })), log: `${foe.name}が飛び出してきた！` });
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
  }, [area, areaId, battle, msg, enemiesHere, party, enterArea, onClose, stopWalk]);

  function tapTile(x: number, y: number) {
    if (battle) return;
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

  function battleAttack(fi: number, si: number) {
    if (!battle) return;
    const f = battle.party[fi];
    if (!f || f.hp <= 0) return;
    const skill = f.skills[si];
    const dmg = Math.max(10, Math.round(skill.power * (f.atk / 42) * (0.9 + Math.random() * 0.2)));
    const enemyHp = battle.enemyHp - dmg;
    if (enemyHp <= 0) {
      persist({ ...save, defeated: [...save.defeated, battle.enemy.id] });
      setBattle(null);
      setMsg(`${battle.enemy.name}を倒した！　カードに戻っていく……。`);
      return;
    }
    const alive = battle.party.map((p, i) => ({ p, i })).filter(({ p }) => p.hp > 0);
    const target = alive[Math.floor(Math.random() * alive.length)];
    const edmg = Math.max(5, Math.round(battle.enemy.atk * 4.2 * (60 / (30 + target.p.def)) * (0.9 + Math.random() * 0.2)));
    const party2 = battle.party.map((p, i) => i === target.i ? { ...p, hp: Math.max(0, p.hp - edmg) } : p);
    if (party2.every((p) => p.hp <= 0)) {
      setBattle(null);
      enterArea("forest");
      setMsg("全滅してしまった……。アリーナ王国の森の入口まで戻された。デッキを強くして再挑戦しよう。");
      return;
    }
    setBattle({ ...battle, enemyHp, party: party2, log: `${f.name}の${skill.name}！ ${dmg}ダメージ。${battle.enemy.name}の反撃で${target.p.name}に${edmg}ダメージ。` });
  }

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
    return (
      <section aria-label="ストーリー" className="relative mx-auto flex w-full max-w-3xl flex-col px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 lg:max-w-5xl" style={{ minHeight: "calc(100dvh - 76px)" }}>
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-dot text-[20px] font-black text-[#4a3200]">ストーリー</h2>
          <button type="button" onClick={onClose} className="font-dot min-h-[44px] rounded-full border-2 border-[#a87b14] bg-[#fffaf0] px-5 text-[15px] font-black text-[#5a3d00]">閉じる</button>
        </div>
        <p className="font-dot mt-1 text-[13px] font-bold text-[#7a5a1e]">第一章　邪霊化したガチャ</p>
        <div className="relative mt-3 flex flex-1 flex-col items-center justify-end overflow-hidden rounded-[26px] border-[3px] border-[#a87b14]" style={{ background: "linear-gradient(180deg,#2c4a7c 0%,#7fb069 70%,#4e7a3a 100%)" }}>
          <img src={churiaGuide} alt="" aria-hidden="true" draggable={false} className="pointer-events-none relative mb-[-8px] w-[min(42vw,210px)]" style={{ filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.5))" }} />
          <div className="relative w-full px-4 pb-4 pt-3 sm:px-6" style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)", borderTop: "3px solid #a87b14" }}>
            <span className="font-dot block text-[15px] font-black text-[#8a5a00]">{line.speaker}</span>
            <span className="font-dot mt-1 block min-h-[3.2em] text-[17px] font-bold leading-relaxed text-[#4a3200] sm:text-[19px]">{line.text}</span>
            {asking && yesIdx < 0 ? (
              <div className="mt-2 flex gap-3">
                <button type="button" onClick={() => { setAsking(false); setYesIdx(0); }} className="font-dot min-h-[48px] flex-1 rounded-full border-2 border-[#4e7a3a] bg-[#b7e39a] text-[17px] font-black text-[#23400f]">はい</button>
                <button type="button" onClick={() => setNoCount(noCount + 1)} className="font-dot min-h-[48px] flex-1 rounded-full border-2 border-[#a87b14] bg-[#fffaf0] text-[17px] font-black text-[#5a3d00]">いいえ</button>
              </div>
            ) : (
              <button type="button" onClick={advance} className="font-dot mt-2 block w-full text-right text-[14px] font-black text-[#8a6a24]">タップで進む ▼</button>
            )}
          </div>
        </div>
      </section>
    );
  }

  const VW = 11, VH = 9;
  const W = area.rows[0].length, H = area.rows.length;
  const camX = Math.max(0, Math.min(W - VW, pos[0] - Math.floor(VW / 2)));
  const camY = Math.max(0, Math.min(H - VH, pos[1] - Math.floor(VH / 2)));
  return (
    <section aria-label="ストーリー" className="relative mx-auto flex w-full max-w-3xl flex-col px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 lg:max-w-5xl" style={{ minHeight: "calc(100dvh - 76px)" }}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-dot text-[18px] font-black text-[#4a3200]">{area.name}</h2>
        <button type="button" onClick={() => { stopWalk(); onClose(); }} className="font-dot min-h-[44px] rounded-full border-2 border-[#a87b14] bg-[#fffaf0] px-5 text-[15px] font-black text-[#5a3d00]">閉じる</button>
      </div>
      <p className="font-dot mt-1 text-[12px] font-bold text-[#7a5a1e]">タップした場所へ移動／ものをタップで調べる／敵と当たるとバトル（セット済みデッキ）</p>
      <div className="relative mt-2 overflow-hidden rounded-[18px] border-[3px] border-[#4a3200] bg-black shadow-[0_6px_0_#2a1c00]">
        <div className="grid" style={{ gridTemplateColumns: `repeat(${VW}, 1fr)` }}>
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
                  className="relative aspect-square w-full"
                  style={sheetStyle(storyTiles, 4, 4, TILE[ch] ?? 0)}>
                  {foe && <span className="absolute inset-[6%]" style={sheetStyle(storySprites, 4, 2, foe.sprite)} />}
                  {isChuria && <span className="absolute inset-[10%]" style={sheetStyle(storySprites, 4, 2, facingUp ? 3 : 2)} />}
                  {isPlayer && <span className="absolute inset-[4%]" style={sheetStyle(storySprites, 4, 2, facingUp ? 1 : 0)} />}
                </button>
              );
            }),
          )}
        </div>
        {msg && !battle && (
          <button type="button" onClick={() => setMsg(null)} className="absolute inset-x-2 bottom-2 rounded-xl border-2 border-[#a87b14] px-4 py-3 text-left" style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0)" }}>
            <span className="font-dot block text-[15px] font-bold leading-relaxed text-[#4a3200]">{msg}</span>
            <span className="font-dot block text-right text-[12px] font-black text-[#8a6a24]">タップで閉じる ▼</span>
          </button>
        )}
        {battle && (
          <div className="absolute inset-0 flex flex-col justify-end p-2" style={{ background: "linear-gradient(180deg,rgba(20,10,40,0.55),rgba(20,10,40,0.88))" }}>
            <div className="flex items-end justify-center pb-2">
              <span className="block h-28 w-28 sm:h-36 sm:w-36" style={sheetStyle(storySprites, 4, 2, battle.enemy.sprite)} />
            </div>
            <div className="rounded-xl border-2 border-[#a87b14] px-3 py-2" style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0)" }}>
              <p className="font-dot text-[15px] font-black text-[#4a3200]">{battle.enemy.name}　HP {Math.max(0, battle.enemyHp)} / {battle.enemy.hp}</p>
              <div className="mt-1 h-3 overflow-hidden rounded-full border border-[#4a3200] bg-[#3a2a10]">
                <div className="h-full bg-[#e84a4a]" style={{ width: `${Math.max(0, (battle.enemyHp / battle.enemy.hp) * 100)}%` }} />
              </div>
              <p className="font-dot mt-1 min-h-[2.6em] text-[13px] font-bold leading-snug text-[#5a3d00]">{battle.log}</p>
              <div className="mt-1 grid grid-cols-1 gap-1.5">
                {battle.party.map((f, fi) => (
                  <div key={fi} className="flex items-center gap-1.5">
                    <span className="font-dot w-28 shrink-0 truncate text-[12px] font-black text-[#4a3200]">{f.name} {f.hp}/{f.maxHp}</span>
                    {f.skills.map((s, si) => (
                      <button key={si} type="button" disabled={f.hp <= 0} onClick={() => battleAttack(fi, si)}
                        className="font-dot min-h-[40px] flex-1 rounded-full border-2 border-[#a87b14] bg-[#ffe9a8] px-2 text-[13px] font-black text-[#5a3d00] disabled:opacity-40">
                        {s.name} {s.power}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => { setBattle(null); setMsg("逃げ出した！"); }}
                className="font-dot mt-1.5 min-h-[40px] w-full rounded-full border-2 border-[#8a6a24] bg-[#fffaf0] text-[13px] font-black text-[#5a3d00]">逃げる</button>
            </div>
          </div>
        )}
      </div>
      <p className="font-dot mt-2 text-center text-[12px] font-bold text-[#7a5a1e]">
        {areaId === "forest" ? "南の入口に戻ると王国（通常画面）へ。東の出口からワールドマップへ。" :
         areaId === "rugaria" ? "ルーガリア王国に着いた。邪霊化ガチャとの対決は次の冒険で。" :
         "東の出口へ進もう。西に戻ると前のエリアへ。"}
      </p>
    </section>
  );
}
