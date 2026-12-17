// ランキング共有 (nda-rank-share-v1): 降臨ランキングと
// ランクマッチの順位を、画像＋テキストで共有できる。
// Web Share (files対応なら画像付き) → テキスト共有 →
// クリップボードコピー、の順にフォールバックする。
// nda-polish-share-cancel-v1: 画像共有をキャンセルした
// ときにテキスト共有シートがもう一度出ないよう、
// AbortError は即終了。コピー失敗も成功扱いしない。

export const GAME_URL = "https://mirain11066-svg.github.io/name-dot-arena/";

export type RankShareResult = "shared" | "copied" | "failed";

function drawRankCard(title: string, lines: string[]): Promise<Blob | null> {
  return new Promise((resolve) => {
    try {
      const W = 1080;
      const H = 1080;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(null);
      // 羊皮紙＋金縁
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#fffaf0");
      bg.addColorStop(0.6, "#f7ead0");
      bg.addColorStop(1, "#ecd9a8");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#a87b14";
      ctx.lineWidth = 18;
      ctx.strokeRect(24, 24, W - 48, H - 48);
      ctx.strokeStyle = "#f4c92f";
      ctx.lineWidth = 5;
      ctx.strokeRect(52, 52, W - 104, H - 104);
      // 上帯
      const band = ctx.createLinearGradient(0, 0, W, 0);
      band.addColorStop(0, "#6d28d9");
      band.addColorStop(0.55, "#a855f7");
      band.addColorStop(1, "#7c3aed");
      ctx.fillStyle = band;
      ctx.fillRect(52, 52, W - 104, 150);
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 64px sans-serif";
      ctx.shadowColor = "rgba(76,29,149,0.9)";
      ctx.shadowOffsetY = 5;
      ctx.fillText(title, W / 2, 150, W - 160);
      ctx.shadowOffsetY = 0;
      // 本文行
      ctx.fillStyle = "#3a2c08";
      let y = 320;
      for (const line of lines.slice(0, 9)) {
        const big = line.startsWith("★");
        ctx.font = big ? "900 58px sans-serif" : "700 46px sans-serif";
        if (big) ctx.fillStyle = "#b45309";
        ctx.fillText(line, W / 2, y, W - 160);
        ctx.fillStyle = "#3a2c08";
        y += big ? 92 : 78;
      }
      // フッター
      ctx.fillStyle = "#8a5f08";
      ctx.font = "900 44px sans-serif";
      ctx.fillText("ネームドットアリーナ", W / 2, H - 120);
      ctx.font = "700 30px sans-serif";
      ctx.fillStyle = "#6b4d12";
      ctx.fillText("名前を込めて引く魔法のカードガチャ", W / 2, H - 72);
      canvas.toBlob((b) => resolve(b), "image/png");
    } catch {
      resolve(null);
    }
  });
}

export async function shareRanking(opts: {
  title: string;
  lines: string[];
  text: string;
}): Promise<RankShareResult> {
  document.documentElement.dataset.ndaShare = "nda-polish-share-cancel-v1";
  const text = `${opts.text}\n${GAME_URL}`;
  // 1) 画像付き Web Share
  try {
    const blob = await drawRankCard(opts.title, opts.lines);
    if (blob && navigator.share) {
      const file = new File([blob], "name-dot-arena-ranking.png", { type: "image/png" });
      const nav = navigator as Navigator & {
        canShare?: (d: ShareData) => boolean;
      };
      if (nav.canShare?.({ files: [file] })) {
        await navigator.share({ title: "ネームドットアリーナ", text, files: [file] });
        return "shared";
      }
    }
  } catch (e) {
    // キャンセル時は即終了 (nda-polish-share-cancel-v1)。
    // それ以外の失敗だけテキスト共有へ落とす。
    if (e instanceof DOMException && e.name === "AbortError") return "failed";
  }
  // 2) テキスト Web Share
  if (navigator.share) {
    try {
      await navigator.share({ title: "ネームドットアリーナ", text, url: GAME_URL });
      return "shared";
    } catch {
      // キャンセル時はコピーへ落とさない (誤コピー防止)
      return "failed";
    }
  }
  // 3) クリップボード
  try {
    await navigator.clipboard.writeText(text);
    return "copied";
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok ? "copied" : "failed";
    } catch {
      return "failed";
    }
  }
}
