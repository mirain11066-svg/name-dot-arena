// オリジナルイラスト箱の絵ファイル (server/src/art-box.ts の台帳と対)。
// ここで import することで絵パック (scripts/art-pack.mjs) に入り、
// GitHub Pages 版では art-0/art-1 ブランチ + jsDelivr から読まれる。
// 新バッチは boxNNN-art.webp を assets へ置き、ここへ import を足す。
import { artUrl, ndaConfig } from "../nda-config";

import box001Art from "../assets/box001-art.webp";
import box002Art from "../assets/box002-art.webp";
import box003Art from "../assets/box003-art.webp";
import box004Art from "../assets/box004-art.webp";
import box005Art from "../assets/box005-art.webp";
import box006Art from "../assets/box006-art.webp";
import box007Art from "../assets/box007-art.webp";
import box008Art from "../assets/box008-art.webp";
import box009Art from "../assets/box009-art.webp";
import box010Art from "../assets/box010-art.webp";
import box011Art from "../assets/box011-art.webp";
import box012Art from "../assets/box012-art.webp";
import box013Art from "../assets/box013-art.webp";
import box014Art from "../assets/box014-art.webp";
import box015Art from "../assets/box015-art.webp";
import box016Art from "../assets/box016-art.webp";
import box017Art from "../assets/box017-art.webp";
import box018Art from "../assets/box018-art.webp";
import box019Art from "../assets/box019-art.webp";
import box020Art from "../assets/box020-art.webp";

const BUNDLED_BOX_ART: Record<string, { src: string; objectPosition: string }> = {
  box001: { src: box001Art, objectPosition: "50% 50%" },
  box002: { src: box002Art, objectPosition: "50% 50%" },
  box003: { src: box003Art, objectPosition: "50% 50%" },
  box004: { src: box004Art, objectPosition: "50% 50%" },
  box005: { src: box005Art, objectPosition: "50% 50%" },
  box006: { src: box006Art, objectPosition: "50% 50%" },
  box007: { src: box007Art, objectPosition: "50% 50%" },
  box008: { src: box008Art, objectPosition: "50% 50%" },
  box009: { src: box009Art, objectPosition: "50% 50%" },
  box010: { src: box010Art, objectPosition: "50% 50%" },
  box011: { src: box011Art, objectPosition: "50% 50%" },
  box012: { src: box012Art, objectPosition: "50% 50%" },
  box013: { src: box013Art, objectPosition: "50% 50%" },
  box014: { src: box014Art, objectPosition: "50% 50%" },
  box015: { src: box015Art, objectPosition: "50% 50%" },
  box016: { src: box016Art, objectPosition: "50% 50%" },
  box017: { src: box017Art, objectPosition: "50% 50%" },
  box018: { src: box018Art, objectPosition: "50% 50%" },
  box019: { src: box019Art, objectPosition: "50% 50%" },
  box020: { src: box020Art, objectPosition: "50% 50%" },
};

// Outside Muse (GitHub Pages) the box pictures live on the
// art CDN like every other card illustration (see sprite.tsx).
export const BOX_ART: Record<string, { src: string; objectPosition: string }> =
  ndaConfig().artBase
    ? new Proxy(BUNDLED_BOX_ART, {
        get(target, prop, receiver) {
          const entry = Reflect.get(target, prop, receiver) as
            | { src: string; objectPosition: string }
            | undefined;
          return entry ? { ...entry, src: artUrl(entry.src) } : entry;
        },
      })
    : BUNDLED_BOX_ART;
