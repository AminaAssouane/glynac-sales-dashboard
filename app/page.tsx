"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

type MonthlySales = {
  month: string;
  revenue: number;
  unitsSold: number;
  records: number;
};

type CategorySales = {
  category: string;
  revenue: number;
};

type YearlySales = {
  monthlySales: MonthlySales[];
  categorySales: CategorySales[];
  totalRevenue: number;
  totalUnits: number;
  totalRecords: number;
};

type SalesData = Record<string, YearlySales>;

const COLORS = ["#6366f1", "#06b6d4", "#f59e0b", "#10b981", "#f472b6"];

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);

const formatRevenue = (value: number) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

export default function Home() {
  const [data, setData] = useState<SalesData | null>(null);
  const [year, setYear] = useState("2024");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/sales-data.json")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load sales data");
        return response.json();
      })
      .then((result: SalesData) => setData(result))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="loading">Loading sales dashboard...</div>;
  }

  if (!data || !data[year]) {
    return <div className="loading">Unable to load sales data.</div>;
  }

  const sales = data[year];

  return (
    <main className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">G</div>
          <span>
            glynac<span className="brand-light">.analytics</span>
          </span>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>
          <div className="nav-item active">
            <span>▦</span> Overview
          </div>
          <div className="nav-item">
            <span>▤</span> Sales Analytics
          </div>
          <div className="nav-item">
            <span>◷</span> Reports
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">AA</div>
          <div>
            <strong>Analytics Team</strong>
            <p>Sales workspace</p>
          </div>
        </div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Overview</p>
            <h1>Sales Overview</h1>
          </div>

          <div className="topbar-right">
            <span className="status">
              <span /> Live data
            </span>
            <div className="profile-avatar">AA</div>
          </div>
        </header>

        <div className="page-intro">
          <div>
            <h2>Dashboard</h2>
            <p>Monitor your sales performance and business growth.</p>
          </div>

          <select
            value={year}
            onChange={(event) => setYear(event.target.value)}
            aria-label="Select year"
            className="year-select"
          >
            {Object.keys(data)
              .sort()
              .map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
          </select>
        </div>

        <div className="stats-grid">
          <article className="stat-card">
            <div className="stat-heading">
              <span>Total Revenue</span>
              <span className="stat-icon purple">$</span>
            </div>
            <strong>{formatRevenue(sales.totalRevenue)}</strong>
            <p>Revenue generated in {year}</p>
          </article>

          <article className="stat-card">
            <div className="stat-heading">
              <span>Units Sold</span>
              <span className="stat-icon blue">▣</span>
            </div>
            <strong>{formatNumber(sales.totalUnits)}</strong>
            <p>Total units sold in {year}</p>
          </article>

          <article className="stat-card">
            <div className="stat-heading">
              <span>Sales Records</span>
              <span className="stat-icon green">▤</span>
            </div>
            <strong>{formatNumber(sales.totalRecords)}</strong>
            <p>Transactions processed</p>
          </article>

          <article className="stat-card">
            <div className="stat-heading">
              <span>Avg. Monthly Revenue</span>
              <span className="stat-icon orange">↗</span>
            </div>
            <strong>{formatRevenue(sales.totalRevenue / 12)}</strong>
            <p>Average across 12 months</p>
          </article>
        </div>

        <div className="charts-grid">
          <article className="chart-card chart-wide">
            <div className="chart-heading">
              <div>
                <h3>Monthly Revenue</h3>
                <p>Revenue generated throughout {year}</p>
              </div>
              <span className="chart-tag">Bar chart</span>
            </div>

            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sales.monthlySales}>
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
                  <Tooltip
                    formatter={(value) => formatRevenue(Number(value))}
                  />
                  <Bar dataKey="revenue" fill="#6366f1" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="chart-card chart-wide">
            <div className="chart-heading">
              <div>
                <h3>Revenue Trends</h3>
                <p>Monthly revenue progression</p>
              </div>
              <span className="chart-tag">Line chart</span>
            </div>

            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sales.monthlySales}>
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
                  <Tooltip
                    formatter={(value) => formatRevenue(Number(value))}
                  />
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
            </div>
          </article>

          <article className="chart-card">
            <div className="chart-heading">
              <div>
                <h3>Revenue by Category</h3>
                <p>Category contribution in {year}</p>
              </div>
              <span className="chart-tag">Distribution</span>
            </div>

            <div className="pie-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sales.categorySales}
                    dataKey="revenue"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={105}
                    paddingAngle={3}
                  >
                    {sales.categorySales.map((entry, index) => (
                      <Cell
                        key={entry.category}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatRevenue(Number(value))}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="chart-card">
            <div className="chart-heading">
              <div>
                <h3>Category Breakdown</h3>
                <p>Revenue generated per product category</p>
              </div>
            </div>

            <div className="category-list">
              {[...sales.categorySales]
                .sort((a, b) => b.revenue - a.revenue)
                .map((category) => {
                  const percentage =
                    (category.revenue / sales.totalRevenue) * 100;

                  return (
                    <div className="category-item" key={category.category}>
                      <div className="category-info">
                        <span>{category.category}</span>
                        <strong>{percentage.toFixed(1)}%</strong>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <p>{formatRevenue(category.revenue)}</p>
                    </div>
                  );
                })}
            </div>
          </article>
        </div>

        <footer className="dashboard-footer">
          Glynac Analytics · Sales Performance Dashboard · Data: 2022–2024
        </footer>
      </section>
    </main>
  );
}
