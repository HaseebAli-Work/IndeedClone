import React from "react";
import Chart from "react-apexcharts";

interface MultiLineChartProps {
  title?: string;
}

const MultiLineChart: React.FC<MultiLineChartProps> = ({
  title = "Monthly Sales vs Expenses",
}) => {
  const options: ApexCharts.ApexOptions = {
    chart: {
      id: "multi-line", // chart ID for programmatic updates
      toolbar: { show: false },
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    },
    colors: ["#3b82f6", "#f59e0b"], // Tailwind blue-500 & amber-500
    stroke: {
      curve: "smooth",
      width: 3,
    },
    title: {
      text: title,
      align: "left",
      style: {
        fontSize: "16px",
        color: "#374151",
      },
    },
    grid: {
      borderColor: "#E5E7EB",
    },
    legend: {
      show: true, // show legend so names appear
    },
  };

  // TWO series with names
  const series = [
    {
      name: "Sales", // will show in legend & tooltip
      data: [30, 40, 35, 50, 49, 60],
    },
    {
      name: "Expenses", // second line series
      data: [20, 30, 40, 30, 35, 40],
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow p-4 shadow-gray-400">
      <Chart options={options} series={series} type="line" height={350} />
    </div>
  );
};

export default MultiLineChart;
