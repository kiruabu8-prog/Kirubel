import React from "react";
import { TrendingUp, Award, Layers, Percent } from "lucide-react";
import { BankrollItem } from "../types";

interface DashboardStatsProps {
  bankrollLog: BankrollItem[];
}

export function DashboardStats({ bankrollLog }: DashboardStatsProps) {
  const settledBets = bankrollLog.length;
  const wins = bankrollLog.filter(item => item.outcome === "win").length;
  const winRate = settledBets > 0 ? ((wins / settledBets) * 100).toFixed(1) : "0.0";

  // Calculate Net Profit
  // Initial Bankroll could be $10,000. Each Unit = $100.
  const netProfitUSD = bankrollLog.reduce((acc, item) => acc + item.profitUSD, 0);
  const totalStakedUnits = bankrollLog.reduce((acc, item) => acc + item.stake, 0);
  
  // Yield is Net Profit (in units) / Total Units Staked. Each unit = $100 profit or loss.
  // Net profit in units = netProfitUSD / 100
  const netProfitUnits = netProfitUSD / 100;
  const bettingYield = totalStakedUnits > 0 ? ((netProfitUnits / totalStakedUnits) * 100).toFixed(1) : "0.0";

  const metrics = [
    {
      title: "Bankroll Net Yield",
      id: "stat-yield",
      value: `${parseFloat(bettingYield) >= 0 ? "+" : ""}${bettingYield}%`,
      subtext: "Return on total capital staked",
      icon: TrendingUp,
      colorClass: parseFloat(bettingYield) >= 0 ? "text-emerald-500" : "text-rose-500",
      bgClass: "bg-emerald-500/10 border-emerald-500/20"
    },
    {
      title: "Tactical Win Rate",
      id: "stat-winrate",
      value: `${winRate}%`,
      subtext: `${wins} of ${settledBets} suggestions correct`,
      icon: Percent,
      colorClass: "text-blue-500",
      bgClass: "bg-blue-500/10 border-blue-500/20"
    },
    {
      title: "Consistent Net Profit",
      id: "stat-profit",
      value: `${netProfitUSD >= 0 ? "+$" : "-$"}${Math.abs(netProfitUSD).toLocaleString()}`,
      subtext: `${netProfitUnits.toFixed(1)} absolute Units gained`,
      icon: Award,
      colorClass: netProfitUSD >= 0 ? "text-emerald-400" : "text-rose-400",
      bgClass: "bg-zinc-800/50 border-zinc-700/50"
    },
    {
      title: "Settled Portfolios",
      id: "stat-settled",
      value: settledBets.toString(),
      subtext: "Rigorous historical selections",
      icon: Layers,
      colorClass: "text-zinc-400",
      bgClass: "bg-zinc-800/10 border-zinc-800/50"
    }
  ];

  return (
    <div id="dashboard-statistics" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((card) => (
        <div
          id={card.id}
          key={card.title}
          className={`p-5 rounded-2xl border ${card.bgClass} flex items-start justify-between shadow-xs transition-all hover:scale-[1.01]`}
        >
          <div>
            <span className="text-xs uppercase tracking-wider text-zinc-500 font-medium font-mono">
              {card.title}
            </span>
            <div id={`${card.id}-value`} className={`text-3xl font-bold mt-2 font-mono ${card.colorClass}`}>
              {card.value}
            </div>
            <p className="text-xs text-zinc-400 mt-1">{card.subtext}</p>
          </div>
          <div className={`p-3 rounded-xl bg-zinc-900 border border-zinc-700/30 ${card.colorClass}`}>
            <card.icon className="w-5 h-5" />
          </div>
        </div>
      ))}
    </div>
  );
}
