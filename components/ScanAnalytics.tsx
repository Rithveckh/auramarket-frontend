"use client";

import { Bar } from "react-chartjs-2";
import { Chart, CategoryScale, LinearScale, BarElement } from "chart.js";

Chart.register(CategoryScale, LinearScale, BarElement);

export default function ScanAnalytics({ scans }: any) {

  const deviceCounts: any = {};

  scans.forEach((scan: any) => {
    deviceCounts[scan.deviceType] =
      (deviceCounts[scan.deviceType] || 0) + 1;
  });

  const data = {
    labels: Object.keys(deviceCounts),
    datasets: [
      {
        label: "Device Usage",
        data: Object.values(deviceCounts),
        backgroundColor: "#3b82f6"
      }
    ]
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-8">
      <h2 className="text-2xl font-bold mb-6">
        Scan Analytics
      </h2>

      <Bar data={data} />
    </div>
  );
}