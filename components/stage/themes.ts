import type { PanelTheme } from "./Panel";

const t = (ground: string, ink: string, soft: string, mark: PanelTheme["mark"]): PanelTheme => ({ ground, ink, soft, mark });
const BRIGHT: PanelTheme["mark"] = ["#ffb238", "#8adcf0", "#ff5d73", "#5ee0a0"];
const DEEP: PanelTheme["mark"] = ["#15135c", "#e8263c", "#1438c8", "#ffffff"];

// The colour fields. Dark grounds take bright marks. Light grounds take deep marks.
export const T = {
  storm: t("#15135c", "#ffffff", "#cdd0f7", BRIGHT),
  space: t("#0b0d2e", "#ffffff", "#c3c8ec", BRIGHT),
  cobalt: t("#1438c8", "#ffffff", "#dbe3ff", ["#ffd23f", "#8adcf0", "#ff9eb1", "#ffffff"]),
  forest: t("#0c3b2e", "#ffffff", "#c2e6d3", ["#ffb238", "#5ee0a0", "#ff7a5c", "#d6f36a"]),
  ocean: t("#063f55", "#ffffff", "#bfe6f0", BRIGHT),
  plum: t("#47104f", "#ffffff", "#f0cdf2", ["#ffb238", "#ff8fc0", "#8adcf0", "#ffffff"]),
  brick: t("#a51c30", "#ffffff", "#ffdbd9", ["#ffd23f", "#ffffff", "#ffb09c", "#8adcf0"]),
  marigold: t("#ffb51f", "#1a1550", "#43300a", DEEP),
  lagoon: t("#7fe0d3", "#0d2f45", "#174a55", DEEP),
  petal: t("#ffd3df", "#3a0f3f", "#64345f", ["#1438c8", "#e8263c", "#ff7a2f", "#15135c"]),
  sky: t("#aeddff", "#0b2350", "#23456f", DEEP),
  lilac: t("#dccdff", "#2a1260", "#4b3683", ["#6a2be0", "#e8263c", "#1438c8", "#ffffff"]),
  lime: t("#d3ee5e", "#15361d", "#33501d", ["#0c3b2e", "#e8263c", "#1438c8", "#ffffff"]),
  coral: t("#ff8b73", "#3b0a18", "#570f20", ["#3b0a18", "#ffffff", "#1438c8", "#ffe39a"]),
  sand: t("#ffe6a8", "#3a2406", "#604316", ["#e8263c", "#1438c8", "#ff7a2f", "#0c3b2e"]),
  mint: t("#b9f0cd", "#0b3a2b", "#1f5a45", ["#0c3b2e", "#ff5d3a", "#1438c8", "#ffffff"]),
} as const;
export type ThemeName = keyof typeof T;
