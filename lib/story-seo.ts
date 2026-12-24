// Search titles, short answers and questions for story pages. The answer and the questions show on the page
// and also go into its structured data, so the two always match.
export type StorySeo = {
  title: string;
  description: string;
  answer: string;
  faqs: { q: string; a: string }[];
};

export const storySeo: Record<string, StorySeo> = {
  "gold-price-history-india": {
    title: "Gold Price History in India: Year Wise Rate Since 1985 (RBI)",
    description: "Gold price in India for every year from 1985-86 to 2025-26, per 10 grams, from RBI averages. Chart, full table, yearly change and long term returns.",
    answer: "Gold averaged Rs 1,18,421 for 10 grams in India in 2025-26, up 56.1% in a year. In 1985-86 it averaged Rs 2,125. That is a rise of about 10.6% a year for 40 years, on RBI averages for Mumbai.",
    faqs: [
      { q: "What was the gold price in India in 2025-26?", a: "Standard gold averaged Rs 1,18,421 for 10 grams in Mumbai in the financial year 2025-26, according to the Reserve Bank of India." },
      { q: "What was the gold price in India in 2000?", a: "Gold averaged Rs 4,474 for 10 grams in 2000-01, on RBI averages." },
      { q: "How much has gold returned in India over the long term?", a: "The yearly average price rose about 10.6% a year over the 40 years to 2025-26 and about 16.1% a year over the last ten. Past gains do not promise future ones." },
      { q: "Has gold ever fallen in India?", a: "Yes. The yearly average fell in 8 of the 40 years to 2025-26. The largest fall was 14.3% in 1997-98." },
      { q: "What is the difference between 24 carat and 22 carat gold prices?", a: "24 carat gold is 99.9% pure. 22 carat gold is 91.6% pure and usually sells for about 91.6% of the 24 carat rate, before making charges and GST." },
    ],
  },
  "silver-price-history-india": {
    title: "Silver Price History in India: Year Wise Rate per kg Since 1985",
    description: "Silver price per kg in India for every year from 1985-86 to 2025-26, from RBI averages. Chart, full table and how silver compares with gold.",
    answer: "Silver averaged Rs 1,62,672 a kilogram in India in 2025-26, up 82.5% in a year. In 1985-86 it averaged Rs 3,918. The rise works out to about 9.8% a year for 40 years, on RBI averages for Mumbai.",
    faqs: [
      { q: "What was the average silver price in India in 2025-26?", a: "Silver averaged Rs 1,62,672 for one kilogram in Mumbai in 2025-26, according to the Reserve Bank of India." },
      { q: "What was the silver price in India in 2010?", a: "Silver averaged Rs 37,290 a kilogram in 2010-11, on RBI averages." },
      { q: "Which has risen more, gold or silver?", a: "Over 40 years gold rose more, at about 10.6% a year against 9.8% for silver. Over the last ten years they are level at about 16% a year." },
      { q: "Is silver more volatile than gold?", a: "Yes. Silver's yearly average fell in 12 of the last 40 years, against 8 for gold. Its biggest yearly gain was 82.5% and its biggest fall was 19.0%." },
    ],
  },
  "income-tax-slabs-2026-27": {
    title: "Income Tax Slabs 2026-27: New vs Old Regime With Calculator",
    description: "Income tax slabs for FY 2026-27 in the new and old regimes, rebate, standard deduction, a calculator and tax on common salaries from Rs 8 lakh to Rs 50 lakh.",
    answer: "For 2026-27 the new regime taxes nothing up to Rs 4 lakh, then 5%, 10%, 15%, 20% and 25% in steps of Rs 4 lakh and 30% above Rs 24 lakh. A rebate makes taxable income up to Rs 12 lakh tax free. With the Rs 75,000 standard deduction, a salary up to Rs 12.75 lakh pays no tax.",
    faqs: [
      { q: "How much salary is tax free in 2026-27?", a: "A salary up to Rs 12.75 lakh pays no income tax in the new regime. This comes from the Rs 75,000 standard deduction plus a rebate that covers taxable income up to Rs 12 lakh." },
      { q: "What is the income tax on a Rs 15 lakh salary?", a: "In the new regime the tax is Rs 97,500 including 4% cess, for a salaried person under 60 with no other income." },
      { q: "What is the income tax on a Rs 20 lakh salary?", a: "In the new regime the tax is Rs 1,92,400 including 4% cess." },
      { q: "Which is better, the old or the new regime?", a: "At a salary of Rs 15 lakh the old regime costs less only if your deductions, other than the standard deduction, exceed about Rs 5.4 lakh. At Rs 25 lakh the point is about Rs 8 lakh. Most people without a home loan and house rent claim pay less in the new regime." },
      { q: "Did Budget 2026 change the income tax slabs?", a: "No. The slabs, rebate and standard deduction are the same as in 2025-26. The Income-tax Act 2025 replaced the 1961 Act from 1 April 2026, so section numbers have changed." },
      { q: "What is the old regime slab for 2026-27?", a: "For people under 60 the old regime taxes nothing up to Rs 2.5 lakh, 5% up to Rs 5 lakh, 20% up to Rs 10 lakh and 30% above that. A rebate makes taxable income up to Rs 5 lakh tax free." },
    ],
  },
  "ppf-sukanya-small-savings-interest-rates": {
    title: "PPF and Sukanya Samriddhi Interest Rate 2026: All Rates and Calculator",
    description: "PPF, Sukanya Samriddhi, SCSS, NSC, KVP and MIS interest rates for October to December 2026, with a PPF and SSY calculator and maturity amounts.",
    answer: "For October to December 2026, PPF pays 7.1% a year. Sukanya Samriddhi and the Senior Citizens Savings Scheme pay 8.2%, NSC pays 7.7%, Kisan Vikas Patra pays 7.5% and the Monthly Income Scheme pays 7.4%. The government left all rates unchanged for the quarter.",
    faqs: [
      { q: "What is the PPF interest rate now?", a: "PPF pays 7.1% a year for October to December 2026. The rate has been 7.1% since April 2020." },
      { q: "How much will I get if I deposit Rs 1.5 lakh in PPF every year?", a: "About Rs 40.68 lakh after 15 years, from Rs 22.5 lakh deposited. This assumes a deposit at the start of each year and 7.1% throughout." },
      { q: "How much does Sukanya Samriddhi give on maturity?", a: "Rs 1.5 lakh a year for 15 years becomes about Rs 71.82 lakh after 21 years, if the rate stays at 8.2%." },
      { q: "What is the maximum deposit in PPF and Sukanya Samriddhi?", a: "Rs 1.5 lakh in a financial year for each. The minimum is Rs 500 for PPF and Rs 250 for Sukanya Samriddhi." },
      { q: "How often do small savings rates change?", a: "The Finance Ministry reviews them every quarter. The next review covers January to March 2027." },
    ],
  },
  "sip-and-emi-calculator": {
    title: "SIP Calculator and EMI Calculator With Year by Year Chart",
    description: "Free SIP calculator and loan EMI calculator with a year by year chart. See growth on monthly investments and how much of each EMI is interest.",
    answer: "Rs 10,000 a month for 20 years at an assumed 12% a year becomes about Rs 99.91 lakh, from Rs 24 lakh invested. A Rs 50 lakh loan at 8.5% for 20 years costs Rs 43,391 a month and Rs 54.14 lakh in interest.",
    faqs: [
      { q: "How is SIP return calculated?", a: "Value = P x ((1 + i)^n - 1) / i x (1 + i). P is the monthly amount, n is the number of months and i is the yearly rate divided by 12 and then by 100." },
      { q: "What will Rs 5,000 a month become in 20 years?", a: "About Rs 49.96 lakh at an assumed 12% a year, from Rs 12 lakh invested. At a lower return it will be less. Returns are not guaranteed." },
      { q: "How is EMI calculated?", a: "EMI = P x i x (1 + i)^n / ((1 + i)^n - 1). P is the loan, i is the monthly rate and n is the number of months." },
      { q: "What is the EMI on a Rs 50 lakh home loan?", a: "At 8.5% it is Rs 43,391 for 20 years, Rs 49,237 for 15 years and Rs 38,446 for 30 years." },
      { q: "Why is most of my early EMI interest?", a: "Interest is charged on the balance you still owe. The balance is highest at the start. In the example above, 81% of the first year's payments is interest." },
    ],
  },
  "upi-transaction-limit": {
    title: "UPI Transaction Limit Per Day 2026: NPCI Limits by Category",
    description: "UPI limit per day and per transaction in 2026: Rs 1 lakh to people, Rs 5 lakh to verified merchants, credit card bills, UPI Lite, tap and pay and more.",
    answer: "The UPI limit for sending money to another person is Rs 1 lakh a day. Payments to verified merchants in set categories, such as tax, insurance, travel, hospitals and investments, can go up to Rs 5 lakh each and Rs 10 lakh a day. Your bank or app can set lower limits.",
    faqs: [
      { q: "What is the UPI limit per day?", a: "Rs 1 lakh a day for sending money to people. Verified merchants in set categories can receive up to Rs 10 lakh a day from one customer." },
      { q: "How many UPI payments can I make in a day?", a: "Google Pay lists a limit of 20 payments to people in 24 hours. Banks can set a different number." },
      { q: "Can I pay Rs 5 lakh through UPI?", a: "Yes, to verified merchants in categories such as tax, insurance, capital markets, travel, hospitals and education. You cannot send Rs 5 lakh to a person." },
      { q: "What is the UPI limit for credit card bills?", a: "Up to Rs 5 lakh in one payment and Rs 6 lakh in a day, since 15 September 2025." },
      { q: "Is there a yearly or monthly UPI limit?", a: "NPCI does not set one." },
    ],
  },
  "largest-economies-in-the-world": {
    title: "Top 10 Largest Economies in the World 2026: India's GDP Rank",
    description: "The 10 largest economies in 2026 by GDP from IMF data. India ranks 6th at $4.06 trillion and 3rd when adjusted for prices. Chart and full table.",
    answer: "India is the sixth largest economy in the world in 2026, with a GDP of $4.06 trillion on IMF projections from October 2026. The United States is first at $32.64 trillion and China second at $21.55 trillion. Adjusted for local prices, India is third at $19.19 trillion.",
    faqs: [
      { q: "What is India's GDP rank in 2026?", a: "India ranks sixth by GDP in US dollars, at $4.06 trillion. It ranks third when GDP is adjusted for local prices, at 19.19 trillion international dollars." },
      { q: "What are the top 10 economies in 2026?", a: "The United States, China, Germany, Japan, the United Kingdom, India, France, Russia, Italy and Brazil, on IMF projections from October 2026." },
      { q: "Why is India sixth and not fourth?", a: "The dollar ranking depends on exchange rates. Japan, the United Kingdom and India sit close together, so a weaker rupee can cost India places even when its economy grows. The IMF projects India at fourth in 2027." },
      { q: "Is India richer than the United Kingdom?", a: "No. The two economies are close in total size. India has about 20 times as many people, so income per person is far lower." },
    ],
  },
  "per-capita-income-by-state": {
    title: "Per Capita Income of Indian States 2024-25: Ranked List and Map",
    description: "Per capita income of Indian states and union territories in 2024-25, ranked, with a map. Sikkim is highest at Rs 6.46 lakh and Bihar lowest at Rs 69,211.",
    answer: "Sikkim has the highest per capita income among Indian states at Rs 6,46,183 in 2024-25. Goa is second at Rs 6,36,703. Bihar has the lowest at Rs 69,211. Among large states Karnataka leads with Rs 3,86,156.",
    faqs: [
      { q: "Which state has the highest per capita income in India?", a: "Sikkim, at Rs 6,46,183 in 2024-25. Goa follows at Rs 6,36,703." },
      { q: "Which state has the lowest per capita income in India?", a: "Bihar, at Rs 69,211 in 2024-25. Uttar Pradesh is next at Rs 1,09,844." },
      { q: "Which large state has the highest per capita income?", a: "Karnataka, at Rs 3,86,156 in 2024-25, followed by Telangana at Rs 3,80,031 and Tamil Nadu at Rs 3,61,619." },
      { q: "What is per capita income?", a: "It is the net value of everything a state produces in a year, divided by its population. It is an average. Most people earn less than the average because high incomes pull it up." },
      { q: "Are 2025-26 figures available?", a: "Only for some states. Karnataka is at Rs 4,33,326, Telangana at Rs 4,18,931 and Bihar at Rs 76,300. This page ranks 2024-25 because far more states have reported it." },
    ],
  },
  "population-of-indian-states": {
    title: "Population of India 2026: State Wise List, Density and Growth",
    description: "Population of India in 2026 and a state wise list with 2011 census, projected 2026 population, growth, share and density map. Uttar Pradesh has 24.29 crore.",
    answer: "India has about 142.3 crore people in 2026 on the government's projections, which were made in 2020. The United Nations puts the figure higher at about 147.7 crore. Uttar Pradesh is the largest state with 24.29 crore, followed by Bihar with 13.23 crore and Maharashtra with 12.93 crore.",
    faqs: [
      { q: "What is the population of India in 2026?", a: "About 142.3 crore on the government's own projections for 1 March 2026. The United Nations estimate is about 147.7 crore. There has been no census since 2011, so both are estimates." },
      { q: "Which state has the highest population in India?", a: "Uttar Pradesh, with a projected 24.29 crore people in 2026. That is 17.1% of the country." },
      { q: "Which state has the lowest population?", a: "Sikkim, with about 7.08 lakh people. Lakshadweep is the smallest union territory with about 70,000." },
      { q: "Which state has the highest population density?", a: "Bihar, with about 1,405 people in each square kilometre. Among union territories Delhi is far higher, at about 15,189." },
      { q: "When is the next census in India?", a: "The next census is notified for 2027, with 1 March 2027 as its reference date." },
    ],
  },
  "states-and-capitals-of-india": {
    title: "Map of India With States and Capitals: 28 States, 8 UTs (2026)",
    description: "Map of India with all 28 states and 8 union territories, their capitals, area and 2026 population. Largest state is Rajasthan and smallest is Goa.",
    answer: "India has 28 states and 8 union territories. Rajasthan is the largest state at 3,42,239 square kilometres. Goa is the smallest at 3,702. New Delhi is the national capital.",
    faqs: [
      { q: "How many states and union territories are there in India?", a: "28 states and 8 union territories." },
      { q: "Which is the largest state in India by area?", a: "Rajasthan, at 3,42,239 square kilometres. Madhya Pradesh is second and Maharashtra is third." },
      { q: "Which is the smallest state in India?", a: "Goa, at 3,702 square kilometres. Sikkim is next at 7,096." },
      { q: "Which city is the capital of two states?", a: "Chandigarh. It is the capital of both Punjab and Haryana and is itself a union territory." },
      { q: "Which states have two capitals?", a: "Maharashtra uses Nagpur in winter, Karnataka uses Belagavi in winter and Himachal Pradesh uses Dharamshala in winter. Uttarakhand has Bhararisain as its summer capital." },
      { q: "Which is the largest union territory?", a: "Ladakh, at 59,146 square kilometres under Indian administration." },
    ],
  },
  "longest-rivers-in-india": {
    title: "Top 10 Longest Rivers in India: Length, Origin and Map Facts",
    description: "The 10 longest rivers in India by length within the country: Ganga 2,525 km, Godavari 1,465 km, Krishna 1,400 km, Yamuna and more, drawn to scale.",
    answer: "The Ganga is the longest river in India at 2,525 km. The Godavari is second at 1,465 km and the Krishna is third at 1,400 km. The Indus (3,180 km) and the Brahmaputra (2,900 km) are longer in all, but only 1,114 km and 916 km of them lie in India.",
    faqs: [
      { q: "Which is the longest river in India?", a: "The Ganga, at about 2,525 km." },
      { q: "Which is the longest river in South India?", a: "The Godavari, at 1,465 km. It rises near Nashik in Maharashtra and is often called the Dakshina Ganga." },
      { q: "Which is the longest river that flows west?", a: "The Narmada, at 1,312 km. It empties into the Arabian Sea." },
      { q: "Is the Brahmaputra longer than the Ganga?", a: "Yes in total, at about 2,900 km. Only about 916 km of it flows in India." },
      { q: "Which is the longest tributary in India?", a: "The Yamuna, at 1,376 km. It joins the Ganga at Prayagraj." },
    ],
  },
  "highest-mountain-peaks-in-india": {
    title: "Highest Mountain Peaks in India: Top 10 List With Height",
    description: "The 10 highest mountain peaks in India with height and location. Kanchenjunga is highest at 8,586 m. Nanda Devi, 7,816 m, is highest entirely within India.",
    answer: "Kanchenjunga is the highest mountain in India at 8,586 metres. It stands on the border of Sikkim and Nepal. Nanda Devi in Uttarakhand, at 7,816 metres, is the highest peak that lies entirely within India.",
    faqs: [
      { q: "Which is the highest peak in India?", a: "Kanchenjunga, at 8,586 metres. It is the third highest mountain in the world." },
      { q: "Which is the highest peak entirely in India?", a: "Nanda Devi in Uttarakhand, at 7,816 metres." },
      { q: "Is K2 in India?", a: "K2 is 8,611 metres high. It stands in territory that India claims and Pakistan administers. Some Indian lists place it first for that reason." },
      { q: "How many 8,000 metre peaks does India have?", a: "One of the world's 14 recognised peaks above 8,000 metres is on India's border: Kanchenjunga." },
      { q: "Is Mount Everest in India?", a: "No. Everest stands on the border of Nepal and China." },
    ],
  },
  "most-polluted-cities-in-india-aqi": {
    title: "Most Polluted Cities in India 2026 and AQI Levels Explained",
    description: "Most polluted cities in India on the latest full year data, the AQI scale explained and a PM2.5 to AQI converter based on CPCB breakpoints.",
    answer: "Byrnihat, on the border of Assam and Meghalaya, was India's most polluted city in 2025 with an average PM2.5 of 100 micrograms per cubic metre. Delhi was second at 96 and Ghaziabad third at 93. India's yearly limit is 40. The ranking for 2026 needs the full year's data.",
    faqs: [
      { q: "Which is the most polluted city in India?", a: "Byrnihat, on the border of Assam and Meghalaya, had the highest average PM2.5 in 2025 at 100 micrograms per cubic metre. Delhi followed at 96." },
      { q: "What is a good AQI in India?", a: "0 to 50 is good and 51 to 100 is satisfactory. 101 to 200 is moderate, 201 to 300 is poor, 301 to 400 is very poor and 401 to 500 is severe." },
      { q: "What is PM2.5?", a: "Dust particles smaller than 2.5 micrometres, about one thirtieth of the width of a hair. They are small enough to reach deep into the lungs." },
      { q: "How many Indian cities break the national limit?", a: "103 of the 231 cities with enough data were above the yearly PM2.5 limit in 2025, according to CREA. 128 met it." },
      { q: "Why does another app show a different AQI for my city?", a: "The United States uses a different scale with stricter breakpoints. The same air gives a higher number on that scale." },
    ],
  },
  "chatgpt-gemini-claude-users-in-india": {
    title: "ChatGPT, Gemini and Claude Users in India 2026: Numbers Compared",
    description: "ChatGPT had 330 million monthly users in India in May 2026, Gemini 229 million and Claude 72 million, on Sensor Tower estimates. Chart and caveats.",
    answer: "ChatGPT had about 330 million monthly users in India in May 2026, Google Gemini about 229 million and Claude about 72 million. These are Sensor Tower estimates that count apps and the web. Many people use more than one, so the numbers cannot be added.",
    faqs: [
      { q: "How many people use ChatGPT in India?", a: "About 330 million a month in May 2026, on Sensor Tower's estimate. OpenAI itself spoke of more than 100 million weekly users in India in February 2026." },
      { q: "Which AI app is most popular in India?", a: "ChatGPT, followed by Google Gemini and Claude, on monthly users in May 2026." },
      { q: "How many people use Gemini in India?", a: "About 229 million a month in May 2026, on Sensor Tower's estimate." },
      { q: "Is India the largest market for AI apps?", a: "By downloads, yes. India passed the United States in 2025 as the largest market for generative AI app downloads, according to Sensor Tower." },
    ],
  },
  "petrol-price-vs-ev-running-cost": {
    title: "Petrol Price by City and Petrol vs EV Running Cost Calculator",
    description: "Petrol and diesel price in Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata and Jaipur on 24 December 2026, with a petrol vs EV cost per km calculator.",
    answer: "On 24 December 2026 petrol cost Rs 102.12 a litre in Delhi, Rs 111.21 in Mumbai and Rs 116.15 in Hyderabad. A petrol car that gives 15 km a litre costs about Rs 7.41 a km in Mumbai. An electric car that uses 150 watt hours a km costs about Rs 1.36 a km when charged at Rs 8 a unit.",
    faqs: [
      { q: "What is the petrol price in Delhi?", a: "Rs 102.12 a litre on 24 December 2026. Diesel was Rs 95.20." },
      { q: "What is the petrol price in Mumbai?", a: "Rs 111.21 a litre on 24 December 2026. Diesel was Rs 97.83." },
      { q: "Why is petrol cheaper in Delhi than in Hyderabad?", a: "States charge their own tax on fuel. Telangana's is among the highest and Delhi's is lower. The petrol itself costs about the same." },
      { q: "How much does it cost to run an electric car per km?", a: "About Rs 1.36 a km if the car uses 150 watt hours a km, power costs Rs 8 a unit and 12% is lost in charging. Public fast chargers cost more." },
      { q: "When did petrol prices last change?", a: "The last large revision at public sector pumps was in May 2026, when petrol and diesel went up by about Rs 7.50 a litre." },
    ],
  },
  "solar-eclipse-2-august-2027-india": {
    title: "Solar Eclipse 2 August 2027 in India: Date, Time and City List",
    description: "Solar eclipse on 2 August 2027 in India: start, peak and end times for 20 cities in IST and how much of the Sun is covered in each. Partial across India.",
    answer: "A partial solar eclipse will be visible across India on Monday 2 August 2027, from about 3:38 pm to 5:52 pm IST in the cities listed here. In Mumbai it starts at 3:47 pm, peaks at 4:42 pm and ends at 5:32 pm with 32% of the Sun covered. In Delhi it peaks at 4:29 pm with 8% covered. The total eclipse is not visible from India.",
    faqs: [
      { q: "When is the next solar eclipse in India?", a: "The solar eclipse on Monday 2 August 2027 will be visible from India as a partial eclipse in the late afternoon." },
      { q: "What time is the solar eclipse on 2 August 2027 in India?", a: "It depends on the city. In Mumbai it runs from 3:47 pm to 5:32 pm, in Delhi from 3:54 pm to 5:03 pm, in Chennai from 4:03 pm to 5:42 pm and in Kolkata from 4:14 pm to 5:12 pm, all in IST." },
      { q: "Will the eclipse be total in India?", a: "No. The path of totality crosses southern Spain, North Africa and Arabia. India sees a partial eclipse." },
      { q: "Where in India is the eclipse best seen?", a: "In the far south. Around Thiruvananthapuram and Nagercoil about 53% of the Sun is covered." },
      { q: "Is it safe to look at a partial solar eclipse?", a: "Not without protection. Use certified eclipse glasses that meet ISO 12312-2 or project the Sun through a pinhole. Sunglasses, smoked glass and X-ray film are not safe." },
    ],
  },
  "salary-rank-in-india": {
    title: "Salary Rank in India: Percentile Calculator and Top 10% Salary",
    description: "Find where your salary ranks in India with a free calculator. Median salary, top 25% and top 10% pay for men, women, cities and villages from PLFS 2025.",
    answer: "A salary of Rs 48,000 a month puts you in the top 10% of salaried workers in India. Rs 25,800 puts you in the top 25%. The middle salary is Rs 15,000 a month. These figures come from the government's Periodic Labour Force Survey for 2025 and cover people with a regular wage or salary.",
    faqs: [
      { q: "What salary is in the top 10% in India?", a: "Rs 48,000 a month or more among people with a regular wage or salary, on 2025 survey data. In towns and cities the mark is Rs 55,000. In villages it is Rs 36,000." },
      { q: "What is the average salary in India?", a: "The average for regular salaried workers was Rs 22,699 a month in 2025. The middle worker earned Rs 15,000. The average is higher because a small group earns a great deal more." },
      { q: "Is Rs 50,000 a month a good salary in India?", a: "It is higher than what about 90% of salaried workers in India earn. How far it goes depends on your city, rent and family size." },
      { q: "Is Rs 1 lakh a month in the top 1%?", a: "The survey table does not go that high, so this page does not claim it. Rs 1 lakh a month is well inside the top 10% of salaried workers." },
      { q: "Why do other sites show a different top 10% figure?", a: "They often count different people. Some count all earners, some count tax filers and some count job postings. This page counts regular wage and salaried workers only." },
    ],
  },
  "electricity-bill-by-state": {
    title: "Electricity Bill by State in India: 300 Unit Cost and AC Calculator",
    description: "Compare the electricity bill for 300 units in all 36 states and union territories. Calculate what an AC adds to your monthly bill in 12 states.",
    answer: "A home that uses 300 units a month pays about Rs 3,839 in Maharashtra and Rs 1,169 in Delhi, before any subsidy. Dadra and Nagar Haveli and Daman and Diu has the lowest bill at Rs 740. These are Central Electricity Authority rates as on 31 March 2026, with fixed charges and electricity duty included.",
    faqs: [
      { q: "Which state has the most expensive electricity for homes?", a: "Maharashtra, at about Rs 3,839 for 300 units on the state company's rates as on 31 March 2026. Bihar is second at Rs 2,918 and Madhya Pradesh is third at Rs 2,880. All three are before subsidy." },
      { q: "Which state has the cheapest electricity?", a: "Among full states, Sikkim at about Rs 950 for 300 units. Goa follows at Rs 1,022. Among union territories, Dadra and Nagar Haveli and Daman and Diu is lowest at Rs 740." },
      { q: "How much does an AC add to the bill?", a: "It depends on the state, the hours and the AC. An AC that uses 0.8 units an hour for 8 hours a day uses 192 units a month. Use the calculator on this page for the cost in your state." },
      { q: "Why is my bill different from this page?", a: "The figures here leave out subsidies, free units, fuel surcharges, arrears and any tariff order issued after 31 March 2026. Your sanctioned load and your power company can also change the fixed charge." },
      { q: "Which states give free electricity to homes?", a: "Punjab, Delhi, Tamil Nadu, Bihar and Karnataka run schemes that give some free units or a full subsidy up to a limit. The rules differ, so check with your power company." },
    ],
  },
  "census-2027-india-dates-questions": {
    title: "Census 2027 India: Dates, Self Enumeration, Questions and Changes",
    description: "Census 2027 dates for India: online self enumeration from 10 to 24 January, home visits from 25 January to 28 February. What is asked and what changed since 2011.",
    answer: "Most homes in India can fill the Census 2027 form online from 10 to 24 January 2027 at se.census.gov.in. Enumerators then visit homes from 25 January to 28 February. The count is taken as of midnight at the start of 1 March 2027. Uttar Pradesh, Punjab, Goa and Uttarakhand had earlier dates. Manipur's dates are not announced yet.",
    faqs: [
      { q: "When is Census 2027 in India?", a: "For most states the online form is open from 10 to 24 January 2027. Home visits run from 25 January to 28 February. A final check follows from 1 to 5 March." },
      { q: "How do I fill the census form online?", a: "Go to se.census.gov.in when the window is open for your state. Fill the form for your home and keep the reference number. Show it to the enumerator who visits." },
      { q: "Is it compulsory to fill the form online?", a: "No. If you do not fill it online, an enumerator will visit and record your answers." },
      { q: "How many questions are in Census 2027?", a: "The population count has 40 questions, against 29 in 2011." },
      { q: "When will Census 2027 results come out?", a: "The first population totals are expected in late 2027. No firm date has been announced." },
    ],
  },
  "rent-vs-buy-calculator-india": {
    title: "Rent vs Buy Calculator India: Mumbai, Bengaluru, Chennai and More",
    description: "Free rent vs buy calculator for India with 2026 rents and home loan rates. See who ends up richer and how fast home prices must rise for buying to win.",
    answer: "On typical 2026 numbers renting comes out ahead over 10 years in all six big cities compared here. For buying to match it, home prices must rise about 6.7% a year in Mumbai and 5.8% in Chennai or Ahmedabad. RBI's home price index rose 5.5% in the year to September 2026. The result flips with small changes, so use your own numbers.",
    faqs: [
      { q: "Is it better to rent or buy a house in India in 2026?", a: "It depends on your rent, how long you stay and how fast home prices rise. With a loan at 8.5%, prices rising 5.5% a year and 8% earned on investments, renting is ahead after 10 years in all six cities on this page." },
      { q: "What is the price to rent ratio?", a: "It is the price of a home divided by one year of rent for a similar home. A ratio of 29 means the price equals 29 years of rent. A higher number favours renting." },
      { q: "What is the price to rent ratio in Mumbai?", a: "About 29 on the Magicbricks index for July to September 2026, which puts yearly rent at 3.5% of the price. Other estimates put rent at 2% to 2.5% of the price, which gives a ratio of 40 to 50." },
      { q: "How long should I stay for buying to make sense?", a: "Buying has large one time costs, so short stays favour renting. The calculator shows the year from which buying stays ahead at your numbers. At some settings it never does within 30 years." },
      { q: "Does the calculator include tax benefits?", a: "No. Tax relief on a home loan depends on your tax regime, income and property. Check it with a tax professional and add the saving to your own comparison." },
    ],
  },
};
