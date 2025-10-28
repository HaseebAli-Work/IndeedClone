import React from "react";
import Chart from "react-apexcharts";

interface RadarChartProps {
  title?: string;
}

const RadarChart: React.FC<RadarChartProps> = ({
  title = "Skill Levels Comparison",
}) => {
  const options: ApexCharts.ApexOptions = {
    chart: {
      id: "radar-chart",
      type: "radar",
      toolbar: { show: false },
    },
    xaxis: {
      categories: [
        "Communication",
        "Problem Solving",
        "Teamwork",
        "Leadership",
        "Creativity",
        "Adaptability",
      ],
    },
    colors: ["#3b82f6", "#10b981"], // blue & green
    stroke: {
      width: 2,
    },
    fill: {
      opacity: 0.3,
    },
    markers: {
      size: 4,
    },
    legend: {
      position: "top",
      horizontalAlign: "center",
    },
    title: {
      text: title,
      align: "left",
      style: { fontSize: "16px", color: "#374151" },
    },
  };

  const series = [
    {
      name: "Alice",
      data: [80, 90, 70, 85, 60, 75],
    },
    {
      name: "Bob",
      data: [70, 60, 85, 50, 80, 90],
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <Chart options={options} series={series} type="radar" height={350} />
    </div>
  );
};

export default RadarChart;
