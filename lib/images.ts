// Illustrations for SankhyaIQ pages, all in the Juice-1 flat editorial style.
// /images/juice: generated with Juice-1 for SankhyaIQ (design of 5 December 2026).
// /images/illustrations: drawn for SankhyaIQ in the same style, one per subject that Juice did not cover.
// Rule: an image goes on a page only when it shows that page's subject. No invented numbers,
// no third party logos, no charts with fake axes, no political borders on maps.

export type Illo = { src: string; alt: string };

const J = (file: string, alt: string): Illo => ({ src: `/images/juice/${file}.jpg`, alt });
const D = (file: string, alt: string): Illo => ({ src: `/images/illustrations/${file}.jpg`, alt });

export const ILLOS = {
  // Juice-1
  farmIndustryPower: J("india-map-farm-industry-power", "Illustrated map of India with emblems for farming, industry and electricity"),
  populationBubbles: J("india-map-population-bubbles", "Illustrated map of India with green population bubbles over a dotted world map"),
  worldRoutes: J("world-map-routes-to-india", "Illustrated world map with India highlighted and routes to other countries"),
  evCharging: J("ev-charging-posts", "Illustration of an electric car plugged into green charging posts among trees"),
  vaultPadlock: J("vault-coins-padlock", "Illustration of a bank vault with stacks of coins and a padlock"),
  climbingBars: J("people-climbing-bars", "Illustration of three people climbing a staircase of rising green bars"),
  factorySmoke: J("factory-with-smoke", "Illustration of a factory with smoking chimneys"),
  networkPeople: J("india-network-and-people", "Illustration of a glowing network map of India beside a row of people"),
  gauges: J("four-gauges", "Illustration of four dial gauges on a beige panel"),
  worldRankedBars: J("world-map-ranked-bars", "Illustration of a teal world map beside a ranked list of bars"),
  networkIcons: J("india-network-with-icons", "Illustration of a glowing network across India with people and device icons"),
  tractorIcons: J("india-map-tractor-and-icons", "Illustrated map of India with a tractor, factories and power icons"),
  // Drawn in the same style
  peopleStreet: D("people-street", "Illustration of everyday Indians on a city street with an auto rickshaw"),
  forest: D("forest", "Illustration of an Indian forest with an elephant, a river and birds"),
  spaceLaunch: D("space-launch", "Illustration of a rocket lifting off at night with planets in the sky"),
  mapsTable: D("maps-table", "Illustration of a world map, a globe, a compass and a pencil on a table"),
  threeGenerations: D("three-generations", "Illustration of three generations of an Indian family standing together"),
  globeFlat: D("globe-flat", "Illustration of a globe beside the same world drawn flat on a map"),
  coastline: D("coastline", "Illustrated map of peninsular India's coastline with fishing boats and a lighthouse"),
  bigCats: D("big-cats", "Illustration of a tiger's face with badges of leopard, snow leopard and lion coats"),
  riverDolphin: D("river-dolphin", "Illustration of a river dolphin rising from a brown river"),
  sleepingAnimals: D("sleeping-animals", "Illustration of a koala, a bat and a curled up cat asleep under the moon"),
  rupeeDollar: D("rupee-dollar", "Illustration of a balance with a rupee coin on one side and dollar coins on the other"),
  upiStall: D("upi-stall", "Illustration of a phone scanning a QR code at a fruit stall"),
  aiChips: D("ai-chips", "Illustration of rows of glowing computer chips"),
  villageTower: D("village-tower", "Illustration of a mobile phone and a signal tower over a village"),
  exoplanets: D("exoplanets", "Illustration of a telescope pointed at planets circling a distant star"),
  universe: D("universe", "Illustration of the Big Bang, a spiral galaxy and a parent and child looking up"),
  monsoon: D("monsoon-ghats", "Illustration of monsoon clouds and rain over green hills with waterfalls"),
  isroPad: D("isro-pad", "Illustration of a rocket on a coastal launch pad among palm trees"),
  cameraTrap: D("camera-trap", "Illustration of a forest ranger with binoculars and a camera trap on a tree"),
  birds: D("birds", "Illustration of a sarus crane, a peacock feather and two house sparrows"),
  scootersCharging: D("scooters-charging", "Illustration of a row of electric scooters at charging posts"),
  morningWorkers: D("morning-workers", "Illustration of an office worker, a factory worker and a delivery rider at dawn"),
  evRoad: D("ev-road", "Illustration of an electric bus, an electric car and electric scooters on a tree lined road"),
  neuralNet: D("neural-net", "Illustration of a glowing neural network of connected nodes"),
  dayAtHome: D("day-at-home", "Illustration of a home from sunrise to night: cooking, working, studying and sleeping"),
  // Drawn for the most searched subjects, 24 December 2026
  goldBars: D("gold-price-history-india", "Illustration of stacked gold bars and coins"),
  silver: D("silver-price-history-india", "Illustration of silver bars, coins and an anklet"),
  taxStairs: D("income-tax-slabs-2026-27", "Illustration of coloured steps with a rupee coin on the top one"),
  savingsJar: D("ppf-sukanya-small-savings-interest-rates", "Illustration of a plant growing from a jar of coins"),
  calculator: D("sip-and-emi-calculator", "Illustration of a calculator beside a growing stack of coins"),
  phonePay: D("upi-transaction-limit", "Illustration of a phone sending a payment through a gate"),
  economies: D("largest-economies-in-the-world", "Illustration of ten circles of different sizes like planets, with one in saffron"),
  incomeSteps: D("per-capita-income-by-state", "Illustration of people standing on pillars of very different heights"),
  crowd: D("population-of-indian-states", "Illustration of a crowd of people in bright clothes"),
  statesMap: D("states-and-capitals-of-india", "Coloured map of India's states and union territories"),
  rivers: D("longest-rivers-in-india", "Illustration of a river winding from snow peaks to the sea"),
  peaks: D("highest-mountain-peaks-in-india", "Illustration of snow capped mountains at sunrise"),
  haze: D("most-polluted-cities-in-india-aqi", "Illustration of a city skyline fading into brown haze"),
  chatBubbles: D("chatgpt-gemini-claude-users-in-india", "Illustration of three chat bubbles above a phone"),
  petrolPlug: D("petrol-price-vs-ev-running-cost", "Illustration of a petrol pump beside an electric charging post"),
  eclipse: D("solar-eclipse-2-august-2027-india", "Illustration of a partly eclipsed sun above palm trees"),
  payLine: D("salary-rank-in-india", "Illustration of ten workers standing on steps from low to high pay"),
  bulbs: D("electricity-bill-by-state", "Illustration of light bulbs of different sizes hanging in a row"),
  scales: D("rent-vs-buy-calculator-india", "Illustration of a balance with a house on one side and a stack of coins on the other"),
  censusDoor: D("census-2027-india-dates-questions", "Illustration of a census worker with a tablet at the door of a family home"),
} as const;

const STORY: Record<string, Illo> = {
  "indias-share-of-the-world-economy": ILLOS.farmIndustryPower,
  "india-co2-per-person": ILLOS.factorySmoke,
  "india-china-population-crossover": ILLOS.populationBubbles,
  "india-population-pyramid-2024": ILLOS.threeGenerations,
  "how-india-spends-its-day": ILLOS.dayAtHome,
  "real-size-of-countries": ILLOS.globeFlat,
  "india-coastline-true-length": ILLOS.coastline,
  "every-big-cat-in-india-mapped": ILLOS.bigCats,
  "indias-river-dolphins-counted": ILLOS.riverDolphin,
  "how-long-animals-sleep": ILLOS.sleepingAnimals,
  "indias-ev-takeover-state-by-state": ILLOS.evCharging,
  "india-gdp-per-capita-journey": ILLOS.climbingBars,
  "rupee-vs-dollar-since-1947": ILLOS.rupeeDollar,
  "upi-decade-in-numbers": ILLOS.upiStall,
  "ai-compute-vs-moores-law": ILLOS.aiChips,
  "india-mobile-data-price-collapse": ILLOS.villageTower,
  "exoplanets-discovered-by-year": ILLOS.exoplanets,
  "history-of-the-universe": ILLOS.universe,
  "gold-price-history-india": ILLOS.goldBars,
  "silver-price-history-india": ILLOS.silver,
  "income-tax-slabs-2026-27": ILLOS.taxStairs,
  "ppf-sukanya-small-savings-interest-rates": ILLOS.savingsJar,
  "sip-and-emi-calculator": ILLOS.calculator,
  "upi-transaction-limit": ILLOS.phonePay,
  "largest-economies-in-the-world": ILLOS.economies,
  "per-capita-income-by-state": ILLOS.incomeSteps,
  "population-of-indian-states": ILLOS.crowd,
  "states-and-capitals-of-india": ILLOS.statesMap,
  "longest-rivers-in-india": ILLOS.rivers,
  "highest-mountain-peaks-in-india": ILLOS.peaks,
  "most-polluted-cities-in-india-aqi": ILLOS.haze,
  "chatgpt-gemini-claude-users-in-india": ILLOS.chatBubbles,
  "petrol-price-vs-ev-running-cost": ILLOS.petrolPlug,
  "solar-eclipse-2-august-2027-india": ILLOS.eclipse,
  "salary-rank-in-india": ILLOS.payLine,
  "electricity-bill-by-state": ILLOS.bulbs,
  "census-2027-india-dates-questions": ILLOS.censusDoor,
  "rent-vs-buy-calculator-india": ILLOS.scales,
};

const DASHBOARD: Record<string, Illo> = {
  "world-rankings": ILLOS.worldRankedBars,
  "jobs-pulse": ILLOS.morningWorkers,
  "monsoon-tracker": ILLOS.monsoon,
  "inflation-tracker": ILLOS.gauges,
  "telecom-pulse": ILLOS.networkIcons,
  "isro-launches": ILLOS.isroPad,
  "wildlife-counts": ILLOS.cameraTrap,
  "ev-tracker": ILLOS.scootersCharging,
  "india-birds": ILLOS.birds,
  "repo-rate": ILLOS.vaultPadlock,
  "digital-public-infrastructure": ILLOS.networkPeople,
};

const SECTION: Record<string, Illo> = {
  "world-and-india": ILLOS.worldRoutes,
  "people-and-society": ILLOS.peopleStreet,
  "maps-and-geography": ILLOS.mapsTable,
  "animals-and-nature": ILLOS.forest,
  "auto-and-ev": ILLOS.evRoad,
  "money-and-economy": ILLOS.tractorIcons,
  "ai-and-technology": ILLOS.neuralNet,
  "science-and-space": ILLOS.spaceLaunch,
};

export const storyImage = (slug: string): Illo | undefined => STORY[slug];
export const dashboardImage = (slug: string): Illo | undefined => DASHBOARD[slug];
export const sectionImage = (slug: string): Illo | undefined => SECTION[slug];
