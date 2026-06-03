"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function EquityLineChart({ data, xKey = "date", yKey = "value" }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="#24231c" strokeDasharray="3 3" />
          <XAxis dataKey={xKey} stroke="#a39b84" tickLine={false} axisLine={false} />
          <YAxis stroke="#a39b84" tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              background: "#12120f",
              border: "1px solid #24231c",
              color: "#e9e5d6",
            }}
          />
          <Line
            type="monotone"
            dataKey={yKey}
            stroke="#c9a84c"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
