import type { Source } from "./stories";

export type Dashboard = {
  slug: string;
  section: string;
  title: string;
  excerpt: string;
  // Headline number shown on the card.
  kicker: string;
  // ISO date the figures were last checked against the sources.
  updated: string;
  cadence: string;
  sources: Source[];
  // Dashboards that readers can change. They are listed first.
  play?: boolean;
};

// Only dashboards that are built appear here. Add a component in components/dashboards
// and register it in components/dashboards/index.ts.
export const dashboards: Dashboard[] = [
  {
    slug: "gold-sensex-fd-ppf-returns-since-1990",
    section: "money-and-economy",
    title: "What Rs 1,000 from 1990 became in gold, shares, PF, PPF and FD",
    excerpt: "Yearly returns of the Sensex, Nifty, gold, PF, PPF, bonds, SBI deposits and LIC since 1990. One click takes out inflation. Then add your own money.",
    kicker: "81 times, or 8 after inflation",
    updated: "2026-12-29",
    cadence: "Yearly",
    play: true,
    sources: [
      { name: "BSE Index Services, SENSEX@40 paper", url: "https://www.bseindices.com/Downloads/SENSEX40Paper.pdf", description: "Sensex year end closes and the gain with dividends added" },
      { name: "DIPAM, Government of India, Market Monitor 31 December 2025", url: "https://www.dipam.gov.in/dipam_docs/mrktMnitr/Market_Monitor-31.12.2025.pdf", description: "Sensex and Nifty closes for 2025" },
      { name: "SimianX, Nifty 50 and Sensex by year", url: "https://www.simianx.ai/stories/nifty-50-sensex-returns-by-year-every-year-1980-2026-table", description: "Nifty year end closes since 1990, credited to NSE Indices and checked against two other lists" },
      { name: "RBI Handbook of Statistics, average price of gold and silver", url: "https://www.rbi.org.in/Scripts/PublicationsView.aspx?id=23860", description: "Gold in Mumbai, yearly average" },
      { name: "RBI Handbook of Statistics, central government securities", url: "https://rbi.org.in/Scripts/PublicationsView.aspx?id=23928", description: "Average yield on new bonds since 1995-96" },
      { name: "RBI Handbook of Statistics 2018-19, central government securities", url: "https://www.rbi.org.in/Scripts/PublicationsView.aspx?id=19101", description: "Average yield on new bonds, 1990-91 to 1994-95" },
      { name: "RBI Handbook of Statistics 2010-11, structure of interest rates", url: "https://rbi.org.in/scripts/PublicationsView.aspx?id=13662", description: "Bank deposit rates, 1990-91 to 2003-04" },
      { name: "RBI Handbook of Statistics 2021-22, structure of interest rates", url: "https://www.rbi.org.in/scripts/PublicationsView.aspx?id=21161", description: "Bank deposit rates, 2004-05 to 2007-08" },
      { name: "SBI, deposit rates for the last 10 years", url: "https://sbi.bank.in/documents/26242/0/NRO_2018.pdf", description: "SBI's own rates to 2018. Later years are from dated news reports of each change" },
      { name: "EPFO, interest on provident fund since 1952", url: "https://www.epfindia.gov.in/site_docs/PDFs/MiscPDFs/InterestRate_OnPFAccumulationsSince1952.pdf", description: "PF rate for each year" },
      { name: "RBI Handbook of Statistics, small savings schemes", url: "https://rbi.org.in/Scripts/PublicationsView.aspx?id=23933", description: "PPF rates, matched with the National Savings Institute's list" },
      { name: "LIC valuation report, March 2021", url: "https://licindia.in/documents/d/guest/valuation-report_english-2020-21-1", description: "Bonus rates of the Endowment plan" },
      { name: "LIC agents' federation, file on plans 47 and 48", url: "https://liafi.s3.amazonaws.com/wp-content/uploads/2024/07/24114217/4748-Limited-Payment-Endowment-Plan.pdf", description: "One payment premium rates from 1980" },
      { name: "World Bank inflation series, at the St. Louis Fed", url: "https://fred.stlouisfed.org/series/FPCPITOTLZGIND", description: "Yearly rise in consumer prices" },
    ],
  },
  {
    slug: "my-india-dashboard",
    section: "world-and-india",
    title: "Make your own India dashboard",
    excerpt: "Pick your tiles: gold today, petrol in your city, the power bill in your state, UPI, countdowns and more. Drag, resize, repaint and share.",
    kicker: "22 tiles to choose from",
    updated: "2026-12-29",
    cadence: "Daily for gold, silver and the rupee",
    play: true,
    sources: [
      { name: "xaus.com and the European Central Bank through Frankfurter", url: "https://xaus.com", description: "World gold and silver prices and the rupee rate, refreshed several times a day" },
      { name: "SankhyaIQ dashboards", url: "https://www.sankhyaiq.in/dashboards", description: "Inflation, jobs, UPI, telecom, EVs, repo rate, monsoon, ISRO and wildlife, each with its own sources" },
      { name: "SankhyaIQ, petrol price by city", url: "https://www.sankhyaiq.in/auto-and-ev/petrol-price-vs-ev-running-cost", description: "Prices in seven cities, with sources" },
      { name: "SankhyaIQ, electricity bill by state", url: "https://www.sankhyaiq.in/money-and-economy/electricity-bill-by-state", description: "Bill for 300 units, with sources" },
      { name: "UN World Population Prospects", url: "https://population.un.org/wpp/", description: "Population clock" },
    ],
  },
  {
    slug: "compare-indian-states",
    section: "maps-and-geography",
    title: "Compare Indian states, your way",
    excerpt: "Map, rank and pair seven measures for all 36 states and territories. Put any two side by side. Then set your own rules and see which state wins.",
    kicker: "36 places, 7 measures",
    updated: "2026-12-29",
    cadence: "When new state figures are released",
    play: true,
    sources: [
      { name: "FindEasy, per capita NSDP by state", url: "https://www.findeasy.in/top-indian-states-by-gdp/", description: "Copy of the RBI and NSO table for 2024-25" },
      { name: "GlobeMetrics, copy of the Technical Group on Population Projections tables", url: "https://globemetrics.org/rankings/states-by-population/", description: "Projected population on 1 March 2026 and the 2011 census" },
      { name: "WealthMetric, electricity bill by state", url: "https://wealthmetric.in/calculators/electricity-bill/", description: "Compiled from the Central Electricity Authority, average rates as on 31 March 2026" },
      { name: "States and union territories of India, Wikipedia", url: "https://en.wikipedia.org/wiki/States_and_union_territories_of_India", description: "Capitals and areas" },
      { name: "DataMeet, India district boundaries", url: "https://github.com/datameet/maps", description: "Base map, CC BY" },
    ],
  },
  {
    slug: "gold-silver-dollar-time-machine",
    section: "money-and-economy",
    title: "Gold, silver and dollar time machine",
    excerpt: "Pick a year and an amount. See what gold, silver or dollars made of it since 1985 and whether it beat rising prices.",
    kicker: "40 years of what if",
    updated: "2026-12-29",
    cadence: "Yearly",
    play: true,
    sources: [
      { name: "RBI Bulletin, monthly average price of gold and silver in Mumbai", url: "https://www.rbi.org.in/Scripts/BS_ViewBulletin.aspx?Id=24402", description: "Yearly average for 2025-26" },
      { name: "RBI Handbook of Statistics, average price of gold and silver", url: "https://www.rbi.org.in/Scripts/PublicationsView.aspx?id=23860", description: "Mumbai averages for every financial year from 1985-86" },
      { name: "US Federal Reserve H.10 annual rates, via datasets/exchange-rates", url: "https://github.com/datasets/exchange-rates", description: "Annual average rupees per US dollar" },
      { name: "World Bank inflation series, at the St. Louis Fed", url: "https://fred.stlouisfed.org/series/FPCPITOTLZGIND", description: "Yearly rise in consumer prices, 1986 to 2025" },
    ],
  },
  {
    slug: "world-rankings",
    section: "world-and-india",
    title: "India's rank among nations, on twelve measures",
    excerpt: "First in population, third in economy size and emissions, 109th in income per person. One page, twelve ranks, ten years apart.",
    kicker: "1st in people, 109th in income",
    updated: "2026-10-05",
    cadence: "Yearly",
    sources: [
      { name: "Our World in Data, CO2 and greenhouse gas emissions dataset", url: "https://github.com/owid/co2-data", description: "Population, GDP (PPP), CO2 and emissions per person" },
      { name: "Our World in Data, Energy dataset", url: "https://github.com/owid/energy-data", description: "Primary energy, electricity, solar, wind, coal and oil" },
    ],
  },
  {
    slug: "jobs-pulse",
    section: "people-and-society",
    title: "Jobs pulse",
    excerpt: "India's unemployment rate was 4.7% in Nov 2026, the same as a year earlier. Participation rose to 56.3% and female participation to 36.1%.",
    kicker: "4.7% unemployment",
    updated: "2026-12-28",
    cadence: "Monthly",
    sources: [
      { name: "PIB: PLFS Monthly Bulletin April 2025", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/apr/doc202549537201.pdf", description: "Press note with the Apr 2025 monthly figures." },
      { name: "PIB: PLFS press note for Apr to Jun 2025", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/jul/doc2025715587001.pdf", description: "Monthly tables for persons aged 15 years and above, current weekly status." },
      { name: "PIB: PLFS Quarterly Bulletin Apr to Jun 2025 and Monthly Bulletin Jul 2025", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2157501", description: "Release covering Jul 2025 figures." },
      { name: "MoSPI: PLFS Monthly Bulletin press note, Jul 2026", url: "https://www.mospi.gov.in/uploads/latestReleases/latest_release_1786961114962_47b9343c-f726-4581-8440-c2f119a86ab6_Monthly_Press_note_July_2026.pdf", description: "Latest revised series for Jul 2025 to Jul 2026." },
      { name: "PIB: PLFS Monthly Bulletin press note, Jun 2026", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jul/doc2026715921501.pdf", description: "Used to cross-check Jun 2025 and Jun 2026." },
      { name: "MoSPI: PLFS Monthly Bulletin, Nov 2026", url: "https://www.mospi.gov.in/uploads/publications_reports/publications_reports1797330065513_2b33cfec-5b9e-4518-8091-9a50c8b04506_Monthly_Bulletin_Nov_2026.pdf", description: "Figures for Aug to Nov 2026." },
      { name: "PIB: PLFS press note, Nov 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349810&reg=48&lang=2", description: "Cross-check of the Oct and Nov 2026 figures." },
    ],
  },
  {
    slug: "monsoon-tracker",
    section: "maps-and-geography",
    title: "Monsoon tracker 2026",
    excerpt: "The 2026 monsoon ended at 87% of the long period average, 759.4 mm against 868.6 mm. 17 of 36 subdivisions were deficient.",
    kicker: "87% of average, 17 of 36 deficient",
    updated: "2026-10-05",
    cadence: "Daily in season, final in October",
    sources: [
      { name: "IMD subdivision cumulative departure, 1 June to 30 September 2026", url: "https://mausam.imd.gov.in/Rainfall/SUBDIVISION_RAINFALL_DEPARTURECUMULATIVE_COUNTRY_INDIA_c.pdf", description: "Departure from normal for all 36 subdivisions" },
      { name: "Business Standard, 2026 monsoon ends with nearly 13% deficit", url: "https://www.business-standard.com/industry/agriculture/2026-monsoon-ends-with-nearly-13-rain-deficit-worst-since-2015-imd-126093001389_1.html", description: "Season total, regional and monthly figures citing IMD" },
      { name: "ETV Bharat, Monsoon 2026 ends 13% below normal", url: "https://www.etvbharat.com/en/bharat/monsoon-2026-ends-13-percent-below-normal-fourth-lowest-since-2001-enn26093007819", description: "Regional rainfall and season ranking citing IMD" },
      { name: "IMD end of season report, 2025", url: "https://mausam.imd.gov.in/imd_latest/monsoon_report_2025_2.pdf", description: "Season rainfall history as a share of the average" },
      { name: "IndianAgri monsoon rainfall table", url: "https://indianagri.com/data/monsoon-rainfall", description: "Secondary table used for 2021 to 2024" },
    ],
  },
  {
    slug: "inflation-tracker",
    section: "money-and-economy",
    title: "India's retail inflation, month by month",
    excerpt: "Retail inflation was 6.17% in November 2026, above the RBI's 2% to 6% range. Headline, rural, urban and food rates, plus the groups behind the figure.",
    kicker: "6.17% in November, above the 6% ceiling",
    updated: "2026-12-24",
    cadence: "Monthly",
    sources: [
      { name: "MoSPI, CPI press release for November 2026", url: "https://www.mospi.gov.in/uploads/latestreleasesfiles/1797245162241-Press%20Release%20of%20CPI%20for%20November%202026.pdf", description: "October and November 2026, with every group" },
      { name: "BlinkMoney, September 2026 release", url: "https://blinkmoney.in/news/indias-retail-inflation-rose-to-5-54-in-september-2026-a-23-month-high-on-food-prices", description: "Final August and first September 2026 figures" },
      { name: "PIB, CPI press releases (base 2024=100)", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298247&reg=48&lang=2", description: "Headline, rural, urban, food and group inflation, January to July 2026" },
      { name: "MoSPI, CPI press release for December 2025", url: "https://www.mospi.gov.in/uploads/latestReleases/latest_release_1768213461321_53cd35fd-1bbc-4b43-b92d-8fb67474ee74_Press_Release_of_CPI_for_December_2025.pdf", description: "Headline and food inflation on the old 2012=100 base, September 2024 to December 2025" },
      { name: "Business Standard, August 2026 retail inflation", url: "https://www.business-standard.com/economy/news/retail-inflation-rises-to-4-82-in-august-as-food-inflation-climbs-to-5-95-126091400495_1.html", description: "August 2026 figures and group inflation from a news report of the release" },
      { name: "RBI, resolution of 4 December 2026", url: "https://rbidocs.rbi.org.in/rdocs/PressRelease/PDFs/PR163843FDA98975D54FE597ED30D1060FD5BF.PDF", description: "Repo rate of 6.00%" },
    ],
  },
  {
    slug: "telecom-pulse",
    section: "ai-and-technology",
    title: "Telecom pulse",
    excerpt: "India had 1,381.2 million telephone connections in November 2026. Monthly TRAI data on subscribers, wireless additions and the four largest operators.",
    kicker: "1,381.2 million connections",
    updated: "2026-12-28",
    cadence: "Monthly",
    sources: [
      { name: "TRAI Telecom Subscription Reports", url: "https://www.trai.gov.in/release-publication/reports/telecom-subscriptions-reports", description: "Monthly subscriber totals, wireless, wireline, broadband and tele-density" },
      { name: "PIB, TRAI subscription data for Nov 2026", url: "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2354961", description: "Latest month in the dashboard" },
      { name: "PIB, TRAI subscription data for Oct 2026", url: "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2344704", description: "October 2026 figures" },
      { name: "TRAI press release, Sep 2026 (PR 140/2026)", url: "https://www.trai.gov.in/sites/default/files/2026-10/PR_No140of2026_0.pdf", description: "September 2026 figures" },
      { name: "PIB highlights, Dec 2025", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2225881&reg=3&lang=2", description: "Dec 2025 figures and the restated total that counts M2M connections" },
      { name: "TelecomLead, Nov 2026 operator subscribers", url: "https://telecomlead.com/telecom-services/india-telecom-subscribers-november-2026-jio-airtel-vi-bsnl-129218", description: "News coverage of the TRAI release, used for operator figures" },
      { name: "TelecomTalk, Nov 2026 operator subscribers", url: "https://telecomtalk.info/jio-airtel-vi-bsnl-mobile-subscribers-november2026/1015489/", description: "News coverage used to cross-check operator figures" },
    ],
  },
  {
    slug: "isro-launches",
    section: "science-and-space",
    title: "Every ISRO launch",
    excerpt: "One dot for each orbital launch attempt since 1979, by vehicle and year. 103 attempts: 86 successes, 5 partial and 12 failures.",
    kicker: "103 launches, 86 successes",
    updated: "2026-12-28",
    cadence: "After every launch",
    sources: [
      { name: "Wikipedia, List of PSLV launches", url: "https://en.wikipedia.org/wiki/List_of_PSLV_launches", description: "PSLV dates, missions and outcomes" },
      { name: "Wikipedia, List of GSLV launches", url: "https://en.wikipedia.org/wiki/List_of_GSLV_launches", description: "GSLV dates, missions and outcomes" },
      { name: "Wikipedia, List of LVM3 launches", url: "https://en.wikipedia.org/wiki/List_of_LVM3_launches", description: "LVM3 dates, missions and outcomes" },
      { name: "ISRO, GSLV-F18 mission", url: "https://www.isro.gov.in/Mission_GSLVF18.html", description: "October 2026 launch of NVS-03" },
      { name: "ISRO, LVM3 Launchers", url: "https://www.isro.gov.in/LVM3_Launchers.html", description: "Cross-check for LVM3 launches" },
      { name: "Wikipedia, SSLV", url: "https://en.wikipedia.org/wiki/SSLV", description: "SSLV launches" },
      { name: "Wikipedia, Satellite Launch Vehicle", url: "https://en.wikipedia.org/wiki/Satellite_Launch_Vehicle", description: "SLV launches" },
      { name: "Wikipedia, Augmented Satellite Launch Vehicle", url: "https://en.wikipedia.org/wiki/Augmented_Satellite_Launch_Vehicle", description: "ASLV launches" },
    ],
  },
  {
    slug: "wildlife-counts",
    section: "animals-and-nature",
    title: "India's wildlife counts",
    excerpt: "Tigers, elephants, lions, leopards, rhinos and more. Ten species counted in official surveys, with the year and the body behind each number.",
    kicker: "22,446 elephants, 3,682 tigers",
    updated: "2026-10-05",
    cadence: "When each census is released",
    sources: [
      { name: "National Tiger Conservation Authority", url: "https://ntca.gov.in", description: "Tiger census 2022 and leopard estimate with WII" },
      { name: "Wildlife Institute of India", url: "https://wii.gov.in", description: "Leopard estimate 2022 and Great Indian Bustard count 2026" },
      { name: "Press Information Bureau", url: "https://pib.gov.in", description: "Official releases on species counts" },
    ],
  },
  {
    slug: "ev-tracker",
    section: "auto-and-ev",
    title: "Monthly EV tracker",
    excerpt: "Electric vehicles registered each month in India, by vehicle type. 2026 against 2025, from the Vahan portal.",
    kicker: "23.6 lakh EVs registered in 2025",
    updated: "2026-10-05",
    cadence: "Monthly",
    sources: [
      { name: "Vahan dashboard, Ministry of Road Transport and Highways", url: "https://vahan.parivahan.gov.in/vahan4dashboard/", description: "Registrations by fuel type (ELECTRIC(BOV) and PURE EV) and vehicle category" },
    ],
  },
  {
    slug: "india-birds",
    section: "animals-and-nature",
    title: "State of India's birds",
    excerpt: "Six in ten assessed bird species have declined over the long term. 178 of 942 species are of high conservation priority. Figures are from SoIB 2023.",
    kicker: "178 of 942 species high priority",
    updated: "2026-10-06",
    cadence: "Each report",
    sources: [
      { name: "State of India's Birds", url: "https://stateofindiasbirds.in", description: "Official report site" },
      { name: "SoIB interpreting results", url: "https://stateofindiasbirds.in/interpreting-soib-results/", description: "How trend categories are defined" },
      { name: "SoIB 2025 update on Zenodo", url: "https://zenodo.org/records/20036633", description: "Newer interim update. Counts by category were not readable, so the charts use SoIB 2023." },
      { name: "Factly, review of SoIB 2023", url: "https://factly.in/review-state-of-indias-birds-2023-report-highlights-species-requiring-immediate-attention-for-conservation/", description: "Secondary source for category counts" },
      { name: "IAS Score, summary of SoIB 2023", url: "https://iasscore.in/current-affairs/state-of-indias-birds-report-2023", description: "Secondary source used to cross-check counts" },
    ],
  },
  {
    slug: "repo-rate",
    section: "money-and-economy",
    title: "Repo rate and the RBI",
    excerpt: "The repo rate is 6.00% after rises in October and December 2026. The next decision is due on 5 February 2027.",
    kicker: "6.00% repo rate",
    updated: "2026-12-24",
    cadence: "After each MPC meeting",
    sources: [
      { name: "BankBazaar, repo rate history", url: "https://www.bankbazaar.com/home-loan/repo-rate.html", description: "Secondary source for rate change dates" },
      { name: "Bricksnwall, repo rate timeline", url: "https://www.bricksnwall.com/news-details/all-you-need-to-know-about-rbi-repo-rate-changes-timeline", description: "Secondary source used to cross-check dates" },
      { name: "indiainflation.com, repo rate", url: "https://indiainflation.com/rbi/repo-rate", description: "Secondary source used to cross-check the current rate" },
      { name: "RBI, resolution of 4 December 2026", url: "https://rbidocs.rbi.org.in/rdocs/PressRelease/PDFs/PR163843FDA98975D54FE597ED30D1060FD5BF.PDF", description: "Current rate, stance and next meeting" },
      { name: "TaxGuru, Governor statement of 7 October 2026", url: "https://taxguru.in/rbi/rbi-raises-repo-rate-25-bps-5-50-percent-shifts-stance-calibrated-tightening.html", description: "October 2026 change" },
      { name: "Outlook Money, RBI MPC October 2026", url: "https://www.outlookmoney.com/amp/story/banking/rbi-mpc-october-2026-key-things-to-know-ahead-of-policy-decision", description: "Meeting dates and economist forecasts" },
      { name: "Business Standard, RBI MPC October 2026", url: "https://www.business-standard.com/amp/finance/news/rbi-mpc-october-2026-meeting-when-and-where-to-watch-rate-decision-live-126100600090_1.html", description: "Announcement timing" },
    ],
  },
  {
    slug: "digital-public-infrastructure",
    section: "ai-and-technology",
    title: "Digital public infrastructure",
    excerpt: "UPI handled 24.72 billion transactions worth ₹31.13 lakh crore in November 2026, up 20.8% in volume on a year earlier. FASTag handled 365 million in October.",
    kicker: "24.72 billion UPI payments",
    updated: "2026-12-28",
    cadence: "Monthly",
    sources: [
      { name: "The Hawk, UPI in November 2026", url: "https://www.thehawk.in/news/economy-and-business/festive-cheer-upi-transaction-value-surges-18-pc-to-rs-3113-lakh-crore-in-november", description: "Reporting on NPCI data for October and November" },
      { name: "Elets BFSI, FASTag in October 2026", url: "https://bfsi.eletsonline.com/fastag-transactions-october/", description: "NPCI data for September and October" },
      { name: "MediaNama, UPI in September 2026", url: "https://www.medianama.com/2026/10/223-upi-september-transactions-decline/", description: "Reporting on NPCI data" },
      { name: "Business Standard, UPI August 2026 with FASTag", url: "https://www.business-standard.com/finance/news/upi-transactions-august-2026-record-volume-npci-126090100506_1.html", description: "Reporting on NPCI data" },
      { name: "Dataful, NETC FASTag monthly", url: "https://dataful.in/datasets/337/", description: "NPCI data republished" },
      { name: "Dataful, UPI monthly", url: "https://dataful.in/datasets/22480/", description: "NPCI data republished" },
    ],
  },
];

export const getDashboard = (slug: string) => dashboards.find((d) => d.slug === slug);
export const getDashboardsBySection = (section: string) => dashboards.filter((d) => d.section === section);

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
