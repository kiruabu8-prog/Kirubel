export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  date: string; // 'yesterday', 'today', 'tomorrow'
  time: string;
  predictedOdds: {
    home: number;
    draw: number;
    away: number;
  };
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  status: "scheduled" | "live" | "finished";
  result?: string; // e.g., '2-1'
  suggestedPick?: string;
  predictionOutcome?: "win" | "loss" | "pending";
}

export interface MatchAnalysis {
  tacticalAnalysis: string;
  keyPlayerBattle: string;
  probabilityHomeWin: number;
  probabilityDraw: number;
  probabilityAwayWin: number;
  expectedGoalsHome: number;
  expectedGoalsAway: number;
  suggestedBet: string;
  confidence: number;
  longTermEdgeReasoning: string;
  predictionRationals: string[];
}

export interface BankrollItem {
  id: string;
  date: string;
  match: string;
  selection: string;
  odds: number;
  stake: number; // in units
  outcome: "win" | "loss";
  profitUSD: number; // calculated
}
