import type { PanelTheme } from "@/components/stage/Panel";
import { BLUES, FRAME, GREENS, NAVY, ORANGES, SOFT, T } from "@/components/stage/themes";

// Three ramps a reader can switch between, each one colour of the site in five steps from light to dark.
export type Paint = PanelTheme & { id: string; name: string; ramp: readonly [string, string, string, string, string] };
const on = (id: string, name: string, ramp: Paint["ramp"]): Paint => ({ ...T.sand, ground: FRAME, ink: NAVY, soft: SOFT, id, name, ramp });
export const PAINTS: Paint[] = [on("blue", "Blue", BLUES), on("green", "Green", GREENS), on("orange", "Orange", ORANGES)];
