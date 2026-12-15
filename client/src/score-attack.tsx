// スコアアタック (2026-12-16): weekly ranking mode entered
// from ひとりで → スコアアタック. One monster against an
// infinite-HP enemy for 3 minutes; every 3 turns a mission
// is imposed (heal / deal a set total damage / hit a
// weakness / change the field) and clearing it extends the
// time by 1 minute. The run ends on wipe or time-up; the
// score is total damage dealt. Rankings show the top 100
// to everyone and your own rank even outside it. Weekend
// rewards: participation card for everyone, a special card
// for the top 100, special titles for 1st/2nd/3rd.
// Status %-damage becomes a random 100-200 damage here
// (the enemy HP is infinite, so % of max HP is meaningless).

import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { ELEMENT_NAMES, TYPE_BEATS, type Card } from "./game";

function playerKey(): string {
  try {
    const key = "nda-device-id-v1";
    let id = window.localStorage.getItem(key);
    if (!id) {
      id = `dev-${crypto.randomUUID()}`;
      window.localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return "dev-unknown-player";
  }
}

const ENEMY_ELEMENTS = ["flame", "water", "leaf", "thunder", "ice", "earth", "dark", "light", "dragon", "metal"];
type Mission = { kind: "heal" | "damage" | "weak" | "field"; label: string; target: number };

function makeMission(turn: number): Mission {
  const kinds: Mission["kind"][] = ["heal", "damage", "weak", "field"];
  const kind = kinds[Math.floor(Math.random() * kinds.length)]!;
  if (kind === "heal") return { kind, label: "回復行動を取る", target: 0 };
  if (kind === "damage") {
    const target = 300 + Math.floor(Math.random() * 5) * 100;
    return { kind, label: `合計${target}ダメージを与える`, target };
  }
  if (kind === "weak") return { kind, label: "弱点を突く", target: 0 };
  return { kind, label: "場の状態を変える", target: 0 };
}

export function ScoreAttackView({
  cards,
  playerName,
  onClose,
}: {
  cards: Card[];
  playerName: string;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const monsters = cards.filter((c) => c.classId !== "item");
  const [picked, setPicked] = useState<Card | null>(null);
  const [hp, setHp] = useState(0);
  const [score, setScore] = useState(0);
  const [turn, setTurn] = useState(1);
  const [timeLeft, setTimeLeft] = useState(180);
  const [enemyElement, setEnemyElement] = useState(ENEMY_ELEMENTS[0]!);
  const [field, setField] = useState("通常");
  const [mission, setMission] = useState<Mission | null>(null);
  const [log, setLog] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const submittedRef = useRef(false);

  const ranking = useQuery({
    queryKey: ["score-attack-ranking"],
    queryFn: () => api.scoreAttackRanking({ playerKey: playerKey() }),
  });
  const submit = useMutation({
    mutationFn: (finalScore: number) =>
      api.submitScoreAttack({
        playerKey: playerKey(),
        playerName: playerName || "プレイヤー",
        score: finalScore,
      }),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["score-attack-ranking"] }),
  });
  const claim = useMutation({
    mutationFn: () =>
      api.claimScoreAttackReward({
        playerKey: playerKey(),
        playerName: playerName || "プレイヤー",
      }),
    onSuccess: () => void queryClient.invalidateQueries(),
  });

  useEffect(() => {
    if (!picked || finished) return;
    const t = window.setInterval(() => setTimeLeft((v) => Math.max(0, v - 1)), 1000);
    return () => window.clearInterval(t);
  }, [picked, finished]);

  useEffect(() => {
    if (picked && !finished && (timeLeft <= 0 || hp <= 0)) {
      setFinished(true);
      if (!submittedRef.current) {
        submittedRef.current = true;
        submit.mutate(score);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, hp, picked, finished, score]);

  function start(card: Card) {
    setPicked(card);
    setHp(card.hp);
    setScore(0);
    setTurn(1);
    setTimeLeft(180);
    setField("通常");
    setMission(null);
    setLog([`${card.name}でスコアアタック開始！敵HPは無限、制限時間3分！`]);
    setFinished(false);
    submittedRef.current = false;
    setEnemyElement(ENEMY_ELEMENTS[Math.floor(Math.random() * ENEMY_ELEMENTS.length)]!);
  }

  function act(kind: "skill1" | "skill2" | "heal" | "field") {
    if (!picked || finished) return;
    const lines: string[] = [];
    let dealt = 0;
    let healed = false;
    let weakHit = false;
    let fieldChanged = false;
    if (kind === "heal") {
      const amount = Math.round(picked.hp * 0.25);
      setHp((v) => Math.min(picked.hp, v + amount));
      healed = true;
      lines.push(`回復行動！HPが${amount}回復した。`);
    } else if (kind === "field") {
      const fields = ["ひでり", "冥界", "天界", "リバース"];
      const next = fields[Math.floor(Math.random() * fields.length)]!;
      setField(next);
      fieldChanged = true;
      lines.push(`場の状態が「${next}」になった！`);
    } else {
      const name = kind === "skill1" ? picked.skill1Name : picked.skill2Name;
      const power = kind === "skill1" ? picked.skill1Power : picked.skill2Power;
      const element = kind === "skill1" ? picked.skill1Element : picked.skill2Element;
      const desc = kind === "skill1" ? picked.skill1Desc : picked.skill2Desc;
      weakHit = (TYPE_BEATS[element] ?? []).includes(enemyElement);
      dealt = Math.round(power * (0.8 + picked.atk / 50) * (weakHit ? 1.2 : 1));
      // Status %-damage: random 100-200 in score attack.
      if (desc && /%|毒|やけど|凍結/.test(desc)) {
        const extra = 100 + Math.floor(Math.random() * 101);
        dealt += extra;
        lines.push(`状態異常ダメージ ${extra}！`);
      }
      lines.push(`${name}！ ${dealt}ダメージ${weakHit ? "（弱点！）" : ""}`);
      setScore((v) => v + dealt);
    }
    // Mission check (imposed every 3 turns).
    if (mission) {
      const cleared =
        (mission.kind === "heal" && healed) ||
        (mission.kind === "damage" && dealt >= mission.target) ||
        (mission.kind === "weak" && weakHit) ||
        (mission.kind === "field" && fieldChanged);
      if (cleared) {
        setTimeLeft((v) => v + 60);
        lines.push(`指定行動クリア！制限時間+1分！`);
        setMission(null);
      }
    }
    // Enemy counterattack (infinite HP, never dies).
    const counter = 60 + Math.floor(Math.random() * 120);
    setHp((v) => v - counter);
    lines.push(`敵の反撃！ ${counter}ダメージを受けた。`);
    const nextTurn = turn + 1;
    setTurn(nextTurn);
    if (nextTurn % 3 === 0) {
      const m = makeMission(nextTurn);
      setMission(m);
      lines.push(`指定行動：${m.label}（クリアで+1分）`);
    }
    if (Math.random() < 0.34) {
      setEnemyElement(ENEMY_ELEMENTS[Math.floor(Math.random() * ENEMY_ELEMENTS.length)]!);
    }
    setLog((prev) => [...lines, ...prev].slice(0, 8));
  }

  const mm = Math.floor(timeLeft / 60);
  const ss = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-4 pt-4" style={{ userSelect: "none" }}>
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="スコアアタックを閉じる"
          onClick={onClose}
          className="dot-chip-btn font-dot min-h-[40px] rounded-xl px-4 text-[14px]"
          style={{ background: "#101736", color: "#9fb2d8", border: "1px solid #26336b" }}
        >
          ← もどる
        </button>
        <span className="font-dot rounded-full px-4 py-2 text-[14px]" style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", color: "#231a02" }}>
          スコアアタック
        </span>
      </div>

      {!picked ? (
        <>
          <h2 className="font-dot mt-4 text-center text-[22px] text-white">
            モンスターを1匹選ぼう（制限時間3分・敵HP無限）
          </h2>
          <div className="mt-4 grid max-h-[46dvh] grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
            {monsters.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-label={`${c.name}でスコアアタックを始める`}
                onClick={() => start(c)}
                className="rounded-2xl px-3 py-3 text-left text-white"
                style={{ background: "#16204a", border: "2px solid #33477f" }}
              >
                <span className="font-dot block text-[15px]">{c.name}</span>
                <span className="text-[12px] text-[#9fb2d8]">
                  HP{c.hp}・こうげき{c.atk}・{ELEMENT_NAMES[c.elementId] ?? c.elementId}
                </span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-4 rounded-3xl p-4 text-white" style={{ background: "#101736", border: "2px solid #33477f" }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-dot text-[18px]">{picked.name}</span>
            <span className="font-dot text-[18px] text-[#ffe98a]">残り {mm}:{ss}</span>
            <span className="font-dot text-[18px]">スコア {score.toLocaleString()}</span>
          </div>
          <p className="mt-1 text-[13px] text-[#9fb2d8]">
            HP {Math.max(0, hp)} / {picked.hp}・{turn}ターン目・敵属性 {ELEMENT_NAMES[enemyElement] ?? enemyElement}・場 {field}・敵HP ∞
          </p>
          {mission && (
            <p className="font-dot mt-2 rounded-xl px-3 py-2 text-[14px] text-[#231a02]" style={{ background: "#ffe98a" }}>
              指定行動：{mission.label}（クリアで制限時間+1分）
            </p>
          )}
          {!finished ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" aria-label={`${picked.skill1Name}を使う`} onClick={() => act("skill1")} className="dot-chip-btn min-h-[48px] rounded-2xl bg-[#d43a2a] px-3 font-bold text-white">
                {picked.skill1Name}（威力{picked.skill1Power}）
              </button>
              <button type="button" aria-label={`${picked.skill2Name}を使う`} onClick={() => act("skill2")} className="dot-chip-btn min-h-[48px] rounded-2xl bg-[#2a6ad4] px-3 font-bold text-white">
                {picked.skill2Name}（威力{picked.skill2Power}）
              </button>
              <button type="button" aria-label="回復行動を取る" onClick={() => act("heal")} className="dot-chip-btn min-h-[48px] rounded-2xl bg-[#2a8a4d] px-3 font-bold text-white">
                回復行動
              </button>
              <button type="button" aria-label="場の状態を変える" onClick={() => act("field")} className="dot-chip-btn min-h-[48px] rounded-2xl bg-[#7a3ab0] px-3 font-bold text-white">
                場を変える
              </button>
            </div>
          ) : (
            <p className="font-dot mt-3 text-center text-[20px] text-[#ffe98a]" role="status">
              終了！スコア {score.toLocaleString()}
              {submit.data ? `・${submit.data.rank}位 / ${submit.data.total}人` : ""}
            </p>
          )}
          <div className="mt-3 space-y-1 text-[13px] text-[#c8d6f5]" aria-live="polite">
            {log.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 rounded-3xl p-4 text-white" style={{ background: "#0c1230", border: "2px solid #26336b" }}>
        <h3 className="font-dot text-[17px]">今週のランキング（上位100位）</h3>
        {ranking.data?.rank != null && (
          <p className="mt-1 text-[13px] text-[#ffe98a]">
            あなたの順位：{ranking.data.rank}位 / {ranking.data.total}人（ベスト {ranking.data.best?.toLocaleString()}）
          </p>
        )}
        <ol className="mt-2 max-h-[30dvh] space-y-1 overflow-y-auto text-[13.5px]">
          {(ranking.data?.top ?? []).map((r) => (
            <li key={r.rank} className="flex justify-between">
              <span>{r.rank}位 {r.name}</span>
              <span>{r.score.toLocaleString()}</span>
            </li>
          ))}
          {ranking.data && ranking.data.top.length === 0 && <li>まだ記録がないよ。最初の挑戦者になろう！</li>}
        </ol>
        <button
          type="button"
          aria-label="先週のスコアアタック報酬を受け取る"
          onClick={() => claim.mutate()}
          className="dot-chip-btn font-dot mt-3 min-h-[44px] w-full rounded-2xl bg-[#f4b92f] px-4 text-[15px] text-[#231a02]"
        >
          先週の報酬を受け取る
        </button>
        {claim.data && (
          <p className="mt-2 text-[13px] text-[#c8d6f5]" role="status">
            {claim.data.claimed
              ? `${claim.data.rank}位の報酬：${claim.data.cards.join("・")}${claim.data.title ? `・称号「${claim.data.title}」` : ""}を手に入れた！`
              : "受け取れる報酬はまだないよ（参加した週の翌週に集計される）。"}
          </p>
        )}
        <p className="mt-2 text-[12px] text-[#9fb2d8]">
          週末集計：参加するだけで特別カード、上位100位に特別カード、1〜3位に特別な称号。
        </p>
      </div>
    </div>
  );
}
