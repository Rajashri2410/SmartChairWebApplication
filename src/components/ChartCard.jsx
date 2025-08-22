import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

export default function ChartCard({
  title,
  data,
  backgroundColor = "#0185BA",
  height = 180,
}) {
  const chartData = {
    labels: data.map((item) => item.day),
    datasets: [
      {
        label: title,
        data: data.map((item) => item.score),
        backgroundColor,
        borderRadius: 8,
        barThickness: 6,       // 👈 add border

      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
      datalabels: {
        anchor: "end",
        align: "end",
        offset: -2,
        color: "#0185BA",
        font: {
          weight: "normal",
          size: 12,
        },
        formatter: (value) => value,
      },
    },
    layout: {
      padding: { bottom: 0 }, // ✅ remove space below days
    },
    scales: {
      x: {
        grid: { display: false },
      },
      y: {
        beginAtZero: true,
        ticks: { stepSize: 10 },
        // ticks: { display: false },   // 👈 removes 0,20,40… labels

        grid: { color: "#eee" },
          border: { display: false },  
      },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <h4 className="text-gray-700 text-sm font-medium mb-3">{title}</h4>
      <div style={{ height }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
