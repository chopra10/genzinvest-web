"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function PortfolioVsBenchmarkChart({ data }) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="#24231c" strokeDasharray="3 3" />
          <XAxis dataKey="date" stroke="#a39b84" tickLine={false} axisLine={false} />
          <YAxis stroke="#a39b84" tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              background: "#12120f",
              border: "1px solid #24231c",
              color: "#e9e5d6",
            }}
          />
          <Legend />
          <Line type="monotone" dataKey="portfolio" name="Portfolio" stroke="#c9a84c" dot={false} />
          <Line type="monotone" dataKey="benchmark" name="Benchmark" stroke="#6f6b5f" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
