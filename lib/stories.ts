export type Source = {
  name: string;
  url: string;
  description?: string;
};

export type Story = {
  slug: string;
  section: string;
  title: string;
  excerpt: string;
  readTime: number;
  publishedAt: string;
  sources: Source[];
  // Short label shown on the card instead of an image, e.g. the headline number.
  kicker: string;
  featured?: boolean;
  chartOfDay?: boolean;
  // Stories that live outside the MDX pipeline (an interactive page) link straight to it.
  href?: string;
};

const LAUNCH = "2026-10-03";
const SEARCHED = "2026-12-24";

export const stories: Story[] = [
  // Most searched subjects in India, added 24 December 2026
/*S*/
  {
    slug: "gold-price-history-india",
    section: "money-and-economy",
    title: "Gold price in India, year by year since 1985",
    excerpt: "Ten grams of gold averaged Rs 2,125 in 1985-86 and Rs 1,18,421 in 2025-26. Every year in between, in one chart and one table.",
    readTime: 5,
    publishedAt: SEARCHED,
    kicker: "Rs 2,125 to Rs 1,18,421",
    sources: [
      { name: "RBI Bulletin, monthly average price of gold and silver in Mumbai", url: "https://www.rbi.org.in/Scripts/BS_ViewBulletin.aspx?Id=24402", description: "Yearly average for 2025-26 and recent months" },
      { name: "RBI Handbook of Statistics, average price of gold and silver", url: "https://www.rbi.org.in/Scripts/PublicationsView.aspx?id=23860", description: "Mumbai averages for every financial year from 1985-86" },
      { name: "Factly, gold and silver prices since 2018-19", url: "https://factly.in/silver-outpaces-gold-as-precious-metal-prices-more-than-triple-since-2018-19/", description: "Cross check of the RBI figures" },
      { name: "Groww, gold rate on 23 December 2026", url: "https://groww.in/gold-rates", description: "Market rate for the latest day" },
    ],
  },
  {
    slug: "silver-price-history-india",
    section: "money-and-economy",
    title: "Silver price in India, year by year since 1985",
    excerpt: "A kilo of silver averaged Rs 3,918 in 1985-86 and Rs 1,62,672 in 2025-26. It took 20 slow years and a few wild ones.",
    readTime: 4,
    publishedAt: SEARCHED,
    kicker: "Rs 1,62,672 a kilo",
    sources: [
      { name: "RBI Bulletin, monthly average price of gold and silver in Mumbai", url: "https://www.rbi.org.in/Scripts/BS_ViewBulletin.aspx?Id=24402", description: "Yearly average for 2025-26 and recent months" },
      { name: "RBI Handbook of Statistics, average price of gold and silver", url: "https://www.rbi.org.in/Scripts/PublicationsView.aspx?id=23860", description: "Mumbai averages for every financial year from 1985-86" },
      { name: "Factly, gold and silver prices since 2018-19", url: "https://factly.in/silver-outpaces-gold-as-precious-metal-prices-more-than-triple-since-2018-19/", description: "Cross check of the RBI figures" },
      { name: "Silver Info, silver price history in India", url: "https://silverinfo.in/silver-price-history/", description: "Highs and lows in 2026" },
      { name: "Gold Rate Today, silver rate history", url: "https://goldratetoday.net.in/silver-rate-history/", description: "Daily rates in December 2026" },
    ],
  },
  {
    slug: "income-tax-slabs-2026-27",
    section: "money-and-economy",
    title: "Income tax slabs for 2026-27, with a calculator",
    excerpt: "A salary up to Rs 12.75 lakh pays no income tax in the new regime. Beyond that, the right choice depends on your deductions.",
    readTime: 6,
    publishedAt: SEARCHED,
    kicker: "Zero tax to Rs 12.75 lakh",
    sources: [
      { name: "Income Tax Department, Government of India", url: "https://www.incometax.gov.in/iec/foportal/", description: "Official portal for rates and filing" },
      { name: "Tax Badi, slabs for tax year 2026-27", url: "https://www.taxbadi.com/tax-slabs-2026-27/", description: "Slabs, rebate and sections of the 2025 Act" },
      { name: "Old vs New Regime, slabs, rebate and standard deduction", url: "https://oldvsnewregime.co.in/guides/income-tax-slabs-rebate-standard-deduction/", description: "Cross check of section numbers and amounts" },
      { name: "Univest, new regime slabs for 2026-27", url: "https://univest.in/blogs/new-tax-regime-slabs-fy-2026-27", description: "Notes that Budget 2026 left the slabs unchanged" },
    ],
  },
  {
    slug: "ppf-sukanya-small-savings-interest-rates",
    section: "money-and-economy",
    title: "PPF, Sukanya and post office interest rates, with a calculator",
    excerpt: "PPF pays 7.1% and Sukanya Samriddhi pays 8.2%. See what your own deposit becomes over 15 or 21 years.",
    readTime: 5,
    publishedAt: SEARCHED,
    kicker: "PPF 7.1%, Sukanya 8.2%",
    sources: [
      { name: "National Savings Institute, Ministry of Finance", url: "https://www.nsiindia.gov.in/", description: "Official home of the schemes" },
      { name: "Upstox, small savings rates for October to December 2026", url: "https://upstox.com/news/personal-finance/investing/small-savings-scheme-interest-rates-for-october-december-2026-announcement-on-september-30/article-200969/", description: "Report of the 30 September 2026 announcement" },
      { name: "Paisa Reality, government interest rates", url: "https://paisareality.com/interest-rates", description: "Compounding and term of each scheme" },
      { name: "Money n Wealth, small savings rates", url: "https://www.moneynwealth.in/learn/rates-and-rules/savings-and-deposit-rates", description: "Deposit limits" },
    ],
  },
  {
    slug: "sip-and-emi-calculator",
    section: "money-and-economy",
    title: "SIP and EMI calculators that show the whole journey",
    excerpt: "The same arithmetic builds your savings and your bank's profit. Move the sliders and watch both, year by year.",
    readTime: 4,
    publishedAt: SEARCHED,
    kicker: "Rs 10,000 a month",
    sources: [
      { name: "SEBI Investor, SIP and other calculators", url: "https://investor.sebi.gov.in/", description: "Investor education from the market regulator" },
      { name: "Reserve Bank of India", url: "https://www.rbi.org.in/", description: "Regulator of banks and lenders" },
    ],
  },
  {
    slug: "upi-transaction-limit",
    section: "money-and-economy",
    title: "UPI transaction limits in 2026, by type of payment",
    excerpt: "You can send Rs 1 lakh a day to people. Tax, insurance and travel payments can go to Rs 5 lakh each.",
    readTime: 4,
    publishedAt: SEARCHED,
    kicker: "Rs 1 lakh, Rs 5 lakh",
    sources: [
      { name: "National Payments Corporation of India", url: "https://www.npci.org.in/", description: "Runs UPI and issues the limit circulars" },
      { name: "PhonePe Business, UPI limit guide", url: "https://business.phonepe.com/articles/whats-the-upi-limit-complete-guide-to-daily-transaction-caps-for-businesses", description: "Standard and verified merchant limits" },
      { name: "Journalist Today, UPI limits", url: "https://journalisttoday.com/upi-limits", description: "Limits with dates, including tap and pay from 10 September 2026" },
      { name: "Humain One, UPI transaction limit 2026", url: "https://humainone.in/linking/upi-transaction-limit/", description: "Credit card bill limit" },
    ],
  },
  {
    slug: "largest-economies-in-the-world",
    section: "world-and-india",
    title: "The world's largest economies in 2026 and where India stands",
    excerpt: "India is sixth by market exchange rates and third once prices are counted. Both ranks are correct.",
    readTime: 4,
    publishedAt: SEARCHED,
    kicker: "India: 6th, $4.06 trillion",
    sources: [
      { name: "IMF World Economic Outlook", url: "https://www.imf.org/en/Publications/WEO", description: "Original projections, October 2026 edition" },
      { name: "Admirals, the 10 largest economies in 2026", url: "https://admiralmarkets.com/education/articles/fundamental-analysys/largest-economies-in-the-world", description: "Top ten list used in the chart" },
      { name: "Vajiram and Ravi, IMF rankings by nominal GDP and PPP", url: "https://vajiramandravi.com/current-affairs/largest-economies-in-the-world-2026/", description: "GDP adjusted for prices" },
      { name: "Univest, largest economies and India's rank", url: "https://univest.in/blogs/largest-economies-in-the-world", description: "IMF forecast for 2027" },
    ],
  },
  {
    slug: "per-capita-income-by-state",
    section: "people-and-society",
    title: "Per capita income of Indian states, ranked",
    excerpt: "Sikkim's income per person is nine times Bihar's. The map shows where the line falls.",
    readTime: 5,
    publishedAt: SEARCHED,
    kicker: "Rs 6.46 lakh to Rs 69,211",
    sources: [
      { name: "FindEasy, per capita NSDP by state", url: "https://www.findeasy.in/top-indian-states-by-gdp/", description: "Copy of the RBI and NSO table for 2024-25" },
      { name: "India Together, the changing order of state incomes", url: "https://indiatogether.org/states-pci-ranks/", description: "Reads the RBI Handbook of Statistics on Indian States 2025-26" },
      { name: "Reserve Bank of India, Handbook of Statistics on Indian States", url: "https://www.rbi.org.in/Scripts/AnnualPublications.aspx?head=Handbook%20of%20Statistics%20on%20Indian%20States", description: "Original publication" },
      { name: "DataMeet, India district boundaries", url: "https://github.com/datameet/maps", description: "Base map, CC BY" },
    ],
  },
  {
    slug: "population-of-indian-states",
    section: "people-and-society",
    title: "Population of India in 2026, state by state",
    excerpt: "One in six Indians lives in Uttar Pradesh. Five states hold almost half the country.",
    readTime: 5,
    publishedAt: SEARCHED,
    kicker: "142.3 crore people",
    sources: [
      { name: "GlobeMetrics, copy of the Technical Group on Population Projections tables", url: "https://globemetrics.org/rankings/states-by-population/", description: "Projected population on 1 March 2026 and the 2011 census" },
      { name: "Demographics of India, Wikipedia", url: "https://en.wikipedia.org/wiki/Demographics_of_India", description: "UN estimate for 2026" },
      { name: "UN World Population Prospects", url: "https://population.un.org/wpp/", description: "International estimates" },
      { name: "DataMeet, India district boundaries", url: "https://github.com/datameet/maps", description: "Base map, CC BY" },
    ],
  },
  {
    slug: "states-and-capitals-of-india",
    section: "maps-and-geography",
    title: "Map of India: states, capitals and their size",
    excerpt: "28 states, 8 union territories and a square for each, drawn to its true size.",
    readTime: 5,
    publishedAt: SEARCHED,
    kicker: "28 states, 8 territories",
    sources: [
      { name: "States and union territories of India, Wikipedia", url: "https://en.wikipedia.org/wiki/States_and_union_territories_of_India", description: "Capitals and areas" },
      { name: "GlobeMetrics, copy of the Technical Group on Population Projections tables", url: "https://globemetrics.org/rankings/states-by-population/", description: "Projected population on 1 March 2026 and the 2011 census" },
      { name: "DataMeet, India district boundaries", url: "https://github.com/datameet/maps", description: "Base map, CC BY" },
    ],
  },
  {
    slug: "longest-rivers-in-india",
    section: "maps-and-geography",
    title: "The longest rivers in India, drawn to one scale",
    excerpt: "The Ganga leads at 2,525 km. The Indus and the Brahmaputra are longer, but most of their water flows elsewhere.",
    readTime: 4,
    publishedAt: SEARCHED,
    kicker: "Ganga, 2,525 km",
    sources: [
      { name: "Vajiram and Ravi, longest rivers in India", url: "https://vajiramias.com/upsc/longest-rivers-in-india/", description: "Lengths and origins" },
      { name: "SSC Adda, top 10 longest rivers", url: "https://www.sscadda.com/longest-river-in-india/", description: "Length in India and in total" },
      { name: "Godavari River, Wikipedia", url: "https://en.wikipedia.org/wiki/Godavari_River", description: "Length and basin area" },
      { name: "Central Water Commission", url: "https://cwc.gov.in/", description: "National body for river data" },
    ],
  },
  {
    slug: "highest-mountain-peaks-in-india",
    section: "maps-and-geography",
    title: "The highest mountain peaks in India",
    excerpt: "Kanchenjunga is India's only summit above 8,000 metres. Nanda Devi is the highest that stands wholly inside the country.",
    readTime: 4,
    publishedAt: SEARCHED,
    kicker: "Kanchenjunga, 8,586 m",
    sources: [
      { name: "WorldAtlas, the 10 highest mountains in India", url: "https://www.worldatlas.com/mountains/the-10-highest-mountains-in-india.html", description: "List and heights" },
      { name: "List of mountains by elevation, Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_mountains_by_elevation", description: "Heights and ranges" },
      { name: "Vajiram and Ravi, highest peak in India", url: "https://vajiramandravi.com/current-affairs/highest-peak-in-india/", description: "K2 and Kanchenjunga explained" },
    ],
  },
  {
    slug: "most-polluted-cities-in-india-aqi",
    section: "animals-and-nature",
    title: "India's most polluted cities and what AQI means",
    excerpt: "Byrnihat, Delhi and Ghaziabad lead the latest yearly ranking. Convert any PM2.5 reading into India's AQI.",
    readTime: 5,
    publishedAt: SEARCHED,
    kicker: "103 of 231 cities over the limit",
    sources: [
      { name: "Centre for Research on Energy and Clean Air, Tracing the Hazy Air 2026", url: "https://energyandcleanair.org/publication/2026-progress-report-on-national-clean-air-programme/", description: "Yearly averages for 2025 from official monitors" },
      { name: "Central Pollution Control Board", url: "https://cpcb.nic.in/National-Air-Quality-Index/", description: "National Air Quality Index" },
      { name: "Ekwma, most polluted cities in India", url: "https://ekwma.in/most-polluted-cities-india/", description: "Monthly rankings in 2026 and the standards" },
      { name: "WHO global air quality guidelines 2021", url: "https://www.who.int/publications/i/item/9789240034228", description: "Guideline level for PM2.5" },
    ],
  },
  {
    slug: "chatgpt-gemini-claude-users-in-india",
    section: "ai-and-technology",
    title: "How many Indians use ChatGPT, Gemini and Claude?",
    excerpt: "ChatGPT leads India with 330 million monthly users. Gemini has 229 million and Claude 72 million.",
    readTime: 4,
    publishedAt: SEARCHED,
    kicker: "330 million on ChatGPT",
    sources: [
      { name: "Business Standard, report on Sensor Tower's State of AI 2026", url: "https://www.business-standard.com/technology/artificial-intelligence/chatgpt-market-share-slips-below-50-google-gemini-anthropic-claude-gain-ground-126061700765_1.html", description: "India and world users, December 2025 and May 2026" },
      { name: "Digit, who is winning the AI war in India", url: "https://www.digit.in/features/general/chatgpt-vs-claude-vs-gemini-who-is-winning-the-ai-war-in-india-in-2026.html", description: "India users of each assistant" },
      { name: "Storyboard18, India's AI boom", url: "https://www.storyboard18.com/amp/digital/indias-ai-boom-pushes-firms-to-trade-near-term-revenue-for-user-growth-90664.htm", description: "Estimates for January 2026" },
    ],
  },
  {
    slug: "petrol-price-vs-ev-running-cost",
    section: "auto-and-ev",
    title: "Petrol price by city and what an EV costs to run",
    excerpt: "Petrol costs Rs 102.12 in Delhi and Rs 116.15 in Hyderabad. Compare that with an EV, using your own numbers.",
    readTime: 4,
    publishedAt: SEARCHED,
    kicker: "Petrol: Rs 102 to Rs 116",
    sources: [
      { name: "Newstrack, petrol and diesel prices on 24 December 2026", url: "https://english.newstrack.com/india-news/petrol-diesel-price-today-check-city-wise-rates-before-refuelling-657405", description: "Prices in seven cities" },
      { name: "HDFC Sky, prices on 24 December 2026", url: "https://hdfcsky.com/news/petrol-and-diesel-prices-today-december-24-2026-check-fuel-rates-in-delhi-mumbai-chennai-bengaluru-hyderabad-kolkata-noida", description: "Cross check" },
      { name: "Asianet Newsable, fuel prices in December 2026", url: "https://newsable.asianetnews.com/india/petrol-diesel-prices-today-check-latest-fuel-rates-in-major-cities-as-crude-oil-surges-articleshow-sq8ov47", description: "Last revision in May 2026" },
    ],
  },
  {
    slug: "solar-eclipse-2-august-2027-india",
    section: "science-and-space",
    title: "Solar eclipse of 2 August 2027: time in your city",
    excerpt: "The next solar eclipse over India covers half the Sun in Thiruvananthapuram and a twelfth of it in Delhi.",
    readTime: 4,
    publishedAt: SEARCHED,
    kicker: "2 August 2027",
    sources: [
      { name: "Hontara, solar eclipse in India on 2 August 2027", url: "https://hontara.com/sky/solar-eclipse-2027-india/", description: "Cross check of city times" },
      { name: "Aryabhat, times for 51 cities", url: "https://aryabhat.org/sky/events/solar-eclipse-2-august-2027/", description: "Cross check of how much of the Sun is covered" },
      { name: "timeanddate.com, 2 August 2027 eclipse in India", url: "https://www.timeanddate.com/eclipse/in/india?iso=20270802", description: "Visibility across the country" },
      { name: "PyEphem", url: "https://github.com/brandon-rhodes/pyephem", description: "Astronomy library used for the calculation" },
    ],
  },
  {
    slug: "salary-rank-in-india",
    section: "money-and-economy",
    title: "Where does your salary rank in India?",
    excerpt: "Half of India's salaried workers earn Rs 15,000 a month or less. Rs 48,000 puts you in the top tenth. Check where you stand.",
    readTime: 5,
    publishedAt: SEARCHED,
    kicker: "Middle salary Rs 15,000 a month",
    sources: [
      { name: "India Labour Observatory, PLFS 2025 earnings tables", url: "https://indialabourobservatory.com/data/plfs-2025/earnings/", description: "Pay at five points of the scale, computed from MoSPI unit records" },
      { name: "Press Information Bureau, PLFS 2025", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246009", description: "Share of workers who are salaried, self-employed and casual" },
      { name: "ITR Stats", url: "https://itrstats.in/", description: "Individual returns filed in 2025-26 by income, from the e-Filing Portal" },
    ],
  },
  {
    slug: "electricity-bill-by-state",
    section: "money-and-economy",
    title: "Electricity bill by state: what 300 units cost",
    excerpt: "The same 300 units cost over three times as much in Maharashtra as in Delhi. All 36 states and territories, with an AC calculator.",
    readTime: 5,
    publishedAt: SEARCHED,
    kicker: "Rs 1,169 in Delhi, Rs 3,839 in Maharashtra",
    sources: [
      { name: "WealthMetric, electricity bill by state", url: "https://wealthmetric.in/calculators/electricity-bill/", description: "Compiled from the Central Electricity Authority, average rates as on 31 March 2026" },
      { name: "Benchmark Sutra, unit rates in India", url: "https://benchmarksutra.in/tools/electricity-unit-rates-india", description: "Tariff orders in force from April 2026" },
    ],
  },
  {
    slug: "census-2027-india-dates-questions",
    section: "people-and-society",
    title: "Census 2027: dates, how to fill it and what has changed since 2011",
    excerpt: "India's first census in 16 years starts on 10 January for most homes. The dates, the form and how the country has changed since the last one.",
    readTime: 5,
    publishedAt: SEARCHED,
    kicker: "Online from 10 to 24 January",
    sources: [
      { name: "The Federal and PTI, notification of 30 October 2026", url: "https://thefederal.com/category/news/census-2027-population-enumeration-self-261333", description: "Online window, home visits and reference date" },
      { name: "Daily Pioneer, census schedule", url: "https://dailypioneer.com/india/population-census-from-jan-25-to-feb-28-2027-reference-date-march-1", description: "States with different dates" },
      { name: "Vikaspedia, Government of India", url: "https://vikaspedia.in/", description: "Phases, languages and reference date" },
      { name: "Census of India 2011, houses and household amenities", url: "https://censusindia.gov.in/nada/index.php/catalog/9391", description: "Electricity, cooking fuel and internet in 2011" },
      { name: "Press Information Bureau, telecom survey 2025", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2132330", description: "Homes with internet and smartphones" },
    ],
  },
  {
    slug: "rent-vs-buy-calculator-india",
    section: "money-and-economy",
    title: "Rent or buy a home in India: work out your own answer",
    excerpt: "A Mumbai flat costs 29 years of its own rent. Buying wins or loses on your rent and on how fast home prices rise. Try your own numbers.",
    readTime: 6,
    publishedAt: SEARCHED,
    kicker: "Mumbai: 29 years of rent",
    sources: [
      { name: "Magicbricks Rental Index, July to September 2026", url: "https://indiaeducationdiary.in/indias-rental-market-sees-premium-segment-expand-as-rents-rise-8-4-yoy-magicbricks-rental-index-jas26/", description: "Gross rental yield in six cities and rent growth" },
      { name: "Reserve Bank of India, All-India House Price Index", url: "https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64079", description: "Home prices in 18 cities, up 5.5% in the year to September 2026" },
      { name: "Daily Financial, home loan rates in December 2026", url: "https://dailyfinancial.in/home-loan-rates-december-2026-why-from-7-40-is-already-out-of-date-and-what-24-banks-and-hfcs-charge-after-the-repo-hike/", description: "Starting rates by bank after the December repo rate rise" },
      { name: "The Wealth Blog, real estate guide", url: "https://thewealthblog.in/real-estate-investment-india-guide/", description: "Range of stamp duty, registration and maintenance costs" },
      { name: "GHAR.tv, rental yield by city", url: "https://www.ghar.tv/intelligence/top-25-indian-cities-residential-rental-yield-2026/artgi3790", description: "A lower estimate for Mumbai" },
    ],
  },
/*E*/

  // World & India
  {
    slug: "indias-share-of-the-world-economy",
    section: "world-and-india",
    title: "India's share of the world economy, 1850 to 2022",
    excerpt: "In 1850 India produced a seventh of the world's output. By 1950 its share had fallen to one twenty fourth. The climb back is still under way.",
    readTime: 5,
    publishedAt: LAUNCH,
    kicker: "14.4% to 4.2% to 8.1%",
    featured: true,
    sources: [
      { name: "Maddison Project Database 2023, University of Groningen", url: "https://www.rug.nl/ggdc/historicaldevelopment/maddison/", description: "Historical GDP in 2011 international dollars" },
      { name: "Our World in Data, CO2 and GHG dataset (GDP series)", url: "https://github.com/owid/co2-data", description: "Machine-readable copy of the Maddison series used for the chart" },
    ],
  },
  {
    slug: "india-co2-per-person",
    section: "world-and-india",
    title: "India's carbon footprint, person by person",
    excerpt: "India is the world's third largest emitter. Per person, it emits less than half the world average and about a sixth of an American.",
    readTime: 4,
    publishedAt: LAUNCH,
    kicker: "2.2 tonnes per person",
    sources: [
      { name: "Global Carbon Budget 2025, via Our World in Data", url: "https://github.com/owid/co2-data", description: "Fossil CO2 emissions per person and cumulative emissions" },
    ],
  },
  {
    slug: "india-china-population-crossover",
    section: "world-and-india",
    title: "The year India passed China and what comes next",
    excerpt: "China was the world's most populous country for as long as anyone has counted. The lines have now crossed. By 2100 India could have more than twice China's people.",
    readTime: 4,
    publishedAt: LAUNCH,
    kicker: "1,451 m vs 1,419 m",
    sources: [
      { name: "UN World Population Prospects 2024", url: "https://population.un.org/wpp/", description: "Estimates to 2023 and medium variant projections to 2100" },
      { name: "wpp2024 data package, UN Population Division", url: "https://github.com/PPgp/wpp2024", description: "Machine-readable WPP 2024 files used for the projections" },
    ],
  },

  // People & Society
  {
    slug: "india-population-pyramid-2024",
    section: "people-and-society",
    title: "India's population pyramid, 2024 and 2050",
    excerpt: "Today India's widest bands are people in their late teens and early twenties. By 2050 the pyramid turns into a column and the over 65s double their share.",
    readTime: 5,
    publishedAt: LAUNCH,
    kicker: "7% over 65 today, 15% by 2050",
    featured: true,
    sources: [
      { name: "UN World Population Prospects 2024", url: "https://population.un.org/wpp/", description: "Population by single year of age, estimates and medium variant" },
      { name: "wpp2024 data package, UN Population Division", url: "https://github.com/PPgp/wpp2024" },
    ],
  },
  {
    slug: "how-india-spends-its-day",
    section: "people-and-society",
    title: "How India spends its day",
    excerpt: "Nine in ten working age women do unpaid housework every day, for about five hours. Three in ten men do, for under an hour and a half.",
    readTime: 4,
    publishedAt: LAUNCH,
    kicker: "305 vs 86 minutes",
    sources: [
      { name: "Time Use Survey 2024, MoSPI press note (28 March 2025)", url: "https://www.mospi.gov.in/sites/default/files/press_release/Press_Note_28.03.2025-1.pdf", description: "Participation and minutes per day, ages 15 to 59" },
      { name: "PIB release on Time Use Survey 2024", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2106113", description: "Comparison with the 2019 survey" },
    ],
  },

  // Maps & Geography
  {
    slug: "real-size-of-countries",
    section: "maps-and-geography",
    title: "The real size of countries",
    excerpt: "Greenland and Congo cover almost the same area. On the map in your school atlas, Greenland looks 15 times bigger. Here is why.",
    readTime: 4,
    publishedAt: LAUNCH,
    kicker: "Greenland, inflated 16x",
    featured: true,
    sources: [
      { name: "Natural Earth country boundaries (via world-atlas)", url: "https://www.naturalearthdata.com/", description: "Country shapes used to compute true and Mercator areas" },
      { name: "d3-geo projection library", url: "https://d3js.org/d3-geo", description: "Area calculations and projections" },
    ],
  },
  {
    slug: "india-coastline-true-length",
    section: "maps-and-geography",
    title: "Why India's coastline is longer than you think",
    excerpt: "The official number was 7,516 km for fifty years. A fresh measurement at a finer scale puts it at 11,099 km. No new land was added.",
    readTime: 4,
    publishedAt: LAUNCH,
    kicker: "7,516.6 km to 11,098.8 km",
    sources: [
      { name: "Survey of India, Length of Coastline of India", url: "https://surveyofindia.gov.in/UserFiles/files/Length%20of%20Coastline%20of%20India.pdf", description: "Re-verified coastline by state and UT" },
      { name: "Ministry of Ports, Shipping and Waterways circular, 29 April 2025 (as reported)", url: "https://www.manoramayearbook.in/current-affairs/india/2025/12/05/india-revised-coastline-length.html" },
    ],
  },

  // Animals & Nature
  {
    slug: "every-big-cat-in-india-mapped",
    section: "animals-and-nature",
    title: "India's big cats, counted",
    excerpt: "Tigers have more than doubled since 2006. Gir's lions have crossed 890. Leopards number nearly 14,000. The latest official count for every big cat in India.",
    readTime: 6,
    publishedAt: LAUNCH,
    kicker: "3,682 tigers · 891 lions",
    featured: true,
    chartOfDay: true,
    sources: [
      { name: "Status of Tigers 2022, NTCA and Wildlife Institute of India (PIB)", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1943922", description: "National and state tiger estimates" },
      { name: "Status of Leopards in India 2022, NTCA and WII", url: "https://v1.wii.gov.in/images//images/documents/images_2024/leopard_status_2022a.pdf" },
      { name: "Status of Snow Leopards in India (SPAI), PIB", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2000545" },
      { name: "16th Asiatic Lion Population Estimation 2025, Global Ecology and Conservation", url: "https://www.sciencedirect.com/science/article/pii/S2351989425006109" },
    ],
  },
  {
    slug: "indias-river-dolphins-counted",
    section: "animals-and-nature",
    title: "India's river dolphins, counted for the first time",
    excerpt: "The first national survey found 6,327 river dolphins across 28 rivers. Three in four live in Uttar Pradesh and Bihar.",
    readTime: 3,
    publishedAt: LAUNCH,
    kicker: "6,327 dolphins",
    sources: [
      { name: "Riverine Dolphin Estimation, MoEFCC and WII (as reported by Down To Earth)", url: "https://www.downtoearth.org.in/wildlife-biodiversity/india-has-an-estimated-6327-river-dolphins-across-eight-states-centre" },
      { name: "DD News report on the estimation", url: "https://ddnews.gov.in/en/indias-river-dolphin-population-stands-at-6327-survey-finds/" },
    ],
  },
  {
    slug: "how-long-animals-sleep",
    section: "animals-and-nature",
    title: "How long animals sleep",
    excerpt: "A little brown bat sleeps about 20 hours a day. A giraffe manages under two. Data on 83 mammals shows big bodies sleep less.",
    readTime: 4,
    publishedAt: LAUNCH,
    kicker: "19.9 hours vs 1.9 hours",
    sources: [
      { name: "Savage and West (2007), A quantitative, theoretical framework for understanding mammalian sleep, PNAS", url: "https://www.pnas.org/doi/10.1073/pnas.0610080104" },
      { name: "msleep dataset (ggplot2), derived from Savage and West", url: "https://github.com/tidyverse/ggplot2/blob/main/data-raw/msleep.csv" },
    ],
  },

  // Auto & EV
  {
    slug: "indias-ev-takeover-state-by-state",
    section: "auto-and-ev",
    title: "India's EV shift, state by state",
    excerpt: "India registered nearly 20 lakh electric vehicles in FY2025. Seven states bought nearly two thirds of them.",
    readTime: 5,
    publishedAt: LAUNCH,
    kicker: "19.65 lakh EVs in FY2025",
    featured: true,
    sources: [
      { name: "Vahan dashboard, MoRTH (FY2025 state data as compiled by Autocar Professional)", url: "https://www.autocarpro.in/analysis-sales/exclusive-up-maharashtra-karnataka-and-tamil-nadu-drive-double-digit-ev-sales-growth-in-fy2025-125759" },
      { name: "JMK Research, Annual India EV Report Card FY2026", url: "https://jmkresearch.com/annual-india-ev-report-card-fy2026/" },
    ],
  },

  // Money & Economy
  {
    slug: "india-gdp-per-capita-journey",
    section: "money-and-economy",
    title: "India's income per person, 1850 to 2022",
    excerpt: "Average income in 1947 was about what it had been in 1850. Since then it has grown nearly eight times, most of it after 1991.",
    readTime: 5,
    publishedAt: LAUNCH,
    kicker: "$948 to $7,350",
    sources: [
      { name: "Maddison Project Database 2023, University of Groningen", url: "https://www.rug.nl/ggdc/historicaldevelopment/maddison/", description: "GDP per person in 2011 international dollars" },
      { name: "Our World in Data, CO2 and GHG dataset (GDP and population series)", url: "https://github.com/owid/co2-data" },
    ],
  },
  {
    slug: "rupee-vs-dollar-since-1947",
    section: "money-and-economy",
    title: "The rupee against the dollar, 1947 to 2025",
    excerpt: "A dollar cost Rs 3.31 at independence and Rs 87 in 2025. Most of the fall came in three moments: 1966, 1991 and the long slide after 2008.",
    readTime: 5,
    publishedAt: LAUNCH,
    kicker: "Rs 3.31 to Rs 87.15",
    sources: [
      { name: "US Federal Reserve H.10 annual rates, via datasets/exchange-rates", url: "https://github.com/datasets/exchange-rates", description: "Annual average rupees per US dollar, 1973 to 2025" },
      { name: "Exchange rate history of the Indian rupee (pre-1973 official parities)", url: "https://en.wikipedia.org/wiki/Exchange_rate_history_of_the_Indian_rupee" },
    ],
  },
  {
    slug: "upi-decade-in-numbers",
    section: "money-and-economy",
    title: "UPI's first decade in numbers",
    excerpt: "Two crore payments in its first year. 24,162 crore in FY2026. UPI now handles about half the world's real-time payments.",
    readTime: 3,
    publishedAt: LAUNCH,
    kicker: "24,162 crore payments",
    sources: [
      { name: "PIB, UPI completes 10 years (Ministry of Finance)", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2257087" },
      { name: "PIB, UPI transactions FY2017-18 to FY2022-23", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1987764" },
      { name: "PIB, Digital payments FY2017-18 to FY2023-24", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2057013" },
    ],
  },

  // AI & Technology
  {
    slug: "ai-compute-vs-moores-law",
    section: "ai-and-technology",
    title: "AI compute growth vs Moore's Law",
    excerpt: "The biggest AI training run has grown about 18 billion fold since 2010. Moore's Law would have delivered 256 fold over the same years.",
    readTime: 5,
    publishedAt: LAUNCH,
    kicker: "4 to 5x a year",
    sources: [
      { name: "Epoch AI, Data on Notable AI Models", url: "https://epoch.ai/data/ai-models", description: "Training compute estimates (CC BY 4.0), accessed 3 October 2026" },
      { name: "Epoch AI, Training compute of frontier AI models grows by 4 to 5x per year", url: "https://epoch.ai/publications/training-compute-of-frontier-ai-models-grows-by-4-5x-per-year" },
    ],
  },
  {
    slug: "india-mobile-data-price-collapse",
    section: "ai-and-technology",
    title: "The 97% fall in the price of mobile data",
    excerpt: "One GB cost Rs 269 in 2014. By 2024 it cost Rs 8.31. Internet users went from 25 crore to 97 crore over the same decade.",
    readTime: 3,
    publishedAt: LAUNCH,
    kicker: "Rs 269 to Rs 8.31 per GB",
    sources: [
      { name: "Statement by the Minister of State for Communications, as reported by All India Radio (5 December 2024)", url: "https://newsonair.gov.in/cost-of-data-drastically-reduced-from-%E2%82%B9269-gb-in-march-2014-to-%E2%82%B98-31-gb-in-june-2024-govt/" },
      { name: "TRAI, Indian Telecom Services Performance Indicators", url: "https://www.trai.gov.in/release-publication/reports/performance-indicators-reports" },
    ],
  },

  // Science & Space
  {
    slug: "exoplanets-discovered-by-year",
    section: "science-and-space",
    title: "6,375 worlds beyond our Sun",
    excerpt: "The first planet around another star was confirmed in 1992. Two space telescopes turned a trickle into a flood. Here is every discovery, year by year.",
    readTime: 4,
    publishedAt: LAUNCH,
    kicker: "6,375 confirmed planets",
    featured: true,
    sources: [
      { name: "NASA Exoplanet Archive, Planetary Systems Composite table", url: "https://exoplanetarchive.ipac.caltech.edu/", description: "Confirmed planets by discovery year and method, queried 3 October 2026" },
    ],
  },
  {
    slug: "history-of-the-universe",
    section: "science-and-space",
    title: "The history of the universe, for young readers",
    excerpt: "From the Big Bang to today, told stop by stop for children aged up to 8. An interactive timeline with illustrations.",
    readTime: 6,
    publishedAt: LAUNCH,
    kicker: "13.8 billion years",
    href: "/universe",
    sources: [],
  },
];

export function getFeaturedStories(): Story[] {
  return stories.filter((s) => s.featured);
}

export function getChartOfDay(): Story | undefined {
  return stories.find((s) => s.chartOfDay);
}

export function getStoriesBySection(sectionSlug: string): Story[] {
  return stories.filter((s) => s.section === sectionSlug);
}

export function getStoryBySlug(sectionSlug: string, storySlug: string): Story | undefined {
  return stories.find((s) => s.section === sectionSlug && s.slug === storySlug);
}

export function storyHref(s: Story): string {
  return s.href ?? `/${s.section}/${s.slug}`;
}

// MDX-backed stories only (excludes linked interactive pages).
export function getArticleStories(): Story[] {
  return stories.filter((s) => !s.href);
}

export function getLatestStories(count = 6): Story[] {
  // All launch stories share a date, so keep a mix across sections rather than list order.
  const bySection = new Map<string, Story[]>();
  for (const s of stories) {
    if (!bySection.has(s.section)) bySection.set(s.section, []);
    bySection.get(s.section)!.push(s);
  }
  const out: Story[] = [];
  let round = 0;
  while (out.length < count) {
    let added = false;
    for (const list of Array.from(bySection.values())) {
      if (list[round] && !list[round].featured && out.length < count) {
        out.push(list[round]);
        added = true;
      }
    }
    if (!added && round > 4) break;
    round++;
  }
  return out;
}
