// nda-story-v1: ストーリー（導入章）。下部ナビ「ストーリー」から
// 開き、上部UI以外を隠して会話形式で読む。チュートリアルとは別。
import { useState } from "react";
import churiaGuide from "./assets/churia-guide-v3.webp";
import storyBook from "./assets/icon-story.webp";

type Line = { speaker: string; text: string };

const CHAPTER: Line[] = [
  { speaker: "？？？", text: "……聞こえる？　ねえ、聞こえてる？" },
  { speaker: "チュリア", text: "やっと開いた！　ぼくはチュリア。この黄緑の本の、案内役だよ。" },
  { speaker: "チュリア", text: "この本はね、名前を書くと、その名前のカードが生まれる本なんだ。" },
  { speaker: "チュリア", text: "強い名前、優しい名前、ちょっと変な名前。書いた名前の数だけ、カードも増えていく。" },
  { speaker: "チュリア", text: "同じ名前を書けば、同じカードが出てくる。名前は、この世界では約束みたいなものなんだ。" },
  { speaker: "？？？", text: "ふうん。じゃあ、そのカードで何をするの？" },
  { speaker: "チュリア", text: "戦うんだよ。3枚のカードでチームを組んで、アリーナで勝負する。" },
  { speaker: "チュリア", text: "わざの相性、すばやさ、アイテムを使うタイミング。名前の力だけじゃ勝てないところが面白いんだ。" },
  { speaker: "チュリア", text: "城下町にはガチャの機械もある。チケットに名前を書いて、ダイヤルを回してごらん。" },
  { speaker: "？？？", text: "なんだか、すごいことが始まりそうだね。" },
  { speaker: "チュリア", text: "うん。でもね、最近この本のページが、少しずつ白くなってきてるんだ……" },
  { speaker: "チュリア", text: "名前が消えると、カードも消えちゃう。だから、きみに来てほしかった。" },
  { speaker: "チュリア", text: "名前を書いて、カードを作って、戦って。本の続きを、一緒に取り戻そう。" },
  { speaker: "チュリア", text: "さあ、最初のページをめくろう。きみの物語は、ここから始まるよ。" },
];

export function StoryView({ onClose }: { onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const done = idx >= CHAPTER.length;
  const line = CHAPTER[Math.min(idx, CHAPTER.length - 1)];
  return (
    <section
      aria-label="ストーリー"
      className="nda-story-v1 relative mx-auto flex w-full max-w-3xl flex-col px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 lg:max-w-5xl"
      style={{ minHeight: "calc(100dvh - 76px)" }}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-dot text-[20px] font-black text-[#4a3200]" style={{ textShadow: "0 1px 0 #fff8" }}>
          ストーリー
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="ストーリーを閉じる"
          className="font-dot min-h-[44px] rounded-full border-2 border-[#a87b14] bg-[#fffaf0] px-5 text-[15px] font-black text-[#5a3d00] shadow-[0_2px_0_#6e4f08] active:translate-y-[1px]"
        >
          閉じる
        </button>
      </div>
      <p className="font-dot mt-1 text-[13px] font-bold text-[#7a5a1e]">第一章　黄緑の本</p>

      <button
        type="button"
        aria-label={done ? "ストーリーおわり。タップで閉じる" : `タップで進む ${idx + 1}/${CHAPTER.length}`}
        onClick={() => (done ? onClose() : setIdx(idx + 1))}
        className="relative mt-3 flex flex-1 flex-col items-center justify-end overflow-hidden rounded-[26px] border-[3px] border-[#a87b14] text-left shadow-[0_6px_0_#6e4f08,0_24px_50px_rgba(74,48,8,0.35)]"
        style={{ background: "linear-gradient(180deg,#1d2c4e 0%,#2c4a7c 45%,#7fb069 100%)" }}
      >
        <img
          src={storyBook}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute left-1/2 top-[6%] w-[min(46vw,240px)] -translate-x-1/2 rounded-2xl"
          style={{ filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.55))", imageRendering: "pixelated" }}
        />
        <img
          src={churiaGuide}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none relative mb-[-8px] w-[min(38vw,190px)]"
          style={{ filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.5))" }}
        />
        <span
          className="relative block w-full px-4 pb-4 pt-3 sm:px-6"
          style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)", borderTop: "3px solid #a87b14" }}
        >
          {done ? (
            <>
              <span className="font-dot block text-[15px] font-black text-[#8a5a00]">第一章　おわり</span>
              <span className="font-dot mt-1 block text-[17px] font-bold leading-relaxed text-[#4a3200] sm:text-[19px]">
                つづきは、また本を開いたときにね。
              </span>
              <span className="font-dot mt-2 block text-right text-[13px] font-black text-[#8a6a24]">タップで閉じる</span>
            </>
          ) : (
            <>
              <span className="font-dot block text-[15px] font-black text-[#8a5a00]">{line.speaker}</span>
              <span className="font-dot mt-1 block min-h-[3.2em] text-[17px] font-bold leading-relaxed text-[#4a3200] sm:text-[19px]">
                {line.text}
              </span>
              <span className="font-dot mt-2 flex items-center justify-between text-[13px] font-black text-[#8a6a24]">
                <span>{idx + 1} / {CHAPTER.length}</span>
                <span>タップで進む ▼</span>
              </span>
            </>
          )}
        </span>
      </button>
    </section>
  );
}
