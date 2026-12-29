import type { PanelTheme } from "./Panel";

// The site uses four colours: navy, blue, green and orange, on white. Lighter and darker steps come from the same four.
export const NAVY = "#12263f", BLUE = "#2360d8", GREEN = "#0b8f63", ORANGE = "#ea580c";
export const SOFT = "#4c5a6e", GREY = "#c9d3df", PALE = "#e8edf3", FRAME = "#f5f7fa";
export const BLUES = ["#dbe6fb", "#9dbbf2", "#5f8ee6", "#2360d8", "#153f96"] as const;
export const GREENS = ["#d8efe6", "#8fd0b7", "#47ad8a", "#0b8f63", "#07583d"] as const;
export const ORANGES = ["#fde5d6", "#f8b48a", "#f2853f", "#ea580c", "#a63c05"] as const;

// Every chart sits in the same frame.
const frame: PanelTheme = { ground: FRAME, ink: NAVY, soft: SOFT, mark: [NAVY, BLUE, GREEN, ORANGE] };
export const T = { storm: frame, space: frame, cobalt: frame, forest: frame, ocean: frame, plum: frame, brick: frame, marigold: frame, lagoon: frame, petal: frame, sky: frame, lilac: frame, lime: frame, coral: frame, sand: frame, mint: frame } as const;
export type ThemeName = keyof typeof T;

// Solid grounds for the tiles on a reader's own board.
const solid = (ground: string): PanelTheme => ({ ground, ink: "#ffffff", soft: "#ffffff", mark: ["#ffffff", GREY, "#9dbbf2", "#f8b48a"] });
export const TILE_T = { navy: solid(NAVY), blue: solid(BLUE), green: solid("#0a7d57"), orange: solid("#c9480a"), light: frame } as const;
export type TileColour = keyof typeof TILE_T;
