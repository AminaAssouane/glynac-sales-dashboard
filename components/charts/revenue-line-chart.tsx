"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

type MonthlySales = {
  month: string;
  revenue: number;
  unitsSold: number;
  records: number;
};

type RevenueLineChartProps = {
  data: MonthlySales[];
};

const formatRevenue = (value: number) =>
  new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);

export default function RevenueLineChart({ data }: RevenueLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#e9edf5"
        />
        <XAxis dataKey="month" axisLine={false} tickLine={false} />
        <YAxis
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
        />
        <Tooltip formatter={(value) => formatRevenue(Number(value))} />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke="#06b6d4"
          strokeWidth={3}
          dot={{ r: 4, fill: "#06b6d4" }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
