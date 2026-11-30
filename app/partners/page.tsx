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

interface BusinessWord {
  word: string;
  pronunciation: string;
  korean: string;
  category: BusinessCategory;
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

const BUSINESS_WORDS: BusinessWord[] = [
  {
    word: "STOCK",
    pronunciation: "/stɑːk/",
    korean: "주식 (주권)",
    category: "Finance",
    definition:
      "A security that represents ownership of a fraction of a corporation and entitles the holder to a proportion of assets and profits.",
    application:
      "Companies issue stock on exchanges like KOSPI or NASDAQ to raise equity capital without taking on debt.",
    example:
      "Institutional investors bought more tech stock ahead of the quarterly earnings release.",
    question: "What does owning common stock represent?",
    options: [
      "Partial equity ownership in a corporation",
      "A fixed-interest corporate loan",
      "Guaranteed monthly dividend payments",
    ],
    answerIndex: 0,
  },
  {
    word: "AUDIT",
    pronunciation: "/ˈɔː.dɪt/",
    korean: "회계감사",
    category: "Accounting",
    definition:
      "An official, independent inspection and verification of an organization's financial statements and accounting records.",
    application:
      "External CPAs perform annual audits to ensure financial reports comply with K-IFRS or GAAP.",
    example:
      "The external audit confirmed that the firm's revenue recognition policies were compliant.",
    question: "What is the primary purpose of a financial audit?",
    options: [
      "To verify accuracy and compliance of financial statements",
      "To design social media advertisements",
      "To forecast warehouse shipping routes",
    ],
    answerIndex: 0,
  },
  {
    word: "BRAND",
    pronunciation: "/brænd/",
    korean: "브랜드 (상표)",
    category: "Marketing",
    definition:
      "A distinct name, design, symbol, or identity that differentiates a company's products or services from competitors.",
    application:
      "Strong brand equity allows firms to command premium pricing and build long-term customer loyalty.",
    example:
      "Consistent packaging and storytelling strengthened the company's global brand recognition.",
    question: "How does strong brand equity benefit a business?",
    options: [
      "It increases customer loyalty and pricing power",
      "It eliminates corporate tax obligations",
      "It replaces supply chain inventory",
    ],
    answerIndex: 0,
  },
  {
    word: "PIVOT",
    pronunciation: "/ˈpɪv.ət/",
    korean: "피벗 (사업 방향 전환)",
    category: "Management",
    definition:
      "A structured strategic shift in a company's product, target market, or business model to test a new growth hypothesis.",
    application:
      "Startups and established firms pivot when customer feedback or market shifts show the current model is stalling.",
    example:
      "After analyzing user retention data, the SaaS startup made a successful pivot toward B2B clients.",
    question: "When does a company typically execute a strategic pivot?",
    options: [
      "When changing its core business model or target market for better fit",
      "When filing annual payroll tax receipts",
      "When closing all operations permanently",
    ],
    answerIndex: 0,
  },
  {
    word: "MACRO",
    pronunciation: "/ˈmæk.roʊ/",
    korean: "거시경제",
    category: "Economics",
    definition:
      "The branch of economics studying economy-wide phenomena such as inflation, interest rates, GDP growth, and unemployment.",
    application:
      "Corporate CFOs monitor macro indicators from the Bank of Korea and the Federal Reserve before approving capital expansion.",
    example:
      "Rising interest rates created a challenging macro environment for leveraged real estate firms.",
    question: "Which factor belongs to macroeconomic analysis?",
    options: [
      "National inflation and central bank interest rates",
      "A single store's shelf layout",
      "One employee's weekly shift schedule",
    ],
    answerIndex: 0,
  },
  {
    word: "CARGO",
    pronunciation: "/ˈkɑːr.ɡoʊ/",
    korean: "화물 (적하물)",
    category: "Supply Chain",
    definition:
      "Goods or merchandise transported in bulk by ship, aircraft, train, or commercial truck across domestic and global trade lanes.",
    application:
      "Logistics managers track container cargo lead times and customs clearance to prevent factory stockouts.",
    example:
      "Port congestion delayed maritime cargo shipments between Busan and Los Angeles by four days.",
    question: "Why do supply chain managers closely track cargo transit times?",
    options: [
      "To prevent inventory stockouts and production delays",
      "To calculate personal income tax brackets",
      "To design company logos",
    ],
    answerIndex: 0,
  },
  {
    word: "ASSET",
    pronunciation: "/ˈæs.et/",
    korean: "자산",
    category: "Accounting",
    definition:
      "Any economic resource owned or controlled by a business that is expected to provide future economic benefit.",
    application:
      "On a balance sheet, total assets must always equal liabilities plus shareholders' equity.",
    example:
      "Cash, accounts receivable, and manufacturing equipment are all recorded as corporate assets.",
    question: "In accounting, what equation must a balance sheet satisfy?",
    options: [
      "Assets = Liabilities + Shareholders' Equity",
      "Assets = Revenue - Marketing Expense",
      "Assets = Gross Margin × Tax Rate",
    ],
    answerIndex: 0,
  },
  {
    word: "YIELD",
    pronunciation: "/jiːld/",
    korean: "수익률",
    category: "Finance",
    definition:
      "The income return generated on an investment, expressed as an annual percentage of the asset's cost or current market value.",
    application:
      "Bond investors compare government Treasury yields against corporate bond yields to evaluate credit risk.",
    example:
      "The 10-year bond yield rose following stronger-than-expected employment figures.",
    question: "What does a bond or dividend yield measure?",
    options: [
      "The annual income return relative to investment value",
      "The total number of factory workers",
      "The warehouse floor area in square meters",
    ],
    answerIndex: 0,
  },
  {
    word: "NICHE",
    pronunciation: "/niːʃ/",
    korean: "틈새시장",
    category: "Marketing",
    definition:
      "A specialized, narrowly defined segment of a larger market with distinct customer needs and preferences.",
    application:
      "Targeting a profitable niche helps smaller firms avoid head-on price wars with dominant mass-market corporations.",
    example:
      "The skincare brand captured a loyal niche among consumers seeking fragrance-free formulations.",
    question: "Why do businesses target a niche market?",
    options: [
      "To serve specialized customer needs with less direct competition",
      "To sell identical products to every consumer worldwide",
      "To avoid tracking customer feedback",
    ],
    answerIndex: 0,
  },
  {
    word: "SCALE",
    pronunciation: "/skeɪl/",
    korean: "규모 확장 (스케일업)",
    category: "Management",
    definition:
      "The ability of a business to grow revenue and output significantly without a proportional increase in operational costs.",
    application:
      "Digital platforms achieve rapid scale because software replication carries near-zero marginal cost.",
    example:
      "Standardizing operating procedures helped the franchise scale to fifty new locations.",
    question: "What characterizes a business model that scales efficiently?",
    options: [
      "Revenue grows much faster than incremental operating costs",
      "Costs double every time a single customer joins",
      "Production is limited to handmade single orders",
    ],
    answerIndex: 0,
  },
  {
    word: "TRADE",
    pronunciation: "/treɪd/",
    korean: "무역 (교역)",
    category: "Economics",
    definition:
      "The voluntary exchange of goods, services, or capital across domestic markets or international borders.",
    application:
      "Export-driven economies rely on free trade agreements and tariff reductions to stay competitive globally.",
    example:
      "Semiconductor exports accounted for a major share of bilateral trade volume this year.",
    question: "How do free trade agreements generally affect international commerce?",
    options: [
      "They reduce tariffs and barriers to cross-border exchange",
      "They ban all foreign imports permanently",
      "They fix every company's retail price",
    ],
    answerIndex: 0,
  },
  {
    word: "ROUTE",
    pronunciation: "/ruːt/",
    korean: "운송 경로",
    category: "Supply Chain",
    definition:
      "The planned path or network sequence used to transport materials and finished goods from suppliers to end customers.",
    application:
      "Route optimization software minimizes fuel expenses and last-mile delivery times for distribution fleets.",
    example:
      "Rerouting shipments through an alternate hub reduced average delivery time by twelve hours.",
    question: "What is the main goal of logistics route optimization?",
    options: [
      "Lowering transportation cost and delivery time",
      "Increasing packaging waste",
      "Delaying customer invoices",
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
  const dailyIndex = Math.abs(dayNumber) % BUSINESS_WORDS.length;

  return {
    dateKey,
    dailyIndex,
    countdown: `${hrs}h ${mins}m until next KST challenge`,
  };
}

function evaluateGuess(guess: string, target: string): TileStatus[] {
  const result: TileStatus[] = Array(5).fill("absent");
  const targetChars = target.split("");
  const guessChars = guess.split("");
  const used = Array(5).fill(false);

  for (let i = 0; i < 5; i++) {
    if (guessChars[i] === targetChars[i]) {
      result[i] = "correct";
      used[i] = true;
    }
  }

  for (let i = 0; i < 5; i++) {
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
  const [targetWord, setTargetWord] = useState<BusinessWord>(BUSINESS_WORDS[0]);

  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState<string>("");
  const [gameStatus, setGameStatus] = useState<"playing" | "won" | "lost">(
    "playing"
  );
  const [message, setMessage] = useState<string>("");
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
    let chosen: BusinessWord = BUSINESS_WORDS[latestKst.dailyIndex];

    if (nextMode === "practice") {
      const pool = BUSINESS_WORDS.filter((w) => w.word !== targetWord.word);
      chosen =
        pool[Math.floor(Math.random() * pool.length)] ?? BUSINESS_WORDS[0];
    } else if (nextMode === "category") {
      const catPool = BUSINESS_WORDS.filter((w) => w.category === activeCat);
      const diffPool = catPool.filter((w) => w.word !== targetWord.word);
      const source = diffPool.length > 0 ? diffPool : catPool;
      chosen =
        source[Math.floor(Math.random() * source.length)] ?? BUSINESS_WORDS[0];
    }

    setMode(nextMode);
    setTargetWord(chosen);
    setGuesses([]);
    setCurrentGuess("");
    setGameStatus("playing");
    setMessage("");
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
      if (currentGuess.length !== 5) {
        setMessage("Please enter a 5-letter business word.");
        return;
      }

      const nextGuesses = [...guesses, currentGuess];
      setGuesses(nextGuesses);
      setCurrentGuess("");

      if (currentGuess === targetWord.word) {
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

    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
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
      const evals = evaluateGuess(guess, targetWord.word);
      guess.split("").forEach((ch, idx) => {
        const st = evals[idx];
        if (!map[ch] || priority[st] > priority[map[ch]]) {
          map[ch] = st;
        }
      });
    });

    return map;
  }, [guesses, targetWord]);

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
      desc: "Win your first Business Wordle puzzle",
      unlocked: stats.wins >= 1,
    },
    {
      title: "Bull Market Streak",
      desc: "Reach a 3-win streak",
      unlocked: stats.maxStreak >= 3,
    },
    {
      title: "Executive Analyst",
      desc: "Score 250+ total Business Wordle points",
      unlocked: stats.totalPoints >= 250,
    },
  ];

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
                    Daily Business Challenge
                  </span>
                  <h1 className="text-3xl md:text-4xl font-bold mt-2">
                    BUSINESS WORDLE
                  </h1>
                  <p className="text-amber-400 font-semibold mt-1">
                    Think. Guess. Learn. Master.
                  </p>
                  <p className="text-slate-200 text-sm mt-1">
                    One word. Six attempts. A new business challenge every day
                    ({kstInfo.countdown}).
                  </p>
                </div>

                <div className="flex gap-6 bg-white/10 rounded-xl px-5 py-3 text-center">
                  <div>
                    <p className="text-2xl font-bold text-amber-400">5</p>
                    <p className="text-xs text-slate-300">Letters</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-amber-400">6</p>
                    <p className="text-xs text-slate-300">Attempts</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-amber-400">1</p>
                    <p className="text-xs text-slate-300">Daily word</p>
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
                    Select Category:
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
                      The system selects one hidden five-letter business word.
                    </li>
                    <li>Students have six attempts to guess it.</li>
                    <li>
                      <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-600 text-white text-xs font-bold">
                        Green
                      </span>{" "}
                      indicates a correct letter in the correct position.
                    </li>
                    <li>
                      <span className="inline-block px-1.5 py-0.5 rounded bg-amber-500 text-white text-xs font-bold">
                        Yellow
                      </span>{" "}
                      indicates a correct letter in the wrong position.
                    </li>
                    <li>
                      <span className="inline-block px-1.5 py-0.5 rounded bg-slate-500 text-white text-xs font-bold">
                        Gray
                      </span>{" "}
                      indicates a letter not present in the answer.
                    </li>
                    <li>
                      A new shared daily challenge appears every day at midnight
                      Korean Standard Time (KST).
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
                    Mode:{" "}
                    {mode === "daily"
                      ? `Daily Challenge (${kstInfo.dateKey} KST)`
                      : mode === "practice"
                      ? "Practice Mode (Unlimited)"
                      : `Category: ${selectedCategory}`}
                  </span>
                  {mode !== "daily" && (
                    <button
                      type="button"
                      onClick={() => startRound(mode, selectedCategory)}
                      className="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg"
                    >
                      New Word ↻
                    </button>
                  )}
                </div>

                {message && (
                  <div className="bg-amber-50 border border-amber-300 text-amber-900 text-sm font-medium px-4 py-2 rounded-lg text-center">
                    {message}
                  </div>
                )}

                <div className="grid grid-rows-6 gap-2 max-w-xs mx-auto">
                  {Array.from({ length: 6 }).map((_, rowIdx) => {
                    const isSubmitted = rowIdx < guesses.length;
                    const isCurrentRow =
                      rowIdx === guesses.length && gameStatus === "playing";
                    const rowWord = isSubmitted
                      ? guesses[rowIdx]
                      : isCurrentRow
                      ? currentGuess.padEnd(5, " ")
                      : "     ";
                    const statuses = isSubmitted
                      ? evaluateGuess(rowWord, targetWord.word)
                      : Array(5).fill("empty");

                    return (
                      <div key={rowIdx} className="grid grid-cols-5 gap-2">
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

                          return (
                            <div
                              key={colIdx}
                              className={`w-12 h-12 sm:w-14 sm:h-14 border-2 rounded-lg flex items-center justify-center text-xl font-bold select-none transition ${tileColor}`}
                            >
                              {letter.trim()}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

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
                          {targetWord.word}{" "}
                          <span className="text-base font-normal text-slate-500">
                            {targetWord.pronunciation}
                          </span>{" "}
                          <span className="text-lg font-semibold text-[#003876]">
                            • {targetWord.korean}
                          </span>
                        </h3>
                      </div>
                      <span className="text-xs font-bold bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
                        {targetWord.category}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-slate-700">
                      <p>
                        <strong>English Definition:</strong>{" "}
                        {targetWord.definition}
                      </p>
                      <p>
                        <strong>Real-World Application:</strong>{" "}
                        {targetWord.application}
                      </p>
                      <p>
                        <strong>Example Sentence:</strong>{" "}
                        <em>&ldquo;{targetWord.example}&rdquo;</em>
                      </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
                      <p className="text-sm font-bold text-[#003876]">
                        Quick Knowledge Check: {targetWord.question}
                      </p>
                      <div className="space-y-2">
                        {targetWord.options.map((opt, idx) => {
                          const isPicked = selectedQuizIdx === idx;
                          const isRight = idx === targetWord.answerIndex;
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
                        onClick={() => startRound("practice")}
                        className="bg-[#003876] hover:bg-[#0F2537] text-white text-sm font-bold px-5 py-2.5 rounded-lg transition"
                      >
                        Play Another Word (Practice)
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