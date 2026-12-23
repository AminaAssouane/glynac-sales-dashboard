import { mkdir, writeFile } from "node:fs/promises";
import { generateSalesData } from "../lib/sales-data";

async function main() {
  const salesData = await generateSalesData();

  await mkdir("public", { recursive: true });

  await writeFile("public/sales-data.json", JSON.stringify(salesData, null, 2));

  console.log("Sales data successfully generated!");

  for (const [year, data] of Object.entries(salesData)) {
    console.log(
      `${year}: ${data.totalRecords.toLocaleString()} records | ` +
        `Revenue: ${data.totalRevenue.toLocaleString()}`,
    );
  }
}

main().catch((error) => {
  console.error("Failed to generate sales data:", error);
  process.exitCode = 1;
});
