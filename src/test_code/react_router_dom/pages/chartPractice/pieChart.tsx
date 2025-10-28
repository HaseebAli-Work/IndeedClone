import React from "react";
import Chart from "react-apexcharts";

interface PieChartProps {
  title?: string;
}

const PieChart: React.FC<PieChartProps> = ({
  title = "Users by Device Type",
}) => {
  const options: ApexCharts.ApexOptions = {
    chart: {
      id: "pie-chart",
      type: "pie",
    },
    labels: ["Desktop", "Mobile", "Tablet"], // each slice label
    colors: ["#3b82f6", "#10b981", "#f59e0b"], // Tailwind blue, green, amber
    legend: {
      position: "bottom",
      horizontalAlign: "center",
      fontSize: "14px",
    },
    title: {
      text: title,
      align: "left",
      style: { fontSize: "16px", color: "#374151" },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 300,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };

  // The values for each slice (in same order as labels)
  const series = [55, 30, 15];

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <Chart options={options} series={series} type="pie" height={350} />
    </div>
  );
};

export default PieChart;
