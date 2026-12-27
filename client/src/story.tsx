// nda-story-adv-v1 (2026-12-28): マップ歩行方式を完全削除し、
// パズドラ／ソシャゲ式のADV会話＋ウェーブ突破ストーリーへ置換。
// 第1話は起きるところ→こもれびの広場→謎の森→アリーナ王国→
// ガチャ・デッキ・バトルチュートリアル実操作（tutorial.tsx）まで
// 一貫し、第2話から第10話（邪霊化ガチャの間）まで話選択・
// ADV・ウェーブ戦（既存BattleViewそのまま）・クリア報酬・再開。
// 旧マップ進行（nda-story-v2）は話クリア数へ移行する。
// nda-story-dopa-v2 (2026-12-28): 画像生成を駆使して綿密化＋ドパ演出。
// 各話専用背景（広場・森・森の奥の祠・草原・グロリア山・吹雪の
// ガリ雪原・ルーガリア山地・氷の王都・城内・邪霊化ガチャの間・
// 王国門）、チュリア／カイル／メリア表情差分12種、バースト／
// 紙吹雪／ボスオーラ／月桂冠／会話窓枠／解放鍵の生成素材、
// ウェーブ開始・最終ウェーブ・ウェーブクリア・宝箱報酬カウント
// アップ・次話解放のドパ演出。素材は圧縮WebPで話選択は遅延読み
// 込み、プリロードは次話周辺のみ（重さ対策）。
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import storySprites from "./assets/story-sprites.webp";
import bgPlaza from "./assets/story-bg-plaza.webp"; // nda-story-adv-v1 新規生成
import bgForest from "./assets/story-bg-forest.webp"; // nda-story-adv-v1 新規生成
import bgGachaRoom from "./assets/story-bg-gacha-room.webp"; // nda-story-adv-v1 新規生成
import bgKingdom from "./assets/story-bg-kingdom-gate-v2.webp"; // nda-story-dopa-v2 王国門・城下町
import bgForestDeep from "./assets/story-bg-forest-deep-v2.webp"; // 森の奥・祠・紫霧
import bgGrassland from "./assets/story-bg-grassland-v2.webp"; // ニディア草原・荷馬車
import bgGloria from "./assets/story-bg-gloria-v2.webp"; // グロリア山・岩山
import bgGari from "./assets/story-bg-gari-v2.webp"; // ガリ雪原・吹雪
import bgRugariaMt from "./assets/story-bg-rugaria-mt-v2.webp"; // ルーガリア山地・凍湖
import bgIceCapital from "./assets/story-bg-ice-capital-v2.webp"; // 氷の王都・凍噴水
import bgCastle from "./assets/story-bg-castle-v2.webp"; // ルーガリア城内・氷柱回廊
// 表情差分（生成・透過済み）
import faceChuriaHappy from "./assets/story-face-churia-happy.webp";
import faceChuriaWorry from "./assets/story-face-churia-worry.webp";
import faceChuriaShock from "./assets/story-face-churia-shock.webp";
import faceChuriaSly from "./assets/story-face-churia-sly.webp";
import faceKyleSerious from "./assets/story-face-kyle-serious.webp";
import faceKyleShock from "./assets/story-face-kyle-shock.webp";
import faceKyleSmile from "./assets/story-face-kyle-smile.webp";
import faceKyleShout from "./assets/story-face-kyle-shout.webp";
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
import chestGold from "./assets/chest-gold.webp";
import cpCoin from "./assets/ui-cp-coin.webp";
import gachaTicket from "./assets/ui-gacha-ticket.webp";
import chestOpenSe from "./assets/chest-open-se.mp3";
import cardGetCoinSe from "./assets/card-get-coin.mp3";
import { audioCtx, playCoinFanfare, playFileSe, playTypeBlip, seBus, unlockAudio } from "./audio";
import { avatarById } from "./avatars";
import { api } from "./api";
import type { Card } from "./game";
import { pickStoryEnemyKind, preloadStorySheets, storySheetUrl, type StoryEnemyKind } from "./story-enemies";
import { loadTutorialState } from "./tutorial";

const BattleView = lazy(() => import("./battle").then((m) => ({ default: m.BattleView })));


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

// 表情差分：台詞の山場で切り替える（チュリアの黒幕伏線は
// 「匂い」「ふふ」等の含みのある行だけ、さりげなく細い目に）
function faceFor(who: string, text: string, scene: string): string | null {
  if (who === "チュリア" || (who === "???" && scene !== "kyle-in")) {
    if (/何か来る|囲まれた|マ、マスター|来るわ|来たわ|正念場|一歩も引けない|最後の力/.test(text)) return faceChuriaShock;
    if (/匂い|ふふ|さあね|ずーっと前|知ってた|瞳|笑って|久しぶりねぇ/.test(text)) return faceChuriaSly;
    if (/気をつけ|大丈夫|平気|霧|限界|弱ま|心配|覚悟|止められなかったら|濃くな/.test(text)) return faceChuriaWorry;
    return faceChuriaHappy;
  }
  if (who === "カイル" || (who === "???" && scene === "kyle-in")) {
    if (scene === "kyle-in" || /危ない|下がって|任せろ|城門はもうすぐ/.test(text)) return faceKyleShout;
    if (/チュリア……？|お前がついてる/.test(text)) return faceKyleShock;
    if (/ありがとう|礼はいらない|また会う|強くなっていろ|間に合った|ふう/.test(text)) return faceKyleSmile;
    return faceKyleSerious;
  }
  if (who === "メリア") {
    if (/大変/.test(text)) return faceMeriaShock;
    if (/気をつけて|無事だよ|でも/.test(text)) return faceMeriaWorry;
    if (/えー|もうお別れ|また会おう|はじめまして/.test(text)) return faceMeriaJoy;
    return faceMeriaHappy;
  }
  return null;
}

// 報酬カウントアップ（ドパ表示。動きを減らす設定では即時表示）
function CountUp({ to, delayMs = 0 }: { to: number; delayMs?: number }) {
  const [v, setV] = useState(0);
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
  return <>{v.toLocaleString()}</>;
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
  const url = kind.sheet ? storySheetUrl(kind.sheet) : null;
  const base = sheetStyle(url ?? storySprites, url ? kind.idx : 4);
  return kind.hue ? { ...base, filter: `hue-rotate(${kind.hue}deg)` } : base;
}

// ---- 話データ ----
type Line = { who: string; text: string; scene?: string };
const L = (who: string, text: string, scene?: string): Line => ({ who, text, scene });
type Episode = {
  n: number; title: string; place: string; area: string; bg: string;
  lv: number; waves: number; cp: number; tickets: number;
  summary: string;
  pre: (p: string) => Line[]; mid: ((p: string) => Line[])[]; post: (p: string) => Line[];
};
const EPISODES: Episode[] = [
  {
    n: 1, title: "目覚めの広場", place: "こもれびの広場〜アリーナ王国", area: "forest", bg: bgPlaza,
    lv: 1, waves: 1, cp: 0, tickets: 0,
    summary: "名前以外を忘れた主人公と、カードの妖精チュリアの出会い。",
    pre: () => [], mid: [], post: () => [],
  },
  {
    n: 2, title: "森を進む", place: "謎の森", area: "forest", bg: bgForest,
    lv: 1, waves: 3, cp: 700, tickets: 10,
    summary: "ルーガリアへ向けて、まずは謎の森を抜ける。",
    pre: (p) => [
      L("", "アリーナ王国を出て、謎の森へ。木々の間を、朝の光が細く差し込んでいる。"),
      L("チュリア", "さあマスター、ルーガリアへの旅の始まりよ。まずはこの森を抜けましょ♡"),
      L(p, "カイルに助けられた時も思ったけど、森の中は静かすぎるな……"),
      L("チュリア", "あら、気づいた？　鳥の声がしないの。カードから飛び出した子たちが、森を荒らしてるせいね"),
      L("", "ガサッ。茂みが揺れ、紫色の霧をまとった影が道をふさいだ。"),
      L("チュリア", "来たわね。マスター、デッキの子たちを信じて。あの子たちをカードに戻してあげて！"),
    ],
    mid: [
      (p) => [
        L("チュリア", "やったわね。でも、奥からまだ気配がするわ"),
        L(p, "森の奥に行くほど、霧が濃くなってる気がする"),
        L("チュリア", "邪霊化の影響が強い場所ほど、暴れる子も増えるの。気を引き締めていきましょ"),
      ],
      (p) => [
        L(p, "はあ、はあ……。数が多いな"),
        L("チュリア", "大丈夫、マスターのカードはまだ元気よ。あと少しで森の出口が見えてくるはず"),
        L("", "木々の向こうに、明るい空がのぞいた。だが、出口の手前で大きな影が立ちはだかる。"),
      ],
    ],
    post: (p) => [
      L("", "最後のモンスターが光の粒になって、カードへ戻っていった。森に鳥の声が戻る。"),
      L(p, "……戻った。ちゃんとカードに戻るんだな"),
      L("チュリア", "ええ。暴れてる子たちも、本当はカードの中で眠りたいだけなのよ"),
      L("チュリア", "……ふふ。マスターのカード、いい匂いがするわ。強くなってる証拠ね"),
      L(p, "匂いで分かるのか……。よし、この調子で森を抜けよう"),
    ],
  },
  {
    n: 3, title: "森の奥の邪気", place: "謎の森・奥地", area: "forest", bg: bgForestDeep,
    lv: 3, waves: 3, cp: 900, tickets: 12,
    summary: "森の奥で見つけた、邪霊化の痕跡。",
    pre: (p) => [
      L("", "森の奥地。倒木と苔に覆われた古い祠の前に、紫色の霧が渦巻いている。"),
      L(p, "なんだ、この霧……。触れたらまずそうだ"),
      L("チュリア", "邪霊化の痕跡ね。ここで何かが起きたのよ。……ほら、足元を見て"),
      L("", "地面に、破れたカードの欠片が散らばっていた。絵柄は、もう読み取れない。"),
      L("チュリア", "カードが壊れると、中の子は帰る場所を失うの。だから暴れてしまうのね"),
      L(p, "ひどいな……。誰がこんなことを"),
      L("チュリア", "分からない。でも、ルーガリアに近づくほど痕跡は増えるはずよ。……来るわ、マスター！"),
    ],
    mid: [
      (p) => [
        L("チュリア", "霧が濃くなってきたわね。マスター、カードの子たちの様子は？"),
        L(p, "大丈夫、まだ戦える。……チュリアは平気なのか？"),
        L("チュリア", "アタシは妖精だからね。……でも、この匂い、どこかで嗅いだ気がするのよねぇ"),
      ],
      (p) => [
        L("", "祠の奥から、地響きのような唸り声が聞こえた。"),
        L(p, "デカいのが来る……！"),
        L("チュリア", "森の主クラスね。マスター、ここが正念場よ！"),
      ],
    ],
    post: (p) => [
      L("", "霧が晴れ、祠に夕日の光が差し込んだ。"),
      L(p, "終わった……。祠も、少しは落ち着いたみたいだ"),
      L("チュリア", "ええ。……ねえマスター、この祠、何を祀ってたのかしらね"),
      L(p, "石像みたいなのが彫ってある。広場の石像と、似てる気がする"),
      L("チュリア", "……ふふ。気のせいよ、きっと。さあ、草原へ急ぎましょ♡"),
    ],
  },
  {
    n: 4, title: "ニディア草原", place: "ニディア草原", area: "nidia", bg: bgGrassland,
    lv: 5, waves: 3, cp: 1100, tickets: 14,
    summary: "風の草原で、旅の商人たちを襲う影と戦う。",
    pre: (p) => [
      L("", "森を抜けると、見渡す限りの草原が広がっていた。風が草の海を波立たせる。"),
      L(p, "うわ、広い……！　気持ちいいな"),
      L("チュリア", "ニディア草原よ。ルーガリアへの街道が通ってるの。……あら、あそこ"),
      L("", "街道の先で、荷馬車が止まっていた。周囲を、カードから飛び出したモンスターが取り囲んでいる。"),
      L(p, "人が襲われてる！　行くぞ、チュリア！"),
      L("チュリア", "ええ、マスター！　あの子たちをカードに戻してあげて！"),
    ],
    mid: [
      (p) => [
        L("", "商人たちは荷馬車の陰で震えている。まだ影が近づいてくる。"),
        L("チュリア", "マスター、右からも来てるわ！"),
        L(p, "任せろ。ここは通さない！"),
      ],
      (p) => [
        L(p, "あと少しだ。みんな、もう少しだけ隠れてて！"),
        L("チュリア", "草原の風が強いわね。遠距離のわざが有利かも"),
        L("", "最後の群れが、街道をふさぐように立ちはだかった。"),
      ],
    ],
    post: (p) => [
      L("", "モンスターたちはカードに戻り、商人たちは深々と頭を下げた。"),
      L(p, "よかった、誰も怪我してないみたいだ"),
      L("チュリア", "商人さんたちが言ってたわ。ルーガリアの方から来るモンスターが、日に日に増えてるって"),
      L(p, "やっぱり、原因はルーガリアか。急がないとな"),
      L("チュリア", "ええ。次はグロリア山よ。足元に気をつけてね、マスター♡"),
    ],
  },
  {
    n: 5, title: "グロリア山", place: "グロリア山", area: "gloria", bg: bgGloria,
    lv: 9, waves: 3, cp: 1400, tickets: 16,
    summary: "岩山の山道で、落石とモンスターの群れを突破する。",
    pre: (p) => [
      L("", "グロリア山。切り立った岩肌の山道を、冷たい風が吹き抜ける。"),
      L(p, "うう、寒くなってきた。ルーガリアは氷山の国だっけ"),
      L("チュリア", "そうよ。山を越えれば雪原が待ってるわ。……あら、落石の跡"),
      L("", "山道が大きな岩でふさがれている。岩の陰から、唸り声が聞こえた。"),
      L("チュリア", "モンスターが巣を作ってるみたいね。マスター、突破しましょ！"),
      L(p, "ああ。カードのみんな、頼んだぞ！"),
    ],
    mid: [
      (p) => [
        L(p, "岩場は足場が悪いな……"),
        L("チュリア", "ぼうぎょの高い子を前に出すと安定するわよ"),
        L("", "山の上から、さらに影が駆け下りてきた。"),
      ],
      (p) => [
        L("チュリア", "頂上が見えてきたわ。あと一息よ、マスター"),
        L(p, "よし、このまま押し切る！"),
        L("", "頂上の岩陰で、巨大な影がゆっくりと起き上がった。"),
      ],
    ],
    post: (p) => [
      L("", "頂上から、白い雪原と、その向こうの氷の山々が見渡せた。"),
      L(p, "あれがルーガリアか……。遠いな"),
      L("チュリア", "でも、確実に近づいてるわ。マスターのカードも、見違えるほど強くなったしね"),
      L(p, "チュリアのおかげだよ。……さあ、下りよう。雪原が待ってる"),
      L("チュリア", "ふふ、素直ね。滑らないように気をつけて♡"),
    ],
  },
  {
    n: 6, title: "ガリ雪原", place: "ガリ雪原", area: "gari", bg: bgGari,
    lv: 13, waves: 3, cp: 1700, tickets: 18,
    summary: "吹雪の雪原を越えて、ルーガリアへ近づく。",
    pre: (p) => [
      L("", "ガリ雪原。一面の銀世界を、吹雪が白く塗りつぶしていく。"),
      L(p, "さ、寒い……！　チュリアは平気なのか？"),
      L("チュリア", "アタシは妖精だからねぇ。マスターは大丈夫？　ほら、くっついてあげる♡"),
      L(p, "い、いや、それは……。……ん？　吹雪の中に何かいる"),
      L("", "白い闇の中に、紫色の瞳が次々と光った。"),
      L("チュリア", "雪原の子たちまで邪霊化してるわね。マスター、気をつけて！"),
    ],
    mid: [
      (p) => [
        L(p, "吹雪で視界が悪い……！"),
        L("チュリア", "カードの子たちは匂いで敵を感じてるわ。信じてあげて"),
        L("", "雪煙を割って、新たな影が躍り出た。"),
      ],
      (p) => [
        L("チュリア", "吹雪が弱まってきたわ。ルーガリアの山が見える"),
        L(p, "あと少しだ。ここを突破しよう！"),
        L("", "雪原の主が、吹雪をまとって立ちはだかった。"),
      ],
    ],
    post: (p) => [
      L("", "吹雪が止み、澄んだ空にルーガリアの氷山が輝いた。"),
      L(p, "やっと見えた。あそこが目的地か"),
      L("チュリア", "ええ。でもマスター、ここからが本番よ。邪気の匂いが、ずっと濃くなってる"),
      L(p, "覚悟はできてる。行こう、チュリア"),
      L("チュリア", "……ふふ。頼もしくなったわね、マスター♡"),
    ],
  },
  {
    n: 7, title: "ルーガリア山地", place: "ルーガリア山地", area: "rugaria-mt", bg: bgRugariaMt,
    lv: 17, waves: 3, cp: 2000, tickets: 20,
    summary: "氷の山地を越え、ルーガリア王国へ。",
    pre: (p) => [
      L("", "ルーガリア山地。氷の崖と凍った滝が、夕日にきらめいている。"),
      L(p, "すごい景色だ……。でも、空気が張りつめてる"),
      L("チュリア", "邪霊化したガチャの影響が、ここまで届いてるのね"),
      L("", "凍った湖の向こうで、モンスターの群れがこちらを見ていた。"),
      L("チュリア", "マスター、あの子たち、もうカードに戻りたがってる顔をしてるわ"),
      L(p, "ああ。終わらせてあげよう"),
    ],
    mid: [
      (p) => [
        L(p, "氷の上は滑るな……。カードのみんなも気をつけて"),
        L("チュリア", "アイス属性の子が活躍しそうね"),
        L("", "氷の割れる音とともに、新たな影が現れた。"),
      ],
      (p) => [
        L("チュリア", "山を越えれば、ルーガリア王国よ"),
        L(p, "カイルも言ってたな。ガチャそのものが邪霊化したって"),
        L("", "峠の頂で、巨大な影が道をふさいだ。"),
      ],
    ],
    post: (p) => [
      L("", "峠を越えると、氷山のふもとに白い街並みが広がっていた。"),
      L(p, "あれがルーガリア王国……"),
      L("チュリア", "ええ。でも、街の様子がおかしいわ。人影が、ほとんどない"),
      L(p, "急ごう。何か起きてる"),
      L("チュリア", "……マスター。何があっても、アタシはそばにいるからね"),
    ],
  },
  {
    n: 8, title: "氷の王都", place: "ルーガリア王国", area: "rugaria", bg: bgIceCapital,
    lv: 21, waves: 3, cp: 2400, tickets: 22,
    summary: "静まり返った王都で、カイルと再会する。",
    pre: (p) => [
      L("", "ルーガリア王国。美しい氷の街並みは、しかし静まり返っていた。"),
      L(p, "誰もいない……？　店も全部閉まってる"),
      L("チュリア", "みんな家に閉じこもってるのね。モンスターが街をうろついてるから"),
      L("???", "おい、そこの二人。……お前たちか、ちょうどよかった"),
      L(p, "カイル！　メリアも！"),
      L("カイル", "王都の報告を終えて、こっちへ来た。……見ての通り、騒ぎの中心はこの国だ"),
      L("メリア", "街の人たちは無事だよ。でも、お城の方が大変なの！"),
      L("カイル", "邪霊化したガチャは城の中だ。俺は街のモンスターを引き受ける。お前たちは城へ行け"),
      L("チュリア", "任せて、カイル。マスター、行きましょ！"),
    ],
    mid: [
      (p) => [
        L(p, "街のモンスターも、カードに戻してあげないと"),
        L("チュリア", "ええ。でも、城に近づくほど数が増えてるわ"),
        L("", "広場の噴水の向こうから、新たな群れが現れた。"),
      ],
      (p) => [
        L("カイル", "こっちは任せろ。城門はもうすぐだ！"),
        L(p, "ありがとう、カイル！"),
        L("", "城門の前に、衛兵のカードから飛び出したモンスターが立ちはだかった。"),
      ],
    ],
    post: (p) => [
      L("", "城門が開いた。冷たい風と一緒に、紫色の霧が流れ出してくる。"),
      L(p, "この霧……。ガチャの間から漏れてるのか"),
      L("チュリア", "ええ。間違いないわ。邪霊化したガチャは、この奥よ"),
      L("メリア", "気をつけてね、二人とも！"),
      L(p, "行こう、チュリア。終わらせよう"),
    ],
  },
  {
    n: 9, title: "ルーガリア城内", place: "ルーガリア城内", area: "castle", bg: bgCastle,
    lv: 25, waves: 3, cp: 2800, tickets: 25,
    summary: "霧に包まれた城内を進み、ガチャの間を目指す。",
    pre: (p) => [
      L("", "ルーガリア城内。氷の柱が並ぶ回廊を、紫色の霧が漂っている。"),
      L(p, "城の中まで霧が……。誰もいないのか"),
      L("チュリア", "城の人たちは避難したみたいね。残ってるのは、カードから飛び出した子たちだけ"),
      L("", "回廊の奥で、鎧の擦れる音がした。"),
      L("チュリア", "来るわよ、マスター。ここからは一歩も引けないわ"),
      L(p, "ああ。デッキのみんな、頼んだぞ！"),
    ],
    mid: [
      (p) => [
        L(p, "霧が濃い……。ガチャの間に近づいてる証拠だな"),
        L("チュリア", "……ねえマスター。もし、ガチャを止められなかったら、どうする？"),
        L(p, "止めるまでやる。それだけだ"),
        L("チュリア", "……ふふ。そうね。マスターらしいわ"),
      ],
      (p) => [
        L("", "大広間の扉の前で、霧が渦を巻いた。"),
        L("チュリア", "この奥が、邪霊化したガチャの間よ"),
        L(p, "最後の門番か。突破しよう！"),
      ],
    ],
    post: (p) => [
      L("", "大広間の扉が、重い音を立てて開いた。"),
      L(p, "……見えた。あれが、邪霊化したガチャか"),
      L("チュリア", "ええ。……マスター、覚悟はいい？"),
      L(p, "ああ。みんなのカードを取り戻す"),
      L("チュリア", "……うん。アタシも、最後までそばにいるわ"),
    ],
  },
  {
    n: 10, title: "邪霊化ガチャ", place: "邪霊化ガチャの間", area: "gacha-room", bg: bgGachaRoom,
    lv: 29, waves: 4, cp: 4000, tickets: 30,
    summary: "邪霊化したガチャとの対決。騒ぎの元を止める。",
    pre: (p) => [
      L("", "邪霊化ガチャの間。巨大なガチャマシンが紫のオーラをまとい、カードが渦を巻いて浮かんでいる。"),
      L(p, "これが……騒ぎの元凶か"),
      L("チュリア", "ガチャそのものが邪霊化して、カードからモンスターを吐き出し続けてるの"),
      L("", "ガチャマシンが震え、紫の霧の中からモンスターが次々と生まれ落ちた。"),
      L("チュリア", "マスター、あの子たちをカードに戻して。ガチャの力を弱めるのよ！"),
      L(p, "分かった。みんな、行くぞ！"),
    ],
    mid: [
      (p) => [
        L(p, "倒しても、また生まれてくる……！"),
        L("チュリア", "大丈夫、ガチャのオーラが少し弱まってるわ。このまま押し切って！"),
        L("", "ガチャマシンが唸り、新たな群れを吐き出した。"),
      ],
      (p) => [
        L("チュリア", "あと少しよ、マスター！"),
        L(p, "カードのみんなも限界が近い……。でも、ここで止める！"),
        L("", "紫の渦が大きくなり、巨大な影が形を成した。"),
      ],
      (p) => [
        L("", "ガチャマシンのオーラが、ひび割れるように揺らいだ。"),
        L("チュリア", "今よ、マスター！　最後の力を振り絞って！"),
        L(p, "ああ！　これで終わりだ！"),
      ],
    ],
    post: (p) => [
      L("", "最後のモンスターがカードに戻ると、ガチャマシンの紫のオーラが静かに消えていった。"),
      L(p, "……止まった。騒ぎは、終わったのか"),
      L("チュリア", "ええ。ガチャは元の姿に戻ったわ。カードの子たちも、眠りについたみたい"),
      L("", "窓から朝の光が差し込み、氷の城がきらめいた。街に、人々の声が戻ってくる。"),
      L(p, "チュリア、ありがとう。……ところで、結局なんでガチャが邪霊化したんだろう"),
      L("チュリア", "……さあね。でも、世界のどこかで、また同じことが起きるかもしれないわ"),
      L("チュリア", "その時は、また一緒に行きましょ、マスター。アタシはずっと、あなたのそばにいるから♡"),
      L(p, "ああ。よろしくな、チュリア"),
      L("", "ルーガリアの騒ぎは収まった。しかし、チュリアの瞳の奥で、何かが静かに笑っていた――。"),
    ],
  },
];

// ---- セーブ（旧マップ進行から移行） ----
type Save = {
  introDone?: boolean; openingDone?: boolean; opening?: string;
  cleared?: number; resume?: { ep: number; wave: number } | null;
  hp?: Record<string, { hp: number; maxHp: number }>; deckId?: number;
  areaId?: string; unlocked?: number; rewardClaimed?: number[];
  [k: string]: unknown;
};
const SAVE_KEY = "nda-story-v2";
// 旧マップで到達していたエリア → クリア済み話数（後退させない）
const AREA_CLEARED: Record<string, number> = {
  plaza: 0, forest: 1, world: 1, nidia: 3, gloria: 4, gari: 5,
  "rugaria-mt": 6, rugaria: 7, castle: 8, "gacha-room": 9,
  "ice-cave": 10, port: 10, volcano: 10, sky: 10,
};
function loadSave(): Save {
  try {
    const v = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (v && typeof v === "object") return v as Save;
  } catch { /* ignore */ }
  return {};
}
function clearedOf(s: Save): number {
  let c = typeof s.cleared === "number" ? s.cleared : 0;
  if (s.openingDone || s.introDone) c = Math.max(c, 1);
  if (s.areaId && AREA_CLEARED[s.areaId] != null) c = Math.max(c, AREA_CLEARED[s.areaId]!);
  try { if (loadTutorialState().welcomed) c = Math.max(c, 1); } catch { /* ignore */ }
  return Math.min(10, c);
}

// ---- 第1話オープニング原稿 ----
const darkLines = (): Line[] => [
  L("", "……。", "dark"),
  L("", "まぶたの裏が、重い。指先に触れるのは、冷たい石の感触だった。", "dark"),
  L("", "ここは……どこだ。さっきまで、確かに別の場所にいたはずなのに。", "dark"),
  L("", "頭の中が真っ白で、思い出そうとするほど、霧みたいに遠ざかっていく。", "dark"),
  L("", "それでも、不思議と怖くはなかった。風の匂いと、鳥の声がする。", "dark"),
  L("", "……まずは、起き上がろう。自分の名前くらいは、思い出せるはずだ。", "dark"),
];
const afterProfileLines = (p: string): Line[] => [
  L(p, `そうだ。自分は${p}。それだけは、はっきり思い出せる`),
  L(p, "けど、ここがどこで、どうしてここにいるのか。名前以外、何も思い出せない"),
  L(p, "目を開けると、木漏れ日の広場だった。空は青くて、風は穏やかだ"),
  L(p, "少なくとも、危ない場所じゃなさそうだ。広場の真ん中の石像が気になる。近づいて調べてみよう"),
];
const statueLines = (p: string): Line[] => [
  L(p, "よくできた石像だ。誰をかたどったものだろう", "statue"),
  L(p, "……ん？　今、石像の後ろで何か動かなかったか", "statue"),
  L("???", "あんらまあ。あんた、イイ匂いするわね", "hide"),
  L(p, "だ、誰だ！？　石像が喋ったのか！？", "hide"),
  L("???", "ふふ、ビックリさせちゃったかしら。ほら、こっちよ、マスター", "pop"),
  L("チュリア", "アタシの名前はチュリア。カードの妖精よ", "pop"),
  L(p, "カードの……妖精？　石像の後ろに隠れてたのか"),
  L("チュリア", "隠れてたんじゃないわ。あんたの匂いを辿って、ここで待ってたの"),
  L("チュリア", "ネームドマスターには1人1匹、カードの妖精がつくのがこの世の常識よ"),
  L("チュリア", "ご主人となるマスターには特別な匂いがあるらしくてね。その匂いに誘われて来たら、アナタがいたってワ・ケ"),
  L("チュリア", "……ふふ、アタシはずーっと前からアナタのことを知ってた気がするのよねぇ"),
  L(p, "待ってくれ。ここはどこなんだ。自分はどうしてここにいる？"),
  L("チュリア", "ここは王都の外れ、こもれびの広場よ。広場の先の道が、謎の森へ続いてるの"),
  L("チュリア", "森を抜けた先がアリーナ王国。名前を入れてカードを作って戦う、ネームドガチャのある国よ"),
  L("チュリア", "この世界では、名前を書いたチケットをガチャに入れると、その名前のカードが生まれるの"),
  L("チュリア", "生まれたカードはモンスターとして戦ってくれる。同じ名前なら、必ず同じ子が生まれるのよ"),
  L("チュリア", "ところが近頃、各地でカードからモンスターが飛び出して暴れ回る騒ぎが起きてるの"),
  L("チュリア", "原因はまだ分かってない。でも、アナタみたいなマスターの力があれば、きっと止められる"),
  L("チュリア", "だからアタシはアナタに来てほしいの。ガチャを引いて、カードを集めて、一緒にこの世界の混乱を止めて"),
  L(p, "いきなり言われても……。でも、放っておくわけにもいかないか"),
  L("チュリア", "ふふ、いい返事ね、マスター。まずは王国へ案内するわ。ガチャは王都の広場にあるの"),
  L("チュリア", "まあそういうワケで、これからよろしくね、マスター"),
  L(p, "分かった。まずは王国へ行って、そのガチャを見せてくれ"),
  L("チュリア", "いいわね、マスター。森の道を進んでみましょ。アタシもついていくわ"),
];
const movieLines = (p: string): Line[] => [
  L("", "……ガサッ。茂みが大きく揺れた。", "rustle"),
  L("チュリア", "マ、マスター……！　何か来る……！", "rustle"),
  L("", "カードから飛び出したモンスターが、こちらへ襲いかかってきた！", "ambush"),
  L("チュリア", "マスター、まだカードを持ってないから戦えないわ……！", "pinch"),
  L(p, "くっ……！　囲まれた……！", "pinch"),
  L("???", "危ない、下がってろ！", "kyle-in"),
  L("", "駆け込んだ男の一閃に、モンスターたちは森の奥へ逃げていった。", "talk"),
  L("カイル", "ふう……間に合った。俺はカイル、ネームドソルジャーだ。王国に用があって向かっているところだ。", "talk"),
  L("メリア", "あたしはメリア、カイルのカードの妖精だよ！　はじめまして！", "meria"),
  L("チュリア", "あら、カイルにメリアじゃない。……久しぶりねぇ♡", "talk"),
  L("カイル", "チュリア……？　お前がついてるってことは、こいつが新しいマスターか。……今はいい、王国まで案内する。ついて来い。", "escort"),
  L(p, "カイルは、どうしてアリーナ王国へ向かっているんだ？", "escort"),
  L("カイル", "俺はネームドソルジャーとして、各地でカードからモンスターが飛び出す騒ぎを調べている。王都へ戻って、集めた情報を報告するのが目的だ。", "escort"),
  L("メリア", "カイルのお仕事は、暴れたモンスターを元のカードに戻すことだよ。あたしも一緒に各地を回ってるの！", "escort"),
  L("カイル", "森の道はこっちだ。足元に気をつけろ。", "escort"),
  L("カイル", "この謎の森を抜けた先がアリーナ王国だ。王都の広場にはネームドガチャがあって、名前を入れてカードを作って戦える。", "escort"),
  L("チュリア", "マスターの最初のカードも、そのガチャから生まれるのよ。楽しみにしててね♡", "escort"),
  L("カイル", "アリーナ王国は、マスターとカードの妖精が集まる国だ。ガチャで集めたカードでデッキを組み、アリーナで戦うのが王都の日常だ。", "escort"),
  L("メリア", "あたしが先を見てくるね！　こっち、こっち！", "escort"),
  L(p, "王国でも、カードからモンスターが飛び出す騒ぎは起きているのか？", "escort"),
  L("カイル", "ああ。だから急いでいる。王都のネームドガチャだけは正常だと聞くが、無事かどうか自分の目で確かめたい。", "escort"),
  L("チュリア", "マスター、もう少しよ。ついていきましょ♡", "escort"),
  L("カイル", "門をくぐれば城下町だ。店も、カードで戦うアリーナもある。まずはチュリアについて、王都のガチャへ行け。", "escort"),
  L("カイル", "見えたぞ。あれがアリーナ王国だ。", "arrive"),
  L("", "カイルに案内され、森を抜けてアリーナ王国の門へたどり着いた。", "arrive"),
  L("カイル", "ここまで来れば大丈夫だ。俺は先に行く。ここで別れよう", "farewell"),
  L("メリア", "えー、もうお別れ？　チュリア、また会おうね！", "farewell"),
  L("チュリア", "ええ、メリア。またどこかでね。カイル、助けてくれてありがとう", "farewell"),
  L(p, "カイル、案内してくれてありがとう。助かったよ", "farewell"),
  L("カイル", "礼はいらない。……だが、気をつけろ。カードからモンスターが飛び出す騒ぎは、王国でも起きているらしい", "farewell"),
  L("カイル", "また会うこともあるだろう。その時は、もっと強くなっていろよ", "farewell"),
  L("", "門をくぐると、カイルとメリアは王国の人混みへ消えていった。", "farewell"),
];

// ---- ADV部品 ----
function TypeText({ text, forceFull, onDone }: { text: string; forceFull: boolean; onDone: (d: boolean) => void }) {
  const [shown, setShown] = useState(0);
  const done = shown >= text.length;
  useEffect(() => { onDone(done); }, [done]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (forceFull) setShown(text.length); }, [forceFull, text]);
  useEffect(() => {
    setShown(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(text.length); return; }
    let n = 0;
    const id = window.setInterval(() => {
      n = Math.min(text.length, n + 1);
      setShown(n);
      const ch = text[n - 1];
      if (ch && ch !== " " && ch !== "　") { try { playTypeBlip(); } catch { /* ignore */ } }
      if (n >= text.length) window.clearInterval(id);
    }, 26);
    return () => window.clearInterval(id);
  }, [text]);
  return <>{text.slice(0, shown)}{!done && <span aria-hidden="true">▌</span>}</>;
}

const ADV_CSS = `
@keyframes ndaAdvIn { from { opacity:0; transform:translateY(14px);} to { opacity:1; transform:none;} }
@keyframes ndaAdvPop { 0% { opacity:0; transform:translateY(46%) scale(.7);} 60% { opacity:1; transform:translateY(-4%) scale(1.04);} 100% { opacity:1; transform:none;} }
@keyframes ndaAdvFloat { 0%,100% { transform:translateY(0);} 50% { transform:translateY(-8px);} }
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
@media (prefers-reduced-motion: reduce) { * { animation-duration:.01s !important; animation-iteration-count:1 !important; } }
.nda-adv-btn { font-family:inherit; cursor:pointer; }
.nda-adv-btn:active { transform:translateY(2px); }
`;

type Cast = { who: string; img: string; side: "left" | "right"; small?: boolean; pop?: boolean };
export function StoryView({ onClose, cards, onBattleActiveChange, avatarId, playerName, openingEligible, onRequestProfile, onOpeningComplete }: {
  onClose: () => void; cards: Card[]; onBattleActiveChange?: (active: boolean) => void;
  avatarId?: string | null; playerName?: string | null; openingEligible?: boolean;
  onRequestProfile?: () => void; onOpeningComplete?: () => void;
}) {
  const playerAvatar = avatarById(avatarId);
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
      for (const src of [dopaBurst, dopaConfetti, dopaBossAura, dopaLaurel, dopaFrame, dopaUnlock, chestGold, cpCoin, gachaTicket, faceChuriaHappy, faceChuriaWorry, faceChuriaShock, faceChuriaSly, faceKyleSerious, faceKyleShout, faceMeriaHappy]) {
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
    return { cards: chosen, cardIds: chosen.map((c) => c.id), itemIds, deckName: saved?.name ?? null };
  }, [cards, decksQuery.data, save.deckId]);

  // ---- ADVランナー ----
  const [adv, setAdv] = useState<{ lines: Line[]; idx: number; bg: string; cast: Cast[]; dark?: boolean; skippable?: boolean } | null>(null);
  const advDoneRef = useRef<(() => void) | null>(null);
  const [lineDone, setLineDone] = useState(false);
  const [forceFull, setForceFull] = useState(false);
  const startAdv = useCallback((lines: Line[], bg: string, cast: Cast[], onDone: () => void, opts?: { dark?: boolean; skippable?: boolean }) => {
    advDoneRef.current = onDone;
    setForceFull(false); setLineDone(false);
    setAdv({ lines, idx: 0, bg, cast, dark: opts?.dark, skippable: opts?.skippable });
  }, []);
  const advanceAdv = useCallback(() => {
    if (!adv) return;
    if (!lineDone) { setForceFull(true); return; }
    setForceFull(false);
    if (adv.idx + 1 < adv.lines.length) { setAdv({ ...adv, idx: adv.idx + 1 }); return; }
    const done = advDoneRef.current; advDoneRef.current = null;
    setAdv(null);
    done?.();
  }, [adv, lineDone]);
  const skipAdv = useCallback(() => {
    const done = advDoneRef.current; advDoneRef.current = null;
    setAdv(null); done?.();
  }, []);

  const castFor = useCallback((lines: Line[]): Cast[] => {
    const speakers = new Set(lines.map((l) => l.who));
    const cast: Cast[] = [];
    if (playerAvatar?.src) cast.push({ who: pName, img: playerAvatar.src, side: "left" });
    if (speakers.has("カイル")) cast.push({ who: "カイル", img: faceKyleSerious, side: "left" });
    cast.push({ who: "チュリア", img: faceChuriaHappy, side: "right" });
    if (speakers.has("メリア")) cast.push({ who: "メリア", img: faceMeriaHappy, side: "right", small: true });
    return cast;
  }, [playerAvatar?.src, pName]);

  // ---- 第1話オープニング ----
  const [opStage, setOpStage] = useState<string | null>(null);
  const opStartedRef = useRef(false);
  const finishOpening = useCallback(() => {
    persist({ opening: "done", openingDone: true, introDone: true, cleared: Math.max(clearedOf(saveRef.current), 0) });
    try { window.localStorage.setItem("nda-home-arrival-v1", "1"); } catch { /* ignore */ }
    setOpStage(null);
    onOpeningComplete?.();
  }, [persist, onOpeningComplete]);
  const runMovie = useCallback(() => {
    persist({ opening: "movie" }); setOpStage("movie");
    const lines = movieLines(pName);
    startAdv(lines, bgForest, castFor(lines), finishOpening);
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

  // ---- 話プレイ ----
  type Play = { ep: Episode; wave: number };
  const [play, setPlay] = useState<Play | null>(null);
  const [screen, setScreen] = useState<"select" | "title" | "wave" | "waveclear" | "battle" | "defeat" | "clear">("select");
  const [clearFirst, setClearFirst] = useState(false);
  const afterWaveClearRef = useRef<(() => void) | null>(null);
  const [battleNonce, setBattleNonce] = useState(0);
  const [attemptSeed] = useState(() => Math.floor(Math.random() * 100000));
  const waveStartHpRef = useRef<Record<string, { hp: number; maxHp: number }>>({});
  const [rewardMsg, setRewardMsg] = useState<string | null>(null);
  const [fled, setFled] = useState(false);

  const enemyFor = useCallback((ep: Episode, wave: number) => {
    const kind = pickStoryEnemyKind(ep.area, attemptSeed + ep.n * 1009 + wave * 131);
    const lv = ep.lv + (wave - 1) * 2;
    return {
      kind, lv,
      hp: Math.round((600 + lv * 45) * kind.hp),
      atk: Math.round((24 + lv * 2.1) * kind.atk),
      minions: [pickStoryEnemyKind(ep.area, attemptSeed + ep.n * 733 + wave * 197 + 41).id,
                pickStoryEnemyKind(ep.area, attemptSeed + ep.n * 389 + wave * 271 + 83).id],
    };
  }, [attemptSeed]);

  const startWave = useCallback((ep: Episode, wave: number) => {
    waveStartHpRef.current = { ...(saveRef.current.hp ?? {}) };
    persist({ resume: { ep: ep.n, wave } });
    setPlay({ ep, wave });
    setScreen("wave");
    if (wave >= ep.waves) { playBossSe(); playEncounterSe(); } else playEncounterSe();
    try { navigator.vibrate?.(wave >= ep.waves ? [90, 50, 90, 50, 180] : [50, 40, 100]); } catch { /* ignore */ }
  }, [persist]);

  const startEpisode = useCallback((ep: Episode, fromWave = 1) => {
    if (deck.cards.length === 0) return;
    setRewardMsg(null); setFled(false);
    if (fromWave > 1) { startWave(ep, fromWave); return; }
    persist({ hp: {}, resume: { ep: ep.n, wave: 1 } });
    setPlay({ ep, wave: 1 });
    setScreen("title");
  }, [deck.cards.length, persist, startWave]);

  const afterTitle = useCallback(() => {
    if (!play) return;
    const { ep } = play;
    const lines = ep.pre(pName);
    setScreen("select");
    startAdv(lines, ep.bg, castFor(lines), () => startWave(ep, 1), { skippable: true });
  }, [play, pName, castFor, startAdv, startWave]);

  const onBattleEnd = useCallback((won: boolean, info?: { fled?: boolean; partyHp?: { id: number; hp: number; maxHp: number }[] }) => {
    onBattleActiveChange?.(false);
    if (!play) { setScreen("select"); return; }
    const { ep, wave } = play;
    const hp: Record<string, { hp: number; maxHp: number }> = { ...(saveRef.current.hp ?? {}) };
    for (const q of info?.partyHp ?? []) hp[String(q.id)] = { hp: q.hp, maxHp: q.maxHp };
    if (!won) {
      // 敗北・逃走: ウェーブ開始時のHPに戻して再挑戦できる（詰まらない救済）
      persist({ hp: waveStartHpRef.current, resume: { ep: ep.n, wave } });
      setFled(!!info?.fled);
      setScreen("defeat");
      return;
    }
    persist({ hp });
    if (wave < ep.waves) {
      const lines = (ep.mid[wave - 1] ?? (() => []))(pName);
      // ウェーブクリアのドパ閃光を挟んでから中会話／次ウェーブへ
      afterWaveClearRef.current = () => {
        setScreen("select");
        if (lines.length) startAdv(lines, ep.bg, castFor(lines), () => startWave(ep, wave + 1), { skippable: true });
        else startWave(ep, wave + 1);
      };
      setPlay({ ep, wave });
      setScreen("waveclear");
      playCoinFanfare();
      try { navigator.vibrate?.([40, 30, 80]); } catch { /* ignore */ }
      return;
    }
    // 最終ウェーブ突破 → 後会話 → クリア
    const lines = ep.post(pName);
    setScreen("select");
    const finish = async () => {
      const firstClear = clearedOf(saveRef.current) < ep.n;
      persist({ cleared: Math.max(clearedOf(saveRef.current), ep.n), resume: null, hp: {} });
      setClearFirst(firstClear);
      setPlay({ ep, wave });
      setScreen("clear");
      playClearSe();
      if (firstClear && ep.n >= 2) {
        window.setTimeout(() => { try { playFileSe(chestOpenSe, 0.95); } catch { /* ignore */ } }, 350);
        window.setTimeout(() => { try { playFileSe(cardGetCoinSe, 0.9); } catch { /* ignore */ } playCoinFanfare(); }, 1050);
        try { navigator.vibrate?.([60, 40, 60, 40, 160]); } catch { /* ignore */ }
      }
      if (firstClear && ep.n >= 2) {
        try {
          const res = await (api as unknown as { claimStoryReward: (a: { episode: number }) => Promise<{ rewardLabel: string }> }).claimStoryReward({ episode: ep.n });
          persist({ rewardClaimed: Array.from(new Set([...(saveRef.current.rewardClaimed ?? []), ep.n])) });
          setRewardMsg(res.rewardLabel);
          void queryClient.invalidateQueries();
        } catch {
          // サーバー未反映等で失敗しても、話選択から後で受け取れる
          setRewardMsg(`初回クリア報酬 ${ep.cp.toLocaleString()}CP・チケット${ep.tickets}枚は話選択から受け取れるよ`);
        }
      } else if (ep.n >= 2) {
        setRewardMsg("クリア済みの話です（報酬は初回のみ）");
      }
    };
    if (lines.length) startAdv(lines, ep.bg, castFor(lines), () => { void finish(); }, { skippable: true });
    else void finish();
  }, [play, pName, castFor, startAdv, startWave, persist, onBattleActiveChange, queryClient]);

  // ウェーブ導入は自動でバトルへ（タップでも進む）
  useEffect(() => {
    if (screen !== "wave") return;
    const isFinal = !!play && play.wave >= play.ep.waves;
    const t = window.setTimeout(() => { setBattleNonce(Date.now()); setScreen("battle"); onBattleActiveChange?.(true); }, isFinal ? 2700 : 2000);
    return () => window.clearTimeout(t);
  }, [screen, play?.wave, play?.ep.n]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (screen !== "waveclear") return;
    const go = () => { const f = afterWaveClearRef.current; afterWaveClearRef.current = null; f?.(); };
    const t = window.setTimeout(go, 1500);
    return () => window.clearTimeout(t);
  }, [screen, play?.wave, play?.ep.n]); // eslint-disable-line react-hooks/exhaustive-deps

  const inOpening = openingActive && opStage !== null;
  const currentEnemy = play ? enemyFor(play.ep, play.wave) : null;

  const renderAdv = () => {
    if (!adv) return null;
    const line = adv.lines[Math.min(adv.idx, adv.lines.length - 1)]!;
    const scene = line.scene ?? "";
    const isDark = adv.dark || scene === "dark";
    const bg = scene === "arrive" || scene === "farewell" ? bgKingdom : adv.bg;
    const showCast = !isDark && scene !== "statue" && scene !== "hide";
    const ambush = scene === "ambush" || scene === "pinch" || scene === "rustle";
    return (
      <div key={`adv-${adv.idx}-${scene}`} className="font-dot fixed inset-0 z-40 overflow-hidden"
        style={{ background: "#1a1206", animation: scene === "ambush" || scene === "kyle-in" ? "ndaAdvShake .45s ease both" : undefined }}
        onClick={advanceAdv} role="button" aria-label="会話を進める">
        {!isDark && bg && (
          <div key={bg} aria-hidden="true" className="absolute inset-0"
            style={{ backgroundImage: `url(${bg})`, backgroundSize: "cover", backgroundPosition: "50% 30%", animation: "ndaAdvFade .6s ease both" }} />
        )}
        {isDark && <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 45%, #241a0c 0%, #000 72%)" }} />}
        {scene === "pinch" && <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ animation: "ndaAdvPinch .55s linear infinite" }} />}
        <div className="relative mx-auto flex h-full w-full max-w-[680px] flex-col" style={{ height: "100dvh" }}>
          {/* 立ち絵・敵の舞台 */}
          <div className="relative min-h-0 flex-1">
            {ambush && (
              <img src={dopaBossAura} alt="" draggable={false} aria-hidden="true"
                className="pointer-events-none absolute select-none"
                style={{ width: "min(560px,96vw)", aspectRatio: "1", left: "50%", bottom: "4%", marginLeft: "min(-280px,-48vw)", opacity: 0.8, animation: "ndaAdvSpin 16s linear infinite" }} />
            )}
            {ambush && [0, 1, 2].map((i) => {
              const kind = pickStoryEnemyKind("forest", 5000 + i * 331);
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
            {showCast && adv.cast.map((c, i) => {
              const speaking = line.who === c.who
                || (c.who === "チュリア" && line.who === "???" && scene !== "kyle-in")
                || (c.who === "カイル" && line.who === "???" && scene === "kyle-in");
              const face = speaking ? (faceFor(line.who, line.text, scene) ?? c.img) : c.img;
              const appeared = c.who !== "カイル" || !["rustle", "ambush", "pinch"].includes(scene);
              const meriaAppeared = c.who !== "メリア" || !["rustle", "ambush", "pinch", "kyle-in", "talk"].includes(scene) || line.who === "メリア";
              if (!appeared || !meriaAppeared) return null;
              const sameSide = adv.cast.filter((x) => x.side === c.side);
              const sideIdx = sameSide.indexOf(c);
              return (
                <img key={`${c.who}-${i}`} src={face} alt="" draggable={false} aria-hidden="true" decoding="async"
                  className="absolute select-none"
                  style={{
                    bottom: c.small ? "30%" : "-2%",
                    [c.side]: c.small ? "6%" : sideIdx === 0 ? "-4%" : "16%",
                    height: c.small ? "26%" : speaking ? "86%" : "80%",
                    maxWidth: c.small ? "30%" : "58%",
                    objectFit: "contain", objectPosition: "bottom",
                    filter: speaking ? "drop-shadow(0 8px 18px rgba(0,0,0,.5))" : "brightness(.62) saturate(.8) drop-shadow(0 8px 18px rgba(0,0,0,.5))",
                    transition: "filter .25s ease, height .25s ease",
                    animation: c.small ? "ndaAdvFloat 2.2s ease-in-out infinite" : scene === "pop" && c.who === "チュリア" ? "ndaAdvPop .55s cubic-bezier(.2,1.6,.4,1) both" : "ndaAdvIn .4s ease both",
                    zIndex: speaking ? 3 : 2,
                  }} />
              );
            })}
            {adv.skippable && (
              <button type="button" aria-label="会話をスキップ"
                className="nda-adv-btn absolute right-3 top-3 z-10 rounded-full px-4 py-2 text-[14px] font-black"
                style={{ background: "rgba(43,28,8,.72)", color: "#ffe9a8", border: "2px solid rgba(255,217,120,.75)" }}
                onClick={(e) => { e.stopPropagation(); skipAdv(); }}>
                スキップ
              </button>
            )}
          </div>
          {/* 会話窓（羊皮紙＋金・名前帯） */}
          <div className="relative z-10 px-3 pb-4" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
            {line.who && (
              <div key={line.who} className="relative z-10 ml-4 inline-block rounded-t-2xl px-5 py-1.5 text-[17px] font-black"
                style={{ animation: "ndaAdvNamePop .35s cubic-bezier(.2,1.6,.4,1) both", background: "linear-gradient(180deg,#8a5a1e,#6b4210)", color: "#fff3cf", border: "2.5px solid #d9a83c", borderBottom: "none", textShadow: "0 2px 0 rgba(0,0,0,.4)" }}>
                {line.who}
              </div>
            )}
            <div className="relative rounded-3xl px-7 pb-7 pt-5"
              style={{
                background: isDark ? "rgba(10,8,4,.88)" : "linear-gradient(180deg,#fff8e2,#f7e7bd)",
                border: "3px solid #c9962e",
                boxShadow: "0 12px 32px rgba(0,0,0,.5), inset 0 0 0 2px rgba(255,255,255,.55)",
                minHeight: 118,
              }}>
              {!isDark && (
                <img src={dopaFrame} alt="" draggable={false} aria-hidden="true" decoding="async"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none"
                  style={{ objectFit: "fill", opacity: 0.95 }} />
              )}
              <p className="relative text-[19px] font-bold leading-[1.65]"
                style={{ color: isDark ? "#f3e5c0" : "#4a3200" }}>
                <TypeText key={`${adv.idx}-${line.text}`} text={line.text} forceFull={forceFull} onDone={setLineDone} />
              </p>
              {lineDone && (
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
      <div className="font-dot fixed inset-0 z-40 overflow-hidden" style={{ background: "#1a1206" }}>
        <style>{ADV_CSS}</style>
        <div aria-hidden="true" className="absolute inset-0"
          style={{
            backgroundImage: `url(${statue ? bgPlaza : bgForest})`, backgroundSize: "cover",
            backgroundPosition: "50% 30%", animation: statue ? "ndaAdvFade .6s ease both" : "ndaAdvScroll 7s ease-in-out infinite alternate",
          }} />
        {!statue && (
          <img src={faceChuriaHappy} alt="" draggable={false} aria-hidden="true" decoding="async"
            className="absolute select-none"
            style={{ right: "-2%", bottom: "16%", height: "52%", maxWidth: "52%", objectFit: "contain", objectPosition: "bottom", filter: "drop-shadow(0 8px 18px rgba(0,0,0,.5))", animation: "ndaAdvBob 1.8s ease-in-out infinite" }} />
        )}
        <div className="relative mx-auto flex h-full w-full max-w-[680px] flex-col justify-end px-4"
          style={{ height: "100dvh", paddingBottom: "max(1.4rem, env(safe-area-inset-bottom))" }}>
          <p className="mb-3 text-center text-[17px] font-black"
            style={{ color: "#fff8e2", textShadow: "0 2px 0 rgba(58,38,0,.9), 0 0 18px rgba(0,0,0,.6)" }}>
            {statue ? "広場の真ん中に、石像がある" : "チュリアと一緒に、森の道を進もう"}
          </p>
          {bigButton(statue ? "石像を調べる" : "森へ進む", () => { if (statue) runStatue(); else runMovie(); })}
        </div>
      </div>
    );
  }
  if (adv) return (<><style>{ADV_CSS}</style>{renderAdv()}</>);
  if (inOpening) {
    // プロフィール作成待ち（キャンセルされても詰まらないよう再表示ボタン）
    return (
      <div className="font-dot fixed inset-0 z-40 overflow-hidden" style={{ background: "#1a1206" }}>
        <style>{ADV_CSS}</style>
        <div aria-hidden="true" className="absolute inset-0"
          style={{ backgroundImage: `url(${bgPlaza})`, backgroundSize: "cover", backgroundPosition: "50% 30%" }} />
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
        <Suspense fallback={<div className="font-dot p-10 text-center text-[17px] font-black" style={{ color: "#ffe9a8" }}>バトル準備中…</div>}>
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
              startHp: Object.fromEntries(Object.entries(save.hp ?? {}).map(([k, v]) => [Number(k), v])),
              areaId: play.ep.area,
              deckCardIds: deck.cardIds,
              deckItemIds: deck.itemIds,
              onEnd: onBattleEnd,
            }}
          />
        </Suspense>
      </div>
    );
  }

  // ---- 話タイトル／ウェーブ導入／敗北／クリア ----
  if (play && (screen === "title" || screen === "wave" || screen === "waveclear" || screen === "defeat" || screen === "clear")) {
    const ep = play.ep;
    return (
      <div className="font-dot fixed inset-0 z-40 overflow-hidden" style={{ background: "#1a1206" }}>
        <style>{ADV_CSS}</style>
        <div aria-hidden="true" className="absolute inset-0"
          style={{
            backgroundImage: `url(${ep.bg})`, backgroundSize: "cover", backgroundPosition: "50% 30%",
            animation: screen === "wave" ? "ndaAdvScroll 3.2s ease-out both" : "ndaAdvFade .6s ease both",
            filter: screen === "defeat" ? "grayscale(.55) brightness(.75)" : undefined,
          }} />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(26,16,2,.34), transparent 34%, transparent 58%, rgba(26,16,2,.55))" }} />
        <div className={`relative mx-auto flex h-full w-full max-w-[680px] flex-col items-center px-5 text-center ${screen === "clear" ? "justify-start overflow-y-auto py-6" : "justify-center"}`}
          style={{ height: "100dvh", paddingBottom: "max(1.2rem, env(safe-area-inset-bottom))" }}
          onClick={screen === "wave" ? () => { setBattleNonce(Date.now()); setScreen("battle"); onBattleActiveChange?.(true); }
            : screen === "waveclear" ? () => { const f = afterWaveClearRef.current; afterWaveClearRef.current = null; f?.(); } : undefined}>
          {screen === "title" && (
            <div style={{ animation: "ndaAdvIn .55s ease both" }}>
              <p className="text-[19px] font-black tracking-[.35em]" style={{ color: "#ffe9a8", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>第{ep.n}話</p>
              <h2 className="mt-2 text-[40px] font-black leading-tight" style={{ color: "#fff8e2", textShadow: "0 3px 0 rgba(58,38,0,.95), 0 0 30px rgba(255,190,60,.55)" }}>{ep.title}</h2>
              <p className="mt-2 text-[16px] font-bold" style={{ color: "#ffedb5", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>{ep.place}</p>
              <div className="relative mx-auto mt-5 w-fit px-8 py-3" style={{ animation: "ndaAdvCoinPop .55s cubic-bezier(.2,1.6,.4,1) .15s both" }}>
                <img src={dopaFrame} alt="" draggable={false} aria-hidden="true" decoding="async"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none" style={{ objectFit: "fill" }} />
                <span className="relative flex items-center gap-4 text-[15px] font-black" style={{ color: "#fff3cf", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>
                  <span className="flex items-center gap-1.5">
                    <img src={cpCoin} alt="" draggable={false} aria-hidden="true" decoding="async" className="select-none" style={{ width: 30, height: 28, objectFit: "contain" }} />
                    初回 {ep.cp.toLocaleString()}CP
                  </span>
                  <span className="flex items-center gap-1.5">
                    <img src={gachaTicket} alt="" draggable={false} aria-hidden="true" decoding="async" className="select-none" style={{ width: 44, height: 24, objectFit: "contain" }} />
                    チケット{ep.tickets}枚
                  </span>
                </span>
              </div>
              <div className="mx-auto mt-7 w-[min(340px,86vw)]">{bigButton("はじめる", afterTitle, `全${ep.waves}ウェーブ・敵Lv${ep.lv}〜`)}</div>
              <button type="button" className="nda-adv-btn mt-4 rounded-full px-5 py-2 text-[15px] font-black"
                style={{ background: "rgba(43,28,8,.72)", color: "#ffe9a8", border: "2px solid rgba(255,217,120,.75)" }}
                onClick={() => { setPlay(null); setScreen("select"); }}>話選択へ戻る</button>
            </div>
          )}
          {screen === "wave" && currentEnemy && (() => {
            const isFinal = play.wave >= ep.waves;
            return (
            <>
              {isFinal && (
                <img src={dopaBossAura} alt="" draggable={false} aria-hidden="true" decoding="async"
                  className="pointer-events-none absolute select-none"
                  style={{ width: "min(600px,110vw)", aspectRatio: "1", left: "50%", marginLeft: "min(-300px,-55vw)", top: "6%", opacity: 0.9, animation: "ndaAdvSpin 14s linear infinite" }} />
              )}
              {!isFinal && (
                <img src={dopaBurst} alt="" draggable={false} aria-hidden="true" decoding="async"
                  className="pointer-events-none absolute select-none"
                  style={{ width: "min(540px,104vw)", aspectRatio: "1", left: "50%", marginLeft: "min(-270px,-52vw)", top: "8%", opacity: 0.75, animation: "ndaAdvSpin 22s linear infinite" }} />
              )}
              <p className="relative text-[15px] font-black tracking-[.3em]" style={{ color: "#ffe9a8", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>第{ep.n}話「{ep.title}」</p>
              {isFinal && (
                <p className="relative mt-2 rounded-full px-5 py-1 text-[16px] font-black tracking-[.25em]"
                  style={{ background: "linear-gradient(180deg,#7c1d9e,#4a0e63)", color: "#ffd9ff", border: "2.5px solid #e879f9", boxShadow: "0 0 26px rgba(217,70,239,.8)", animation: "ndaAdvSlam .55s cubic-bezier(.2,1.6,.4,1) both" }}>
                  {ep.n === 10 ? "邪霊化ガチャ・最終ウェーブ" : "最終ウェーブ"}
                </p>
              )}
              <span aria-hidden="true" className="relative mt-2 block"
                style={{ width: isFinal ? "min(340px,70vw)" : "min(300px,62vw)", aspectRatio: "1", ...enemySpriteStyle(currentEnemy.kind), filter: `${currentEnemy.kind.hue ? `hue-rotate(${currentEnemy.kind.hue}deg) ` : ""}drop-shadow(0 14px 22px rgba(0,0,0,.6))`, animation: "ndaAdvPop .6s cubic-bezier(.2,1.6,.4,1) both" }} />
              <p className="relative mt-1 text-[26px] font-black" style={{ color: "#fff8e2", textShadow: "0 3px 0 rgba(58,0,60,.9), 0 0 24px rgba(220,120,255,.8)" }}>{currentEnemy.kind.name}</p>
              <p className="relative text-[15px] font-bold" style={{ color: "#ffd9ff", textShadow: "0 2px 0 rgba(58,0,60,.9)" }}>Lv{currentEnemy.lv}</p>
              <p key={`${ep.n}-${play.wave}`} className="relative mt-3 text-[46px] font-black"
                style={{ color: "#fff", textShadow: isFinal ? "0 4px 0 #6b21a8, 0 0 38px rgba(217,70,239,.95)" : "0 4px 0 #8a5a00, 0 0 34px rgba(255,190,60,.9)", animation: "ndaAdvSlam .6s cubic-bezier(.2,1.6,.4,1) .1s both" }}>
                WAVE {play.wave}/{ep.waves}
              </p>
              <span aria-hidden="true" className="relative mt-3 flex items-center gap-2">
                {Array.from({ length: ep.waves }, (_, i) => (
                  <span key={i} className="block rounded-full"
                    style={{
                      width: i + 1 === play.wave ? 18 : 12, height: i + 1 === play.wave ? 18 : 12,
                      background: i + 1 < play.wave ? "#3f9e4d" : i + 1 === play.wave ? "#f4b92f" : "rgba(255,248,226,.45)",
                      border: "2px solid rgba(58,38,0,.8)",
                      boxShadow: i + 1 === play.wave ? "0 0 16px rgba(244,185,47,.95)" : undefined,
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
              <h2 className="relative mt-1 text-[42px] font-black"
                style={{ color: "#fff", textShadow: "0 4px 0 #8a5a00, 0 0 36px rgba(255,190,60,.95)", animation: "ndaAdvSlam .55s cubic-bezier(.2,1.6,.4,1) .08s both" }}>
                WAVE {play.wave} クリア！
              </h2>
              <p className="relative mt-2 text-[16px] font-black" style={{ color: "#ffe9a8", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>
                次は WAVE {play.wave + 1}/{ep.waves}
              </p>
            </div>
          )}
          {screen === "defeat" && (
            <div className="relative" style={{ animation: "ndaAdvIn .5s ease both" }}>
              <img src={faceChuriaWorry} alt="" draggable={false} aria-hidden="true" decoding="async"
                className="mx-auto block select-none"
                style={{ width: "min(150px,36vw)", aspectRatio: "1", objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(0,0,0,.55))", animation: "ndaAdvBob 1.8s ease-in-out infinite" }} />
              <h2 className="text-[36px] font-black" style={{ color: "#fff8e2", textShadow: "0 3px 0 rgba(58,38,0,.95)" }}>{fled ? "逃げ切った……" : "負けてしまった……"}</h2>
              <p className="mt-3 text-[16px] font-bold" style={{ color: "#ffedb5", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>
                WAVE {play.wave}/{ep.waves}・HPはウェーブ開始時に戻るよ
              </p>
              <div className="mx-auto mt-7 grid w-[min(340px,86vw)] gap-3">
                {bigButton("もう一度挑む", () => startWave(ep, play.wave))}
                <button type="button" className="nda-adv-btn rounded-3xl px-6 py-3.5 text-[17px] font-black"
                  style={{ background: "rgba(255,248,226,.94)", color: "#5a3a00", border: "3px solid #c9962e" }}
                  onClick={() => { setPlay(null); setScreen("select"); }}>話選択へ戻る（続きは保存済み）</button>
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
              <p className="relative text-[17px] font-black tracking-[.35em]" style={{ color: "#ffe9a8", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>第{ep.n}話「{ep.title}」</p>
              <img src={dopaLaurel} alt="" draggable={false} aria-hidden="true" decoding="async"
                className="relative mx-auto mt-1 block select-none"
                style={{ width: "min(118px,30vw)", aspectRatio: "1", objectFit: "contain", animation: "ndaAdvCoinPop .6s cubic-bezier(.2,1.6,.4,1) both" }} />
              <h2 className="relative -mt-4 inline-block rounded-3xl px-10 py-3 text-[44px] font-black"
                style={{ color: "#b97e14", background: "linear-gradient(180deg,#fff8e2,#f7e7bd)", border: "4px solid #c9962e", boxShadow: "0 14px 34px rgba(0,0,0,.5)", animation: "ndaAdvClear .7s cubic-bezier(.2,1.6,.4,1) .1s both" }}>
                クリア！
              </h2>
              {clearFirst && ep.n >= 2 ? (
                <div className="relative mx-auto mt-4 w-[min(380px,90vw)]">
                  <img src={chestGold} alt="" draggable={false} aria-hidden="true" decoding="async"
                    className="mx-auto block select-none"
                    style={{ width: "min(122px,32vw)", objectFit: "contain", filter: "drop-shadow(0 14px 22px rgba(0,0,0,.55))", animation: "ndaAdvChest .95s cubic-bezier(.2,1.6,.4,1) .25s both" }} />
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <div className="rounded-3xl px-3 py-3" style={{ background: "rgba(43,28,8,.82)", border: "2.5px solid #f4b92f", boxShadow: "0 0 24px rgba(244,185,47,.55)", animation: "ndaAdvCoinPop .55s cubic-bezier(.2,1.6,.4,1) .95s both" }}>
                      <img src={cpCoin} alt="" draggable={false} aria-hidden="true" decoding="async" className="mx-auto block select-none" style={{ width: 54, height: 50, objectFit: "contain" }} />
                      <p className="mt-1 text-[24px] font-black leading-none" style={{ color: "#ffe27a" }}>+<CountUp to={ep.cp} delayMs={1000} /></p>
                      <p className="mt-1 text-[13px] font-black tracking-widest" style={{ color: "#ffe9a8" }}>CP</p>
                    </div>
                    <div className="rounded-3xl px-3 py-3" style={{ background: "rgba(43,28,8,.82)", border: "2.5px solid #f4b92f", boxShadow: "0 0 24px rgba(244,185,47,.55)", animation: "ndaAdvCoinPop .55s cubic-bezier(.2,1.6,.4,1) 1.1s both" }}>
                      <img src={gachaTicket} alt="" draggable={false} aria-hidden="true" decoding="async" className="mx-auto block select-none" style={{ width: 92, height: 50, objectFit: "contain" }} />
                      <p className="mt-1 text-[24px] font-black leading-none" style={{ color: "#ffe27a" }}>+<CountUp to={ep.tickets} delayMs={1150} /></p>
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
              {clearFirst && ep.n < 10 && (
                <div className="relative mx-auto mt-5 w-[min(380px,90vw)] overflow-hidden rounded-3xl text-left"
                  style={{ border: "3px solid #f4b92f", boxShadow: "0 12px 32px rgba(244,185,47,.6)", animation: "ndaAdvUnlock .65s cubic-bezier(.2,1.6,.4,1) 1.35s both" }}>
                  <img src={EPISODES[ep.n]!.bg} alt="" draggable={false} aria-hidden="true" decoding="async"
                    className="absolute inset-0 h-full w-full select-none" style={{ objectFit: "cover", objectPosition: "50% 32%" }} />
                  <span aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(26,16,2,.82), rgba(26,16,2,.35))" }} />
                  <span className="relative flex items-center gap-3 px-4 py-3">
                    <img src={dopaUnlock} alt="" draggable={false} aria-hidden="true" decoding="async" className="select-none" style={{ width: 58, height: 58, objectFit: "contain" }} />
                    <span>
                      <span className="block text-[13px] font-black tracking-[.3em]" style={{ color: "#ffe27a" }}>新しい話が解放！</span>
                      <span className="block text-[20px] font-black leading-tight" style={{ color: "#fff8e2", textShadow: "0 2px 0 rgba(58,38,0,.95)" }}>
                        第{ep.n + 1}話「{EPISODES[ep.n]!.title}」
                      </span>
                      <span className="block text-[13px] font-bold" style={{ color: "#ffedb5" }}>{EPISODES[ep.n]!.place}</span>
                    </span>
                  </span>
                </div>
              )}
              <div className="relative mx-auto mt-6 grid w-[min(340px,86vw)] gap-3">
                {ep.n < 10 && cleared >= ep.n && bigButton(`第${ep.n + 1}話へ`, () => startEpisode(EPISODES[ep.n]!))}
                <button type="button" className="nda-adv-btn rounded-3xl px-6 py-3.5 text-[17px] font-black"
                  style={{ background: "rgba(255,248,226,.94)", color: "#5a3a00", border: "3px solid #c9962e" }}
                  onClick={() => { setPlay(null); setScreen("select"); }}>話選択へ戻る</button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ---- 話選択 ----
  const resume = save.resume && save.resume.ep >= 2 && save.resume.ep <= 10 ? save.resume : null;
  const tutorialPending = save.openingDone && cleared < 1;
  return (
    <div className="font-dot fixed inset-0 z-40 overflow-y-auto" style={{ background: "linear-gradient(180deg,#fdf3d3,#f3dfae)" }}>
      <style>{ADV_CSS}</style>
      <div className="mx-auto w-full max-w-[680px] px-4 pb-10" style={{ paddingTop: "max(1rem, env(safe-area-inset-top))", paddingBottom: "max(2.5rem, env(safe-area-inset-bottom))" }}>
        <div className="flex items-center gap-3">
          <button type="button" aria-label="ホームへ戻る" onClick={onClose}
            className="nda-adv-btn rounded-full px-4 py-2 text-[15px] font-black"
            style={{ background: "#fff8e2", color: "#5a3a00", border: "2.5px solid #c9962e" }}>← 戻る</button>
          <h2 className="text-[28px] font-black" style={{ color: "#5a3a00" }}>ストーリー</h2>
          <span className="ml-auto rounded-full px-3 py-1 text-[13px] font-black" style={{ background: "#8a5a1e", color: "#fff3cf" }}>{cleared}/10話クリア</span>
        </div>
        <div aria-hidden="true" className="mt-3 flex items-center gap-1.5">
          {EPISODES.map((ep) => (
            <span key={ep.n} className="block h-3 flex-1 rounded-full"
              style={{
                background: cleared >= ep.n ? "linear-gradient(180deg,#ffe27a,#f4b92f)" : cleared + 1 === ep.n ? "#e11d48" : "rgba(138,90,30,.28)",
                border: "1.5px solid rgba(138,90,30,.65)",
                boxShadow: cleared + 1 === ep.n ? "0 0 12px rgba(225,29,72,.8)" : undefined,
              }} />
          ))}
        </div>
        {/* デッキ */}
        <div className="mt-4 rounded-3xl p-4" style={{ background: "rgba(255,248,226,.92)", border: "2.5px solid #c9962e" }}>
          <p className="text-[13px] font-black tracking-widest" style={{ color: "#8a5f10" }}>バトルデッキ</p>
          {deck.cards.length ? (
            <>
              <p className="mt-1 truncate text-[16px] font-black" style={{ color: "#4a3200" }}>
                {deck.cards.map((c) => c.name).join(" / ")}
              </p>
              {(decksQuery.data?.decks ?? []).filter((d) => d.cardIds.length > 0).length > 1 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {(decksQuery.data?.decks ?? []).filter((d) => d.cardIds.length > 0).map((d) => (
                    <button key={d.id} type="button" onClick={() => persist({ deckId: d.id })}
                      className="nda-adv-btn rounded-full px-3 py-1.5 text-[13px] font-black"
                      style={save.deckId === d.id
                        ? { background: "#f4b92f", color: "#5a3a00", border: "2px solid #a87b14" }
                        : { background: "#fff", color: "#8a5f10", border: "2px solid #d9b96a" }}>
                      {d.name}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="mt-1 text-[15px] font-bold" style={{ color: "#8a3b12" }}>デッキにカードがないよ。ガチャでカードを手に入れてね</p>
          )}
        </div>
        {resume && deck.cards.length > 0 && (
          <div className="mt-4">
            {bigButton(`続きから：第${resume.ep}話 WAVE ${resume.wave}`, () => startEpisode(EPISODES[resume.ep - 1]!, resume.wave), EPISODES[resume.ep - 1]!.title)}
          </div>
        )}
        {EPISODES.filter((ep) => ep.n >= 2 && cleared >= ep.n && !(save.rewardClaimed ?? []).includes(ep.n)).map((ep) => (
          <div key={`reward-${ep.n}`} className="mt-3">
            {bigButton(`第${ep.n}話の初回クリア報酬を受け取る`, async () => {
              try {
                const res = await (api as unknown as { claimStoryReward: (a: { episode: number }) => Promise<{ rewardLabel: string }> }).claimStoryReward({ episode: ep.n });
                persist({ rewardClaimed: Array.from(new Set([...(saveRef.current.rewardClaimed ?? []), ep.n])) });
                setRewardMsg(res.rewardLabel);
                void queryClient.invalidateQueries();
              } catch {
                // 既に受け取り済みなら二度と出さない。未反映なら次回また試せる
                setRewardMsg("まだ受け取れなかった。少し待って、もう一度押してね");
              }
            }, `${ep.cp.toLocaleString()}CP・チケット${ep.tickets}枚`)}
          </div>
        ))}
        {rewardMsg && screen === "select" && (
          <p className="mt-3 rounded-full px-4 py-2 text-center text-[14px] font-black" style={{ background: "#8a5a1e", color: "#fff3cf" }}>{rewardMsg}</p>
        )}
        <div className="mt-4 grid gap-3">
          {EPISODES.map((ep) => {
            const isClear = cleared >= ep.n;
            const unlocked = ep.n === 1 || cleared >= ep.n - 1;
            const isNext = !isClear && unlocked;
            return (
              <button key={ep.n} type="button" disabled={!unlocked || ep.n === 1 || deck.cards.length === 0}
                onClick={() => startEpisode(ep)}
                className="nda-adv-btn relative overflow-hidden rounded-3xl text-left"
                style={{
                  border: isNext ? "3.5px solid #f4b92f" : "2.5px solid #c9962e",
                  boxShadow: isNext ? "0 10px 26px rgba(244,185,47,.5)" : "0 6px 18px rgba(122,82,0,.25)",
                  animation: isNext && ep.n > 1 ? "ndaAdvGlowPulse 1.6s ease-in-out infinite" : undefined,
                  opacity: unlocked ? 1 : 0.62, cursor: unlocked && ep.n > 1 ? "pointer" : "default",
                }}>
                <img src={ep.bg} alt="" draggable={false} aria-hidden="true" loading="lazy" decoding="async"
                  className="absolute inset-0 h-full w-full select-none"
                  style={{ objectFit: "cover", objectPosition: "50% 32%", filter: unlocked ? undefined : "grayscale(.8) brightness(.8)" }} />
                {isNext && ep.n > 1 && (
                  <img src={dopaFrame} alt="" draggable={false} aria-hidden="true" loading="lazy" decoding="async"
                    className="pointer-events-none absolute inset-0 h-full w-full select-none" style={{ objectFit: "fill", opacity: 0.9 }} />
                )}
                {isClear && (
                  <img src={dopaLaurel} alt="" draggable={false} aria-hidden="true" loading="lazy" decoding="async"
                    className="pointer-events-none absolute select-none"
                    style={{ width: 74, height: 74, objectFit: "contain", right: 10, top: "50%", marginTop: -37, opacity: 0.95, animation: "ndaAdvStamp .5s cubic-bezier(.2,1.6,.4,1) both" }} />
                )}
                {isNext && ep.n > 1 && (
                  <img src={dopaUnlock} alt="" draggable={false} aria-hidden="true" loading="lazy" decoding="async"
                    className="pointer-events-none absolute select-none"
                    style={{ width: 66, height: 66, objectFit: "contain", right: 12, top: "50%", marginTop: -33, animation: "ndaAdvBob 1.4s ease-in-out infinite" }} />
                )}
                <span aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(255,248,226,.96) 0%, rgba(255,248,226,.88) 58%, rgba(255,248,226,.25) 100%)" }} />
                <span className="relative block px-5 py-4">
                  <span className="flex items-center gap-2">
                    <span className="rounded-full px-2.5 py-0.5 text-[12px] font-black" style={{ background: "#8a5a1e", color: "#fff3cf" }}>第{ep.n}話</span>
                    {isClear && <span className="rounded-full px-2.5 py-0.5 text-[12px] font-black" style={{ background: "#3f9e4d", color: "#fff" }}>クリア済み</span>}
                    {isNext && ep.n > 1 && <span className="rounded-full px-2.5 py-0.5 text-[12px] font-black" style={{ background: "#e11d48", color: "#fff" }}>NEW</span>}
                    {!unlocked && <span className="rounded-full px-2.5 py-0.5 text-[12px] font-black" style={{ background: "#6b5a3a", color: "#fff3cf" }}>未解放</span>}
                    {ep.n === 1 && tutorialPending && <span className="rounded-full px-2.5 py-0.5 text-[12px] font-black" style={{ background: "#e11d48", color: "#fff" }}>進行中</span>}
                  </span>
                  <span className="mt-1.5 block text-[23px] font-black leading-tight" style={{ color: "#4a3200" }}>{ep.title}</span>
                  <span className="block text-[13.5px] font-bold" style={{ color: "#7a5510" }}>{ep.place}</span>
                  <span className="mt-1 block text-[13.5px] font-bold leading-snug" style={{ color: "#5a440f" }}>{ep.summary}</span>
                  <span className="mt-1.5 block text-[12.5px] font-black" style={{ color: "#8a5f10" }}>
                    {ep.n === 1 ? "オープニング＋チュートリアル" : `全${ep.waves}ウェーブ・敵Lv${ep.lv}〜・初回報酬 ${ep.cp.toLocaleString()}CP＋チケット${ep.tickets}枚`}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-5 text-center text-[12.5px] font-bold" style={{ color: "#8a6a24" }}>
          ウェーブ間はHPが引き継がれるよ。話をクリアすると全回復するよ
        </p>
      </div>
    </div>
  );
}
