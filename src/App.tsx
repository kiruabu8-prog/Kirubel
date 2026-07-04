import React, { useState } from "react";
import { DashboardStats } from "./components/DashboardStats";
import { PoissonSimulator } from "./components/PoissonSimulator";
import { ConsistencyChart } from "./components/ConsistencyChart";
import { MatchList } from "./components/MatchList";
import { AIInsightPanel } from "./components/AIInsightPanel";
import { INITIAL_MATCHES, INITIAL_BANKROLL_LOG } from "./data";
import { Match, BankrollItem } from "./types";
import { Sun, Moon, Sparkles, TrendingUp, Filter, ShieldCheck, Landmark, Plus, Trash2 } from "lucide-react";

function App() {
  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(INITIAL_MATCHES.find(m => m.id === "t1") || null);
  const [bankrollLog, setBankrollLog] = useState<BankrollItem[]>(INITIAL_BANKROLL_LOG);

  // States for theme handling
  const [isLightMode, setIsLightMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "light";
    }
    return false;
  });

  const handleToggleTheme = () => {
    const nextMode = !isLightMode;
    setIsLightMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  };

  // Add custom match
  const handleAddCustomMatch = (home: string, away: string, league: string) => {
    const id = `custom-match-${Date.now()}`;
    const newMatch: Match = {
      id,
      homeTeam: home,
      awayTeam: away,
      league,
      date: "today",
      time: "19:00",
      predictedOdds: { home: 2.10, draw: 3.20, away: 3.40 },
      homeWinProb: 44,
      drawProb: 30,
      awayWinProb: 26,
      status: "scheduled"
    };

    setMatches([newMatch, ...matches]);
    setSelectedMatch(newMatch); // Auto-select it
  };

  // Add manual simulated betting log
  const [betMatch, setBetMatch] = useState("");
  const [betSelection, setBetSelection] = useState("");
  const [betOdds, setBetOdds] = useState("1.85");
  const [betStake, setBetStake] = useState("2.0");
  const [betOutcome, setBetOutcome] = useState<"win" | "loss">("win");
  const [showAddBet, setShowAddBet] = useState(false);

  const handleAddBet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!betMatch.trim() || !betSelection.trim()) return;

    const oddsNum = parseFloat(betOdds) || 1.85;
    const stakeNum = parseFloat(betStake) || 2.0;

    const profitUSD = betOutcome === "win"
      ? Math.round(stakeNum * 100 * (oddsNum - 1))
      : -Math.round(stakeNum * 100);

    const newItem: BankrollItem = {
      id: `custom-bet-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      match: betMatch.trim(),
      selection: betSelection.trim(),
      odds: oddsNum,
      stake: stakeNum,
      outcome: betOutcome,
      profitUSD
    };

    setBankrollLog([newItem, ...bankrollLog]);
    setBetMatch("");
    setBetSelection("");
    setShowAddBet(false);
  };

  const handleDeleteBet = (id: string) => {
    setBankrollLog(bankrollLog.filter((item) => item.id !== id));
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-emerald-500/30 selection:text-emerald-400 pb-20">
      
      {/* Visual Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[100px] bg-gradient-to-b from-emerald-500/10 to-transparent blur-[80px] pointer-events-none" />

      {/* Navigation / Header */}
      <header id="main-app-header" className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div id="brand-logo" className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-emerald-400 p-2.5 flex items-center justify-center text-zinc-950 font-bold shadow-lg shadow-emerald-500/10">
              <TrendingUp className="w-5 h-5 shrink-0" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold font-mono tracking-tight text-white leading-tight">
                Football Insights & Predictions
              </h1>
              <p className="text-[10px] text-zinc-400 leading-none mt-0.5 font-sans">
                Daily match previews & data-driven value metrics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Theme Toggle */}
            <button
              id="theme-toggler"
              onClick={handleToggleTheme}
              className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 hover:border-zinc-700 transition-all text-zinc-400 hover:text-white"
              title="Toggle theme mode"
            >
              {isLightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-[11px] font-mono font-medium text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Offline bankroll integrity: OK</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        
        {/* Welcome Section */}
        <section id="welcome-overview" className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-zinc-900/40 p-6 border border-zinc-850 rounded-3xl">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Long-Term Consistency Strategy
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
              A Scientific Football Forecasting Dashboard
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-3xl leading-relaxed">
              We leverage deep tactile analysis, expectation statistics, and Kelly criterion bankroll management modeling. Tap any match row below to deploy server-side Gemini forecasts instantly.
            </p>
          </div>
          <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-2xl flex items-center gap-3 shrink-0">
            <Landmark className="w-5 h-5 text-emerald-400" />
            <div>
              <div className="text-[10px] uppercase font-mono text-zinc-500 font-bold leading-none">Global ROI edge</div>
              <div className="text-lg font-bold text-white font-mono mt-0.5 leading-none">+14.8%</div>
            </div>
          </div>
        </section>

        {/* Level 1: Stats Panel */}
        <section id="section-stats">
          <DashboardStats bankrollLog={bankrollLog} />
        </section>

        {/* Level 2: Primary Columns (Fixtures vs AI Predictor Output) */}
        <section id="section-primary-hub" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Match selection */}
          <div className="lg:col-span-6">
            <MatchList
              matches={matches}
              onSelectMatch={setSelectedMatch}
              selectedMatchId={selectedMatch?.id}
              onAddCustomMatch={handleAddCustomMatch}
            />
          </div>

          {/* Right Column: AI Analysis Output */}
          <div className="lg:col-span-6">
            <AIInsightPanel selectedMatch={selectedMatch} />
          </div>
        </section>

        {/* Level 3: Bankroll Performance Graphics & Selections Ledger */}
        <section id="section-bankroll" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ROI Growth Line Area Graph */}
          <div className="lg:col-span-7">
            <ConsistencyChart bankrollLog={bankrollLog} />
          </div>

          {/* Live Portfolio Ledger */}
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white font-mono">Portfolio Selections</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">Historical and active betting logs.</p>
                </div>
                
                <button
                  id="btn-log-bet-toggle"
                  onClick={() => setShowAddBet(!showAddBet)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold rounded-xl"
                >
                  <Plus className="w-3.5 h-3.5" /> Log Bet
                </button>
              </div>

              {/* Add Custom Bet Inline Form */}
              {showAddBet && (
                <form
                  id="add-bet-form"
                  onSubmit={handleAddBet}
                  className="bg-zinc-950 p-4 rounded-2xl border border-zinc-805 space-y-3"
                >
                  <h4 className="text-[10px] font-mono uppercase text-zinc-400 font-semibold tracking-wider">
                    Log Custom Bettor Event
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <input
                        id="form-bet-match"
                        type="text"
                        placeholder="Fixture (e.g. PSG vs Madrid)"
                        value={betMatch}
                        onChange={(e) => setBetMatch(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-white"
                        required
                      />
                    </div>
                    <div>
                      <input
                        id="form-bet-selection"
                        type="text"
                        placeholder="Selection (e.g. Over 2.5)"
                        value={betSelection}
                        onChange={(e) => setBetSelection(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono uppercase text-zinc-500 block mb-0.5">Odds</label>
                      <input
                        id="form-bet-odds"
                        type="number"
                        step="0.01"
                        placeholder="1.85"
                        value={betOdds}
                        onChange={(e) => setBetOdds(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono uppercase text-zinc-500 block mb-0.5">Stakes (Units)</label>
                      <input
                        id="form-bet-stake"
                        type="number"
                        step="0.1"
                        placeholder="2.0"
                        value={betStake}
                        onChange={(e) => setBetStake(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 rounded-xl text-[11px] text-white"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between gap-4 pt-1.5">
                    <div className="flex items-center gap-3">
                      <label className="text-[11px] text-zinc-400 flex items-center gap-1 font-semibold">
                        <input
                          id="form-outcome-win"
                          type="radio"
                          name="outcome"
                          checked={betOutcome === "win"}
                          onChange={() => setBetOutcome("win")}
                          className="accent-emerald-500"
                        />
                        Win
                      </label>
                      <label className="text-[11px] text-zinc-400 flex items-center gap-1 font-semibold">
                        <input
                          id="form-outcome-loss"
                          type="radio"
                          name="outcome"
                          checked={betOutcome === "loss"}
                          onChange={() => setBetOutcome("loss")}
                          className="accent-rose-500"
                        />
                        Loss
                      </label>
                    </div>

                    <div className="flex gap-2">
                      <button
                        id="form-bet-btn-cancel"
                        type="button"
                        onClick={() => setShowAddBet(false)}
                        className="px-3 py-1 bg-zinc-900 text-zinc-400 hover:text-white rounded-lg text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        id="form-bet-btn-submit"
                        type="submit"
                        className="px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold rounded-lg"
                      >
                        Save bet
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Bets List Table */}
              <div id="bets-list-scroller" className="overflow-y-auto max-h-[210px] space-y-2 pr-1">
                {bankrollLog.map((bet) => (
                  <div
                    key={bet.id}
                    id={`bet-row-item-${bet.id}`}
                    className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-between gap-4"
                  >
                    <div className="space-y-0.5 truncate flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] text-zinc-500 font-mono">{bet.date}</span>
                        <span className={`text-[10px] font-mono uppercase font-bold ${
                          bet.outcome === "win" ? "text-emerald-400" : "text-rose-400"
                        }`}>
                          {bet.outcome === "win" ? "Win" : "Loss"}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-white truncate">{bet.match}</div>
                      <div className="text-[11px] text-zinc-400 truncate font-mono">
                        {bet.selection} <span className="text-zinc-500">@</span> <span className="text-white font-bold">{bet.odds.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="text-right flex items-center gap-3 shrink-0">
                      <div>
                        <div className="text-[10px] text-zinc-500 font-mono">Stake: {bet.stake}U</div>
                        <div className={`text-xs font-mono font-extrabold ${
                          bet.profitUSD >= 0 ? "text-emerald-400" : "text-rose-400"
                        }`}>
                          {bet.profitUSD >= 0 ? "+" : ""}${bet.profitUSD.toLocaleString()}
                        </div>
                      </div>
                      
                      <button
                        id={`btn-delete-bet-${bet.id}`}
                        onClick={() => handleDeleteBet(bet.id)}
                        className="p-1 rounded-lg hover:bg-zinc-900 border border-transparent hover:border-zinc-800 text-zinc-600 hover:text-rose-400 transition-all shrink-0"
                        title="Delete record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-zinc-800/60 pt-3 text-[10px] text-zinc-500 font-mono flex items-center justify-between">
              <span>Standard Ledger persistence: Local State</span>
              <span>Units active</span>
            </div>
          </div>
        </section>

        {/* Level 4: Mathematical Sandbox */}
        <section id="section-sandbox">
          <PoissonSimulator />
        </section>

      </main>

      {/* Decorative footer */}
      <footer id="main-app-footer" className="mt-20 border-t border-zinc-900 pt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-zinc-500 space-y-2">
        <p>Apex Football Quantitative Forecasting Tool • Powered by Kiru Webd</p>
        <p className="text-[10px] text-zinc-650">Calculations based on standard independent Poisson probabilities. Capital risk values are illustrative.</p>
      </footer>

    </div>
  );
}

export default App;
