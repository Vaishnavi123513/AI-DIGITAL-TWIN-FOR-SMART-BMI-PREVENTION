import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const TrendChart = ({ data, dataKey = "bmi", xKey = "label", color = "#34E2B4" }) => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#232E42" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey={xKey} stroke="#8593A8" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#8593A8" fontSize={11} tickLine={false} axisLine={false} domain={["auto", "auto"]} />
          <Tooltip
            contentStyle={{
              background: "#121826",
              border: "1px solid #232E42",
              borderRadius: 12,
              fontSize: 12,
              fontFamily: "JetBrains Mono, monospace",
            }}
            labelStyle={{ color: "#8593A8" }}
          />
          <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} fill="url(#trendFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;
