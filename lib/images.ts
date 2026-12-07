// Illustrations generated with Juice-1 for SankhyaIQ (design of 5 December 2026), stored in
// /public/images/juice. Each one is mapped only where its subject fits the page. Pages without
// a fitting illustration fall back to a panel with their headline number.
// Rule: no illustration that shows invented numbers, real brands or a chart with fake axes.

export type Illo = { src: string; alt: string };

const J = (file: string, alt: string): Illo => ({ src: `/images/juice/${file}.jpg`, alt });

export const ILLOS = {
  farmIndustryPower: J("india-map-farm-industry-power", "Illustrated map of India with emblems for farming, industry and electricity"),
  workersBins: J("workers-carrying-bins", "Illustration of four sanitation workers in hard hats carrying bins and a broom"),
  populationBubbles: J("india-map-population-bubbles", "Illustrated map of India with green population bubbles over a dotted world map"),
  streetCrew: J("street-crew-and-truck", "Illustration of a street crew loading bins into a green truck"),
  schoolgirl: J("schoolgirl-with-backpack", "Illustration of a young Indian schoolgirl in uniform with a backpack"),
  worldRoutes: J("world-map-routes-to-india", "Illustrated world map with India highlighted and routes to other countries"),
  evCharging: J("ev-charging-posts", "Illustration of an electric car plugged into green charging posts among trees"),
  risingBarsLeaves: J("rising-bars-with-leaves", "Illustration of pale blue bars rising from left to right with small leaves"),
  vaultPadlock: J("vault-coins-padlock", "Illustration of a bank vault with stacks of coins and a padlock"),
  climbingBars: J("people-climbing-bars", "Illustration of three people climbing a staircase of rising green bars"),
  servicesCurve: J("india-map-services-curve", "Illustrated map of India with service icons and a rising curve"),
  vaultCutaway: J("vault-cutaway-coins", "Cutaway illustration of a vault holding coins"),
  risingTowers: J("rising-towers-star", "Illustration of dark green towers rising under a four point star"),
  factorySmoke: J("factory-with-smoke", "Illustration of a factory with smoking chimneys"),
  tractorEmblem: J("india-map-tractor-emblem", "Illustrated map of India with a tractor emblem"),
  networkPeople: J("india-network-and-people", "Illustration of a glowing network map of India beside a row of people"),
  gauges: J("four-gauges", "Illustration of four dial gauges on a beige panel"),
  barsTrendPanel: J("bars-and-trend-panel", "Illustration of a panel with green bars, a trend line and status pills"),
  worldRankedBars: J("world-map-ranked-bars", "Illustration of a teal world map beside a ranked list of bars"),
  networkIcons: J("india-network-with-icons", "Illustration of a glowing network across India with people and device icons"),
  workersWalking: J("workers-walking-wide", "Illustration of four workers in safety vests walking with bins"),
  mapDotsLegend: J("india-map-dots-legend", "Illustrated map of India with green dots and a legend card"),
  workingWomen: J("working-women-trend", "Illustration of working women in front of a long trend line"),
  tractorIcons: J("india-map-tractor-and-icons", "Illustrated map of India with a tractor, factories and power icons"),
  smallFactory: J("small-factory", "Illustration of a small factory on a cream ground"),
  threeLines: J("three-line-trend", "Illustration of three thin trend lines rising together"),
} as const;

const STORY: Record<string, Illo> = {
  "indias-share-of-the-world-economy": ILLOS.farmIndustryPower,
  "india-co2-per-person": ILLOS.factorySmoke,
  "india-china-population-crossover": ILLOS.populationBubbles,
  "india-population-pyramid-2024": ILLOS.schoolgirl,
  "how-india-spends-its-day": ILLOS.workingWomen,
  "real-size-of-countries": ILLOS.worldRoutes,
  "indias-ev-takeover-state-by-state": ILLOS.evCharging,
  "india-gdp-per-capita-journey": ILLOS.climbingBars,
  "rupee-vs-dollar-since-1947": ILLOS.vaultCutaway,
  "upi-decade-in-numbers": ILLOS.servicesCurve,
  "ai-compute-vs-moores-law": ILLOS.risingTowers,
};

const DASHBOARD: Record<string, Illo> = {
  "world-rankings": ILLOS.worldRankedBars,
  "jobs-pulse": ILLOS.workersWalking,
  "monsoon-tracker": ILLOS.mapDotsLegend,
  "inflation-tracker": ILLOS.gauges,
  "telecom-pulse": ILLOS.networkIcons,
  "ev-tracker": ILLOS.risingBarsLeaves,
  "repo-rate": ILLOS.vaultPadlock,
  "digital-public-infrastructure": ILLOS.networkPeople,
};

const SECTION: Record<string, Illo> = {
  "world-and-india": ILLOS.worldRoutes,
  "people-and-society": ILLOS.streetCrew,
  "maps-and-geography": ILLOS.populationBubbles,
  "auto-and-ev": ILLOS.evCharging,
  "money-and-economy": ILLOS.tractorIcons,
  "ai-and-technology": ILLOS.networkPeople,
};

export const storyImage = (slug: string): Illo | undefined => STORY[slug];
export const dashboardImage = (slug: string): Illo | undefined => DASHBOARD[slug];
export const sectionImage = (slug: string): Illo | undefined => SECTION[slug];
