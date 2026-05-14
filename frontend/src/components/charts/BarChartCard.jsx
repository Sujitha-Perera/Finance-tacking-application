import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

export default function BarChartCard({ data, title }) {
  return (
    <div className="glass p-4">
      <h3 className="text-purple-100 mb-2">{title}</h3>
      <div style={{ width: "100%", height: 260 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#c4b5fd" />
            <YAxis stroke="#c4b5fd" />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" fill="#7c3aed" />
            <Bar dataKey="expense" fill="#ec4899" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
