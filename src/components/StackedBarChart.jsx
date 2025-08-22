import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const StackedBarChart = ({
  title,
  subtitle,
  labels,
  datasets,
  height = "auto", // can be number (px) or "auto"
}) => {
  // Adjust backgroundColor for last bar gray
  const processedDatasets = datasets.map((dataset) => {
    // Create a new backgroundColor array
    let backgroundColor = [];

    // If dataset.backgroundColor is array, use it; otherwise fill with one color
    if (Array.isArray(dataset.backgroundColor)) {
      backgroundColor = [...dataset.backgroundColor];
    } else {
      backgroundColor = Array(labels.length).fill(
        dataset.backgroundColor || "blue"
      );
    }

    // Make last bar gray
    backgroundColor[labels.length - 1] = "gray";

    return {
      ...dataset,
      backgroundColor,
      // borderRadius: 12,
      borderColor: "var(--color-gray-dark)",
      //borderWidth: 1,       // border thickness
      borderRadius: 6, // rounded corners
    };
  });
  const data = {
    labels,
    datasets: processedDatasets,
  };

  const options = {
    responsive: true,
    maintainAspectRatio: height === "auto", // important for auto height
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          //padding: 12,
         // boxWidth: 14,
          font: {
            size: 10, // smaller font size
            weight: "300",
             family: "var(--font-body)",
          },
           color: "var(--text-primary)",
        },
      },
        tooltip: {
        enabled: true,
        mode: "index",
        intersect: false,
        backgroundColor: "#1f2937",
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
        borderColor: "#374151",
        borderWidth: 1,
        cornerRadius: 8,
        //padding: 6,
      },
      /*title: {
                display: true,
                text: title,
                font: {
                    size: 12,
                    weight: "200",
                },
                padding: {
                    bottom: 10,
                },
            },*/
      // Ensure no data labels plugin is active
      datalabels: {
        display: false,
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        ticks: {
          display: true, // show labels
          padding: 4, // space below bars
          font: {
            size: 10, // font size of labels
            weight: "500",
               family: "var(--font-body)",
          },
            color: "var(--text-primary)",
        },
      
        // Slim the bars
        categoryPercentage: 0.5, // default 0.8, smaller → thinner group width
      },
      y: {
        stacked: true,
        beginAtZero: true,
        grid: { display: false },
        ticks: { display: false },
      },
    },
    barPercentage: 0.2, // slim bars
    //borderRadius: 6, // rounded corners
  };

  return (
    <div
      className="bg-[var(--color-white)]  p-9 rounded-lg shadow-sm"
      style={{ height: height === "auto" ? "100%" : height }}
    >
      {/* Title & subtitle */}
      <div className="">
        <div className="text-sm font-medium text-[var(--text-primary)]">
          {title}
        </div>
        <div className="text-[9px] font-normal text-[var(--text-secondary)]">
          {subtitle}
        </div>
      </div>
      <Bar
        data={data}
        options={options}
        height={height === "auto" ? undefined : height}
      />
    </div>
  );
};

export default StackedBarChart;
