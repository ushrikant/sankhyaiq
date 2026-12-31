import { Bars, Columns, Facts, Ladder, Shapes, type PlateSpec } from "./kit";

export const meta = {
  title: "Life on Earth, in fifteen charts",
  intro: "What living things weigh, how far they dive, how high they fly and how much of it all India holds.",
};

// ─── Drawings for plates 11 to 15 ───────────────────────────────────────────

const plex = "font-plex", head = "font-playfair", INK = "var(--ink)", MUTED = "var(--muted)";

// Outlines drawn for SankhyaIQ. w is the width of the shape in its own units
const SHAPE = {
  stego: { w: 139.5, d: "M0 33.3l4 3.8l0 0.8l-0.8 0.9l0.1 0.7l3.7 1.9l0.5 0.7l-0.4 0.8l-6.2 3.7l-0.1 0.5l9.9-3.9l0.8 0.1l0.5 0.5l-0.2 0.9l-5.3 4.8l0.2 0.5l8.8-5.6l6.9 1.2l5.7 0.5l3.9-0.2l8.9-1.4l2.9-0.2l3.3 0.5l4.3 1.1l3.6 3.2l0.5 1.3l1.2 6.1l-0.4 8.7l0.9 2.3l7.3 0l0.9-1.6l2.2-8.4l2-4.5l0.8-0.5l1.2 0.8l2.8 4.5l1.2 7.8l0.7 1.5l0.4 0.4l5.4 0l0.7-0.9l0.5-1.5l0.1-8l-0.6-8l0.8-0.9l10 0.1l0.7 0.4l0.9 6.5l-0.3 10.5l0.9 1.8l4.3 0l0.7-0.9l1.4-12.1l1.6-6.2l0.5-0.6l1.6-0.1l0.6 0.3l2.3 5l0.9 4.7l0.5 8.1l1 1.8l3.5 0l0.9-1.4l0-10.2l-0.6-6.2l0.5-0.9l0.7-0.1l4.3 1.4l7.6 3.1l10 0.2l0.9-0.4l0.5-0.9l-0.1-0.9l-0.7-0.8l-9.1-4.3l-3.4-2.3l-9.8-8.1l-0.5-1.6l0.1-0.6l0.7-0.4l1.1 0.2l2-3.2l-0.5-4.1l-3.7 1.8l-1 2.1l-0.6 0.4l-0.8-0.1l-1.7-1.8l-0.1-1l2.4-4.8l-1.2-5.7l-5 3.3l-1 2.5l-0.9 0.1l-1.4-1l-0.2-0.9l2-6.3l-2.9-7.3l-5.7 5.4l-0.8 4.7l-0.7 0.3l-1-0.4l-0.3-0.7l0.9-7.6l-5-8.4l-5.4 7.7l-0.8 0.4l-0.7-0.3l-6.6-8.4l-4.5 9.1l0.5 3l-0.7 0.9l-0.8-0.2l-6.7-6.1l-2.9 8.3l1.7 5.6l-1.2 1.1l-0.8 0.1l-0.7-1l-5.7-3.9l-1.7 6.7l2.1 5l-1.7 2.2l-1.1 0.2l-0.7-1.1l-4.6-2.1l-0.8 5.5l-0.3 0.6l-5 1.7l-1.3-0.3l-0.6 1l-7.4 2.9l-4.4 1.2l-3.3 0.4l-9.3-0.3l-9-9.6l-0.5 0.4l4 5.8l0 0.8l-0.5 0.5l-0.9-0.1l-7.8-5.3zM132.2 48.3l-0.2 0.5l-0.6 0.2l-0.5-0.2l-0.2-0.6l0.2-0.5l0.6-0.2l0.5 0.2z" },
  trex: { w: 186.1, d: "M183.9 17.3l1.7-1.6l0.5-2.2l-0.8-2.6l-1.9-1.4l-14.9-6.5l-5.4-1.9l-6.2-1l-10.1 0l-2.2 0.6l-1.9 1.1l-1.7 1.6l-1.5 2.3l-11.3 7.3l-3.3 0.5l-16.8 4.4l-17.6 6.3l-3.1 1.8l-35.2-1l-6.5 0.2l-5.7 0.7l-11.8 2.5l-10.8 3.2l-5.9 2.3l-11 5l-0.5 0.8l0.4 0.7l0.6 0.1l13.7-3.5l12-1.9l8.1-0.6l8.2 0l8.2 1.2l8.2 1.9l10.7 3l10.3 3.7l0.6 0.5l0.1 1l-1.4 5.7l-1.5 3.3l-1.6 1.9l-6.3 4.4l-3.2 2.6l-2.6 3.8l-1.3 3l-2.3 8.1l0.2 2.5l-1.4 2.3l-0.1 1.2l0.4 1.2l1.1 1.1l1.3 0.4l9.8 1.5l1.6-0.5l0.9-1.7l-0.7-1.6l-6.9-2.7l-0.8-0.9l0.1-0.8l3.6-8.8l1.2-1.5l2.1-1.5l8.7-3.6l4-2.1l3.7-2.8l4.4-4.1l0.9-0.3l0.8 0.2l4.9 4.2l0.5 1.1l-0.4 0.9l-5.1 4.8l-1.4 1.9l-0.9 2.5l-0.2 2.1l0.3 2.1l2.5 6.7l-0.8 2.3l0.3 1.8l1 1.3l1.6 0.7l11.4 0.5l1.1-0.5l0.7-0.8l0.3-1.2l-0.3-1.1l-1.2-1.1l-6.9-1.8l-1.7-7.6l0.4-0.7l1.5-1.1l7.8-4.6l1.9-1.6l2-2.6l1.2-3l0.5-2.7l0.1-3.9l-0.7-5.8l0.4-1l10.9-4.6l0.9 0.3l2.6 2.4l1.2 0.4l1.6-0.1l4-2l0.9-1.4l2.8-1.4l2.5-2.1l0.1-1.2l-1.1-0.7l-3.1 0.7l-0.8-0.7l0-1l1.6-2.4l1.7-4.1l6.3-7.7l12.3 2.9l5.7 0.7l10.6-0.3l1.3-0.6l0.7-1.1l0-1.4l-0.9-1.2l-3.5-0.9l-0.8-0.9l-21.4-0.6l-1.9-3.4l8 0.4l0.9 2.7l0.9-2.6l2.1 0.1l0.9 2.5l0.8-2.4l2.3 0.2l0.8 2.2l0.7-2.2l2.4 0.2l0.7 2l0.7-1.9l2.6 0.1l0.6 1.8l0.6-1.7l2.7 0.1l0.6 1.6l0.5-1.5zM156.1 5.9l-0.5 1l-1.1 0.3l-0.9-0.5l-0.4-1l0.6-1l1-0.3l1 0.5z" },
  human: { w: 43.3, d: "M4 93.7l-0.3 3.3l1.6 1.9l8 1.1l1.9-1.1l0.3-1.4l-0.7-1.2l-5.1-1.9l-0.6-1.3l9.6-24.4l1.2-0.7l1 0.8l10.5 25.8l0.6 2.9l1.5 1l7.6 1l1.4-0.5l0.8-1.3l-0.2-1.3l-0.8-0.9l-5.6-1.8l-0.7-0.8l-4.5-20l-3-20.9l-1.9-3.5l0.4-8l0.9-0.4l1 0.6l5 10.3l2.6 3.5l2.5 2l1.4 0.3l1.5-0.9l0.4-1.8l-3-3.5l-1.4-2.9l-8.2-23.8l-1.1-1.2l-1.9-1l-3.7-3.8l-0.2-2.8l2.8-3.8l0.6-2.2l0-2.3l-0.8-2.6l-1.2-1.9l-1.7-1.4l-2.2-0.8l-2.1 0l-2.2 0.8l-1.9 1.7l-1.1 2l-0.6 2.6l0.1 2.7l1.2 2.8l2 2.3l-0.1 2.8l-3.8 3.9l-2.2 1.3l-0.9 1.3l-8.5 26.8l-0.2 2.9l1.1 2.7l2.2 2.8l1.1 0.3l1.1-0.3l1.1-2l-1.8-3.6l0.3-1.9l4.6-10.5l0.9-0.6l1 0.4l0.4 8.5l-1.1 3l-3.1 21.8l-4.2 17.3z" },
  snowleopard: { w: 149.6, d: "M54.3 46.6l0.5 0.7l-0.2 0.8l-3.2 2.9l-4.2 4.8l-0.2 1.6l1.1 1.3l1 0.3l1.1-0.3l6.5-6.1l8.1-4l3.6-2.4l8.8-9.5l1.7-2.9l11.8-3.9l17.3-2.7l3.1 1.6l10.6 2.4l3.6 0.1l4.3-1l13.8-5.2l0.5-0.7l0.1-1.1l-0.4-1l-0.6-0.6l-1.4-0.3l-4.5 1.1l-0.8-0.6l-0.1-0.9l5.7-3.3l6.8-3.1l0.8-1.2l0-1.5l-1-1.1l-1.4-0.3l-5.7 2.2l-0.8 0l-0.5-0.5l-0.7-1.9l-2.2-1.8l-0.5-2.5l-2.1-2.8l-0.1-1.7l-0.6-1.1l-0.9-0.4l-1 0.1l-1.6 1.6l-1.2 0.3l-0.6-0.2l-1.1-1.1l-1.3-0.3l-1.5 0.9l-0.4 1.8l-0.4 0.6l-9 4.3l-6.1-0.4l-7.1 1.3l-15.3 5.3l-19.4 5.8l-3.3 1.6l-12.5-0.3l-0.7 7.4l3.8-0.4l4.9 0.2l0.8 0.5l0.1 1.1l-2.9 6l-2.1 2.8l-2.5 1.7l-6 2.7l-3.7 2.3l-4.7 3.5l-0.5 1l0 1.2l1 1.3l1.7 0.2l7.4-4.5l5.6-1.9zM128 17.2l-0.3-0.7l0.2-0.7l1.9-1.4l2.1 0.2l0.7 0.6l0 0.9l-0.5 0.6l-3 0.7zM77.1 26.6l-1.5 0.4l-1.6-0.6l-0.9-1.2l0.3-1.2l1.5-0.8l1.9 0.6l0.9 1.5zM84.6 22.5l-1.1 1.1l-1.6 0.3l-1.4-0.6l-0.5-1.2l0.9-1.4l1.9-0.5l1.6 0.8zM92 21l-1.4 0.6l-1.7-0.4l-1-1.1l0.1-1.3l1.4-0.9l1.9 0.3l1.1 1.4zM100 18.1l-1.2 1l-1.6 0l-1.4-0.7l-0.3-1.3l1.1-1.2l1.9-0.2l1.5 0.9zM85.9 28.5l-1.2 0.7l-1.7-0.1l-1.2-1l-0.1-1.4l1.2-1l1.9 0.1l1.3 1.2zM93.2 26.8l-1.4 0.3l-1.6-0.8l-0.8-1.3l0.4-1.3l1.5-0.5l1.8 0.7l0.8 1.6zM102.4 21.8l-0.6 1.3l-1.6 0.8l-1.6-0.2l-0.7-1.1l0.5-1.5l1.7-0.9l1.7 0.3zM108.4 15.2l-1.2 0.9l-1.7-0.1l-1.3-1.1l-0.1-1.3l1.2-1l1.9 0.1l1.3 1.1zM78.4 31l-1 1.1l-1.7 0.2l-1.4-0.7l-0.5-1.3l0.9-1.2l1.9-0.3l1.6 0.8zM70.7 27l-1.5 0.1l-1.5-0.9l-0.6-1.5l0.4-1.2l1.5-0.4l1.7 1l0.7 1.6zM110.9 21.7l-0.9 1.1l-1.7 0.3l-1.5-0.7l-0.5-1.3l0.9-1.3l1.8-0.3l1.6 0.7zM132 7l-0.3 0.6l-0.7 0.3l-0.6-0.3l-0.3-0.7l0.3-0.6l0.7-0.3l0.7 0.3zM50 21.4l-2.9 0.6l-4.6 1.9l0.2 0.5l-0.7 8l7.3-3.4zM41.6 24.3l-7.4 3l-0.8 7.9l3.1-0.5l4.3-1.7zM33 27.5l-7.3 0l-0.8 7.8l7.4 0.1zM24.6 27.4l-6.3-1.8l-3.6-2.1l-6.9-5.4l-4.9-4.7l-1.4-0.2l-1.2 0.9l-0.2 1.5l2.6 5.8l2.2 2.9l2.7 2.8l0.7-7.5l0.5-0.5l0.5 0.3l-0.8 8.5l4.9 3.7l2 1.2l0.7-7l0.7-0.5l0.4 0.6l-0.7 7.4l3.8 1.2l3.5 0.7zM76.6 24.8l-1.6-0.7l-0.8 0.2l-0.3 0.5l0.6 0.9l1.3 0.5l1-0.5zM83.3 21.2l-1.8 0.1l-0.6 0.6l0 0.6l1 0.5l1.3-0.2l0.6-0.9zM91.3 19.4l-1.7-0.7l-0.7 0.3l-0.3 0.5l0.7 0.9l1.2 0.3l1-0.4zM99 16.8l-1.8-0.3l-0.7 0.5l-0.2 0.6l0.8 0.7l1.3 0l0.9-0.7zM85.2 27.1l-1.7-0.6l-0.8 0.3l-0.3 0.5l0.6 0.8l1.3 0.3l1-0.5zM93 25.3l-0.5-0.7l-0.9-0.5l-0.8 0l-0.5 0.4l0.3 1l1.1 0.7l1-0.1zM101.2 21.1l-0.9-0.1l-0.9 0.3l-0.6 0.7l0 0.7l0.9 0.4l1.2-0.4l0.7-0.8zM107.7 14.1l-0.6-0.6l-1-0.2l-0.9 0.3l-0.4 0.6l0.6 0.8l1.2 0.3l1-0.4zM77.5 30.1l-0.7-0.4l-1-0.1l-0.9 0.4l-0.2 0.7l0.6 0.6l1.3 0.2l0.9-0.6zM70.5 25.7l-0.2-0.8l-0.7-0.7l-1-0.3l-0.6 0.3l0 1l0.8 0.9l1.1 0.2zM110.1 20.9l-0.8-0.5l-1-0.1l-0.9 0.4l-0.3 0.6l0.7 0.7l1.2 0.2l1-0.5z" },
  kangaroo: { w: 94.7, d: "M43.8 36.8l-0.9 2.7l-3.2 1.7l-4.2 1.1l-5.9-0.3l-6.3-1.4l-5.9-2.4l-6.2-3.6l-4.3-3.1l-5.7-5l-0.7-0.1l-0.5 0.6l0.2 0.7l3.8 4.9l3.6 4l5.6 4.6l6.3 4l8.7 3.5l7.1 1.4l5.4-0.2l7.1-2.1l4.3 0.8l4.8 2.4l0.4 0.8l-0.3 0.7l-5.7 4.6l-0.4 1.9l0.6 1.3l11.6 3.5l2.8 0.2l2.8-0.5l4.4-1.7l0.4-0.5l-0.1-0.7l-0.8-0.4l-6.5 0.7l-5-1.4l-1.7-0.7l-0.4-0.6l0.3-0.9l4.5-3.3l1.3-2.2l0.3-1.8l-0.3-2l-2-4.5l0-0.7l8.7-6.6l0.8 0.3l1.6 2.6l1.6 1.4l4.7 1.4l1-0.2l0.5-0.8l-0.3-0.9l-3.7-1.8l-0.4-0.6l0.2-0.7l0.8-0.4l3.2 0.7l3.9-0.7l0.8-0.5l0.3-0.9l-1-1l-4.7-0.2l-1.3-1.9l-0.8-1.9l0.1-0.7l1.6-1.9l0.8-2.2l4-6.3l2.6 0.1l4.9 1l1.1-0.4l0.5-0.9l-0.1-1.3l-1.6-1.5l-5.8-3.7l1-7.5l-0.6-4.5l-0.6-0.3l-0.6 0.3l-1.5 2.9l-0.6 2.2l-0.7 0.6l-0.9-0.4l-2.5-4.8l-0.8-0.2l-0.6 0.5l-0.6 4l0.9 3l2.1 4.8l-0.7 2l-4.2 3.4l-3.2 0.5l-11 5.3l-14.6 8.6l-2.5 2.2zM87.8 14.3l-0.3 0.7l-0.6 0.2l-0.6-0.3l-0.3-0.6l0.3-0.6l0.7-0.3l0.6 0.3z" },
  jumper: { w: 55.9, d: "M3.1 32.3l-2.9 8.3l-0.2 2.1l0.5 1.5l1.2 1.9l9.6 5.5l5.7 2.7l5.8 1.7l5.9 0.9l10.7 0.9l6.5 0.2l1.1-0.3l1.8-1.7l3.4-6.5l-0.1-2.2l1.4-1.7l2.4-6.8l-0.1-1.1l-0.6-0.8l-1.3-0.4l-1.1 0.6l-3.4 6.1l-5.4 0.2l-4-0.9l-11.4-5.9l-5.9-1.2l-5.9-0.2l-0.7-0.4l-0.2-0.8l1.7-2.4l2-2l5.5 2.3l5.1 0.2l8.1-1.7l5.1-2.4l0.6-0.8l0.1-1.2l-0.5-0.9l-0.9-0.5l-5.4 1.6l-7.5 0.9l-3.9-0.8l-1.8-1.3l-0.3-1l0.7-1l9.3-2.1l9.9-4.1l6.3-3.5l0.5-1.2l-0.2-1.2l-0.9-0.8l-1.2-0.1l-14.4 5.3l-3.9 0.7l-4.5 0.1l-0.7-0.9l0.7-2.1l2.9-1.6l1.7-2.4l0.6-2.1l-0.2-2.1l-1.1-2.6l-2-1.7l-2.7-0.6l-2.4 0.7l-1.7 1.7l-1.1 2.4l-0.2 2.2l0.8 2.8l-0.1 0.7l-3.2 3.6l-2.6 1l-2 1.8l-7.2 11.8zM20.8 46.7l-0.5-1l0.6-1l4.7-0.2l2.6 0.4l10.3 3.3l3.1 0.4l5.1-0.2l0.7 0.5l0.2 0.7l-2.5 3.5l-3.2-0.1l-4.4-0.6l-7.6-1.9l-4.7-1.6z" },
  flea: { w: 38.5, d: "M5.3 12.2l0.3 2.8l-4.6 9.7l-1 3.5l0.1 1.2l0.5 1.3l3.3 3l0.4-0.2l0.1-0.4l-2.6-3.1l-0.2-1.6l0.5-1.9l1.1-2.2l3.9-6.5l2.8 1.4l2.9 0.7l4.4 0.6l4.6 0.2l0.1 2.2l-0.3 1.9l-0.7 1.3l-2.7 3.5l-0.4 1.4l0.8 1.3l2.5 1.7l0.2-0.2l0-0.3l-2.1-1.8l-0.2-1l0.7-1l2.5-2.7l1-1.4l0.6-1.6l0.7-3.8l4.5-1.8l0.4 0.2l0.7 2.4l0.1 1.8l-0.4 1.1l-1.8 3.1l-0.2 1.3l0.7 1.2l2 1.8l0.2-0.5l-1.6-1.7l-0.4-0.8l0.3-0.8l2.1-3l0.6-1.4l0.1-2.3l-0.5-3.8l1.5-1.3l0.7 0l2 3.5l0.2 2l-1 3.9l0.2 0.4l0.4-0.2l1.6-4.5l0-1.3l-0.6-2.5l0.5 0l1.2 1.7l0.5-0.3l-1.7-3.7l1.2-1.9l0.2-1.1l-0.5-1.7l-1-1.6l-1.7-1.3l-2-0.9l-1.8-2l-2.9-2l-3.2-1.4l-3.7-0.7l-3.9 0l-2.7 0.5l-3.6 1.5l-3.1 2.1l-1.4 2.1l-0.9 2.6zM12.3 2l0.3-0.1l0.2 0.3l-1.6 5.3l-0.4 2.4l0.1 2.7l1 6.7l-0.3 0.3l-0.3-0.2l-0.9-5.8l-0.2-3.8l0.4-2.4zM16.8 1.5l0.3-0.2l0.2 0.4l-1.6 5.7l-0.4 2.5l0.1 2.7l1 6.7l-0.3 0.3l-0.3-0.2l-0.9-5.8l-0.2-3.8l0.4-2.5zM21.2 1.4l0.4-0.2l0.2 0.4l-1.6 5.8l-0.4 2.5l0.1 2.7l1 6.7l-0.3 0.3l-0.3-0.2l-0.9-5.8l-0.2-3.8l0.4-2.6zM25.7 1.9l0.4-0.1l0.2 0.3l-1.6 5.4l-0.4 2.4l0.1 2.7l1 6.7l-0.3 0.3l-0.3-0.2l-0.9-5.8l-0.2-3.8l0.4-2.4zM35.6 10.3l-0.2 0.4l-0.4 0.2l-0.4-0.2l-0.2-0.4l0.2-0.4l0.4-0.2l0.4 0.2z" },
  octopus: { w: 149.0, d: "M6.4 101.4l-1.5-1.5l-3.1-7.1l-1.4-0.3l-0.4 1l1.7 6.5l1.8 3.6l2.8 1.7l3.8 0.2l5.3-1.3l5.1-2.1l2.9-2.2l5.2-6.3l2.3-2.1l6.3-4.5l1.5 0l0.9 1.5l-1.1 5.6l-0.9 13.2l-1.2 2.9l-3.9 2.6l-2.7 0.8l-2.4 0.1l-1.4-1.4l-2.9-7.2l-1.2-0.4l-0.6 0.8l1.9 8.2l1.2 2.2l1.1 1l1.7 0.7l3.1 0.3l5.7-1.2l3.5-1.8l3.3-3.5l1.6-0.3l-0.8-2.1l2.3-13.6l1.2-3.8l2.9-4l6.5-6.9l1.6-0.3l1.1 1.4l-0.8 10.7l1.1 17.7l-0.1 2.9l-0.8 3.1l-1.2 1.4l-2.2 1.3l-2.4 0.8l-2.1 0.1l-1.2-1.3l-2.6-7.3l-0.9-0.4l-1.6 0.4l0.8 1.2l1.9 8.5l1.7 2.2l1.8 0.7l3 0.2l3.3-0.6l3.3-1.4l3-2.4l1.5-2.5l0.8-3l0.5-4l0-14.3l0.5-5.5l4.6-13.9l1.9-8.3l0.6-0.8l1-0.3l1.4 1.1l1.9 8.3l4.6 13.9l0.9 23.3l0.9 3.5l1.7 2.8l2.7 2.1l3.5 1.4l4.7 0.6l2.9-0.7l2.1-2.4l1.9-8.5l0.8-1.2l-1.6-0.4l-0.9 0.4l-2.6 7.3l-1.2 1.3l-2.1-0.1l-2.4-0.8l-2.2-1.3l-1.2-1.4l-0.8-3.1l-0.2-2.9l1.2-17.7l-0.9-10.7l0.5-1l1.1-0.5l1.1 0.4l6.6 6.9l2.8 4l1.3 3.8l2.3 13.6l-0.8 2.1l1.6 0.3l3.3 3.5l3.5 1.8l5.3 1.2l3.7-0.3l2.2-1.3l1.1-1.6l2.3-9.4l-0.8-0.7l-0.9 0.5l-2.9 7.2l-1.3 1.4l-4.1-0.5l-4.7-2.6l-1.1-1.6l-0.8-3.7l-0.6-11.2l-1-5.6l0.4-1.3l1-0.4l0.9 0.2l6.3 4.5l2.4 2.1l5.2 6.3l2.9 2.3l5 2l5.4 1.3l3.7-0.2l2.8-1.6l1.8-3.7l1.7-7l-0.8-0.6l-0.9 0.4l-3.2 7.1l-1.5 1.5l-4.3-0.6l-5.6-2.7l-2.3-2.2l-5-8.7l-14.7-14.3l-5.1-6.7l-0.2-1.4l0.7-0.9l1.1-0.2l8.4 2.5l6.5 1.1l4.6 0.1l3.9-0.8l5.4-2.9l4.2-3.7l1.9-3.1l0.2-3l-1.9-2.8l-3.9-3.9l-0.8-0.1l-0.5 1.1l3.8 5.4l0.3 1l-0.4 0.9l-2.7 2.5l-4.3 2.3l-3.8 0.9l-3.2-0.2l-5.4-1.2l-7.2-2.9l-15.1-10.3l-0.7-1.4l1.3-8.5l0-9.6l-1.2-7.6l-2.5-6.6l-4-5.1l-3.5-3l-4-2.5l-6.2-2.1l-1.9-0.2l-3.9 0.6l-4.1 1.7l-5.8 4l-4.5 4.7l-2.2 4l-1.5 4.6l-1.2 7.5l0.1 9.6l1.2 8.5l-0.6 1.3l-15.2 10.4l-7.1 2.9l-5.4 1.2l-3.2 0.2l-3.8-0.9l-4.4-2.3l-2.7-2.5l-0.3-0.9l0.2-1l3.9-5.4l-0.5-1.1l-0.9 0.2l-5.3 5.6l-0.6 2.8l0.4 1.5l1.7 2.6l4.4 3.9l5.1 2.8l4.1 0.9l4.7-0.1l6.4-1.1l8.6-2.5l1.3 0.5l0.4 1.1l-1.2 2.3l-4.1 5.3l-14.8 14.3l-5.6 9.6l-5.8 3.5l-3 1zM67.7 43.3l-1.1 2.1l-2.2 0.6l-2.1-1.1l-0.7-2.2l1.1-2.1l2.3-0.7l2 1.1zM87.4 43.1l-1 2.2l-2.2 0.7l-2.2-1l-0.8-2.2l1-2.1l2.3-0.8l2.1 1z" },
  cow: { w: 156.0, d: "M7.1 59.1l0.4-0.9l0.9-0.5l1.2 0.1l0.7 0.7l5.1 15.8l0 3.3l-1.7 6.6l-0.5 3.8l1.4 9.7l-0.5 14.3l9.5-0.3l-2.5-18.9l0.1-3.6l1.3-3l7-11.2l1.5-0.9l1.6 0.9l1 3.6l-2.6 10.1l0.1 3.4l1.1 5.4l-0.9 14.2l0.5 0.3l9.2-0.2l-1.5-13.1l-1.1-5.2l0-3.2l5.8-9.2l2.7-8.5l2.3-2.1l1.1-0.4l25.5 1.8l15.1-0.7l1.3 0.4l3.8 7.9l1.9 6.3l0.1 6.1l-0.2 4.5l-0.5 1.2l-0.6 13.9l0.4 0.5l10-0.3l-1.8-15l2.7-16l1-1.1l1.5 0l0.7 0.8l1.1 2.9l0.6 4.5l-1 23.9l0.5 0.3l8.5 0l0.2-0.5l-1.7-14.3l1.5-15l-1.2-18.3l3.8-7.3l6.6-9.7l0.4-2l-0.6-2.5l0.2-1.1l2.1-2.8l1.8-0.2l12.6 9.6l3.9 2.4l1.7 0l1.6-0.5l1.3-1.2l0.7-1.5l-0.2-2.7l-2.4-3.7l-7-9.1l-9.1-10l2.1-6.3l8.1-10.3l-0.7-0.2l-6.8 5.1l-2.9 2.5l-2.7 3.8l-1.6 0.3l-1.3-1.4l0.7-3.2l7.1-11.6l-0.6-0.3l-2.2 1.6l-5.2 5.1l-3.2 4.7l-1.1 3.6l0 6l-0.5 1l-6.4 3.7l-7.1 3.1l-1.7-0.6l-2.6-5l-2.9-3.4l-2.3-1.6l-2.3-0.3l-3.6 1.2l-3 2.3l-2.1 3.4l-1.5 4.2l-1.1 0.7l-13.9 0.1l-50.2 2.3l-4.6 1.3l-6.2 4l-3.3-0.7l-1.9 0.5l-1.6 2l-4 14.9l-0.8 6.6l-0.3 12.6l-2.8 9.6l0.1 3.9l1.3 6.2l1 0.9l1.2-0.8l2.7-9.3l-0.1-16.4z" },
  giraffe: { w: 143.4, d: "M0.7 162.5l0.9 0.7l1-0.4l1.6-5.3l0.8-5.2l0.1-13.7l1.2-3.7l1.9-0.6l1.2 1.4l4.1 20.5l-0.2 4l-2.3 10.1l1.2 8.6l-0.8 10.8l10.6 0l-1.9-9.7l-1.2-1.6l-0.6-7.4l9.3-20.5l1.6-0.9l1.6 1l2.2 6.7l-2.7 12.9l1.6 8.7l-0.9 10.7l0.5 0.4l9.9 0l0.3-0.6l-1.8-9.2l-1.5-1.6l-1.4-7.1l0.6-2.8l4.8-10.8l0.8-5.2l0.6-11.4l1.2-0.9l23.5-4.1l1.2 1l3.1 9l2.5 11.3l0.4 19.6l-0.6 1.5l-0.6 11l10.1 0.3l0.6-0.4l-2.4-12.5l2.4-25.7l0.5-1.1l1.3-0.5l1.3 0.7l0.6 1.9l1.5 11.6l0.4 13l-0.8 1.6l-0.6 11l0.5 0.4l10.1-0.2l-1.8-11.1l-0.9-1.6l0.8-25.8l-2.5-29l1.1-4.1l0.1-3.5l11-37.4l12.4-50.3l0.9-1.1l1.4-0.2l16.7 7.1l2.8-0.7l1.4-2.6l-0.3-1.9l-1.1-1.5l-20.4-14.2l-0.6-10.2l-0.7-1.2l-1.4-0.3l-2.4 1.1l-2.8-1.3l-1.5 0.9l-0.3 1.3l2.1 9.1l-1.8 3l-1.3 0.5l-4.3-1.1l-3.1 0.3l-2.9 1.7l-2.7 3.4l0.1 1l0.8 0.5l5.5-0.8l5.1 0.5l0.8 1.6l-1.1 4l-8.8 28.3l-5.3 13.8l-5.8 10.9l-14 20.3l-1 0.7l-52.4 14.5l-3.4 1.5l-3.9 3l-2.8-0.2l-1.5 0.6l-6 11.2l-2.6 7.3l-1.6 14.5z" },
  crane: { w: 105.2, d: "M0 58.8l0.6 0.8l4.4 1.4l0.7 0.7l-0.1 1.1l-2.7 3.6l0.5 0.5l2.8-0.5l8.5-2.7l9.6-2.3l2.7-1.1l1.9-1.5l5.6 1.7l8.4 1.4l2.7 6.2l0.8 4.8l-2.2 8.9l-0.5 3.5l0.3 5.3l1.6 9.8l-0.5 0.8l-3.4 1.8l-0.1 0.7l0.5 0.3l4.8-1.3l6.9 0.9l0.7-0.5l-0.3-0.8l-5.3-1.5l-0.7-0.6l-1.8-13.2l0.4-4.5l2.7-10.7l0.4-9.3l0.9-0.8l2.5 0l5.5 7.4l3 6.1l1.2 3.8l0.2 5.2l-2.6 10.6l0.1 1.2l0.6 0.6l6.5 2l0.3-0.5l-0.2-0.5l-4.2-2.2l-0.6-0.7l2.6-10.2l0.1-4.6l-0.7-2.9l-5.4-15.2l0-0.8l0.6-0.6l6.9-2.8l4.9-3.2l2.1-2.5l0.4-2.1l5.6-5.8l3-4.5l1.9-6.3l0.5-7.6l-0.6-3.5l-2.5-7.1l-0.1-2l0.6-2l3-4.6l3.2-1.2l6.6 1l8.9 2.1l0.4-0.5l-7.7-3.6l-8-2.8l-2-1.2l-2.1-0.1l-1.8 0.9l-0.7 1l-0.4 1.6l-3.2 5.7l-0.9 3.3l0.2 3.3l2.3 8.5l-0.4 5.1l-0.9 3.7l-1.7 3.2l-1.5 1.6l-8.9 5.6l-0.9 0.1l-3.7-1.8l-4.6-1.4l-6.6-1.1l-7 0l-7.3 1.2l-8.2 3l-4.9 2.6l-3.1 2.2l-5 0.8l-6.6 2.4l-6.9 4.1l-1.9 1.8zM88 2.7l-0.3 0.6l-0.7 0.1l-0.6-0.3l-0.1-0.7l0.3-0.6l0.7-0.1l0.6 0.3zM28.3 51.6l-0.5-0.7l0.6-0.5l11 1.8l4.6 0.2l4.6-0.7l11-3.2l0.7 0.5l-0.4 0.6l-9.4 2.8l-6.4 1.2l-4.8-0.2zM32.2 56.5l-0.5-0.7l0.6-0.5l9.6 1.4l4.1 0.1l4.3-0.6l10.3-2.8l0.7 0.5l-0.4 0.6l-8.9 2.4l-5.9 1.1l-4.3-0.1z" },
};
const Shape = ({ n, x, y, k = 1, c }: { n: keyof typeof SHAPE; x: number; y: number; k?: number; c: string }) => (
  <path d={SHAPE[n].d} transform={`translate(${x} ${y})${k === 1 ? "" : ` scale(${k})`}`} fill={c} fillRule="evenodd" />
);

// Two rows of footprints on one scale. One print is one million years
function DeepTime() {
  const step = 5.42, x0 = 18;
  const track = (n: number, y: number, c: string) =>
    Array.from({ length: n }).map((_, i) => <ellipse key={i} cx={x0 + i * step} cy={y + (i % 2) * 8} rx={2.7} ry={2.1} fill={c} />);
  return (
    <svg viewBox="0 0 460 366" className="w-full h-auto" role="img" aria-label="77 million years separate Stegosaurus from Tyrannosaurus rex. 66 million years separate Tyrannosaurus rex from today.">
      <Shape n="stego" x={8} y={44} c="var(--strong)" />
      <Shape n="trex" x={262} y={22.5} c="var(--strong)" />
      {track(77, 122, "var(--strong)")}
      <text x={12} y={168} className={plex} fontSize={19} fontWeight={600} fill={INK}>Stegosaurus</text>
      <text x={440} y={168} textAnchor="end" className={plex} fontSize={19} fontWeight={600} fill={INK}>T. rex</text>
      <text x={240} y={168} textAnchor="middle" className={head} fontSize={38} fill={INK}>77<tspan className={plex} fontSize={19} dx={7} fill={MUTED}>million years</tspan></text>
      <path d="M8 190H452" stroke="var(--pale)" strokeWidth={2} />
      <Shape n="trex" x={8} y={208.5} c="var(--strong)" />
      <Shape n="human" x={362} y={271} k={0.27} c="var(--hl)" />
      {track(66, 308, "var(--hl)")}
      <text x={12} y={354} className={plex} fontSize={19} fontWeight={600} fill={INK}>T. rex</text>
      <text x={380} y={354} textAnchor="end" className={plex} fontSize={19} fontWeight={600} fill={INK}>You, today</text>
      <text x={180} y={354} textAnchor="middle" className={head} fontSize={38} fill={INK}>66<tspan className={plex} fontSize={19} dx={7} fill={MUTED}>million years</tspan></text>
    </svg>
  );
}

// A pond with one lily pad for each Ramsar site
const LISTED: [number, number][] = [[1981, 2], [1990, 4], [2002, 13], [2005, 6], [2012, 1], [2019, 11], [2020, 5], [2021, 14], [2022, 19], [2023, 7], [2024, 3], [2025, 11], [2026, 7]];
function LilyPond() {
  const H = 30, x0 = 74, gap = 16.6;
  return (
    <svg viewBox="0 0 400 424" className="w-full h-auto" role="img" aria-label={"Ramsar sites listed in India by year: " + LISTED.map(([y, n]) => `${y} ${n}`).join(", ")}>
      <path d="M54 8C130 -4 300 0 384 10C402 90 396 180 398 260C400 330 398 380 386 414C280 426 150 424 56 414C46 300 50 120 54 8Z" fill="var(--soft)" opacity={0.42} />
      {[[322, 112, 52], [300, 150, 60], [226, 402, 52]].map(([x, y, w]) => <path key={x} d={`M${x} ${y}q${w / 4} -7 ${w / 2} 0t${w / 2} 0`} fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />)}
      {LISTED.map(([y, n], r) => {
        const cy = 22 + r * H + (r > 4 ? 8 : 0), recent = y >= 2019;
        return (
          <g key={y}>
            <text x={44} y={cy + 6} textAnchor="end" className={plex} fontSize={16.500} fontWeight={recent ? 600 : 400} fill={INK}>{y}</text>
            {Array.from({ length: n }).map((_, i) => (
              <g key={i} transform={`translate(${(x0 + i * gap).toFixed(1)} ${cy}) rotate(${(i * 73 + r * 40) % 360})`}>
                <path d="M0 0L7.4 -2.6A7.9 7.9 0 1 1 5.6 -5.5Z" fill={recent ? "var(--strong)" : "var(--mid)"} />
                {(i * 5 + r) % 9 === 0 && <path d="M0 2.600C-3.400 1.400 -4.400 -1.400 -3.600 -3.200C-2.400 -2.600 -1.500 -1.800 -1 -1C-1 -2.600 -0.600 -4 0 -4.900C0.600 -4 1 -2.600 1 -1C1.500 -1.800 2.400 -2.600 3.600 -3.200C4.400 -1.400 3.400 1.400 0 2.600Z" fill="#fff" />}
              </g>
            ))}
          </g>
        );
      })}
      <text x={208} y={48} className={head} fontSize={42} fill={INK}>26</text>
      <text x={264} y={46} className={plex} fontSize={17.500} fill={INK}>before 2019</text>
      <text x={208} y={330} className={head} fontSize={56} fill="var(--hl)">77</text>
      <text x={282} y={327} className={plex} fontSize={17.500} fontWeight={600} fill={INK}>since 2019</text>
      <Shape n="crane" x={296} y={345} k={0.62} c="var(--deep)" />
    </svg>
  );
}

// Four leaps from one starting line, 24.2 units to the metre
function Leaps() {
  const q = 24.2, x0 = 34;
  const halo = { stroke: "var(--wash)", strokeWidth: 7, strokeLinejoin: "round" as const, paintOrder: "stroke" };
  const rows = [
    { y: 128, m: 15.24, h: 66, sh: "snowleopard" as const, sx: 142, sy: 9, c: "var(--hl)" },
    { y: 224, m: 9, h: 46, sh: "kangaroo" as const, sx: 96, sy: 129, c: "var(--strong)", n: "9 m", t: "Red kangaroo" },
    { y: 312, m: 8.95, h: 36, sh: "jumper" as const, sx: 116, sy: 230, c: "var(--strong)", n: "8.95 m", t: "Men's world record" },
    { y: 366, m: 0.33, h: 9, sh: "flea" as const, sx: 58, sy: 330, c: "var(--strong)", n: "33 cm", t: "Flea" },
  ];
  return (
    <svg viewBox="0 0 420 398" className="w-full h-auto" role="img" aria-label="Longest leaps to one scale: snow leopard 15 metres, red kangaroo 9 metres, men's world record 8.95 metres, flea 33 centimetres">
      {[5, 10, 15].map((m) => (
        <g key={m}>
          <path d={`M${x0 + m * q} 8V372`} stroke="var(--soft)" strokeWidth={1.500} strokeDasharray="1 6" strokeLinecap="round" />
          <text x={x0 + m * q} y={392} textAnchor="middle" className={plex} fontSize={17} fill={MUTED}>{m} m</text>
        </g>
      ))}
      {rows.map((r) => {
        const x1 = x0 + r.m * q;
        return (
          <g key={r.sh}>
            <path d={`M0 ${r.y}H${x0}V${r.y + 7}H0Z`} fill="var(--deep)" />
            <path d={`M${x0} ${r.y + 3}H412`} stroke="var(--pale)" strokeWidth={3} strokeLinecap="round" />
            <path d={`M${x0} ${r.y}Q${(x0 + x1) / 2} ${r.y - 2 * r.h} ${x1} ${r.y}`} fill="none" stroke={r.c} strokeWidth={3.500} strokeDasharray={r.m > 1 ? "0.1 7.500" : undefined} strokeLinecap="round" />
            <circle cx={x1} cy={r.y + 1} r={r.m > 1 ? 5 : 3} fill={r.c} />
            <Shape n={r.sh} x={r.sx} y={r.sy} c={r.c} />
            {r.n && <text x={r.m > 1 ? x1 + 16 : 106} y={r.m > 1 ? r.y - 30 : r.y - 6} className={head} fontSize={r.m > 1 ? 30 : 27} fill={INK} {...halo}>{r.n}</text>}
            {r.t && <text x={r.m > 1 ? x1 + 16 : 188} y={r.y - 8} className={plex} fontSize={17} fill={INK} {...halo}>{r.t}</text>}
          </g>
        );
      })}
      <text x={218} y={118} textAnchor="middle" className={head} fontSize={42} fill={INK} {...halo}>15 m<tspan className={plex} fontSize={18} dx={8} fontWeight={600}>Snow leopard</tspan></text>
    </svg>
  );
}

// India's land as one square field of 364 units. Every patch of forest has its true area and its true share of tree crowns
const CROWNS: Record<string, number[]> = {
  v: [16.1,34.8,6.1,58.8,55.4,5.6,55.0,4.2,5.8,19.9,61.4,6.3,15.4,5.7,6.8,41.1,37.4,6.6,58.9,24.4,7.0,40.9,56.5,5.9,1.9,22.0,5.7,29.5,20.6,6.1,1.6,48.7,6.8,33.9,3.8,7.3,46.1,18.4,6.6,1.7,3.4,7.2,27.2,49.4,7.2,62.0,39.0,7.0,4.6,35.0,5.3,38.4,26.9,6.8,13.1,51.9,7.3,4.8,61.4,7.5,28.6,39.4,5.9,12.8,18.3,7.5,54.0,46.7,5.3,38.8,12.3,7.2,54.7,33.1,7.4,44.6,47.5,7.5,44.5,1.6,6.6,60.6,13.2,5.4,25.5,30.0,5.5,28.6,58.4,6.4,20.6,42.2,6.4,50.3,62.7,7.0,21.0,22.1,7.2,22.8,1.9,5.8,7.3,47.1,6.3,62.2,48.0,6.7],
  m: [69.0,81.9,6.9,15.2,1.7,6.2,107.2,4.0,5.2,15.6,80.8,6.3,107.3,105.1,6.4,65.4,27.3,6.2,97.7,60.6,5.7,16.1,48.3,6.2,43.3,16.3,6.9,47.9,51.9,5.3,45.0,107.0,5.1,100.4,34.8,6.6,7.2,107.5,6.8,74.1,59.7,6.8,79.1,9.3,7.1,67.1,106.2,6.0,42.1,75.6,5.6,109.8,83.4,7.1,27.6,63.1,7.2,30.0,31.4,5.3,86.5,92.1,7.1,4.4,62.7,7.3,16.0,19.7,5.7,23.5,107.1,5.9,58.0,4.2,6.6,53.3,88.5,5.6,33.4,90.0,5.7,93.3,20.7,7.0,50.7,32.5,6.8,61.9,43.0,6.4,4.9,30.7,6.6,85.7,72.1,7.1,1.5,14.4,7.0,34.8,52.0,6.2,103.0,73.5,6.8,78.6,22.5,5.1,108.7,21.4,5.4,80.7,39.4,5.5,1.6,42.0,6.9,92.1,107.3,6.3,61.3,66.3,5.2,100.4,48.7,6.2,109.6,66.2,7.3,54.8,74.5,7.3,55.4,15.8,5.2,80.2,50.6,6.4,97.6,86.3,6.3,32.9,9.2,5.6,24.5,43.6,5.5,22.9,91.6,7.1,92.0,4.3,5.7,38.5,41.2,6.1,75.4,92.4,6.5,88.6,33.1,5.6,29.1,79.0,5.8,67.8,16.1,6.2,6.5,96.3,7.2,45.2,63.8,6.4,19.5,68.8,5.3,67.3,52.1,7.2],
  o: [26.0,105.3,5.2,108.5,8.3,5.2,11.8,10.7,6.7,105.9,83.0,5.6,54.4,58.6,6.6,7.0,61.5,6.1,52.8,15.3,6.4,69.5,105.6,6.5,99.2,47.4,5.5,76.2,77.1,6.2,44.6,84.5,6.7,4.7,39.1,6.1,97.5,107.8,7.0,73.0,40.2,5.5,33.4,16.7,5.4,82.1,11.7,6.4,30.5,47.8,6.2,54.8,33.2,5.6,34.6,67.7,5.9,49.5,108.2,5.5,90.2,60.7,6.1,8.7,90.9,5.0,94.8,28.6,6.4,88.7,93.3,5.3,19.1,78.3,6.2,38.5,31.0,5.1,66.8,3.3,6.5,92.3,77.3,5.9,106.4,65.3,5.0],
  s: [19.5,16.0,1.5,36.0,35.7,2.0,11.9,40.2,1.5,39.5,8.2,1.5,3.6,25.0,2.0,10.1,3.8,1.7,36.1,21.2,1.5,23.7,1.9,1.9,22.5,27.6,1.6,6.3,13.6,1.6,1.8,6.1,1.4,22.4,38.1,1.6,28.6,11.4,1.8,12.4,26.7,1.9],
};
function ForestField() {
  const S = 364, X = 18, Y = 8, base = Y + S - 22;
  const patches = [
    { k: "v", s: 64.27, x: X + 14, n: "3.1%", t: ["Very dense"], hl: true },
    { k: "m", s: 111.36, x: X + 109, n: "9.4%", t: ["Moderately", "dense"] },
    { k: "o", s: 110.90, x: X + 237, n: "9.3%", t: ["Open"] },
  ];
  // field boundaries: a grid of plots with shifted corners
  const node = (c: number, r: number) => {
    const sx = c === 0 || c === 6 ? 0 : ((c * 37 + r * 53) % 23) - 11, sy = r === 0 || r === 7 ? 0 : ((c * 41 + r * 29) % 21) - 10;
    return `${(X + (c * S) / 6 + sx).toFixed(1)} ${(Y + (r * S) / 7 + sy).toFixed(1)}`;
  };
  return (
    <svg viewBox="0 0 400 384" className="w-full h-auto" role="img" aria-label="Land of India as one field: very dense forest 3.1 per cent, moderately dense 9.4, open 9.3 and all other land 78.2">
      <rect x={X} y={Y} width={S} height={S} fill="#fff" />
      {Array.from({ length: 42 }).map((_, i) => {
        const c = i % 6, r = Math.floor(i / 6);
        return <path key={i} d={`M${node(c, r)}L${node(c + 1, r)}L${node(c + 1, r + 1)}L${node(c, r + 1)}Z`} fill="var(--pale)" fillOpacity={[0.62, 0.26, 0.45, 0.14][(i * 7 + r) % 4]} stroke="#fff" strokeWidth={3} />;
      })}
      <path d={`M${X + 262} ${Y}C${X + 232} ${Y + 50} ${X + 322} ${Y + 66} ${X + 306} ${Y + 112}C${X + 296} ${Y + 146} ${X + 338} ${Y + 158} ${X + S} ${Y + 146}`} fill="none" stroke="var(--soft)" strokeWidth={9} strokeOpacity={0.7} />
      <rect x={X} y={Y} width={S} height={S} fill="none" stroke="var(--soft)" strokeWidth={3} />
      <text x={X + 16} y={62} className={head} fontSize={46} fill={INK}>78.2%</text>
      <text x={X + 17} y={88} className={plex} fontSize={17} fill={INK}>all other land</text>
      {patches.map((p) => {
        const y = base - p.s, c = CROWNS[p.k];
        return (
          <g key={p.k}>
            <clipPath id={`for-${p.k}`}><rect x={p.x} y={y} width={p.s} height={p.s} /></clipPath>
            <rect x={p.x} y={y} width={p.s} height={p.s} fill="var(--pale)" />
            <g clipPath={`url(#for-${p.k})`}>{Array.from({ length: c.length / 3 }).map((_, i) => <circle key={i} cx={p.x + c[i * 3]} cy={y + c[i * 3 + 1]} r={c[i * 3 + 2] - 0.5} fill={i % 3 ? "var(--strong)" : "var(--deep)"} stroke="var(--mid)" strokeWidth={1} />)}</g>
            <rect x={p.x} y={y} width={p.s} height={p.s} fill="none" stroke={p.hl ? "var(--hl)" : "var(--strong)"} strokeWidth={p.hl ? 4 : 2} />
            <text x={p.x + (p.hl ? -2 : 0)} y={y - 12 - p.t.length * 18} className={head} fontSize={36} fill={INK}>{p.n}</text>
            {p.t.map((q, i) => <text key={q} x={p.x + (p.hl ? -2 : 0)} y={y - 10 - (p.t.length - 1 - i) * 18} className={plex} fontSize={16} fontWeight={p.hl ? 600 : 400} fill={INK}>{q}</text>)}
          </g>
        );
      })}
    </svg>
  );
}

// The frame is one millipede. The dash pattern repeats 653 times along its body, a pair of legs each time
function CountingPage() {
  const body = "M150 26H414A24 24 0 0 1 438 50V446A24 24 0 0 1 414 470H46A24 24 0 0 1 22 446V50A24 24 0 0 1 46 26H96";
  const bones: [number, number, number][] = [[83.4, 113.5, -61], [90.7, 99.7, -64], [97, 85.7, -67], [102.5, 71.4, -71], [106.9, 57.1, -74], [110.9, 42, -77], [114.2, 27, -77]];
  return (
    <svg viewBox="0 0 460 496" className="w-full h-auto" role="img" aria-label="An octopus has 3 hearts, a cow has 4 chambers in its stomach, a giraffe has 7 bones in its neck and a millipede can have 1,306 legs">
      <path d={body} pathLength={653} fill="none" stroke="var(--mid)" strokeWidth={27} strokeDasharray="0.42 0.58" />
      <path d={body} fill="none" stroke="var(--deep)" strokeWidth={11} strokeLinecap="round" />
      <path d={body} pathLength={330} fill="none" stroke="var(--mid)" strokeWidth={6} strokeDasharray="0.7 0.3" />
      <circle cx={97} cy={26} r={8.500} fill="var(--deep)" />
      <path d="M103 21q9 -9 18 -8M104 30q9 6 17 3" fill="none" stroke="var(--deep)" strokeWidth={2.500} strokeLinecap="round" />
      <Shape n="octopus" x={52} y={58} c="var(--strong)" />
      {[[127, 74, 1.15], [108, 92, 0.85], [146, 92, 0.85]].map(([x, y, k]) => <path key={x} d="M0 7C-9 0 -8 -8 -3.500 -8C-1.500 -8 0 -6.500 0 -5C0 -6.500 1.500 -8 3.500 -8C8 -8 9 0 0 7Z" transform={`translate(${x} ${y}) scale(${k})`} fill="var(--hl)" stroke="#fff" strokeWidth={1.200} />)}
      <text x={56} y={236} className={head} fontSize={50} fill={INK}>3</text>
      <text x={90} y={234} className={plex} fontSize={18.500} fill={INK}>hearts</text>
      <Shape n="cow" x={248} y={66} c="var(--strong)" />
      <g fill="var(--hl)" stroke="#fff" strokeWidth={1.800}>
        <ellipse cx={300} cy={117} rx={22} ry={13.500} /><ellipse cx={313} cy={133} rx={13} ry={6} /><circle cx={328} cy={114} r={8.500} /><circle cx={330} cy={129} r={6.500} />
      </g>
      <text x={250} y={236} className={head} fontSize={50} fill={INK}>4</text>
      <text x={286} y={217} className={plex} fontSize={18.500} fill={INK}><tspan x={286}>chambers in</tspan><tspan x={286} dy={21}>its stomach</tspan></text>
      <Shape n="giraffe" x={48} y={252} c="var(--strong)" />
      {bones.map(([x, y, a]) => <rect key={x} x={-6} y={-4.200} width={12} height={8.400} rx={2.600} transform={`translate(${48 + x} ${252 + y}) rotate(${a})`} fill="var(--hl)" stroke="#fff" strokeWidth={1.200} />)}
      <text x={212} y={312} className={head} fontSize={50} fill={INK}>7</text>
      <text x={246} y={293} className={plex} fontSize={18.500} fill={INK}><tspan x={246}>bones in its neck,</tspan><tspan x={246} dy={21}>the same as you</tspan></text>
      <text x={212} y={404} className={head} fontSize={50} fill={INK}>1,306</text>
      <text x={212} y={430} className={plex} fontSize={18.500} fill={INK}>legs on this millipede</text>
    </svg>
  );
}

export const plates: PlateSpec[] = [
  {
    topic: "Weight of life",
    wide: true,
    title: "Plants outweigh animals 225 to 1",
    deck: "The mass of every living thing on Earth, measured by the carbon it holds.",
    takeaway: "All animals together hold 2 gigatonnes of carbon. Among mammals, livestock weigh 0.1 Gt, humans 0.06 Gt and every wild mammal combined 0.007 Gt.",
    source: "Bar-On, Phillips and Milo (2018), The biomass distribution on Earth, PNAS.",
    visual: (
      <Bars
        unit="Gigatonnes of carbon"
        rows={[
          { label: "Plants", value: 450, display: "450" },
          { label: "Bacteria", value: 70, display: "70" },
          { label: "Fungi", value: 12, display: "12" },
          { label: "Archaea", value: 7, display: "7" },
          { label: "Protists", value: 4, display: "4" },
          { label: "Animals", value: 2, display: "2", hl: true },
          { label: "Viruses", value: 0.2, display: "0.2" },
        ]}
      />
    ),
  },
  {
    topic: "Wingspans",
    title: "An albatross has wings 3.5 metres across",
    deck: "Typical wingspan of large and familiar birds, tip to tip.",
    takeaway: "The sarus crane of north India is the tallest flying bird. A house sparrow would fit across an albatross about 14 times.",
    source: "Cornell Lab of Ornithology, Birds of the World. Typical adult values.",
    visual: (
      <Bars
        unit="Metres, approximate"
        rows={[
          { label: "Wandering albatross", value: 3.5, display: "3.5" },
          { label: "Andean condor", value: 3.2, display: "3.2" },
          { label: "Sarus crane", value: 2.4, display: "2.4", hl: true },
          { label: "Indian peafowl", value: 1.5, display: "1.5" },
          { label: "House crow", value: 0.8, display: "0.8" },
          { label: "House sparrow", value: 0.24, display: "0.24" },
        ]}
      />
    ),
  },
  {
    topic: "Tall trees",
    title: "The tallest tree is 43 metres taller than Qutub Minar",
    deck: "The three tallest known trees next to two Indian landmarks.",
    takeaway: "Hyperion, a coast redwood in California, stands 115.9 m. The Statue of Unity is still 66 m taller.",
    source: "Guinness World Records; Archaeological Survey of India; Government of Gujarat.",
    visual: (
      <Columns
        height={200}
        unit="Metres"
        items={[
          { label: "Statue of Unity", value: 182, display: "182", dim: true },
          { label: "Hyperion", sub: "coast redwood", value: 115.9, display: "115.9", hl: true },
          { label: "Menara", sub: "yellow meranti", value: 100.8, display: "100.8" },
          { label: "Centurion", sub: "mountain ash", value: 100.5, display: "100.5" },
          { label: "Qutub Minar", value: 72.5, display: "72.5", dim: true },
        ]}
      />
    ),
  },
  {
    topic: "Giants",
    title: "One blue whale weighs as much as 25 elephants",
    deck: "Typical adult weight. Each circle's area matches the animal's weight.",
    takeaway: "A blue whale weighs about 150 tonnes. The largest land animal, the African elephant, weighs about 6.",
    source: "NOAA Fisheries; IUCN species accounts. Typical adult values.",
    visual: (
      <Shapes
        maxPx={150}
        unit="Tonnes, approximate"
        items={[
          { label: "Blue whale", value: 150, display: "150", hl: true },
          { label: "African elephant", value: 6, display: "6" },
          { label: "Asian elephant", value: 4, display: "4" },
          { label: "White rhino", value: 2.3, display: "2.3" },
          { label: "Hippopotamus", value: 1.5, display: "1.5" },
          { label: "Gaur", value: 1, display: "1" },
        ]}
      />
    ),
  },
  {
    topic: "Brains",
    title: "The biggest brain belongs to the sperm whale",
    deck: "Average adult brain weight.",
    takeaway: "A human brain is about 2% of body weight. A sperm whale's brain is about 0.02% of its body.",
    source: "Rounded averages from comparative studies, including Roth and Dicke (2005), Trends in Cognitive Sciences.",
    visual: (
      <Bars
        unit="Kilograms, approximate"
        rows={[
          { label: "Sperm whale", value: 7.8, display: "7.8" },
          { label: "African elephant", value: 4.8, display: "4.8" },
          { label: "Bottlenose dolphin", value: 1.6, display: "1.6" },
          { label: "Human", value: 1.35, display: "1.35", hl: true },
          { label: "Chimpanzee", value: 0.4, display: "0.4" },
          { label: "Dog", value: 0.07, display: "0.07" },
        ]}
      />
    ),
  },
  {
    topic: "Deep divers",
    wide: true,
    title: "A beaked whale dives nearly 3 km on one breath",
    deck: "The deepest recorded dive of each air-breathing animal, drawn to scale.",
    takeaway: "One Cuvier's beaked whale tagged off California reached 2,992 m. Another stayed under for more than two hours.",
    source: "Schorr and others (2014), PLOS ONE; Guinness World Records; AIDA International.",
    visual: (
      <Ladder
        top="min"
        min={0}
        max={3100}
        height={340}
        capTop="Sea surface"
        items={[
          { label: "Human freediver", value: 214, display: "214 m" },
          { label: "Emperor penguin", value: 564, display: "564 m" },
          { label: "Leatherback turtle", value: 1280, display: "1,280 m" },
          { label: "Sperm whale", value: 2250, display: "2,250 m" },
          { label: "Southern elephant seal", value: 2388, display: "2,388 m" },
          { label: "Cuvier's beaked whale", value: 2992, display: "2,992 m", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Eggs",
    title: "A kiwi lays an egg one fifth of its own weight",
    deck: "Bird eggs drawn to scale by length.",
    takeaway: "An ostrich egg weighs about 1.4 kg, as much as 24 hen's eggs. The smallest bird egg weighs under half a gram.",
    source: "Guinness World Records; New Zealand Department of Conservation; San Diego Zoo.",
    visual: (
      <Shapes
        shape="egg"
        by="width"
        maxPx={170}
        unit="Length in centimetres, approximate"
        items={[
          { label: "Ostrich", value: 15, display: "15 cm" },
          { label: "Kiwi", value: 12, display: "12 cm", hl: true },
          { label: "Hen", value: 5.7, display: "5.7 cm" },
          { label: "Vervain hummingbird", value: 1, display: "1 cm" },
        ]}
      />
    ),
  },
  {
    topic: "High fliers",
    title: "A vulture has flown higher than Everest",
    deck: "The highest recorded flight of each bird, with Everest for scale.",
    takeaway: "A Rüppell's vulture struck an aircraft at 11,300 m over West Africa in 1973. Bar-headed geese cross the Himalaya twice a year.",
    source: "Laybourne (1974), Wilson Bulletin; Hawkes and others (2013), Proceedings of the Royal Society B.",
    visual: (
      <Ladder
        top="max"
        min={0}
        max={12000}
        height={290}
        capBottom="Sea level"
        items={[
          { label: "Rüppell's vulture", value: 11300, display: "11,300 m", hl: true },
          { label: "Common crane", value: 10000, display: "10,000 m" },
          { label: "Summit of Everest", value: 8849, display: "8,849 m", dim: true },
          { label: "Bar-headed goose", value: 7290, display: "7,290 m" },
          { label: "Mallard", value: 6400, display: "6,400 m" },
        ]}
      />
    ),
  },
  {
    topic: "Species",
    title: "Two in three known animal species are insects",
    deck: "Animal species that scientists have described and named so far.",
    takeaway: "About 10.5 lakh insect species have been named. Mammals, the group we belong to, number about 6,700.",
    source: "IUCN Red List, summary statistics table 1a. Rounded.",
    visual: (
      <Bars
        unit="Described species, rounded"
        rows={[
          { label: "Insects", value: 1054000, display: "10,54,000", hl: true },
          { label: "Arachnids", value: 111000, display: "1,11,000" },
          { label: "Molluscs", value: 87000, display: "87,000" },
          { label: "Crustaceans", value: 80000, display: "80,000" },
          { label: "Fishes", value: 37000, display: "37,000" },
          { label: "Reptiles", value: 12000, display: "12,000" },
          { label: "Birds", value: 11000, display: "11,000" },
          { label: "Amphibians", value: 8700, display: "8,700" },
          { label: "Mammals", value: 6700, display: "6,700" },
        ]}
      />
    ),
  },
  {
    topic: "India's share",
    title: "2.4% of the world's land, 7 to 8% of its recorded species",
    deck: "India is one of 17 megadiverse countries.",
    takeaway: "Four of the world's 36 biodiversity hotspots reach into India: the Himalaya, the Western Ghats, Indo-Burma and Sundaland.",
    source: "Ministry of Environment, Forest and Climate Change; Zoological Survey of India, Fauna of India Checklist (2024).",
    visual: (
      <div className="flex flex-col gap-5">
        <Bars
          max={10}
          rows={[
            { label: "Share of world land", value: 2.4, display: "2.4%" },
            { label: "Share of recorded species", value: 7.5, display: "7 to 8%", hl: true },
          ]}
        />
        <Facts
          cols={3}
          items={[
            { value: "1,04,561", label: "animal species recorded in India" },
            { value: "4 of 36", label: "global biodiversity hotspots", hl: true },
            { value: "17", label: "megadiverse countries, India among them" },
          ]}
        />
      </div>
    ),
  },
  {
    topic: "Deep time",
    wide: true,
    title: "T. rex lived closer to our time than to Stegosaurus",
    deck: "Each footprint is one million years. Stegosaurus lived 152 to 145 million years ago. T. rex lived 68 to 66 million years ago.",
    takeaway: "The last Stegosaurus died 77 million years before the first T. rex. The last T. rex died 66 million years ago. Both are drawn to one scale: Stegosaurus was 9 m long and T. rex 12 m.",
    source: "Natural History Museum, London, Dino Directory.",
    visual: <DeepTime />,
  },
  {
    topic: "Wetlands",
    title: "India has listed 77 of its 103 Ramsar wetlands since 2019",
    deck: "Wetlands of international importance, in the year each was listed. One lily pad is one wetland. Up to October 2026.",
    takeaway: "Chilika Lake and Keoladeo were the first two, in 1981. Together the 103 sites cover 13,880 sq km.",
    source: "Ramsar sites in India, Wikipedia, 16 October 2026. Total confirmed by All India Radio.",
    visual: <LilyPond />,
  },
  {
    topic: "Long jump",
    title: "Snow leopards can leap 15 metres. The human record is 8.95 metres",
    deck: "The longest single leap reported for each. All four start from one line and are drawn to scale. The animals are not to scale.",
    takeaway: "A flea clears only 33 cm, yet that is 110 times its own length. A person 1.8 m tall would have to jump 200 m to match it.",
    source: "National Geographic for the snow leopard. Wikipedia pages on the red kangaroo, flea and long jump, December 2026.",
    visual: <Leaps />,
  },
  {
    topic: "Forest",
    title: "Forest covers 22% of India, but very dense forest only 3%",
    deck: "The land of India as one square field, seen from above. Every patch has its true area. Tree crowns are drawn at the middle of each density class.",
    takeaway: "Tree crowns shade 70% or more of the ground in very dense forest, 40 to 70% in moderately dense and 10 to 40% in open forest. Trees outside forests cover another 3.4% of India.",
    source: "Forest Survey of India, India State of Forest Report 2023; Press Information Bureau. Shares worked out by SankhyaIQ.",
    visual: <ForestField />,
  },
  {
    topic: "Odd numbers",
    title: "An octopus has 3 hearts. One millipede has 1,306 legs",
    deck: "Four counts from inside and outside animals. The frame is one millipede, with every one of its legs drawn.",
    takeaway: "The millipede, Eumillipes, lives as deep as 60 metres under Western Australia. It is under 10 cm long and about 1 mm wide. No other animal is known to have more legs.",
    source: "Wikipedia pages on the octopus, cattle, cervical vertebrae and Eumillipes, November and December 2026.",
    visual: <CountingPage />,
  },
];
