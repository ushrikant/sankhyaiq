import shots from "./thumbs.json";

// A picture of the first chart on each page, made by scripts/thumbs.js. Used on every card.
const have = new Set(shots as string[]);
export const thumb = (key: string) => (have.has(key) ? `/images/thumbs/${key}.webp` : undefined);
