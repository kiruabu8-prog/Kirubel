import React, { useState, useEffect } from "react";
import { Match, MatchAnalysis } from "../types";
import { Sparkles, Brain, Compass, Users, CheckCircle, Lightbulb, HelpCircle, Loader2, AlertCircle } from "lucide-react";

interface AIInsightPanelProps {
  selectedMatch: Match | null;
}

const LOADING_PHRASES = [
  "Evaluating historic tactical setups...",
  "Calculating defensive block resistance metrics...",
  "Synthesizing progressive passing vectors...",
  "Gauging managers' average attacking widths...",
  "Verifying exact historical value discrepancies...",
  "Finalizing Poisson distribution expectation matrices..."
];

export function AIInsightPanel({ selectedMatch }: AIInsightPanelProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<MatchAnalysis | null>(null);
  const [loadingPhraseIndex, setLoadingPhraseIndex] = useState(0);

  // Rotate loading phrases every 2 seconds
  useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setLoadingPhraseIndex((prev) => (prev + 1) % LOADING_PHRASES.length);
      }, 2000);
    } else {
      setLoadingPhraseIndex(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Trigger analysis when the selectedMatch points change
  useEffect(() => {
    if (!selectedMatch) {
      setAnalysis(null);
      setError(null);
      return;
    }

    const fetchAnalysis = async () => {
      setLoading(true);
      setError(null);
      setAnalysis(null);
      
      try {
        const response = await fetch("/api/match/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            homeTeam: selectedMatch.homeTeam,
            awayTeam: selectedMatch.awayTeam,
            league: selectedMatch.league,
            formHome: `Odds: ${selectedMatch.predictedOdds.home} (Home), win prob estimated: ${selectedMatch.homeWinProb}%`,
            formAway: `Odds: ${selectedMatch.predictedOdds.away} (Away), win prob estimated: ${selectedMatch.awayWinProb}%`,
            context: "Generate highly precise tactical evaluations. Emphasize why the proposed bet fits long-term return on investment (ROI) consistency."
          })
        });

        if (!response.ok) {
          const textError = await response.text();
          throw new Error(textError || "Failed to load footballing insight.");
        }

        const data = (await response.json()) as MatchAnalysis;
        setAnalysis(data);
      } catch (err: any) {
        console.error("AI fetch error:", err);
        setError(err.message || "Could not generate analysis.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [selectedMatch]);

  if (!selectedMatch) {
    return (
      <div id="ai-insight-idle" className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center text-zinc-500 shadow-xl flex flex-col items-center justify-center min-h-[400px]">
        <Brain className="w-12 h-12 text-zinc-700 mb-3" />
        <h3 className="text-white text-base font-bold font-mono">Select a Match to Analyze</h3>
        <p className="text-xs text-zinc-400 max-w-sm mt-1">
          Click the "Analyze" button on any fixtures line above to initiate tactical predictions and generate insights.
        </p>
      </div>
    );
  }

  return (
    <div id="ai-insight-panel-container" className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl relative overflow-hidden min-h-[400px]">
      
      {/* Absolute background accent */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header Info */}
      <div className="flex items-center gap-3 border-b border-zinc-800 pb-5 mb-6">
        <div id="badge-ai-engine" className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
          <Brain className="w-5 h-5 anim-pulse" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            AI Tactical Intelligence Engine{" "}
            <span className="text-[10px] bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-mono px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
              Gemini Direct
            </span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Analyzing: <span className="text-white font-semibold">{selectedMatch.homeTeam} vs {selectedMatch.awayTeam}</span> ({selectedMatch.league})
          </p>
        </div>
      </div>

      {loading && (
        <div id="ai-insight-loading" className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <Loader2 className="w-10 h-10 text-emerald-400 animate-spin" />
          <h4 className="text-white font-mono text-sm tracking-wide font-bold">Synthesizing Match Data...</h4>
          <p className="text-xs text-zinc-400 max-w-sm font-sans animate-pulse">
            {LOADING_PHRASES[loadingPhraseIndex]}
          </p>
        </div>
      )}

      {error && (
        <div id="ai-insight-error" className="py-12 px-6 rounded-2xl bg-rose-500/15 border border-rose-500/25 flex flex-col items-center text-center">
          <AlertCircle className="w-12 h-12 text-rose-500 mb-3" />
          <h4 className="text-rose-400 font-bold font-mono">Analysis Generation Interrupted</h4>
          <p className="text-xs text-rose-300/80 max-w-md mt-1 mb-4 leading-relaxed">
            {error}
          </p>
          <button
            onClick={() => {
              // Trigger reload
              const current = selectedMatch;
              selectedMatch = null;
              setTimeout(() => { selectedMatch = current; }, 50);
            }}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-mono font-semibold transition-all border border-zinc-700"
          >
            Retry Generation
          </button>
        </div>
      )}

      {!loading && !error && analysis && (
        <div id="ai-insight-output-payload" className="space-y-6">
          
          {/* Top Probability Gauge Banner */}
          <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-805 space-y-4">
            <span className="text-xs uppercase font-mono tracking-wider text-zinc-500 block text-center">
              Gemini Probability Distribution
            </span>
            
            <div id="probability-distribution-gauge" className="flex items-center w-full h-8 rounded-xl overflow-hidden font-mono text-xs text-white font-bold text-center">
              {analysis.probabilityHomeWin > 0 && (
                <div
                  id="gauge-segment-home"
                  style={{ width: `${analysis.probabilityHomeWin}%` }}
                  className="bg-emerald-500 flex items-center justify-center transition-all h-full"
                >
                  <span className="truncate px-1">Home Win {analysis.probabilityHomeWin}%</span>
                </div>
              )}
              {analysis.probabilityDraw > 0 && (
                <div
                  id="gauge-segment-draw"
                  style={{ width: `${analysis.probabilityDraw}%` }}
                  className="bg-zinc-700 flex items-center justify-center transition-all h-full"
                >
                  <span className="truncate px-1">Draw {analysis.probabilityDraw}%</span>
                </div>
              )}
              {analysis.probabilityAwayWin > 0 && (
                <div
                  id="gauge-segment-away"
                  style={{ width: `${analysis.probabilityAwayWin}%` }}
                  className="bg-blue-500 flex items-center justify-center transition-all h-full"
                >
                  <span className="truncate px-1">Away Win {analysis.probabilityAwayWin}%</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 text-center mt-2 pt-2 border-t border-zinc-900">
              <div id="xg-prob-home">
                <div className="text-[10px] uppercase font-mono text-zinc-500">Projected Home Goals</div>
                <div className="text-xl font-bold font-mono text-white mt-0.5">{analysis.expectedGoalsHome} xG</div>
              </div>
              <div id="xg-prob-away">
                <div className="text-[10px] uppercase font-mono text-zinc-500">Projected Away Goals</div>
                <div className="text-xl font-bold font-mono text-white mt-0.5">{analysis.expectedGoalsAway} xG</div>
              </div>
            </div>
          </div>

          {/* Suggested Value Block (Strategic Betting Edge) */}
          <div id="betting-suggested-value" className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl relative overflow-hidden">
            <div className="absolute top-2 right-2 flex items-center gap-1 bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 rounded text-[9px] font-mono font-bold text-emerald-400">
              CONFIDENCE {analysis.confidence}%
            </div>
            
            <h3 className="text-sm font-mono uppercase text-emerald-400 tracking-wider flex items-center gap-2 mb-2 font-bold">
              <Lightbulb className="w-4 h-4" /> Selected Long-Term Consistent Suggestion
            </h3>
            
            <div id="value-pick-name" className="text-lg font-bold text-white mb-2">{analysis.suggestedBet}</div>
            
            <div id="long-term-edge" className="text-xs text-zinc-300 leading-relaxed font-sans border-t border-emerald-550/10 pt-2.5 mt-2.5">
              <span className="font-mono text-emerald-400 font-semibold block uppercase text-[10px] mb-1">
                Value & Risk mitigation reasoning:
              </span>
              {analysis.longTermEdgeReasoning}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tactical Strategy */}
            <div id="ai-tactical-block" className="space-y-2">
              <h3 className="text-xs uppercase font-mono text-zinc-500 tracking-wider flex items-center gap-1.5 font-bold">
                <Compass className="w-4 h-4 text-emerald-400" /> System Space / Tactical Analysis
              </h3>
              <div className="p-4 rounded-2xl bg-zinc-950/55 border border-zinc-805 text-xs text-zinc-300 leading-relaxed font-sans whitespace-pre-wrap">
                {analysis.tacticalAnalysis}
              </div>
            </div>

            {/* Battleground Zone */}
            <div id="ai-battleground-block" className="space-y-2">
              <h3 className="text-xs uppercase font-mono text-zinc-500 tracking-wider flex items-center gap-1.5 font-bold">
                <Users className="w-4 h-4 text-blue-400" /> Crucial Zone Duel
              </h3>
              <div className="p-4 rounded-2xl bg-zinc-950/55 border border-zinc-805 text-xs text-zinc-300 leading-relaxed font-sans whitespace-pre-wrap">
                {analysis.keyPlayerBattle}
              </div>
            </div>
          </div>

          {/* Supporting Bullets */}
          <div id="supporting-rationals" className="border-t border-zinc-800 pt-5 mt-5">
            <h4 className="text-xs uppercase font-mono text-zinc-500 mb-3.5 tracking-wider font-bold">
              Supporting Value Markers
            </h4>
            <ul id="rationals-list" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {analysis.predictionRationals.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-zinc-300 leading-relaxed font-sans">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-zinc-500 justify-center pt-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI predictions are mathematical interpretations of historical efficiency ratios. Exercise disciplined bankroll limits.</span>
          </div>

        </div>
      )}

    </div>
  );
}
