"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/Navbar";

type BusinessCategory =
  | "Finance"
  | "Accounting"
  | "Marketing"
  | "Management"
  | "Economics"
  | "Supply Chain";

type GameMode = "daily" | "practice" | "category";

type TileStatus = "correct" | "present" | "absent" | "empty";

interface BusinessChallenge {
  word: string;
  pronunciation: string;
  korean: string;
  category: BusinessCategory;
  logicPrompt: string;
  hint: string;
  definition: string;
  application: string;
  example: string;
  question: string;
  options: string[];
  answerIndex: number;
}

interface PlayerStats {
  played: number;
  wins: number;
  currentStreak: number;
  maxStreak: number;
  totalPoints: number;
}

const BUSINESS_CHALLENGES: BusinessChallenge[] = [
  // ================= FINANCE (5) =================
  {
    word: "EQUITY",
    pronunciation: "/ˈek.wə.ti/",
    korean: "자기자본",
    category: "Finance",
    logicPrompt:
      "Finance Logic: A firm holds $12M in total assets and $4M in total debt. What single-word term names the remaining ownership value belonging to shareholders?",
    hint: "Assets minus liabilities equals this (6 letters).",
    definition:
      "The net value of assets remaining after all liabilities are paid off, representing owners' residual claim on a business.",
    application:
      "Investors and lenders compare debt against equity to judge financial risk and capital cushion.",
    example:
      "Raising private equity strengthened the company's balance sheet ahead of expansion.",
    question: "If total assets are $12M and liabilities are $4M, how much equity exists?",
    options: ["$8M", "$16M", "$4M"],
    answerIndex: 0,
  },
  {
    word: "LEVERAGE",
    pronunciation: "/ˈlev.ər.ɪdʒ/",
    korean: "레버리지 (차입·고정비 활용)",
    category: "Finance",
    logicPrompt:
      "Finance Logic: A 10% rise in operating profit produces a 25% jump in return to shareholders because fixed financing costs stay constant. What word names this amplifying effect?",
    hint: "Using borrowed funds or fixed costs to magnify returns (8 letters).",
    definition:
      "The use of debt or fixed operating costs to amplify potential returns on equity or operating income—while also magnifying downside losses.",
    application:
      "CFOs balance financial leverage carefully when interest rates fluctuate.",
    example:
      "High financial leverage boosted returns during growth but increased pressure when rates rose.",
    question: "What happens when leverage increases in a downturn?",
    options: [
      "Losses on equity are amplified more sharply",
      "Fixed debt interest disappears",
      "Risk drops to zero",
    ],
    answerIndex: 0,
  },
  {
    word: "LIQUIDITY",
    pronunciation: "/lɪˈkwɪd.ə.ti/",
    korean: "유동성",
    category: "Finance",
    logicPrompt:
      "Finance Logic: Company A owns $20M in specialized factory land that takes a year to sell, while Company B holds $20M in cash and short-term Treasury bills. Which property is Company B stronger in?",
    hint: "How quickly and easily assets convert into cash without losing value (9 letters).",
    definition:
      "The ease and speed with which an asset or security can be converted into ready cash without affecting its market price.",
    application:
      "Corporate treasurers monitor liquidity ratios to ensure payroll and supplier bills are paid on time.",
    example:
      "Maintaining strong cash liquidity helped the airline weather an unexpected travel slowdown.",
    question: "Which asset typically has the highest liquidity?",
    options: [
      "Cash and short-term government Treasury bills",
      "Custom heavy manufacturing machinery",
      "Undeveloped rural real estate",
    ],
    answerIndex: 0,
  },
  {
    word: "DIVIDEND",
    pronunciation: "/ˈdɪv.ɪ.dend/",
    korean: "배당금",
    category: "Finance",
    logicPrompt:
      "Finance Logic: After earning $50M in net profit, a mature company retains $30M for new projects and distributes $20M directly to shareholders per share held. What is this payout called?",
    hint: "Cash or stock distribution paid out of corporate profits to shareholders (8 letters).",
    definition:
      "A distribution of a portion of a company's earnings decided by its board of directors and paid to a class of shareholders.",
    application:
      "Income-focused investors evaluate dividend yield and payout consistency when selecting mature stocks.",
    example:
      "The board approved a 5% increase in the quarterly cash dividend.",
    question: "Where do corporate dividends typically originate?",
    options: [
      "After-tax profits or retained earnings",
      "Mandatory government grants",
      "Customer security deposits",
    ],
    answerIndex: 0,
  },
  {
    word: "ARBITRAGE",
    pronunciation: "/ˈɑːr.bɪ.trɑːʒ/",
    korean: "차익거래",
    category: "Finance",
    logicPrompt:
      "Finance Logic: An identical currency pair trades for 1,380 KRW on Exchange A and 1,384 KRW on Exchange B at the exact same second. Buying low on A and selling high on B simultaneously is called what?",
    hint: "Risk-free simultaneous buy-and-sell across two markets to lock in a price spread (9 letters).",
    definition:
      "The simultaneous purchase and sale of the same or equivalent asset in different markets to profit from tiny differences in price.",
    application:
      "Arbitrage activity quickly eliminates price discrepancies and keeps global financial markets efficient.",
    example:
      "Algorithmic trading desks captured millisecond arbitrage spreads between Seoul and New York.",
    question: "What effect does arbitrage have on prices across two markets?",
    options: [
      "It pushes prices toward equilibrium",
      "It widens price gaps permanently",
      "It halts all trading volume",
    ],
    answerIndex: 0,
  },

  // ================= ACCOUNTING (5) =================
  {
    word: "MARGIN",
    pronunciation: "/ˈmɑːr.dʒɪn/",
    korean: "마진 (이익률)",
    category: "Accounting",
    logicPrompt:
      "Accounting Logic: A product sells for $100 and costs $65 to produce, leaving $35 per unit before overhead. What word names this profit cushion?",
    hint: "Revenue minus direct cost per unit (6 letters).",
    definition:
      "The difference between revenue and associated costs, often expressed as a dollar amount or percentage of sales.",
    application:
      "Accountants track gross and operating margin to see how much revenue turns into profit.",
    example:
      "Automating assembly raised the product's gross margin from 30% to 42%.",
    question: "If price is $100 and unit cost is $65, what is the gross profit per unit?",
    options: ["$35", "$65", "$165"],
    answerIndex: 0,
  },
  {
    word: "ACCRUAL",
    pronunciation: "/əˈkruː.əl/",
    korean: "발생주의 회계 기록",
    category: "Accounting",
    logicPrompt:
      "Accounting Logic: A consulting firm delivers work in November and gets paid in January. Recording revenue in November follows which accounting concept?",
    hint: "Recognizing income or expense when earned/incurred, not when cash moves (7 letters).",
    definition:
      "The accounting method that records revenues when earned and expenses when incurred, regardless of when cash is received or paid.",
    application:
      "Accrual accounting matches effort and results in the period they actually occur.",
    example:
      "Under accrual accounting, December utility usage is recorded in December even if billed in January.",
    question: "Why do companies use accrual accounting instead of cash alone?",
    options: [
      "It matches revenues and expenses to the period they occur",
      "It avoids keeping any records",
      "It prevents customers from paying late",
    ],
    answerIndex: 0,
  },
  {
    word: "LEDGER",
    pronunciation: "/ˈledʒ.ər/",
    korean: "원장 (회계 장부)",
    category: "Accounting",
    logicPrompt:
      "Accounting Logic: Every debit and credit from daily journal entries is posted and grouped by account—Cash, Inventory, Revenue, Payables—into one master book. What is this master record called?",
    hint: "The central book or digital database of all accounting accounts (6 letters).",
    definition:
      "A book or digital system containing all financial accounts of a business, summarizing transactions from journals to prepare financial statements.",
    application:
      "Modern ERP systems like SAP maintain a real-time general ledger for trial balances and audits.",
    example:
      "The controller reconciled every sub-account against the general ledger at month-end.",
    question: "What role does the general ledger play in financial reporting?",
    options: [
      "It organizes all account balances used to build financial statements",
      "It stores employee cafeteria menus",
      "It sets competitor retail prices",
    ],
    answerIndex: 0,
  },
  {
    word: "SOLVENCY",
    pronunciation: "/ˈsɒl.vən.si/",
    korean: "지급능력 (장기 재무건전성)",
    category: "Accounting",
    logicPrompt:
      "Accounting Logic: A business has enough cash for next week's bills, but its total long-term debt far exceeds its total assets and future cash flows. What long-term financial health measure is failing?",
    hint: "Ability of a company to meet its long-term debts and financial obligations (8 letters).",
    definition:
      "The degree to which the current assets and ongoing cash flows of an enterprise exceed its long-term liabilities.",
    application:
      "Credit rating agencies examine debt-to-equity and interest coverage ratios to assess solvency.",
    example:
      "Restructuring long-term bonds restored the manufacturer's solvency.",
    question: "How does solvency differ from short-term liquidity?",
    options: [
      "Solvency measures long-term debt capacity rather than immediate cash",
      "Solvency only counts petty cash",
      "Solvency applies only to marketing budgets",
    ],
    answerIndex: 0,
  },
  {
    word: "AMORTIZE",
    pronunciation: "/ˈæm.ɔːr.taɪz/",
    korean: "상각하다 (무형자산·대출 분할 상환)",
    category: "Accounting",
    logicPrompt:
      "Accounting Logic: A software firm buys a $500,000 patent valid for 5 years and expenses $100,000 per year rather than all at once. What verb describes spreading an intangible asset's cost over its useful life?",
    hint: "Gradually write off the initial cost of an intangible asset over time (8 letters).",
    definition:
      "To gradually write off the initial cost of an intangible asset—or pay down a loan—through scheduled periodic installments.",
    application:
      "Patents, trademarks, and software licenses are amortized, whereas physical machinery is depreciated.",
    example:
      "The company chose to amortize the acquired patent evenly over five fiscal years.",
    question: "Which item is typically amortized rather than depreciated?",
    options: [
      "A patent or software license",
      "A delivery truck",
      "Warehouse shelving",
    ],
    answerIndex: 0,
  },

  // ================= MARKETING (5) =================
  {
    word: "CHURN",
    pronunciation: "/tʃɜːrn/",
    korean: "고객 이탈",
    category: "Marketing",
    logicPrompt:
      "Marketing Logic: Out of 1,000 monthly subscribers, 50 cancel their plans before renewal. What single word describes customers leaving?",
    hint: "Lost or canceling customers over a period (5 letters).",
    definition:
      "The rate or occurrence of customers stopping their relationship or subscription with a business over a given time.",
    application:
      "Subscription and SaaS teams track churn to measure retention and product-market fit.",
    example:
      "Better onboarding cut monthly customer churn from 5% to 2.5%.",
    question: "Why is reducing churn critical for subscription businesses?",
    options: [
      "It protects recurring revenue and lowers replacement costs",
      "It guarantees zero competition",
      "It eliminates marketing budgets",
    ],
    answerIndex: 0,
  },
  {
    word: "FUNNEL",
    pronunciation: "/ˈfʌn.əl/",
    korean: "구매 전환 퍼널",
    category: "Marketing",
    logicPrompt:
      "Marketing Logic: 10,000 people see an ad, 1,200 visit the landing page, 300 add to cart, and 90 buy. What word names this narrowing customer journey?",
    hint: "Starts wide with awareness and narrows to purchase (6 letters).",
    definition:
      "A model of the stages prospects pass through—from initial awareness and interest to consideration and purchase.",
    application:
      "Marketers measure conversion rates between each step to spot where buyers drop off.",
    example:
      "Simplifying checkout fixed a major leak near the bottom of the sales funnel.",
    question: "What does a drop between cart additions and completed orders show?",
    options: [
      "Friction at the final purchase stage",
      "Too many visitors on the homepage",
      "High manufacturing output",
    ],
    answerIndex: 0,
  },
  {
    word: "RETENTION",
    pronunciation: "/rɪˈten.ʃən/",
    korean: "고객 유지",
    category: "Marketing",
    logicPrompt:
      "Marketing Logic: Acquiring a new customer costs 5× more than keeping an existing buyer who makes repeat purchases every quarter. What marketing metric measures keeping customers active?",
    hint: "The opposite of churn; keeping existing customers coming back (9 letters).",
    definition:
      "A company's ability to keep its existing customers over a specified period and encourage repeat purchases.",
    application:
      "Loyalty programs, responsive support, and personalized offers boost customer retention and lifetime value.",
    example:
      "A 5% improvement in customer retention significantly increased annual profit.",
    question: "How does higher customer retention impact marketing efficiency?",
    options: [
      "It raises customer lifetime value without constant new acquisition spend",
      "It forces the firm to lower product quality",
      "It removes the need for customer service",
    ],
    answerIndex: 0,
  },
  {
    word: "SEGMENT",
    pronunciation: "/ˈseɡ.mənt/",
    korean: "시장 세분화 집단",
    category: "Marketing",
    logicPrompt:
      "Marketing Logic: Instead of running one generic ad for all 50 million citizens, a bank groups university students, young families, and retirees separately. What is each distinct buyer group called?",
    hint: "A subgroup of consumers sharing common needs or characteristics (7 letters).",
    definition:
      "A distinct subgroup of buyers within a broader market who share similar demographics, behaviors, or needs.",
    application:
      "Market segmentation lets brands tailor messaging, pricing, and channels to each group.",
    example:
      "Gen-Z commuters emerged as the fastest-growing segment for the mobile transit app.",
    question: "Why do marketers divide a broad market into segments?",
    options: [
      "To tailor offers and messaging to specific buyer needs",
      "To ignore customer preferences",
      "To sell only one product forever",
    ],
    answerIndex: 0,
  },
  {
    word: "POSITION",
    pronunciation: "/pəˈzɪʃ.ən/",
    korean: "포지셔닝 (브랜드 위상)",
    category: "Marketing",
    logicPrompt:
      "Marketing Logic: Volvo owns 'safety' in drivers' minds while Porsche owns 'precision performance.' What verb/noun describes occupying a clear, distinct place in the customer's mind relative to rivals?",
    hint: "How a brand is perceived in consumers' minds compared to competitors (8 letters).",
    definition:
      "The strategic effort to establish a distinct, favorable image and value identity for a brand in the minds of target customers.",
    application:
      "Clear positioning prevents a product from being seen as an interchangeable commodity.",
    example:
      "The café managed to position itself as an affordable daily workspace for university students.",
    question: "What is the goal of strong brand positioning?",
    options: [
      "To stand out clearly from competitors in the buyer's mind",
      "To copy a rival's exact packaging",
      "To hide product benefits",
    ],
    answerIndex: 0,
  },

  // ================= MANAGEMENT (5) =================
  {
    word: "ALIGN",
    pronunciation: "/əˈlaɪn/",
    korean: "정렬·일치시키다",
    category: "Management",
    logicPrompt:
      "Management Logic: Sales promises two-day delivery while operations schedules five-day dispatch, causing delays. What verb means bringing teams and goals into sync?",
    hint: "Line up incentives, teams, and targets in one direction (5 letters).",
    definition:
      "To coordinate teams, incentives, resources, and daily execution so everyone works toward the same strategic objective.",
    application:
      "Managers align KPIs across departments so one team does not succeed at another's expense.",
    example:
      "Weekly cross-functional reviews helped sales and operations align on realistic lead times.",
    question: "What happens when departments are poorly aligned?",
    options: [
      "Teams work at cross-purposes and bottlenecks appear",
      "Every project finishes ahead of schedule automatically",
      "Customer demand stops changing",
    ],
    answerIndex: 0,
  },
  {
    word: "DELEGATE",
    pronunciation: "/ˈdel.ə.ɡeɪt/",
    korean: "권한 위임",
    category: "Management",
    logicPrompt:
      "Management Logic: A manager spends all day checking routine approvals instead of planning strategy. What action assigns authority and tasks to team members?",
    hint: "Hand off responsibility and decision authority to others (8 letters).",
    definition:
      "Assigning responsibility and appropriate decision-making authority to another person while retaining overall accountability.",
    application:
      "Effective delegation develops team capability and frees leaders for high-leverage priorities.",
    example:
      "Managers who delegate routine sign-offs spend more time coaching and solving strategic problems.",
    question: "What must accompany a task when you truly delegate it?",
    options: [
      "Clear expectations and authority to execute",
      "Vague instructions with no feedback",
      "Taking the work back whenever it looks slow",
    ],
    answerIndex: 0,
  },
  {
    word: "SYNERGY",
    pronunciation: "/ˈsɪn.ər.dʒi/",
    korean: "시너지 (상승 효과)",
    category: "Management",
    logicPrompt:
      "Management Logic: Firm A alone generates $40M and Firm B alone generates $30M, but after merging their distribution networks, the combined company generates $85M. What word describes 1 + 1 > 2?",
    hint: "Combined performance exceeding the sum of separate parts (7 letters).",
    definition:
      "The interaction of two or more organizations, teams, or resources to produce a combined effect greater than the sum of their separate efforts.",
    application:
      "Executives justify mergers and cross-functional teams by identifying revenue or cost synergies.",
    example:
      "Pairing hardware engineering with cloud software created strong product synergy.",
    question: "In corporate mergers, what is an example of cost synergy?",
    options: [
      "Eliminating duplicate regional warehouses after combining firms",
      "Doubling executive salaries with no new output",
      "Running two incompatible IT systems forever",
    ],
    answerIndex: 0,
  },
  {
    word: "TURNOVER",
    pronunciation: "/ˈtɜːrnˌoʊ.vər/",
    korean: "이직률 (인력 교체)",
    category: "Management",
    logicPrompt:
      "Management Logic: A 200-person division loses 40 employees in one year and has to recruit and retrain 40 replacements. What HR term measures the rate at which staff leave and are replaced?",
    hint: "Rate of employee departures and replacements in an organization (8 letters).",
    definition:
      "The rate at which employees leave a workforce and are replaced by new hires over a given period.",
    application:
      "High employee turnover increases recruiting costs and drains institutional knowledge.",
    example:
      "Flexible scheduling and mentorship cut annual staff turnover in half.",
    question: "Why is high employee turnover costly for managers?",
    options: [
      "It increases hiring/training costs and disrupts team productivity",
      "It reduces office space requirements to zero",
      "It automatically raises customer satisfaction",
    ],
    answerIndex: 0,
  },
  {
    word: "BENCHMARK",
    pronunciation: "/ˈbentʃ.mɑːrk/",
    korean: "벤치마크 (기준점 비교)",
    category: "Management",
    logicPrompt:
      "Management Logic: To evaluate whether a 48-hour customer support response time is competitive, a manager compares it against top industry peers. What word names this reference standard?",
    hint: "A standard or point of reference used to measure performance against peers (9 letters).",
    definition:
      "A standard or best-practice reference point against which business processes, costs, or performance metrics are compared.",
    application:
      "Managers use internal and industry benchmarks to set realistic improvement targets.",
    example:
      "The department used top global logistics firms as a benchmark for order accuracy.",
    question: "How does benchmarking help management teams?",
    options: [
      "It reveals performance gaps relative to best-in-class peers",
      "It guarantees regulatory tax exemptions",
      "It replaces financial auditing",
    ],
    answerIndex: 0,
  },

  // ================= ECONOMICS (5) =================
  {
    word: "ELASTICITY",
    pronunciation: "/ˌiː.læsˈtɪs.ə.ti/",
    korean: "탄력성",
    category: "Economics",
    logicPrompt:
      "Economics Logic: Raising ticket prices by 10% cuts attendance by 25%, whereas raising salt prices by 10% cuts sales by only 1%. What concept measures how strongly demand responds to price?",
    hint: "Responsiveness of quantity demanded to a price change (10 letters).",
    definition:
      "A measure of how sensitive one economic variable—such as quantity demanded or supplied—is to a change in another, such as price.",
    application:
      "Pricing teams use elasticity to estimate whether a price hike will raise or lower total revenue.",
    example:
      "Products with few close substitutes usually show lower price elasticity of demand.",
    question: "If demand is price-inelastic, what happens when price rises slightly?",
    options: [
      "Quantity drops by a smaller percentage than the price increase",
      "Demand immediately falls to zero",
      "Price cannot change",
    ],
    answerIndex: 0,
  },
  {
    word: "INFLATION",
    pronunciation: "/ɪnˈfleɪ.ʃən/",
    korean: "인플레이션 (물가 상승)",
    category: "Economics",
    logicPrompt:
      "Economics Logic: Across an economy, average prices rise steadily over time so $100 buys fewer groceries next year than today. What word names this broad price rise?",
    hint: "General increase in price levels and fall in purchasing power (9 letters).",
    definition:
      "A sustained increase in the general price level of goods and services in an economy over a period, reducing purchasing power per unit of currency.",
    application:
      "Central banks and businesses watch inflation closely when setting interest rates, wages, and contracts.",
    example:
      "Higher input inflation pushed the company to renegotiate supplier contracts.",
    question: "What does sustained inflation do to uninvested cash over time?",
    options: [
      "It erodes the purchasing power of that cash",
      "It doubles its real buying power automatically",
      "It removes interest rate risk",
    ],
    answerIndex: 0,
  },
  {
    word: "MONOPOLY",
    pronunciation: "/məˈnɒp.ə.li/",
    korean: "독점",
    category: "Economics",
    logicPrompt:
      "Economics Logic: A single utility provider controls 100% of water distribution in a city with no close substitutes and high barriers to entry. What market structure is this?",
    hint: "Market dominated by a single seller with no direct competition (8 letters).",
    definition:
      "A market structure characterized by a single seller offering a unique product or service with high barriers preventing new competitors from entering.",
    application:
      "Antitrust regulators monitor monopolies closely to prevent unfair pricing and protect consumers.",
    example:
      "Regulators reviewed the merger to ensure it would not create a regional telecom monopoly.",
    question: "Why do monopolies typically possess strong pricing power?",
    options: [
      "Buyers have no close substitutes or competing suppliers",
      "Thousands of identical sellers undercut every price",
      "Marginal cost is always infinite",
    ],
    answerIndex: 0,
  },
  {
    word: "TARIFF",
    pronunciation: "/ˈtær.ɪf/",
    korean: "관세",
    category: "Economics",
    logicPrompt:
      "Economics Logic: A government imposes a 15% border tax on imported steel so domestic producers face less foreign price competition. What is this import tax called?",
    hint: "Tax or duty imposed by a government on imported goods (6 letters).",
    definition:
      "A tax or duty levied by a government on imported (or occasionally exported) goods and services.",
    application:
      "Multinational supply chains adjust sourcing countries when bilateral tariffs shift.",
    example:
      "A new tariff on imported components raised production costs for local assemblers.",
    question: "Who directly pays an import tariff when goods cross customs?",
    options: [
      "The importing firm or buyer bringing the goods into the country",
      "Only domestic agricultural farmers",
      "The foreign central bank",
    ],
    answerIndex: 0,
  },
  {
    word: "SUBSIDY",
    pronunciation: "/ˈsʌb.sɪ.di/",
    korean: "보조금",
    category: "Economics",
    logicPrompt:
      "Economics Logic: To accelerate clean-energy adoption, the government pays EV manufacturers $3,000 per vehicle produced, lowering retail prices. What is this state financial support called?",
    hint: "Government grant or financial aid given to support an industry or lower costs (7 letters).",
    definition:
      "A direct or indirect financial payment, grant, or tax relief provided by a government to support a specific sector, producer, or consumer.",
    application:
      "Industrial policy often uses subsidies to scale strategic technologies like semiconductors and batteries.",
    example:
      "Government R&D subsidies helped domestic battery makers expand factory capacity.",
    question: "How does a production subsidy typically affect market supply?",
    options: [
      "It lowers effective production costs and encourages greater output",
      "It bans domestic manufacturing",
      "It raises consumer income taxes automatically",
    ],
    answerIndex: 0,
  },

  // ================= SUPPLY CHAIN (5) =================
  {
    word: "THROUGHPUT",
    pronunciation: "/ˈθruː.pʊt/",
    korean: "처리량 (산출 속도)",
    category: "Supply Chain",
    logicPrompt:
      "Supply Chain Logic: A packing line processes 120 orders per hour, while the bottleneck station can only pack 80 orders per hour. What word names the actual rate units move through the system?",
    hint: "Actual rate of flow or output through a process (10 letters).",
    definition:
      "The actual quantity of units, orders, or data processed through a system or supply chain over a given time period.",
    application:
      "Operations engineers measure throughput to identify bottlenecks and test process improvements.",
    example:
      "Adding a second scanning station raised warehouse throughput from 80 to 115 orders per hour.",
    question: "In a line with a slower bottleneck step, what caps overall throughput?",
    options: [
      "The bottleneck step's maximum capacity",
      "The fastest machine in the building",
      "The size of the parking lot",
    ],
    answerIndex: 0,
  },
  {
    word: "BACKLOG",
    pronunciation: "/ˈbæk.lɒɡ/",
    korean: "수주·작업 잔량 (백로그)",
    category: "Supply Chain",
    logicPrompt:
      "Supply Chain Logic: A factory receives 500 new orders this week but ships 380, leaving 120 unfulfilled orders queued up. What word names this pile of uncompleted work?",
    hint: "Accumulated orders or tasks waiting to be processed (7 letters).",
    definition:
      "An accumulation of unfulfilled customer orders or unfinished work waiting to be produced, shipped, or completed.",
    application:
      "Supply chain planners track backlog alongside lead time to gauge demand pressure and delivery risk.",
    example:
      "Strong equipment orders built a six-month backlog for the manufacturing plant.",
    question: "What does a rising order backlog paired with steady output indicate?",
    options: [
      "Incoming demand is exceeding current fulfillment capacity",
      "The warehouse is completely empty of customers",
      "Shipping costs are zero",
    ],
    answerIndex: 0,
  },
  {
    word: "BOTTLENECK",
    pronunciation: "/ˈbɒt.əl.nek/",
    korean: "병목 현상 (공정 정체 지점)",
    category: "Supply Chain",
    logicPrompt:
      "Supply Chain Logic: Cutting takes 2 minutes, assembly takes 3 minutes, and quality inspection takes 14 minutes—so work piles up right before inspection. What word names the narrowest constraint in a process?",
    hint: "The slowest stage in a chain that limits total system speed (10 letters).",
    definition:
      "A point of congestion in a production or logistics system where workload arrives faster than that stage can process it.",
    application:
      "Theory of Constraints teaches managers to improve capacity specifically at the bottleneck first.",
    example:
      "Customs clearance became the primary bottleneck delaying cross-border component deliveries.",
    question: "Where should an operations manager focus improvement effort first?",
    options: [
      "At the bottleneck stage limiting total flow",
      "At a station that is already idle half the day",
      "On repainting the breakroom",
    ],
    answerIndex: 0,
  },
  {
    word: "INVENTORY",
    pronunciation: "/ˈɪn.vən.tɔːr.i/",
    korean: "재고 (원자재·완제품)",
    category: "Supply Chain",
    logicPrompt:
      "Supply Chain Logic: Holding too little causes factory stockouts, while holding too much ties up cash in warehouse storage and obsolescence risk. What word covers raw materials, work-in-progress, and finished goods?",
    hint: "Stock of goods and materials held by a business for production or sale (9 letters).",
    definition:
      "The raw materials, work-in-process components, and finished goods that a business holds to meet production and customer demand.",
    application:
      "Supply chain analysts optimize safety stock and reorder points to balance service level against carrying cost.",
    example:
      "Real-time barcode tracking reduced excess warehouse inventory by 18%.",
    question: "What are the three classic categories of manufacturing inventory?",
    options: [
      "Raw materials, work-in-process, and finished goods",
      "Stocks, bonds, and dividends",
      "Logos, slogans, and patents",
    ],
    answerIndex: 0,
  },
  {
    word: "LOGISTICS",
    pronunciation: "/ləˈdʒɪs.tɪks/",
    korean: "물류 (운송·보관 관리)",
    category: "Supply Chain",
    logicPrompt:
      "Supply Chain Logic: Getting raw lithium from Chile, battery cells from Korea, and finished EVs to European dealers on time and intact requires coordinating freight, warehousing, and customs. What field is this?",
    hint: "Planning and executing the movement and storage of goods from origin to destination (9 letters).",
    definition:
      "The detailed coordination of transporting, warehousing, packaging, and delivering goods from point of origin to end consumption.",
    application:
      "Third-party logistics (3PL) providers help companies scale global distribution without owning every truck or ship.",
    example:
      "Cold-chain logistics ensured temperature-sensitive vaccines arrived safely.",
    question: "Which activities are core functions of business logistics?",
    options: [
      "Freight transportation, warehousing, and order fulfillment",
      "Drafting corporate employment contracts",
      "Auditing shareholder tax returns",
    ],
    answerIndex: 0,
  },
];

const CATEGORIES: BusinessCategory[] = [
  "Finance",
  "Accounting",
  "Marketing",
  "Management",
  "Economics",
  "Supply Chain",
];

const POINTS_BY_ATTEMPT: Record<number, number> = {
  1: 100,
  2: 85,
  3: 70,
  4: 55,
  5: 40,
  6: 25,
};

const KEYBOARD_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "DEL"],
];

const BASE_LEADERBOARD = [
  { name: "Minseo Kim (4th Yr)", points: 485, streak: 6 },
  { name: "Jiwon Park (3rd Yr)", points: 410, streak: 5 },
  { name: "Hyunwoo Lee (2nd Yr)", points: 325, streak: 4 },
  { name: "Soyeon Choi (3rd Yr)", points: 240, streak: 3 },
];

function getKstDateInfo() {
  const now = new Date();
  const kstString = now.toLocaleString("en-US", { timeZone: "Asia/Seoul" });
  const kstNow = new Date(kstString);
  const year = kstNow.getFullYear();
  const month = String(kstNow.getMonth() + 1).padStart(2, "0");
  const day = String(kstNow.getDate()).padStart(2, "0");
  const dateKey = `${year}-${month}-${day}`;

  const nextMidnight = new Date(kstNow);
  nextMidnight.setHours(24, 0, 0, 0);
  const diffMs = Math.max(0, nextMidnight.getTime() - kstNow.getTime());
  const hrs = Math.floor(diffMs / (1000 * 60 * 60));
  const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  const dayNumber = Math.floor(
    Date.UTC(year, kstNow.getMonth(), kstNow.getDate()) / 86400000
  );
  const dailyIndex = Math.abs(dayNumber) % BUSINESS_CHALLENGES.length;

  return {
    dateKey,
    dailyIndex,
    countdown: `${hrs}h ${mins}m until next KST challenge`,
  };
}

function evaluateGuess(guess: string, target: string): TileStatus[] {
  const len = target.length;
  const result: TileStatus[] = Array(len).fill("absent");
  const targetChars = target.split("");
  const guessChars = guess.split("");
  const used = Array(len).fill(false);

  for (let i = 0; i < len; i++) {
    if (guessChars[i] === targetChars[i]) {
      result[i] = "correct";
      used[i] = true;
    }
  }

  for (let i = 0; i < len; i++) {
    if (result[i] === "correct") continue;
    const foundIndex = targetChars.findIndex(
      (ch, idx) => !used[idx] && ch === guessChars[i]
    );
    if (foundIndex !== -1) {
      result[i] = "present";
      used[foundIndex] = true;
    }
  }

  return result;
}

export default function PartnersPage() {
  const [startedGame, setStartedGame] = useState<boolean>(false);
  const [mode, setMode] = useState<GameMode>("daily");
  const [selectedCategory, setSelectedCategory] =
    useState<BusinessCategory>("Finance");
  const [targetChallenge, setTargetChallenge] = useState<BusinessChallenge>(
    BUSINESS_CHALLENGES[0]
  );

  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState<string>("");
  const [gameStatus, setGameStatus] = useState<"playing" | "won" | "lost">(
    "playing"
  );
  const [message, setMessage] = useState<string>("");
  const [showHint, setShowHint] = useState<boolean>(false);
  const [lastEarnedPoints, setLastEarnedPoints] = useState<number>(0);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);
  const [showHowToPlay, setShowHowToPlay] = useState<boolean>(false);

  const [stats, setStats] = useState<PlayerStats>({
    played: 0,
    wins: 0,
    currentStreak: 0,
    maxStreak: 0,
    totalPoints: 0,
  });

  const [kstInfo, setKstInfo] = useState({
    dateKey: "Daily KST",
    dailyIndex: 0,
    countdown: "Resets daily at 00:00 KST",
  });

  const wordLength = targetChallenge.word.length;

  useEffect(() => {
    setKstInfo(getKstDateInfo());
    try {
      const saved = localStorage.getItem("knu_business_wordle_stats");
      if (saved) {
        setStats(JSON.parse(saved));
      }
    } catch {
      // ignore storage read errors
    }

    return () => {
      setStartedGame(false);
    };
  }, []);

  const saveStats = (next: PlayerStats) => {
    setStats(next);
    try {
      localStorage.setItem("knu_business_wordle_stats", JSON.stringify(next));
    } catch {
      // ignore storage write errors
    }
  };

  const startRound = (
    nextMode: GameMode,
    categoryOverride?: BusinessCategory
  ) => {
    const activeCat = categoryOverride ?? selectedCategory;
    const latestKst = getKstDateInfo();
    setKstInfo(latestKst);
    let chosen: BusinessChallenge = BUSINESS_CHALLENGES[latestKst.dailyIndex];

    if (nextMode === "practice") {
      const pool = BUSINESS_CHALLENGES.filter(
        (w) => w.word !== targetChallenge.word
      );
      chosen =
        pool[Math.floor(Math.random() * pool.length)] ??
        BUSINESS_CHALLENGES[0];
    } else if (nextMode === "category") {
      const catPool = BUSINESS_CHALLENGES.filter(
        (w) => w.category === activeCat
      );
      const diffPool = catPool.filter((w) => w.word !== targetChallenge.word);
      const source = diffPool.length > 0 ? diffPool : catPool;
      chosen =
        source[Math.floor(Math.random() * source.length)] ??
        BUSINESS_CHALLENGES[0];
    }

    setMode(nextMode);
    setTargetChallenge(chosen);
    setGuesses([]);
    setCurrentGuess("");
    setGameStatus("playing");
    setMessage("");
    setShowHint(false);
    setLastEarnedPoints(0);
    setSelectedQuizIdx(null);
  };

  const handleEnterGame = () => {
    setStartedGame(true);
    startRound("daily");
  };

  const handleKeyInput = (key: string) => {
    if (!startedGame || gameStatus !== "playing") return;
    setMessage("");

    if (key === "DEL" || key === "BACKSPACE") {
      setCurrentGuess((prev) => prev.slice(0, -1));
      return;
    }

    if (key === "ENTER") {
      if (currentGuess.length !== wordLength) {
        setMessage(`Please enter all ${wordLength} letters for this answer.`);
        return;
      }

      const nextGuesses = [...guesses, currentGuess];
      setGuesses(nextGuesses);
      setCurrentGuess("");

      if (currentGuess === targetChallenge.word) {
        const attemptNum = nextGuesses.length;
        const basePoints = POINTS_BY_ATTEMPT[attemptNum] ?? 25;
        const nextStreak = stats.currentStreak + 1;
        const streakBonus = nextStreak >= 2 ? nextStreak * 5 : 0;
        const earned = basePoints + streakBonus;

        setGameStatus("won");
        setLastEarnedPoints(earned);
        saveStats({
          played: stats.played + 1,
          wins: stats.wins + 1,
          currentStreak: nextStreak,
          maxStreak: Math.max(stats.maxStreak, nextStreak),
          totalPoints: stats.totalPoints + earned,
        });
      } else if (nextGuesses.length >= 6) {
        setGameStatus("lost");
        setLastEarnedPoints(0);
        saveStats({
          played: stats.played + 1,
          wins: stats.wins,
          currentStreak: 0,
          maxStreak: stats.maxStreak,
          totalPoints: stats.totalPoints,
        });
      }
      return;
    }

    if (/^[A-Z]$/.test(key) && currentGuess.length < wordLength) {
      setCurrentGuess((prev) => prev + key);
    }
  };

  useEffect(() => {
    if (!startedGame) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const upper = e.key.toUpperCase();
      if (upper === "ENTER" || upper === "BACKSPACE" || /^[A-Z]$/.test(upper)) {
        e.preventDefault();
        handleKeyInput(upper);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const letterStatuses = useMemo(() => {
    const map: Record<string, TileStatus> = {};
    const priority: Record<TileStatus, number> = {
      correct: 3,
      present: 2,
      absent: 1,
      empty: 0,
    };

    guesses.forEach((guess) => {
      const evals = evaluateGuess(guess, targetChallenge.word);
      guess.split("").forEach((ch, idx) => {
        const st = evals[idx];
        if (!map[ch] || priority[st] > priority[map[ch]]) {
          map[ch] = st;
        }
      });
    });

    return map;
  }, [guesses, targetChallenge]);

  const leaderboard = useMemo(() => {
    const combined = [
      ...BASE_LEADERBOARD,
      {
        name: "You (KNU Student)",
        points: stats.totalPoints,
        streak: stats.maxStreak,
      },
    ];
    return combined.sort((a, b) => b.points - a.points);
  }, [stats.totalPoints, stats.maxStreak]);

  const achievements = [
    {
      title: "First Closing Bell",
      desc: "Solve your first field logic challenge",
      unlocked: stats.wins >= 1,
    },
    {
      title: "Bull Market Streak",
      desc: "Reach a 3-win streak",
      unlocked: stats.maxStreak >= 3,
    },
    {
      title: "Executive Analyst",
      desc: "Score 250+ total Business Logic points",
      unlocked: stats.totalPoints >= 250,
    },
  ];

  const compactTiles = wordLength >= 9;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="max-w-6xl w-full mx-auto px-6 py-10 flex-1">
        {!startedGame ? (
          <section className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-md p-8 md:p-12 text-center space-y-6">
            <div className="w-48 h-56 mx-auto overflow-hidden rounded-2xl bg-white flex items-center justify-center">
              <img
                src="/knu-bear.png"
                alt="KNU Graduation Teddy Bear"
                className="w-full h-full object-cover object-left"
              />
            </div>

            <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 relative">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
                KNU Business Mascot
              </p>
              <h1 className="text-2xl md:text-3xl font-bold text-[#0F2537]">
                &ldquo;Oops! Partners are coming. Let&apos;s play a game for
                now?&rdquo;
              </h1>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleEnterGame}
                className="bg-[#003876] hover:bg-[#0F2537] text-white font-bold text-lg px-10 py-3.5 rounded-xl shadow transition"
              >
                Yes
              </button>
            </div>
          </section>
        ) : (
          <div className="space-y-8">
            <section className="bg-[#0F2537] text-white rounded-2xl p-6 md:p-8 shadow-md">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-block bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Business Field Logic Challenge • 30 Questions
                  </span>
                  <h1 className="text-3xl md:text-4xl font-bold mt-2">
                    BUSINESS LOGIC WORDLE
                  </h1>
                  <p className="text-amber-400 font-semibold mt-1">
                    Think. Deduce. Learn. Master.
                  </p>
                  <p className="text-slate-200 text-sm mt-1">
                    Solve field logic questions across 6 attempts ({kstInfo.countdown}
                    ).
                  </p>
                </div>

                <div className="flex gap-6 bg-white/10 rounded-xl px-5 py-3 text-center">
                  <div>
                    <p className="text-2xl font-bold text-amber-400">
                      {wordLength}
                    </p>
                    <p className="text-xs text-slate-300">Cubes</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-amber-400">6</p>
                    <p className="text-xs text-slate-300">Attempts</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-amber-400">30</p>
                    <p className="text-xs text-slate-300">Questions</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => startRound("daily")}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                      mode === "daily"
                        ? "bg-amber-400 text-[#0F2537]"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    Daily Challenge
                  </button>
                  <button
                    type="button"
                    onClick={() => startRound("practice")}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                      mode === "practice"
                        ? "bg-amber-400 text-[#0F2537]"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    Practice Mode
                  </button>
                  <button
                    type="button"
                    onClick={() => startRound("category", selectedCategory)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                      mode === "category"
                        ? "bg-amber-400 text-[#0F2537]"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    Category Mode
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowHowToPlay((prev) => !prev)}
                  className="text-xs font-semibold bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-lg"
                >
                  {showHowToPlay ? "Hide Rules ▲" : "How to Play & Scoring ▼"}
                </button>
              </div>

              {mode === "category" && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-300 mr-1">
                    Select Field (5 questions each):
                  </span>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        startRound("category", cat);
                      }}
                      className={`text-xs font-semibold px-3 py-1 rounded-full transition ${
                        selectedCategory === cat
                          ? "bg-amber-400 text-[#0F2537]"
                          : "bg-white/15 text-slate-100 hover:bg-white/25"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </section>

            {showHowToPlay && (
              <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm grid md:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-lg font-bold text-[#003876]">
                    How to Play &amp; Game Rules
                  </h2>
                  <ol className="mt-2 space-y-1.5 text-sm text-slate-700 list-decimal list-inside">
                    <li>
                      Read the field logic question to deduce the business term.
                    </li>
                    <li>
                      The number of cubes matches the exact length of the answer
                      (4 to 10+ letters).
                    </li>
                    <li>You have six attempts per logic question.</li>
                    <li>
                      <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-600 text-white text-xs font-bold">
                        Green
                      </span>{" "}
                      = right letter in the right cube.
                    </li>
                    <li>
                      <span className="inline-block px-1.5 py-0.5 rounded bg-amber-500 text-white text-xs font-bold">
                        Yellow
                      </span>{" "}
                      = right letter in a different cube.
                    </li>
                    <li>
                      <span className="inline-block px-1.5 py-0.5 rounded bg-slate-500 text-white text-xs font-bold">
                        Gray
                      </span>{" "}
                      = letter not in the answer.
                    </li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#003876]">
                    Scoring Table (+ Streak Bonuses)
                  </h2>
                  <div className="mt-2 overflow-hidden border border-slate-200 rounded-xl">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-100 text-slate-800">
                        <tr>
                          <th className="p-2 text-left">Attempts</th>
                          <th className="p-2 text-right">Points</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        <tr>
                          <td className="p-2">1st Attempt</td>
                          <td className="p-2 text-right font-semibold">100</td>
                        </tr>
                        <tr>
                          <td className="p-2">2nd Attempt</td>
                          <td className="p-2 text-right font-semibold">85</td>
                        </tr>
                        <tr>
                          <td className="p-2">3rd Attempt</td>
                          <td className="p-2 text-right font-semibold">70</td>
                        </tr>
                        <tr>
                          <td className="p-2">4th Attempt</td>
                          <td className="p-2 text-right font-semibold">55</td>
                        </tr>
                        <tr>
                          <td className="p-2">5th Attempt</td>
                          <td className="p-2 text-right font-semibold">40</td>
                        </tr>
                        <tr>
                          <td className="p-2">6th Attempt</td>
                          <td className="p-2 text-right font-semibold">25</td>
                        </tr>
                        <tr>
                          <td className="p-2">Failed</td>
                          <td className="p-2 text-right font-semibold">0</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            <div className="grid lg:grid-cols-3 gap-6 items-start">
              <section className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#003876]">
                    Field: {targetChallenge.category} •{" "}
                    {mode === "daily"
                      ? `Daily (${kstInfo.dateKey} KST)`
                      : mode === "practice"
                      ? "Practice (Unlimited)"
                      : `Category Mode (${selectedCategory})`}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowHint((prev) => !prev)}
                      className="text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1.5 rounded-lg"
                    >
                      {showHint ? "Hide Clue" : "Show Clue"}
                    </button>
                    {mode !== "daily" && (
                      <button
                        type="button"
                        onClick={() => startRound(mode, selectedCategory)}
                        className="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg"
                      >
                        Next Logic Question ↻
                      </button>
                    )}
                  </div>
                </div>

                {/* Field Logic Question Box */}
                <div className="bg-slate-50 border-l-4 border-[#003876] rounded-xl p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#003876]">
                    {targetChallenge.category} Logic Question ({wordLength}{" "}
                    letters)
                  </p>
                  <p className="text-sm md:text-base font-medium text-slate-900 leading-relaxed">
                    {targetChallenge.logicPrompt}
                  </p>
                  {showHint && (
                    <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                      <strong>Clue:</strong> {targetChallenge.hint}
                    </p>
                  )}
                </div>

                {message && (
                  <div className="bg-amber-50 border border-amber-300 text-amber-900 text-sm font-medium px-4 py-2 rounded-lg text-center">
                    {message}
                  </div>
                )}

                {/* Dynamic N-Cube Grid */}
                <div className="grid grid-rows-6 gap-2 overflow-x-auto py-1">
                  {Array.from({ length: 6 }).map((_, rowIdx) => {
                    const isSubmitted = rowIdx < guesses.length;
                    const isCurrentRow =
                      rowIdx === guesses.length && gameStatus === "playing";
                    const rowWord = isSubmitted
                      ? guesses[rowIdx]
                      : isCurrentRow
                      ? currentGuess.padEnd(wordLength, " ")
                      : " ".repeat(wordLength);
                    const statuses = isSubmitted
                      ? evaluateGuess(rowWord, targetChallenge.word)
                      : Array(wordLength).fill("empty");

                    return (
                      <div
                        key={rowIdx}
                        className="flex justify-center gap-1.5 sm:gap-2"
                      >
                        {rowWord.split("").map((letter, colIdx) => {
                          const st = statuses[colIdx];
                          const tileColor =
                            st === "correct"
                              ? "bg-emerald-600 border-emerald-600 text-white"
                              : st === "present"
                              ? "bg-amber-500 border-amber-500 text-white"
                              : st === "absent"
                              ? "bg-slate-500 border-slate-500 text-white"
                              : letter.trim()
                              ? "bg-white border-[#003876] text-slate-900"
                              : "bg-slate-50 border-slate-300 text-slate-900";

                          const sizeClass = compactTiles
                            ? "w-8 h-10 sm:w-10 sm:h-12 text-base sm:text-lg"
                            : "w-10 h-11 sm:w-12 sm:h-13 text-lg sm:text-xl";

                          return (
                            <div
                              key={colIdx}
                              className={`${sizeClass} border-2 rounded-lg flex items-center justify-center font-bold select-none transition ${tileColor}`}
                            >
                              {letter.trim()}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

                {/* On-Screen Keyboard */}
                <div className="space-y-1.5 pt-2">
                  {KEYBOARD_ROWS.map((row, rIdx) => (
                    <div key={rIdx} className="flex justify-center gap-1.5">
                      {row.map((key) => {
                        const st = letterStatuses[key];
                        const keyStyle =
                          st === "correct"
                            ? "bg-emerald-600 text-white"
                            : st === "present"
                            ? "bg-amber-500 text-white"
                            : st === "absent"
                            ? "bg-slate-400 text-white"
                            : "bg-slate-200 hover:bg-slate-300 text-slate-900";

                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleKeyInput(key)}
                            className={`${
                              key.length > 1
                                ? "px-3 text-xs"
                                : "w-8 sm:w-10 text-sm"
                            } h-11 rounded-lg font-bold transition ${keyStyle}`}
                          >
                            {key}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>

                {gameStatus !== "playing" && (
                  <div className="mt-6 rounded-2xl border-2 border-[#003876] bg-slate-50 p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                      <div>
                        <span
                          className={`text-xs font-bold uppercase px-2.5 py-1 rounded ${
                            gameStatus === "won"
                              ? "bg-emerald-600 text-white"
                              : "bg-rose-600 text-white"
                          }`}
                        >
                          {gameStatus === "won"
                            ? `Solved! +${lastEarnedPoints} pts`
                            : "Out of Attempts"}
                        </span>
                        <h3 className="text-2xl font-bold text-[#0F2537] mt-2">
                          {targetChallenge.word}{" "}
                          <span className="text-base font-normal text-slate-500">
                            {targetChallenge.pronunciation}
                          </span>{" "}
                          <span className="text-lg font-semibold text-[#003876]">
                            • {targetChallenge.korean}
                          </span>
                        </h3>
                      </div>
                      <span className="text-xs font-bold bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
                        {targetChallenge.category}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-slate-700">
                      <p>
                        <strong>English Definition:</strong>{" "}
                        {targetChallenge.definition}
                      </p>
                      <p>
                        <strong>Real-World Application:</strong>{" "}
                        {targetChallenge.application}
                      </p>
                      <p>
                        <strong>Example Sentence:</strong>{" "}
                        <em>&ldquo;{targetChallenge.example}&rdquo;</em>
                      </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
                      <p className="text-sm font-bold text-[#003876]">
                        Follow-Up Knowledge Question: {targetChallenge.question}
                      </p>
                      <div className="space-y-2">
                        {targetChallenge.options.map((opt, idx) => {
                          const isPicked = selectedQuizIdx === idx;
                          const isRight = idx === targetChallenge.answerIndex;
                          let btnClass =
                            "border-slate-200 hover:border-[#003876] bg-slate-50";
                          if (selectedQuizIdx !== null) {
                            if (isRight) {
                              btnClass =
                                "border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold";
                            } else if (isPicked) {
                              btnClass =
                                "border-rose-500 bg-rose-50 text-rose-900";
                            }
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setSelectedQuizIdx(idx)}
                              className={`w-full text-left text-sm px-3.5 py-2 rounded-lg border transition ${btnClass}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          startRound(
                            mode === "category" ? "category" : "practice",
                            selectedCategory
                          )
                        }
                        className="bg-[#003876] hover:bg-[#0F2537] text-white text-sm font-bold px-5 py-2.5 rounded-lg transition"
                      >
                        {mode === "category"
                          ? `Next ${selectedCategory} Question`
                          : "Play Next Logic Question"}
                      </button>
                    </div>
                  </div>
                )}
              </section>

              <aside className="space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h2 className="text-base font-bold text-[#003876]">
                    Your Statistics
                  </h2>
                  <div className="grid grid-cols-4 gap-2 text-center mt-3">
                    <div className="bg-slate-50 rounded-lg p-2.5">
                      <p className="text-xl font-bold text-slate-900">
                        {stats.played}
                      </p>
                      <p className="text-[11px] text-slate-500">Played</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-2.5">
                      <p className="text-xl font-bold text-slate-900">
                        {stats.played > 0
                          ? Math.round((stats.wins / stats.played) * 100)
                          : 0}
                        %
                      </p>
                      <p className="text-[11px] text-slate-500">Win %</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-2.5">
                      <p className="text-xl font-bold text-slate-900">
                        {stats.currentStreak}
                      </p>
                      <p className="text-[11px] text-slate-500">Streak</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-2.5">
                      <p className="text-xl font-bold text-amber-600">
                        {stats.totalPoints}
                      </p>
                      <p className="text-[11px] text-slate-500">Points</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h2 className="text-base font-bold text-[#003876]">
                    Department Leaderboard
                  </h2>
                  <ul className="mt-3 divide-y divide-slate-100 text-sm">
                    {leaderboard.map((entry, idx) => (
                      <li
                        key={entry.name}
                        className={`py-2 flex items-center justify-between ${
                          entry.name.startsWith("You")
                            ? "font-bold text-[#003876]"
                            : "text-slate-700"
                        }`}
                      >
                        <span>
                          #{idx + 1} {entry.name}
                        </span>
                        <span>{entry.points} pts</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h2 className="text-base font-bold text-[#003876]">
                    Achievements
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    {achievements.map((ach) => (
                      <li
                        key={ach.title}
                        className={`p-3 rounded-xl border ${
                          ach.unlocked
                            ? "bg-amber-50 border-amber-300 text-slate-900"
                            : "bg-slate-50 border-slate-200 text-slate-400"
                        }`}
                      >
                        <p className="font-bold">
                          {ach.unlocked ? "🏆 " : "🔒 "}
                          {ach.title}
                        </p>
                        <p className="text-xs mt-0.5">{ach.desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-[#003876] text-white py-6 px-6 text-sm">
        <div className="max-w-7xl mx-auto space-y-1">
          <p>
            32588 충청남도 공주시 공주대학로 56 공주대학교 인문사회과학대학
            301호
          </p>
          <p className="text-slate-200">
            전화: 041-850-8430 / 팩스: 041-850-8429 / 이메일:
            hak218@kongju.ac.kr
          </p>
        </div>
      </footer>
    </div>
  );
}