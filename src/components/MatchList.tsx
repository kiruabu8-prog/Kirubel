import React, { useState } from "react";
import { Match } from "../types";
import { LEAGUES } from "../data";
import { Calendar, CalendarClock, CheckCircle, Crosshair, Plus, Sparkles, HelpCircle } from "lucide-react";

interface MatchListProps {
  matches: Match[];
  onSelectMatch: (match: Match) => void;
  selectedMatchId?: string;
  onAddCustomMatch: (home: string, away: string, league: string) => void;
}

export function MatchList({ matches, onSelectMatch, selectedMatchId, onAddCustomMatch }: MatchListProps) {
  const [activeTab, setActiveTab] = useState<"yesterday" | "today" | "tomorrow">("today");
  const [selectedLeague, setSelectedLeague] = useState<string>("All Leagues");

  // Custom Match form states
  const [showAddForm, setShowAddForm] = useState(false);
  const [customHome, setCustomHome] = useState("");
  const [customAway, setCustomAway] = useState("");
  const [customLeague, setCustomLeague] = useState("English Premier League");

  const filteredMatches = matches.filter((m) => {
    const dateMatch = m.date === activeTab;
    const leagueMatch = selectedLeague === "All Leagues" || m.league === selectedLeague;
    return dateMatch && leagueMatch;
  });

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customHome.trim() || !customAway.trim()) return;
    onAddCustomMatch(customHome.trim(), customAway.trim(), customLeague);
    setCustomHome("");
    setCustomAway("");
    setShowAddForm(false);
  };

  return (
    <div id="match-fixtures-panel" className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5 mb-5">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-emerald-400" /> Daily Fixtures Feed
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Explore daily matches and verify our predictions' historical consistency.
          </p>
        </div>

        <button
          id="btn-toggle-custom-form"
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-3 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs font-semibold select-none transition-all ml-auto sm:ml-0"
        >
          <Plus className="w-4 h-4" /> Custom Fixture
        </button>
      </div>

      {/* Slide-out / Collapsible Custom Match form */}
      {showAddForm && (
        <form
          id="custom-match-form"
          onSubmit={handleSubmitCustom}
          className="bg-zinc-950 p-4 rounded-2xl border border-zinc-805 mb-6 space-y-4"
        >
          <h4 className="text-xs font-mono uppercase text-zinc-400 font-semibold tracking-wider">
            Create Custom Target Match up
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[10px] uppercase font-mono text-zinc-500 mb-1 block">Home Team name</label>
              <input
                id="input-custom-home"
                type="text"
                placeholder="e.g., Chelsea"
                value={customHome}
                onChange={(e) => setCustomHome(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-white placeholder-zinc-500 font-medium focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-mono text-zinc-500 mb-1 block">Away Team name</label>
              <input
                id="input-custom-away"
                type="text"
                placeholder="e.g., Arsenal"
                value={customAway}
                onChange={(e) => setCustomAway(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-white placeholder-zinc-500 font-medium focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-mono text-zinc-500 mb-1 block">League / Cup</label>
              <select
                id="select-custom-league"
                value={customLeague}
                onChange={(e) => setCustomLeague(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-white font-medium focus:outline-none focus:border-emerald-500 transition-colors"
              >
                {LEAGUES.slice(1).map((league) => (
                  <option key={league} value={league}>
                    {league}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 text-xs font-mono font-bold">
            <button
              id="form-btn-cancel"
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-1.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              id="form-btn-submit"
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black flex items-center gap-1"
            >
              Add Match
            </button>
          </div>
        </form>
      )}

      {/* Date Selectors & Slide Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 border-b border-zinc-850 pb-4">
        {/* Date Tabs */}
        <div id="date-selector-tabs" className="bg-zinc-950 p-1 rounded-xl border border-zinc-800 flex gap-1">
          {(["yesterday", "today", "tomorrow"] as const).map((tab) => (
            <button
              key={tab}
              id={`tab-btn-${tab}`}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono font-medium capitalize select-none transition-all ${
                activeTab === tab
                  ? "bg-zinc-800 text-white font-bold"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {tab === "today" ? "Today" : tab === "yesterday" ? "Yesterday" : "Tomorrow"}
            </button>
          ))}
        </div>

        {/* League Selector */}
        <div id="league-dropdown-filter" className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase text-zinc-500">League:</span>
          <select
            id="league-filter"
            value={selectedLeague}
            onChange={(e) => setSelectedLeague(e.target.value)}
            className="bg-zinc-950 text-zinc-300 border border-zinc-800 hover:border-zinc-700 text-xs px-3 py-1.5 rounded-xl font-medium focus:outline-none font-sans"
          >
            {LEAGUES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Matches List Grid */}
      <div id="matches-grid-container" className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
        {filteredMatches.length === 0 ? (
          <div id="empty-fixtures-notice" className="text-center py-12 bg-zinc-950/40 rounded-2xl border border-dashed border-zinc-800">
            <Calendar className="w-10 h-10 text-zinc-600 mx-auto mb-2" />
            <h4 className="text-zinc-400 font-medium text-sm">No fixtures scheduled</h4>
            <p className="text-xs text-zinc-500 mt-1">Try changing the day tab or the league filter.</p>
          </div>
        ) : (
          filteredMatches.map((m) => {
            const isSelected = selectedMatchId === m.id;
            return (
              <div
                key={m.id}
                id={`match-fixture-row-${m.id}`}
                className={`p-4 rounded-2xl bg-zinc-950/60 border hover:bg-zinc-950 hover:border-zinc-700 transition-all ${
                  isSelected ? "border-emerald-500 bg-zinc-950 ring-1 ring-emerald-500/20" : "border-zinc-800/80"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Left Column: League & Time Info */}
                  <div className="space-y-1 sm:w-1/4">
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-850 text-zinc-400 block w-max">
                      {m.league}
                    </span>
                    <span className="text-xs font-mono text-zinc-500 flex items-center gap-1">
                      <HelpCircle className="w-3 h-3 text-emerald-400/80" /> Time: {m.time}
                    </span>
                  </div>

                  {/* Center Column: Teams & Scores */}
                  <div className="flex-1 flex items-center justify-between sm:justify-center px-4 gap-4">
                    <div className="text-right sm:w-5/12">
                      <span className="text-sm font-semibold text-white block truncate">{m.homeTeam}</span>
                    </div>
                    
                    {/* Score or Divider */}
                    <div className="px-3 py-1 rounded bg-zinc-900 border border-zinc-800 font-mono text-center shrink-0 min-w-[70px]">
                      {m.status === "finished" ? (
                        <span className="text-sm font-extrabold text-emerald-400">{m.result}</span>
                      ) : (
                        <span className="text-xs text-zinc-400 uppercase tracking-widest font-bold">vs</span>
                      )}
                    </div>

                    <div className="text-left sm:w-5/12">
                      <span className="text-sm font-semibold text-white block truncate">{m.awayTeam}</span>
                    </div>
                  </div>

                  {/* Right Column: Suggested and Analytics CTA */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 sm:w-1/3 pt-3 sm:pt-0 border-t sm:border-0 border-zinc-850">
                    <div className="space-y-0.5">
                      {m.suggestedPick && (
                        <div className="text-[11px] font-mono">
                          <span className="text-zinc-500 block leading-none">Vetted Tip:</span>
                          <span className="text-zinc-300 font-medium">{m.suggestedPick}</span>
                        </div>
                      )}
                      
                      {/* Prediction Result Badges */}
                      {m.predictionOutcome && (
                        <div className="flex items-center gap-1.5">
                          {m.predictionOutcome === "win" ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono font-bold text-emerald-400 tracking-wider uppercase select-none">
                              <CheckCircle className="w-2.5 h-2.5" /> Prediction Matched
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 text-[10px] font-mono font-bold text-rose-400 tracking-wider uppercase select-none">
                              No Edge Found
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <button
                      id={`btn-analyze-${m.id}`}
                      onClick={() => onSelectMatch(m)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold font-sans flex items-center gap-1.5 select-none transition-all ${
                        isSelected
                          ? "bg-emerald-500 text-black hover:bg-emerald-400 shadow-lg shadow-emerald-500/10 scale-[1.02]"
                          : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" /> {isSelected ? "Selected" : "Analyze"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
