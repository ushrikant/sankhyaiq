import Link from "next/link";
import { stories, storyHref } from "@/lib/stories";

// Direct routes into the subjects India looks up most. Order and labels are set here.
export const MOST_SEARCHED: [string, string, string, string, string][] = [
  ["gold-price-history-india", "Gold price, 2025-26 average", "Rs 1,18,421", "#ffb51f", "#1a1550"],
  ["income-tax-slabs-2026-27", "Income tax slabs", "Nil to 12.75 lakh", "#1438c8", "#ffffff"],
  ["states-and-capitals-of-india", "States and capitals", "28 and 8", "#0c3b2e", "#ffffff"],
  ["upi-transaction-limit", "UPI limit", "Rs 1 lakh a day", "#ff8b73", "#3b0a18"],
  ["largest-economies-in-the-world", "India's GDP rank", "6th", "#0b0d2e", "#ffffff"],
  ["population-of-indian-states", "Population of India", "142.3 crore", "#ffd3df", "#3a0f3f"],
  ["petrol-price-vs-ev-running-cost", "Petrol price, 24 December", "Rs 102 to Rs 116", "#a51c30", "#ffffff"],
  ["solar-eclipse-2-august-2027-india", "Next solar eclipse", "2 August 2027", "#aeddff", "#0b2350"],
  ["census-2027-india-dates-questions", "Census 2027, online from", "10 January", "#e8263c", "#ffffff"],
  ["salary-rank-in-india", "Top 10% salary, a month", "Rs 48,000", "#cdd0f7", "#2a1260"],
  ["electricity-bill-by-state", "Power bill for 300 units", "Rs 740 to Rs 3,839", "#0d4a57", "#ffffff"],
  ["rent-vs-buy-calculator-india", "Rent or buy, a Mumbai flat", "29 years of rent", "#ffe6a8", "#3a2406"],
];

export default function MostSearched() {
  return (
    <section className="wrap pt-[76px]" aria-labelledby="most-searched">
      <h2 id="most-searched" className="!font-plex j-section-title !tracking-normal mb-[34px]">What India looks up most</h2>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {MOST_SEARCHED.map(([slug, label, figure, bg, ink]) => {
          const s = stories.find((x) => x.slug === slug);
          return s ? (
            <li key={slug}>
              <Link href={storyHref(s)} className="flex flex-col justify-between h-full min-h-[150px] sm:min-h-[190px] rounded-[6px] p-4 sm:p-6 outline-offset-4 hover:outline hover:outline-2" style={{ background: bg, color: ink, outlineColor: bg }}>
                <span className="font-plex text-[15px] sm:text-[17px] leading-5 font-semibold">{label}</span>
                <span className="font-playfair text-[28px] leading-[30px] sm:text-[42px] sm:leading-[42px] tracking-[-0.6px] text-balance">{figure}</span>
              </Link>
            </li>
          ) : null;
        })}
      </ul>
    </section>
  );
}
