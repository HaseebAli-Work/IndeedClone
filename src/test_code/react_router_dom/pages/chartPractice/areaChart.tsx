import React from "react";
import Chart from "react-apexcharts";

interface AreaChartProps {
  title?: string;
}

const AreaChart: React.FC<AreaChartProps> = ({
  title = "Website Traffic Over Time",
}) => {
  const options: ApexCharts.ApexOptions = {
    chart: {
      id: "area-chart",
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    colors: ["#3b82f6", "#10b981"], // Tailwind blue, green
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    xaxis: {
      type: "datetime",
      categories: [
        "2024-09-19",
        "2024-09-20",
        "2024-09-21",
        "2024-09-22",
        "2024-09-23",
        "2024-09-24",
        "2024-09-25",
      ],
    },
    tooltip: {
      x: {
        format: "dd MMM yyyy",
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0,
        stops: [0, 90, 100],
      },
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
      name: "Visitors",
      data: [30, 40, 35, 50, 49, 60, 70],
    },
    {
      name: "Signups",
      data: [10, 15, 12, 25, 20, 30, 40],
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <Chart options={options} series={series} type="area" height={350} />
    </div>
  );
};

export default AreaChart;
