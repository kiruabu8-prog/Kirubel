import React, { useMemo } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { BankrollItem } from "../types";

interface ConsistencyChartProps {
  bankrollLog: BankrollItem[];
}

export function ConsistencyChart({ bankrollLog }: ConsistencyChartProps) {
  const chartData = useMemo(() => {
    let currentBankroll = 10000; // Starting with $10,000
    
    // Sort log by date ascending to build chronological trend
    const chronLog = [...bankrollLog].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const initialPoint = {
      date: "Initial Base",
      displayDate: "Start",
      netProfit: 0,
      bankroll: 10000
    };

    const points = chronLog.map((item, idx) => {
      currentBankroll += item.profitUSD;
      const profitFromInitial = currentBankroll - 10000;
      
      return {
        date: item.date,
        displayDate: new Date(item.date).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric"
        }),
        netProfit: profitFromInitial,
        bankroll: currentBankroll,
        match: item.match,
        selection: item.selection,
        odds: item.odds
      };
    });

    return [initialPoint, ...points];
  }, [bankrollLog]);

  const latestBankroll = chartData[chartData.length - 1]?.bankroll || 10000;
  const netEarnings = latestBankroll - 10000;

  return (
    <div id="capital-growth-chart-wrap" className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 className="text-lg font-bold text-white font-mono">Simulated Portfolio Bankroll Growth</h3>
          <p className="text-xs text-zinc-400 mt-0.5">Chronological performance cumulative projection from a $10,000 base.</p>
        </div>
        
        <div className="text-right">
          <div className="text-xs text-zinc-400 font-mono uppercase">Current Portfolio size</div>
          <div className="text-2xl font-bold font-mono text-emerald-400">
            ${latestBankroll.toLocaleString()}
          </div>
          <p className="text-[10px] text-zinc-500">
            Net: {netEarnings >= 0 ? "+" : ""}${netEarnings.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="displayDate"
              stroke="#71717a"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke="#71717a"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
              domain={["auto", "auto"]}
              dx={-5}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#18181b",
                borderColor: "#3f3f46",
                borderRadius: "16px",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.3)"
              }}
              labelStyle={{ fontFamily: "monospace", color: "#a1a1aa", fontSize: "11px" }}
              itemStyle={{ color: "#34d399", fontFamily: "monospace", fontSize: "12px" }}
              formatter={(value: any, name: any, props: any) => {
                if (props.payload.match) {
                  return [
                    <div>
                      <div className="font-bold text-white">${props.payload.bankroll.toLocaleString()}</div>
                      <div className="text-[10px] text-zinc-400 mt-1">Bet: {props.payload.match}</div>
                      <div className="text-[10px] text-emerald-400">{props.payload.selection} @ {props.payload.odds}</div>
                    </div>,
                    "Details"
                  ];
                }
                return [`$${value.toLocaleString()}`, "Capital"];
              }}
            />
            <Area
              type="monotone"
              dataKey="bankroll"
              stroke="#10b981"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorProfit)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 mt-4 border-t border-zinc-800/60 pt-3">
        <span>Unit Multiplier: 1 Unit = $100</span>
        <span>Standard Kelly Criterion Variance applied</span>
      </div>
    </div>
  );
}
