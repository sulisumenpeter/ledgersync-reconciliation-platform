"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "Aug 01", matched: 4000, exceptions: 240, partial: 120 },
  { date: "Aug 02", matched: 3000, exceptions: 139, partial: 221 },
  { date: "Aug 03", matched: 2000, exceptions: 980, partial: 229 },
  { date: "Aug 04", matched: 2780, exceptions: 390, partial: 200 },
  { date: "Aug 05", matched: 1890, exceptions: 480, partial: 218 },
  { date: "Aug 06", matched: 2390, exceptions: 380, partial: 250 },
  { date: "Aug 07", matched: 3490, exceptions: 430, partial: 210 },
];

export function ReconciliationTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <AreaChart
        data={data}
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorMatched" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorExceptions" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis
          dataKey="date"
          stroke="#64748b"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#64748b"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#fff",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
          }}
        />
        <Area
          type="monotone"
          dataKey="matched"
          name="Matched"
          stroke="#10b981"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorMatched)"
        />
        <Area
          type="monotone"
          dataKey="exceptions"
          name="Exceptions"
          stroke="#ef4444"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorExceptions)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
