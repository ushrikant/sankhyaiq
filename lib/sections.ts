export type Section = {
  slug: string;
  label: string;
  descriptor: string;
};

export const sections: Section[] = [
  {
    slug: "world-and-india",
    label: "World & India",
    descriptor: "How India fits in the world picture and where the world is headed",
  },
  {
    slug: "people-and-society",
    label: "People & Society",
    descriptor: "The numbers behind how we live, work and relate to each other",
  },
  {
    slug: "maps-and-geography",
    label: "Maps & Geography",
    descriptor: "Borders, terrain and the stories that geography tells us",
  },
  {
    slug: "animals-and-nature",
    label: "Animals & Nature",
    descriptor: "Data from the wild: population counts, migrations and the natural world",
  },
  {
    slug: "auto-and-ev",
    label: "Auto & EV",
    descriptor: "India's electric transition, mapped through sales, infrastructure and policy",
  },
  {
    slug: "money-and-economy",
    label: "Money & Economy",
    descriptor: "GDP, inflation, trade and the flow of money across India and the globe",
  },
  {
    slug: "ai-and-technology",
    label: "AI & Technology",
    descriptor: "Compute curves, adoption charts and what the data says about our tech future",
  },
  {
    slug: "science-and-space",
    label: "Science & Space",
    descriptor: "The universe in numbers, from exoplanets to the Big Bang",
  },
];

export function getSectionBySlug(slug: string): Section | undefined {
  return sections.find((s) => s.slug === slug);
}
