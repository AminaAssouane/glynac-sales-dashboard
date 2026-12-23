# Glynac Sales Analytics Dashboard

An interactive sales analytics dashboard built with Next.js, TypeScript, React, and Recharts. The dashboard visualizes FMCG sales data from 2022 to 2024, providing insights into revenue, sales volume, and product category performance.

## Features

- **Sales overview:** KPI cards displaying total revenue, units sold, number of sales records, and average monthly revenue.
- **Monthly revenue analysis:** Bar chart showing monthly revenue for the selected year.
- **Revenue trends:** Line chart visualizing revenue progression throughout the year.
- **Category distribution:** Pie chart showing revenue contributions by product category.
- **Category breakdown:** Detailed revenue percentages for each product category.
- **Year filtering:** Switch between 2022, 2023, and 2024 to explore yearly performance.
- **Responsive design:** Dashboard adapts to different screen sizes.

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Recharts
- Node.js
- csv-parse

## Data Processing

The project uses the FMCG sales dataset covering 2022–2024.

A data-processing module reads the original CSV file and aggregates the sales records by year, month, and product category.

Revenue is calculated using:

`Revenue = Unit Price × Units Sold`

The processing script generates a JSON file containing:

- Monthly revenue, units sold, and record counts.
- Revenue totals by product category.
- Total annual revenue.
- Total annual units sold.
- Total annual sales records.

The generated data is stored in `public/sales-data.json` and consumed by the dashboard.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/AminaAssouane/glynac-sales-dashboard.git
cd glynac-sales-dashboard
```

Install dependencies:

```bash
npm install
```

### Generate Sales Data

Run the data-processing script:

```bash
npm run generate:data
```

This reads the CSV dataset from the `data/` directory and generates `public/sales-data.json`.

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

## Project Structure

```text
glynac-sales-dashboard/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── data/
│   └── FMCG_2022_2024.csv
├── lib/
│   └── sales-data.ts
├── public/
│   └── sales-data.json
├── scripts/
│   └── generate-sales-data.ts
├── package.json
└── README.md
```

## Author

Developed by Amina Assouane as part of the Glynac AI internship assessment.
