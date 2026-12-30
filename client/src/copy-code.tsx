// nda-copy-code-v1: ID・ルームコード等の受け渡しコード用コピーボタン。
// 押したら「コピー完了！」に変わって完了が分かる。クリップボードが
// 使えない環境では一時textareaでコピーする。
import { useEffect, useRef, useState } from "react";

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
    throw new Error("no clipboard");
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch { return false; }
  }
}

export function CopyCodeButton({ text, label = "コピー", className, style, ariaLabel }: {
  text: string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
}) {
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");
  const timer = useRef<number | null>(null);
  useEffect(() => () => { if (timer.current != null) window.clearTimeout(timer.current); }, []);
  return (
    <button
      type="button"
      className={className ?? "nda-copy-code-btn font-dot"}
      style={style}
      aria-label={ariaLabel ?? `${text}をコピーする`}
      aria-live="polite"
      data-nda-copy-code={state}
      onClick={(e) => {
        e.stopPropagation();
        void copyText(text).then((ok) => {
          setState(ok ? "done" : "fail");
          if (timer.current != null) window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setState("idle"), 2200);
        });
      }}
    >
      {state === "done" ? "コピー完了！" : state === "fail" ? "コピーできなかった" : label}
    </button>
  );
}
