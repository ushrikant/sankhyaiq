import saved from "@/data/live-rates.json";

// Values that change every day. The site fetches them itself: Vercel asks each source at most every six hours,
// when a reader opens the page. If a source is down or its number looks wrong, readers keep the last good page.
const EVERY = 6 * 60 * 60;
const BUILDING = process.env.NEXT_PHASE === "phase-production-build";

export type Rates = { goldGram: number; silverKg: number; usdInr: number; usdDate: string; asOf: string };

const between = (v: unknown, lo: number, hi: number, what: string) => {
  if (typeof v !== "number" || !Number.isFinite(v) || v < lo || v > hi) throw new Error(`${what} out of range: ${String(v)}`);
  return v;
};
async function json(url: string) {
  const r = await fetch(url, { next: { revalidate: EVERY }, signal: AbortSignal.timeout(8000), headers: { "User-Agent": "SankhyaIQ (https://www.sankhyaiq.in)" } });
  if (!r.ok) throw new Error(`${url} answered ${r.status}`);
  return r.json();
}

export async function getRates(): Promise<Rates> {
  try {
    const [m, f] = await Promise.all([json("https://xaus.com/api/v1/spot?currency=INR&unit=gram&compact=1"), json("https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR")]);
    if (m?.xau?.currency !== "INR" || m?.xau?.unit !== "gram" || m?.data_state?.status === "unavailable") throw new Error("Gold feed changed shape");
    const usdInr = between(f?.rates?.INR, 60, 160, "Rupee rate");
    const goldGram = between(m.xau.price, saved.goldGram * 0.5, saved.goldGram * 2, "Gold");
    // The same price reached two ways: rupees from the feed, and dollars times the ECB rate.
    const check = (between(m.spot_usd_oz, 500, 20000, "Gold in dollars") / 31.1034768) * usdInr;
    if (Math.abs(goldGram / check - 1) > 0.05) throw new Error("Gold in rupees and in dollars disagree");
    const silverKg = between((m.silver_usd_oz / 31.1034768) * 1000 * usdInr, saved.silverKg * 0.4, saved.silverKg * 2.5, "Silver");
    return { goldGram, silverKg, usdInr, usdDate: String(f.date), asOf: String(m.price_as_of ?? m.data_state.as_of) };
  } catch (e) {
    // While building, use the saved figures with their own date. Later, fail so that the last good page stays up.
    if (BUILDING || process.env.NODE_ENV === "development") return saved;
    throw e;
  }
}
// Import duty of 15% since 13 May 2026 and GST of 3%. Checked in the weekly review.
export const METAL_DUTY = 0.15;
export const METAL_GST = 0.03;
export const landed = (v: number) => v * (1 + METAL_DUTY) * (1 + METAL_GST);
export const istDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
