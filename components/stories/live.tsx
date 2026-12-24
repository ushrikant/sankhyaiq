import { T } from "@/components/stage/themes";
import { Mid, Name, Small, fmt } from "@/components/stage/kit";
import { getRates, istDate, landed } from "@/lib/live";
import StoryPanel from "./StoryPanel";

// Panels that refresh themselves. See lib/live.ts for the sources and the checks.
const XAUS = <a href="https://xaus.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">xaus.com</a>;
const rs = (n: number) => `Rs ${fmt(Math.round(n))}`;

function Pair({ items }: { items: { v: string; n: string; s: string }[] }) {
  return <div className="grid sm:grid-cols-3 gap-8">{items.map((i) => <div key={i.n}><Mid>{i.v}</Mid><Name className="mt-2">{i.n}</Name><Small>{i.s}</Small></div>)}</div>;
}
const NOTE = "An estimate from the world price. It adds 15% import duty and 3% GST. Making charges are extra and your jeweller's rate will differ.";

export async function GoldNow() {
  const r = await getRates(), g = r.goldGram * 10;
  return (
    <StoryPanel theme={T.marigold} title="Gold right now, for 10 grams" deck={`Refreshed several times a day. Price as of ${istDate(r.asOf)}.`} source={<>{XAUS} for the world price in rupees.</>} note={NOTE}>
      <Pair items={[{ v: rs(landed(g)), n: "24 carat, estimate in India", s: "With import duty and GST" }, { v: rs(landed(g) * 0.916), n: "22 carat, estimate in India", s: "91.6% of the 24 carat figure" }, { v: rs(g), n: "World price", s: "Before duty and tax" }]} />
    </StoryPanel>
  );
}
export async function SilverNow() {
  const r = await getRates();
  return (
    <StoryPanel theme={T.lilac} title="Silver right now, for one kilogram" deck={`Refreshed several times a day. Price as of ${istDate(r.asOf)}.`} source={<>{XAUS} for the world price in dollars. Frankfurter for the European Central Bank rupee rate of {istDate(r.usdDate)}.</>} note={`${NOTE} Silver at shops often costs well above this estimate.`}>
      <Pair items={[{ v: rs(landed(r.silverKg)), n: "Estimate in India", s: "With import duty and GST" }, { v: rs(r.silverKg), n: "World price", s: "Before duty and tax" }, { v: `${fmt((r.goldGram * 1000) / r.silverKg)} kg`, n: "Silver that equals 1 kg of gold", s: "Both at world prices" }]} />
    </StoryPanel>
  );
}
export async function RupeeNow() {
  const r = await getRates();
  return (
    <StoryPanel theme={T.lagoon} title={`One dollar costs Rs ${fmt(r.usdInr, 2)} now`} deck={`European Central Bank reference rate for ${istDate(r.usdDate)}. It is published on working days.`} source="European Central Bank, through Frankfurter.">
      <Pair items={[{ v: `Rs ${fmt(r.usdInr * 100)}`, n: "For 100 dollars", s: "Before bank charges" }, { v: `$${fmt(1000 / r.usdInr, 2)}`, n: "For Rs 1,000", s: "Before bank charges" }, { v: `${fmt(r.usdInr / 3.31, 0)} times`, n: "The 1947 price of a dollar", s: "It was Rs 3.31 then" }]} />
    </StoryPanel>
  );
}
