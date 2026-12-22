// nda-grms-20261223
import ghislaineArt from "../assets/ghislaine2026-art-v1.webp";
import roxyArt from "../assets/roxy2026-art-v1.webp";
import madaraArt from "../assets/madara2026-art-v1.webp";
import madaraRikudoArt from "../assets/madararikudo2026-art-v1.webp";
import shinoArt from "../assets/shino2026-art-v1.webp";
export const ART: Record<string, { src: string; objectPosition: string }> = {
  ghislaine2026: { src: ghislaineArt, objectPosition: "50% 50%" },
  roxy2026: { src: roxyArt, objectPosition: "50% 50%" },
  madara2026: { src: madaraArt, objectPosition: "50% 50%" },
  madararikudo2026: { src: madaraRikudoArt, objectPosition: "50% 50%" },
  shino2026: { src: shinoArt, objectPosition: "50% 50%" },
};
