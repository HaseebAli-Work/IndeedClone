import React from "react";
import Chart from "react-apexcharts";

interface StackedBarChartProps {
  title?: string;
}

const StackedBarChart: React.FC<StackedBarChartProps> = ({
  title = "Sales by Product & Year",
}) => {
  const options: ApexCharts.ApexOptions = {
    chart: {
      id: "stacked-bar",
      stacked: true, // <— makes it stacked
      toolbar: { show: false },
        

    },
    plotOptions: {
      bar: {
        horizontal: false, // false = vertical columns
        borderRadius: 6,
        columnWidth: "45%",
      },
    },
    xaxis: {
      categories: ["Product A", "Product B", "Product C", "Product D"],
    },
    colors: ["#3b82f6", "#10b981"], // Tailwind blue, green
    legend: {
      position: "top",
      horizontalAlign: "center",
      fontSize: "14px",
    },
    fill: {
      opacity: 1,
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
  };

  const series = [
    {
      name: "2024 Sales",
      data: [44, 55, 41, 67],
    },
    {
      name: "2025 Sales",
      data: [13, 23, 20, 8],
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <Chart options={options} series={series} type="bar" height={350} />
    </div>
  );
};

export default StackedBarChart;
