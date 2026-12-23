import { readFile } from "node:fs/promises";
import { parse } from "csv-parse/sync";

export type MonthlySales = {
  month: string;
  revenue: number;
  unitsSold: number;
  records: number;
};

export type CategorySales = {
  category: string;
  revenue: number;
};

export type YearlySales = {
  monthlySales: MonthlySales[];
  categorySales: CategorySales[];
  totalRevenue: number;
  totalUnits: number;
  totalRecords: number;
};

export type SalesData = Record<number, YearlySales>;

type CSVRecord = {
  date: string;
  price_unit: string;
  units_sold: string;
  category: string;
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const YEARS = [2022, 2023, 2024];

export async function generateSalesData(): Promise<SalesData> {
  const csv = await readFile("data/FMCG_2022_2024.csv", "utf-8");

  const records = parse(csv, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as CSVRecord[];

  const salesData: SalesData = {};

  for (const year of YEARS) {
    const monthlySales: MonthlySales[] = MONTHS.map((month) => ({
      month,
      revenue: 0,
      unitsSold: 0,
      records: 0,
    }));

    const categories: Record<string, number> = {};

    let totalRevenue = 0;
    let totalUnits = 0;
    let totalRecords = 0;

    for (const record of records) {
      const [recordYear, month] = record.date.split("-").map(Number);

      if (recordYear !== year) continue;

      const unitsSold = Number(record.units_sold);
      const unitPrice = Number(record.price_unit);

      if (!Number.isFinite(unitsSold) || !Number.isFinite(unitPrice)) {
        continue;
      }

      const revenue = unitPrice * unitsSold;
      const monthIndex = month - 1;

      monthlySales[monthIndex].revenue += revenue;
      monthlySales[monthIndex].unitsSold += unitsSold;
      monthlySales[monthIndex].records += 1;

      categories[record.category] =
        (categories[record.category] || 0) + revenue;

      totalRevenue += revenue;
      totalUnits += unitsSold;
      totalRecords += 1;
    }

    salesData[year] = {
      monthlySales: monthlySales.map((month) => ({
        ...month,
        revenue: Number(month.revenue.toFixed(2)),
      })),
      categorySales: Object.entries(categories).map(([category, revenue]) => ({
        category,
        revenue: Number(revenue.toFixed(2)),
      })),
      totalRevenue: Number(totalRevenue.toFixed(2)),
      totalUnits,
      totalRecords,
    };
  }

  return salesData;
}
