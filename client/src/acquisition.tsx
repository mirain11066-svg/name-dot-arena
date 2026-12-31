// nda-mission-card-get-v1 (2026-12-29): ガチャ入手演出を
// App.tsx から切り出し、ミッション報酬カードでも同じ
// 入手ルート（お祝い演出＋大カード表示）を通せるようにする。
import type { CSSProperties } from "react";
import { ELEMENT_COLORS, RARITY_COLOR, RARITY_LABEL, type Card } from "./game";

export function AcquisitionCelebration({ card, alreadyOwned }: { card: Card; alreadyOwned: boolean }) {
  const rc = RARITY_COLOR[card.rarity] ?? "#38bdf8";
  const grand = card.rarity === "lr" || card.rarity === "legend";
  // nda-fix9-20261231: レアリティで派手さに差（N/R控えめ→LR最大）。
  // 尺は伸ばさず、同時に出る輪・光線・粒子とラベルの大きさで差を付ける。
  const tier = ({ normal: 0, rare: 1, sr: 2, ultra: 3, legend: 4, lr: 5 } as Record<string, number>)[card.rarity] ?? 1;
  const confettiColors = [rc, "#f4c92f", "#ffffff", ELEMENT_COLORS[card.elementId] ?? "#38bdf8", "#f06292", "#3ecf8a"];
  const burstCount = 12 + tier * 6;
  return (
    <>
      <span
        aria-hidden="true"
        className="reveal-rays"
        style={{
          background: `repeating-conic-gradient(from 0deg, ${rc}${grand ? "59" : "33"} 0deg 7deg, transparent 7deg 16deg)`,
        }}
      />
      <span
        aria-hidden="true"
        className="reveal-rays-rev"
        style={{
          background: `repeating-conic-gradient(from 8deg, #ffffff${grand ? "40" : "26"} 0deg 3deg, transparent 3deg 11deg)`,
        }}
      />
      <span
        aria-hidden="true"
        className="reveal-pillar"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${rc}55 34%, #ffffffcc 78%, #ffffff 100%)`,
        }}
      />
      <span aria-hidden="true" className="reveal-flash" />
      {[0, 1, 2].map((i) => (
        <span
          key={`shock-${i}`}
          aria-hidden="true"
          className="reveal-shock"
          style={{
            border: `${grand ? 5 : 3}px solid ${i === 1 ? "#ffffff" : rc}`,
            boxShadow: `0 0 26px ${rc}, inset 0 0 26px ${rc}88`,
            animationDelay: `${0.08 + i * 0.17}s`,
          }}
        />
      ))}
      {Array.from({ length: burstCount }, (_, i) => {
        const angle = (i / burstCount) * Math.PI * 2 + (i % 3) * 0.13;
        const dist = (grand ? 190 : 150) + ((i * 29) % 90);
        const size = 12 + ((i * 17) % 16);
        return (
          <span
            key={`burst-${i}`}
            aria-hidden="true"
            className="reveal-burst"
            style={
              {
                width: size,
                height: size,
                background: confettiColors[i % confettiColors.length],
                filter: `drop-shadow(0 0 7px ${rc})`,
                animationDelay: `${0.12 + (i % 6) * 0.045}s`,
                "--dx": `${Math.round(Math.cos(angle) * dist)}px`,
                "--dy": `${Math.round(Math.sin(angle) * dist * 1.18)}px`,
              } as CSSProperties
            }
          />
        );
      })}
      {Array.from({ length: 26 + tier * 11 }, (_, i) => {
        const size = 5 + ((i * 13) % 8);
        const star = i % 5 === 0;
        return (
          <span
            key={i}
            aria-hidden="true"
            className="reveal-confetti"
            style={
              {
                left: `${(i * 37 + 11) % 100}%`,
                width: star ? size * 1.9 : size,
                height: star ? size * 1.9 : i % 3 === 0 ? size * 0.45 : size,
                borderRadius: i % 4 === 0 ? "50%" : 2,
                clipPath: star
                  ? "polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%)"
                  : undefined,
                background: confettiColors[i % confettiColors.length],
                boxShadow: "0 0 6px rgba(255,255,255,0.35)",
                animationDelay: `${(i % 16) * 0.09}s`,
                animationDuration: `${2.2 + (i % 5) * 0.3}s`,
                "--sway": `${((i * 23) % 44) - 22}px`,
              } as CSSProperties
            }
          />
        );
      })}
      {Array.from({ length: 6 + tier * 3 }, (_, i) => {
        const size = 10 + ((i * 19) % 14);
        return (
          <span
            key={`tw-${i}`}
            aria-hidden="true"
            className="reveal-twinkle"
            style={{
              left: `${4 + ((i * 53) % 92)}%`,
              top: `${2 + ((i * 31) % 62)}%`,
              width: size,
              height: size,
              background: i % 3 === 0 ? "#ffe98a" : "#ffffff",
              filter: `drop-shadow(0 0 6px ${rc})`,
              animationDelay: `${0.7 + (i % 8) * 0.24}s`,
            }}
          />
        );
      })}
      {tier >= 2 && [0, 1, 2].slice(0, tier - 1).map((i) => (
        <span key={`tier-ring-${i}`} aria-hidden="true" className="reveal-tier-ring"
          style={{
            width: `${190 + i * 74 + tier * 16}px`, height: `${190 + i * 74 + tier * 16}px`,
            border: `${3 + tier}px dashed ${i % 2 ? "#ffffff" : rc}`,
            boxShadow: `0 0 ${18 + tier * 7}px ${rc}, inset 0 0 22px ${rc}66`,
            animationDelay: `${i * 0.13}s`,
          }} />
      ))}
      {tier >= 3 && Array.from({ length: tier * 3 }, (_, i) => (
        <span key={`tier-beam-${i}`} aria-hidden="true" className="reveal-tier-beam"
          style={{
            background: `linear-gradient(180deg, transparent, ${rc}cc 42%, #ffffff 58%, transparent)`,
            opacity: 0.85,
            animationDelay: `${0.05 + (i % 4) * 0.06}s`,
            "--beam-rot": `${(i / (tier * 3)) * 360}deg`,
          } as CSSProperties} />
      ))}
      {tier >= 2 && (
        <span aria-hidden="true" data-nda-reveal-tier={tier}
          className="reveal-tier-label font-dot absolute left-1/2 top-2 z-20 whitespace-nowrap px-4 py-1 font-black"
          style={{
            fontSize: 17 + tier * 3,
            color: "#1a0f2e",
            background: card.rarity === "lr"
              ? "linear-gradient(100deg,#b06af0,#7ac7ff 40%,#ffffff 62%,#f49ac1)"
              : `linear-gradient(180deg,#ffffff,${rc})`,
            border: "3px solid #0b0f22", borderRadius: 999,
            boxShadow: `0 4px 0 rgba(0,0,0,.55), 0 0 ${16 + tier * 8}px ${rc}`,
            letterSpacing: "0.12em",
          }}>
          {RARITY_LABEL[card.rarity] ?? ""} GET!
        </span>
      )}
      {/* nda-reveal-banner-remove-v1: ガチャでカードの上のレアリティ紋章バナーは出さない */}
      {Array.from({ length: 14 + tier * 6 }, (_, i) => {
        const size = 3 + ((i * 11) % 6);
        return (
          <span
            key={`fountain-${i}`}
            aria-hidden="true"
            className="reveal-fountain"
            style={
              {
                left: `${50 + ((i * 29) % 41) - 20}%`,
                width: size,
                height: size,
                background: confettiColors[i % confettiColors.length],
                animationDelay: `${0.25 + (i % 9) * 0.11}s`,
                "--fx": `${((i * 37) % 130) - 65}px`,
              } as CSSProperties
            }
          />
        );
      })}
      {!alreadyOwned && (
        <span
          aria-hidden="true"
          className="reveal-stamp font-dot absolute -right-2 top-3 z-20 px-3 py-1 text-[17px] font-bold"
          style={{
            background:
              card.rarity === "lr"
                ? "linear-gradient(100deg,#b06af0,#7ac7ff 40%,#ffffff 62%,#f49ac1)"
                : `linear-gradient(180deg,#ffe98a,${rc})`,
            color: "#1a0f2e",
            border: "2.5px solid #0b0f22",
            borderRadius: 10,
            boxShadow: "4px 4px 0 rgba(0,0,0,0.55), 0 0 20px rgba(244,201,47,0.65), inset 0 1px 0 rgba(255,255,255,0.75)",
            letterSpacing: "0.08em",
          }}
        >
          NEW! {RARITY_LABEL[card.rarity] ?? ""}
        </span>
      )}
    </>
  );
}
