import { Match, BankrollItem } from "./types";

export const LEAGUES = [
  "All Leagues",
  "English Premier League",
  "La Liga",
  "Serie A",
  "Bundesliga",
  "UEFA Champions League"
];

export const INITIAL_MATCHES: Match[] = [
  // Yesterday
  {
    id: "y1",
    homeTeam: "Arsenal",
    awayTeam: "Chelsea",
    league: "English Premier League",
    date: "yesterday",
    time: "FT",
    predictedOdds: { home: 1.75, draw: 3.60, away: 4.80 },
    homeWinProb: 55,
    drawProb: 26,
    awayWinProb: 19,
    status: "finished",
    result: "3-1",
    suggestedPick: "Arsenal -0.5 AH @ 1.75",
    predictionOutcome: "win"
  },
  {
    id: "y2",
    homeTeam: "Real Madrid",
    awayTeam: "Atletico Madrid",
    league: "La Liga",
    date: "yesterday",
    time: "FT",
    predictedOdds: { home: 1.90, draw: 3.40, away: 4.00 },
    homeWinProb: 50,
    drawProb: 28,
    awayWinProb: 22,
    status: "finished",
    result: "1-1",
    suggestedPick: "Under 2.5 Goals @ 1.90",
    predictionOutcome: "loss"
  },
  {
    id: "y3",
    homeTeam: "AC Milan",
    awayTeam: "Inter Milan",
    league: "Serie A",
    date: "yesterday",
    time: "FT",
    predictedOdds: { home: 3.20, draw: 3.25, away: 2.30 },
    homeWinProb: 29,
    drawProb: 30,
    awayWinProb: 41,
    status: "finished",
    result: "0-2",
    suggestedPick: "Inter Milan Draw no Bet @ 1.68",
    predictionOutcome: "win"
  },

  // Today
  {
    id: "t1",
    homeTeam: "Manchester City",
    awayTeam: "Liverpool",
    league: "English Premier League",
    date: "today",
    time: "17:30",
    predictedOdds: { home: 2.10, draw: 3.60, away: 3.30 },
    homeWinProb: 45,
    drawProb: 26,
    awayWinProb: 29,
    status: "scheduled",
    suggestedPick: "Both Teams To Score @ 1.62"
  },
  {
    id: "t2",
    homeTeam: "Bayern Munich",
    awayTeam: "Borussia Dortmund",
    league: "Bundesliga",
    date: "today",
    time: "19:45",
    predictedOdds: { home: 1.55, draw: 4.50, away: 5.50 },
    homeWinProb: 61,
    drawProb: 21,
    awayWinProb: 18,
    status: "scheduled"
  },
  {
    id: "t3",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    league: "La Liga",
    date: "today",
    time: "21:00",
    predictedOdds: { home: 2.25, draw: 3.50, away: 3.10 },
    homeWinProb: 42,
    drawProb: 27,
    awayWinProb: 31,
    status: "scheduled"
  },
  {
    id: "t4",
    homeTeam: "Juventus",
    awayTeam: "Napoli",
    league: "Serie A",
    date: "today",
    time: "18:00",
    predictedOdds: { home: 2.40, draw: 3.10, away: 3.20 },
    homeWinProb: 39,
    drawProb: 31,
    awayWinProb: 30,
    status: "scheduled"
  },

  // Tomorrow
  {
    id: "tm1",
    homeTeam: "Paris Saint-Germain",
    awayTeam: "Monaco",
    league: "Ligue 1",
    date: "tomorrow",
    time: "20:00",
    predictedOdds: { home: 1.60, draw: 4.20, away: 5.00 },
    homeWinProb: 59,
    drawProb: 22,
    awayWinProb: 19,
    status: "scheduled"
  },
  {
    id: "tm2",
    homeTeam: "Aston Villa",
    awayTeam: "Manchester United",
    league: "English Premier League",
    date: "tomorrow",
    time: "15:00",
    predictedOdds: { home: 2.30, draw: 3.40, away: 3.00 },
    homeWinProb: 41,
    drawProb: 28,
    awayWinProb: 31,
    status: "scheduled"
  }
];

export const INITIAL_BANKROLL_LOG: BankrollItem[] = [
  {
    id: "h1",
    date: "2026-05-15",
    match: "Chelsea vs Crystal Palace",
    selection: "Chelsea Over 1.5 Team Goals",
    odds: 1.82,
    stake: 2,
    outcome: "win",
    profitUSD: 164 // 2 * 100 * (1.82 - 1)
  },
  {
    id: "h2",
    date: "2026-05-16",
    match: "Bayer Leverkusen vs Red Bull Leipzig",
    selection: "Bayer Leverkusen Win",
    odds: 1.95,
    stake: 1.5,
    outcome: "win",
    profitUSD: 142.5
  },
  {
    id: "h3",
    date: "2026-05-18",
    match: "AS Roma vs Lazio",
    selection: "Under 2.25 Goals",
    odds: 1.88,
    stake: 1.0,
    outcome: "win",
    profitUSD: 88
  },
  {
    id: "h4",
    date: "2026-05-20",
    match: "Tottenham vs Everton",
    selection: "Everton +1.0 Asian Handicap",
    odds: 2.10,
    stake: 2,
    outcome: "loss",
    profitUSD: -200
  },
  {
    id: "h5",
    date: "2026-05-22",
    match: "PSG vs Lyon",
    selection: "Both Teams To Score - Yes",
    odds: 1.65,
    stake: 3,
    outcome: "win",
    profitUSD: 195
  },
  {
    id: "h6",
    date: "2026-05-25",
    match: "Lille vs Nice",
    selection: "Draw Match",
    odds: 3.30,
    stake: 1.0,
    outcome: "loss",
    profitUSD: -100
  },
  {
    id: "h7",
    date: "2026-05-27",
    match: "Manchester United vs Newcastle",
    selection: "Newcastle +0.5 AH",
    odds: 1.85,
    stake: 2.5,
    outcome: "win",
    profitUSD: 212.5
  },
  {
    id: "h8",
    date: "2026-05-29",
    match: "Aston Villa vs Wolves",
    selection: "Aston Villa win",
    odds: 1.72,
    stake: 3.0,
    outcome: "win",
    profitUSD: 216
  },
  {
    id: "h9",
    date: "2026-06-01",
    match: "Borussia Dortmund vs Stuttgart",
    selection: "Over 3.0 Goals",
    odds: 1.98,
    stake: 2.0,
    outcome: "win",
    profitUSD: 196
  },
  {
    id: "h10",
    date: "2026-06-03",
    match: "Girona vs Valencia",
    selection: "Girona -0.75 AH",
    odds: 1.80,
    stake: 1.5,
    outcome: "win",
    profitUSD: 120
  }
];
