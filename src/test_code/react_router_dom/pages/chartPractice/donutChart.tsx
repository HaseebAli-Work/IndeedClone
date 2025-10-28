import React from "react";
import Chart from "react-apexcharts";

interface DonutChartProps {
  title?: string;
}

const DonutChart: React.FC<DonutChartProps> = ({
  title = "Market Share",
}) => {
  const options: ApexCharts.ApexOptions = {
    chart: {
      id: "donut-chart",
    },
    labels: ["Product A", "Product B", "Product C", "Product D"],
    colors: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"], // Tailwind blue, green, amber, red
    legend: {
      position: "bottom",
      fontSize: "14px",
    },
    title: {
      text: title,
      align: "center",
      style: {
        fontSize: "16px",
        color: "#374151",
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: "12px",
      },
    },
  };

  const series = [44, 55, 13, 33]; // percentage data for each label

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <Chart options={options} series={series} type="donut" height={350} />
    </div>
  );
};

export default DonutChart;
