# Glynac Sales Analytics Dashboard

An interactive sales analytics dashboard built with **Next.js 15, React, TypeScript, Tailwind CSS, and Recharts**.

The application visualizes FMCG (Fast-Moving Consumer Goods) sales data from 2022 to 2024, allowing users to explore annual revenue, monthly sales trends, and product category performance through interactive charts and KPI metrics.

Live URL : https://glynac-sales-dashboard.vercel.app/

## Features

- **Sales Overview:** KPI cards displaying total revenue, units sold, total sales records, and average monthly revenue.
- **Monthly Revenue Analysis:** Bar chart showing monthly revenue for the selected year.
- **Revenue Trends:** Line chart visualizing monthly revenue progression throughout the year.
- **Category Distribution:** Pie chart showing revenue contributions by product category.
- **Category Breakdown:** Detailed revenue percentages for each product category.
- **Year Filtering:** Switch between 2022, 2023, and 2024 to explore yearly performance.
- **Responsive Design:** Dashboard layout adapts to different screen sizes.
- **Reusable Components:** Each chart is implemented as an independent, reusable React component.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Charts:** Recharts
- **Data Processing:** Node.js, csv-parse
- **Package Manager:** npm

## Data Source

The project uses an FMCG sales dataset covering 2022–2024, obtained from Kaggle.

Original dataset: [https://www.kaggle.com/datasets/beatafaron/fmcg-daily-sales-data-to-2022-2024]

The original CSV file is stored in the `data/` directory.

## Data Processing

A dedicated data-processing module reads the original CSV dataset and aggregates sales records by year, month, and product category.

Revenue is calculated using:

```text
Revenue = Unit Price × Units Sold
```

The processing script generates a JSON file containing:

- Monthly revenue, units sold, and record counts.
- Revenue totals by product category.
- Total annual revenue.
- Total annual units sold.
- Total annual sales records.

The generated data is stored in `public/sales-data.json` and consumed by the dashboard.

## Component Architecture

The application follows a modular component structure, separating chart presentation from the main dashboard page.

Each chart is implemented in its own component:

- `RevenueBarChart`: Displays monthly revenue using a bar chart.
- `RevenueLineChart`: Displays monthly revenue trends using a line chart.
- `CategoryPieChart`: Displays revenue distribution across product categories using a pie chart.

The main dashboard page is responsible for fetching sales data, managing the selected year, calculating KPI values, and passing the relevant data to each chart component.

## Getting Started

### Prerequisites

- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/AminaAssouane/glynac-sales-dashboard.git
cd glynac-sales-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Generate sales data

```bash
npm run generate:data
```

This command reads the CSV dataset from the `data/` directory and generates `public/sales-data.json`.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Create a production build

```bash
npm run build
```

## Available Scripts

| Command                 | Description                                                  |
| ----------------------- | ------------------------------------------------------------ |
| `npm run dev`           | Starts the development server.                               |
| `npm run build`         | Creates a production build.                                  |
| `npm run start`         | Starts the production server.                                |
| `npm run lint`          | Runs ESLint.                                                 |
| `npm run generate:data` | Processes the CSV dataset and generates the sales JSON file. |

## Project Structure

```text
glynac-sales-dashboard/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── charts/
│       ├── category-pie-chart.tsx
│       ├── revenue-bar-chart.tsx
│       └── revenue-line-chart.tsx
├── data/
│   └── FMCG_2022_2024.csv
├── lib/
│   └── sales-data.ts
├── public/
│   └── sales-data.json
├── scripts/
│   └── generate-sales-data.ts
├── package.json
├── package-lock.json
└── README.md
```

## Author

Developed by **Amina Assouane** as part of the Glynac AI internship assessment.
