import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

export default function AreaChartCard({ data, title }) {
  return (
    <div className="glass p-4">
      <h3 className="text-purple-100 mb-2">{title}</h3>
      <div style={{ width: "100%", height: 260 }}>
        <ResponsiveContainer>
          <AreaChart data={data}>
            <XAxis dataKey="name" stroke="#c4b5fd" />
            <YAxis stroke="#c4b5fd" />
            <Tooltip />
            <Legend />
            <Area
              type="monotone"
              dataKey="budget"
              stroke="#06b6d4"
              fill="#06b6d422"
            />
            <Area
              type="monotone"
              dataKey="actual"
              stroke="#f97316"
              fill="#f9731622"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
