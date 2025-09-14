"use client";

import * as React from "react";
import { BarChart as BarChartComponent, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

export interface BarChartProps {
  data: any[];
  categories: string[];
  index: string;
  colors?: string[];
  valueFormatter?: (value: number) => string;
  showLegend?: boolean;
  showTooltip?: boolean;
  showXAxis?: boolean;
  showYAxis?: boolean;
  showGridLines?: boolean;
  className?: string;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  categories,
  index,
  colors = ["blue", "green", "yellow", "red", "purple"],
  valueFormatter = (value) => `${value}`,
  showLegend = true,
  showTooltip = true,
  showXAxis = true,
  showYAxis = true,
  showGridLines = true,
  className = "",
}) => {
  const customColors = {
    blue: "#2563eb",
    green: "#10b981",
    yellow: "#f59e0b",
    red: "#ef4444",
    purple: "#8b5cf6",
    indigo: "#4f46e5",
    pink: "#ec4899",
    orange: "#f97316",
    teal: "#14b8a6",
    cyan: "#06b6d4",
    gray: "#6b7280",
  };

  const getBarColor = (category: string, idx: number) => {
    const colorName = colors[idx % colors.length];
    return customColors[colorName as keyof typeof customColors] || colorName;
  };

  return (
    <div className={`w-full h-64 ${className}`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChartComponent
          data={data}
          margin={{
            top: 5,
            right: 10,
            left: 10,
            bottom: 5,
          }}
        >
          {showGridLines && <CartesianGrid strokeDasharray="3 3" />}
          {showXAxis && <XAxis dataKey={index} />}
          {showYAxis && <YAxis />}
          {showTooltip && (
            <Tooltip
              formatter={(value: number) => [valueFormatter(value)]}
              contentStyle={{
                backgroundColor: "var(--background)",
                borderColor: "var(--border)",
                borderRadius: "var(--radius)",
                boxShadow: "var(--shadow-md)",
              }}
            />
          )}
          {showLegend && <Legend />}
          {categories.map((category, idx) => (
            <Bar
              key={category}
              dataKey={category}
              fill={getBarColor(category, idx)}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </BarChartComponent>
      </ResponsiveContainer>
    </div>
  );
};