import React, { useState, useEffect } from "react";
import { runPoissonSimulation, SimulationResult } from "../simulatorUtil";
import { Sliders, RefreshCw, BarChart2, Info, Zap } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const PRESETS = [
  {
    name: "Elite Derby (Man City vs Liverpool)",
    homeAttack: 8.5, homeDefense: 7.5, awayAttack: 8.0, awayDefense: 7.0,
    formHome: 1.15, formAway: 1.10, pitchFactor: 0.15
  },
  {
    name: "Mismatch (Top Tier vs Relegation)",
    homeAttack: 9.0, homeDefense: 8.5, awayAttack: 3.5, awayDefense: 4.5,
    formHome: 1.20, formAway: 0.85, pitchFactor: 0.20
  },
  {
    name: "Tactical Lock (Low-Block Defensive Duel)",
    homeAttack: 4.5, homeDefense: 8.0, awayAttack: 4.0, awayDefense: 8.5,
    formHome: 1.00, formAway: 1.00, pitchFactor: 0.05
  },
  {
    name: "High-Flying Shooters (Goals Galore)",
    homeAttack: 8.5, homeDefense: 4.0, awayAttack: 9.0, awayDefense: 4.5,
    formHome: 1.10, formAway: 1.15, pitchFactor: 0.10
  }
];

export function PoissonSimulator() {
  const [homeAttack, setHomeAttack] = useState<number>(7.5);
  const [homeDefense, setHomeDefense] = useState<number>(7.0);
  const [awayAttack, setAwayAttack] = useState<number>(7.0);
  const [awayDefense, setAwayDefense] = useState<number>(6.5);
  
  const [formHome, setFormHome] = useState<number>(1.10);
  const [formAway, setFormAway] = useState<number>(1.05);
  const [pitchFactor, setPitchFactor] = useState<number>(0.15);

  const [simResult, setSimResult] = useState<SimulationResult | null>(null);

  // Recalculate simulation results on state changes
  useEffect(() => {
    const results = runPoissonSimulation(
      homeAttack,
      homeDefense,
      awayAttack,
      awayDefense,
      formHome,
      formAway,
      pitchFactor
    );
    setSimResult(results);
  }, [homeAttack, homeDefense, awayAttack, awayDefense, formHome, formAway, pitchFactor]);

  const handleApplyPreset = (preset: typeof PRESETS[0]) => {
    setHomeAttack(preset.homeAttack);
    setHomeDefense(preset.homeDefense);
    setAwayAttack(preset.awayAttack);
    setAwayDefense(preset.awayDefense);
    setFormHome(preset.formHome);
    setFormAway(preset.formAway);
    setPitchFactor(preset.pitchFactor);
  };

  const handleReset = () => {
    setHomeAttack(7.5);
    setHomeDefense(7.0);
    setAwayAttack(7.0);
    setAwayDefense(6.5);
    setFormHome(1.0);
    setFormAway(1.0);
    setPitchFactor(0.15);
  };

  return (
    <div id="model-simulator-panel" className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-zinc-800 pb-5">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-emerald-400" /> Poisson Distribution Simulator
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Simulate and weigh match variables to derive pure mathematical probability models.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            id="btn-sc-reset"
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white text-xs font-mono transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Default Value
          </button>
        </div>
      </div>

      {/* Preset Selectors */}
      <div className="mb-6">
        <label className="text-xs font-mono uppercase text-zinc-500 mb-2.5 block">Quick Scenario Presets</label>
        <div id="preset-list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              id={`preset-btn-${idx}`}
              onClick={() => handleApplyPreset(p)}
              className="px-3 py-2 rounded-xl bg-zinc-850 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/30 text-zinc-300 hover:text-white text-left text-xs transition-all flex items-center justify-between group"
            >
              <span className="truncate pr-2">{p.name}</span>
              <Zap className="w-3 h-3 text-zinc-600 group-hover:text-emerald-400 shrink-0 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Sliders */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-950/40 p-4 border border-zinc-800/40 rounded-2xl space-y-5">
            <h3 className="text-sm font-semibold text-emerald-400 font-mono flex items-center gap-1.5">
              Host Team Modeling
            </h3>
            
            {/* Home Attack */}
            <div id="home-attack-group">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-zinc-400">Offensive Power (Home)</span>
                <span className="font-mono text-white font-bold">{homeAttack.toFixed(1)}</span>
              </div>
              <input
                id="slider-home-attack"
                type="range"
                min="1.0"
                max="10.0"
                step="0.5"
                value={homeAttack}
                onChange={(e) => setHomeAttack(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

            {/* Home Defense */}
            <div id="home-defense-group">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-zinc-400">Defensive Resistance (Home)</span>
                <span className="font-mono text-white font-bold">{homeDefense.toFixed(1)}</span>
              </div>
              <input
                id="slider-home-defense"
                type="range"
                min="1.0"
                max="10.0"
                step="0.5"
                value={homeDefense}
                onChange={(e) => setHomeDefense(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

            {/* Home Form */}
            <div id="home-form-group">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-zinc-400">State of-Form Factor</span>
                <span className="font-mono text-white font-bold">{(formHome * 100).toFixed(0)}%</span>
              </div>
              <input
                id="slider-home-form"
                type="range"
                min="0.80"
                max="1.30"
                step="0.05"
                value={formHome}
                onChange={(e) => setFormHome(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>
          </div>

          <div className="bg-zinc-950/40 p-4 border border-zinc-800/40 rounded-2xl space-y-5">
            <h3 className="text-sm font-semibold text-blue-400 font-mono flex items-center gap-1.5">
              Visitor Team Modeling
            </h3>

            {/* Away Attack */}
            <div id="away-attack-group">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-zinc-400">Offensive Power (Away)</span>
                <span className="font-mono text-white font-bold">{awayAttack.toFixed(1)}</span>
              </div>
              <input
                id="slider-away-attack"
                type="range"
                min="1.0"
                max="10.0"
                step="0.5"
                value={awayAttack}
                onChange={(e) => setAwayAttack(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-400"
              />
            </div>

            {/* Away Defense */}
            <div id="away-defense-group">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-zinc-400">Defensive Resistance (Away)</span>
                <span className="font-mono text-white font-bold">{awayDefense.toFixed(1)}</span>
              </div>
              <input
                id="slider-away-defense"
                type="range"
                min="1.0"
                max="10.0"
                step="0.5"
                value={awayDefense}
                onChange={(e) => setAwayDefense(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-400"
              />
            </div>

            {/* Away Form */}
            <div id="away-form-group">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-zinc-400">State of-Form Factor</span>
                <span className="font-mono text-white font-bold">{(formAway * 100).toFixed(0)}%</span>
              </div>
              <input
                id="slider-away-form"
                type="range"
                min="0.80"
                max="1.30"
                step="0.05"
                value={formAway}
                onChange={(e) => setFormAway(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-400"
              />
            </div>
          </div>

          <div className="bg-zinc-950/20 p-4 border border-zinc-800/20 rounded-2xl">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-zinc-400">Pitch & Support Premium (Home Boost)</span>
              <span className="font-mono text-white font-bold">+{pitchFactor.toFixed(2)} Goals</span>
            </div>
            <input
              id="slider-pitch-factor"
              type="range"
              min="0.0"
              max="0.40"
              step="0.05"
              value={pitchFactor}
              onChange={(e) => setPitchFactor(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
            />
          </div>
        </div>

        {/* Right Side: Simulation outputs */}
        <div className="lg:col-span-7 space-y-6">
          {simResult && (
            <>
              {/* xG Output */}
              <div id="xg-output" className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-950 p-4 rounded-2xl border border-emerald-500/10 text-center">
                  <span className="text-xs font-mono text-emerald-500 uppercase">Home Proj. Goals (H xG)</span>
                  <div className="text-4xl font-bold mt-1 text-white font-mono">{simResult.homeXG}</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5">Average expected goals</div>
                </div>
                <div className="bg-zinc-950 p-4 rounded-2xl border border-blue-500/10 text-center">
                  <span className="text-xs font-mono text-blue-400 uppercase">Away Proj. Goals (A xG)</span>
                  <div className="text-4xl font-bold mt-1 text-white font-mono">{simResult.awayXG}</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5">Average expected goals</div>
                </div>
              </div>

              {/* Match Winner Probability Bars */}
              <div className="bg-zinc-950/60 p-5 border border-zinc-800 rounded-2xl space-y-4">
                <span className="text-xs uppercase font-mono tracking-wider text-zinc-500 block">
                  Simulated Outcomes / Win-Draw-Loss
                </span>
                
                <div id="sim-outcome-probabilities" className="space-y-3">
                  {/* Home Win */}
                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span className="font-medium">Home Win Probability</span>
                      <span className="text-white font-mono font-bold">{simResult.homeWinProbability}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${simResult.homeWinProbability}%` }}
                      />
                    </div>
                  </div>

                  {/* Draw */}
                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span className="font-medium">Draw Probability</span>
                      <span className="text-white font-mono font-bold">{simResult.drawProbability}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-zinc-500 transition-all duration-300"
                        style={{ width: `${simResult.drawProbability}%` }}
                      />
                    </div>
                  </div>

                  {/* Away Win */}
                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span className="font-medium">Away Win Probability</span>
                      <span className="text-white font-mono font-bold">{simResult.awayWinProbability}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 transition-all duration-300"
                        style={{ width: `${simResult.awayWinProbability}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Markets (O/U 2.5, BTTS) */}
              <div id="secondary-markets" className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-950/60 p-4 border border-zinc-800 rounded-2xl flex flex-col justify-center">
                  <span className="text-xs font-mono text-zinc-500 block">Over 2.5 Goals Rate</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-mono font-bold text-white">{simResult.over25Probability}%</span>
                    <span className="text-xs text-zinc-400">/ Under: {simResult.under25Probability}%</span>
                  </div>
                </div>
                
                <div className="bg-zinc-950/60 p-4 border border-zinc-800 rounded-2xl flex flex-col justify-center">
                  <span className="text-xs font-mono text-zinc-500 block">Both Teams to Score (BTTS)</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-mono font-bold text-white">{simResult.bttsProbability}%</span>
                    <span className="text-xs text-emerald-500">Value line</span>
                  </div>
                </div>
              </div>

              {/* Top Scorelines Frequencies Chart */}
              <div className="bg-zinc-950/60 p-5 border border-zinc-800 rounded-2xl">
                <span className="text-xs uppercase font-mono tracking-wider text-zinc-500 mb-3.5 block">
                  Most Likely Matrix Scorelines (Poisson Frequency)
                </span>
                
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={simResult.topScorelines} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <XAxis dataKey="score" stroke="#71717a" fontSize={11} tickLine={false} />
                      <YAxis stroke="#71717a" fontSize={11} tickFormatter={(val) => `${val}%`} tickLine={false} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "12px" }}
                        formatter={(value: any) => [`${value}%`, "Probability"]}
                        labelStyle={{ color: "#a1a1aa", fontFamily: "monospace" }}
                      />
                      <Bar dataKey="probability" radius={[4, 4, 0, 0]}>
                        {simResult.topScorelines.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={index === 0 ? "#10b981" : index < 3 ? "#34d399" : "#6366f1"}
                            opacity={0.85 - index * 0.1}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex items-center gap-1.5 mt-2 text-[10px] text-zinc-500">
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>These scoring frequencies are simulated under complete statistical independence.</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
