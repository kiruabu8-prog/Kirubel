// Poisson distribution simulator for football match outcomes
// Based on team offensive/defensive values, form modifiers, and home-field factors.

function factorial(n: number): number {
  if (n <= 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function poissonProbability(lambda: number, k: number): number {
  return (Math.exp(-lambda) * Math.pow(lambda, k)) / factorial(k);
}

export interface SimulationResult {
  homeXG: number;
  awayXG: number;
  homeWinProbability: number;
  drawProbability: number;
  awayWinProbability: number;
  over25Probability: number;
  under25Probability: number;
  bttsProbability: number;
  topScorelines: { score: string; probability: number }[];
}

export function runPoissonSimulation(
  homeAttack: number,
  homeDefense: number,
  awayAttack: number,
  awayDefense: number,
  formHome: number, // 0.8 to 1.3
  formAway: number, // 0.8 to 1.3
  pitchFactor: number // 0 to 0.4
): SimulationResult {
  // Base average league goals is around 1.3 - 1.5 per team.
  // Attack (e.g. 5 is avg, 10 is elite). Defense (e.g. 5 is avg, 10 is elite/hard to break).
  // Home scoring potential relates to Home Attack relative to Away Defense
  const baseHomeRate = (homeAttack / Math.max(1, awayDefense)) * 1.3;
  const homeXG = Math.max(0.1, Math.min(5.0, baseHomeRate * formHome + pitchFactor));

  const baseAwayRate = (awayAttack / Math.max(1, homeDefense)) * 1.1;
  const awayXG = Math.max(0.1, Math.min(5.0, baseAwayRate * formAway));

  let homeProbSum = 0;
  let drawProbSum = 0;
  let awayProbSum = 0;
  let under25Sum = 0;
  let bttsSum = 0;

  const scoreGrid: { score: string; prob: number }[] = [];

  // Simulate up to 8 goals per team
  const limit = 8;
  for (let h = 0; h <= limit; h++) {
    const pHome = poissonProbability(homeXG, h);
    for (let a = 0; a <= limit; a++) {
      const pAway = poissonProbability(awayXG, a);
      const jointProb = pHome * pAway;

      if (h > a) homeProbSum += jointProb;
      else if (h === a) drawProbSum += jointProb;
      else awayProbSum += jointProb;

      if (h + a < 2.5) under25Sum += jointProb;
      if (h > 0 && a > 0) bttsSum += jointProb;

      // Keep scorelines for frequency chart
      if (h <= 5 && a <= 5) {
        scoreGrid.push({
          score: `${h}-${a}`,
          prob: jointProb * 100,
        });
      }
    }
  }

  // Normalize H2H to sum to 100% just in case of float limitations
  const totalMargin = homeProbSum + drawProbSum + awayProbSum;
  const homeWinProbability = Math.round((homeProbSum / totalMargin) * 100);
  const drawProbability = Math.round((drawProbSum / totalMargin) * 100);
  const awayWinProbability = 100 - homeWinProbability - drawProbability;

  const under25Probability = Math.round(under25Sum * 100);
  const over25Probability = 100 - under25Probability;
  const bttsProbability = Math.round(bttsSum * 100);

  // Sort and pick top 6 scorelines
  const topScorelines = scoreGrid
    .sort((x, y) => y.prob - x.prob)
    .slice(0, 6)
    .map(item => ({
      score: item.score,
      probability: parseFloat(item.prob.toFixed(1)),
    }));

  return {
    homeXG: parseFloat(homeXG.toFixed(2)),
    awayXG: parseFloat(awayXG.toFixed(2)),
    homeWinProbability,
    drawProbability,
    awayWinProbability,
    over25Probability,
    under25Probability,
    bttsProbability,
    topScorelines,
  };
}
