"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function MonthlyPnLBarChart({ data }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="#24231c" strokeDasharray="3 3" />
          <XAxis dataKey="month" stroke="#a39b84" tickLine={false} axisLine={false} />
          <YAxis stroke="#a39b84" tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              background: "#12120f",
              border: "1px solid #24231c",
              color: "#e9e5d6",
            }}
          />
          <Bar dataKey="pnl" fill="#c9a84c" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
