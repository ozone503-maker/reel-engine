// Kudoken Shinobi: second theme for the reel engine.
// Glowing blue tokens, ninjas, shinobi. Ipo is the wild card.
// Inspiration: kudoken.space. No fruit, no botanicals, no jar.
import { SHINOBI_VIDEOS } from "./kudoken-shinobi-videos.js";

const A = `${import.meta.env.BASE_URL}assets/kudoken-shinobi/`;

export const kudokenShinobi = {
  id: "kudoken-shinobi",
  name: "KUDOKEN SHINOBI",
  accent: "#35b6ff",
  accent2: "#e33224",
  currency: "KDU",
  heroEyebrow: "PLAY. EARN. SPEND. #ENERGYISCURRENCY",
  heroTitle: "KUDOKEN SHINOBI",
  heroSubtitle: "The Shinobi does not chase the market. The market comes to the Shinobi.",
  hostImage: `${A}shinobi-host.webp`,
  hostAlt: "Kudoken Shinobi",
  backgroundImage: `${A}dojo-bg.webp`,
  tagTop: "play. earn. spend.",
  logoLines: ["Kudoken", "Shinobi"],
  tagBot: "#energyiscurrency",
  payCallout: "Make your own luck. Energy is currency.",
  payFoot: "Payouts are demo KDU. Five Kudoken tokens in a row is the jackpot.",
  rareSymbolId: "kudoken",
  scatterChance: 0.02,
  videos: SHINOBI_VIDEOS,
  symbols: [
    { id: "ipo-wild", name: "Ipo Wild Card", emoji: "🃏", color: "#ff55b9", type: "wild", role: "WILD", image: `${A}ipo-wild.jpg` },
    { id: "kudoken", name: "Kudoken", emoji: "🪙", color: "#35b6ff", type: "token", image: `${A}kudoken.webp` },
    { id: "blueflame", name: "Blue Flame", emoji: "🔥", color: "#2f9bff", type: "scatter", role: "FREESPIN", image: `${A}blueflame.webp` },
    { id: "goldmask", name: "Gold Mask", emoji: "🥷", color: "#e8b94e", type: "shinobi", image: `${A}goldmask.webp` },
    { id: "whitehood", name: "White Hood", emoji: "🥷", color: "#dfe9f5", type: "shinobi", image: `${A}whitehood.webp` },
    { id: "katana", name: "Katana", emoji: "🗡️", color: "#9fd8ff", type: "weapon", image: `${A}katana.webp` },
    { id: "shuriken", name: "Shuriken", emoji: "✴️", color: "#7cc4ff", type: "weapon", image: `${A}shuriken.webp` },
    { id: "kunai", name: "Kunai", emoji: "🔪", color: "#5aa7e8", type: "weapon", image: `${A}kunai.webp` },
    { id: "redmask", name: "Red Mask", emoji: "🎭", color: "#e33224", type: "shinobi", image: `${A}redmask.webp` }
  ]
};
