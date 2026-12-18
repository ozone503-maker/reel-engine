// Kudoken Shinobi Slots: which video plays for which result.
// Videos live in public/assets/videos/ (served at <base>/assets/videos/).
// Format: 9:16 portrait 360x640, H.264 + AAC, faststart, 8 seconds each.
// Length is read from the file itself, so there is no duration to keep in sync.

export const SHINOBI_VIDEOS = {
  // A win that uses Ipo the wild card (beats everything else).
  wild: "shinobi-ipo-wild-win.mp4",
  // Free spins awarded (Blue Flame scatter).
  freeSpins: "shinobi-blueflame-freespins.mp4",
  // "Make your own luck" video after a run of losing spins.
  noWinStreak: "shinobi-nowin.mp4",
  // No free-jar equivalent in this theme.
  jar: null,
  // No intro video yet.
  intro: null,
  // Per-symbol win videos, keyed by the symbol id in kudoken-shinobi.js.
  // When several symbols win at once, the biggest-paying one with a video plays.
  symbols: {
    kudoken: "shinobi-kudoken-win.mp4",
    goldmask: "shinobi-goldmask-win.mp4",
    whitehood: "shinobi-whitehood-win.mp4",
    katana: "shinobi-katana-win.mp4",
    shuriken: "shinobi-shuriken-win.mp4",
    kunai: "shinobi-kunai-win.mp4",
    redmask: "shinobi-redmask-win.mp4",
  },
};
