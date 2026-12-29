import type { PanelTheme } from "@/components/stage/Panel";

// Colours a reader can switch between. Each ramp is one hue in five even steps that move away from its ground,
// so a larger value always stands out more. Steps were checked for even lightness and contrast.
export type Paint = PanelTheme & { id: string; name: string; ramp: [string, string, string, string, string] };

export const PAINTS: Paint[] = [
  { id: "gulal", name: "Gulal", ground: "#47104f", ink: "#ffffff", soft: "#f0cdf2", mark: ["#ffb238", "#ff8fc0", "#8adcf0", "#ffffff"], ramp: ["#b229ad", "#e048b8", "#fe79be", "#feb6cd", "#fee8eb"] },
  { id: "night", name: "Night", ground: "#0b0d2e", ink: "#ffffff", soft: "#c3c8ec", mark: ["#ffb238", "#8adcf0", "#ff5d73", "#5ee0a0"], ramp: ["#2f55c4", "#2f86dd", "#5cb2f2", "#9cd9fc", "#e9f8ff"] },
  { id: "mango", name: "Mango", ground: "#ffe6a8", ink: "#3a2406", soft: "#604316", mark: ["#e8263c", "#1438c8", "#ff7a2f", "#0c3b2e"], ramp: ["#e3770a", "#c65005", "#a91f00", "#7a0e13", "#461115"] },
  { id: "leaf", name: "Leaf", ground: "#b9f0cd", ink: "#0b3a2b", soft: "#1f5a45", mark: ["#0c3b2e", "#ff5d3a", "#1438c8", "#ffffff"], ramp: ["#219e61", "#037f4e", "#085f3d", "#00422b", "#002719"] },
  { id: "rani", name: "Rani pink", ground: "#ffd3df", ink: "#3a0f3f", soft: "#64345f", mark: ["#1438c8", "#e8263c", "#ff7a2f", "#15135c"], ramp: ["#e9548d", "#c22b7f", "#93126b", "#650153", "#350933"] },
  { id: "sky", name: "Sky", ground: "#aeddff", ink: "#0b2350", soft: "#23456f", mark: ["#15135c", "#e8263c", "#1438c8", "#ffffff"], ramp: ["#1289e7", "#0067cf", "#0141ba", "#082987", "#081b49"] },
];
