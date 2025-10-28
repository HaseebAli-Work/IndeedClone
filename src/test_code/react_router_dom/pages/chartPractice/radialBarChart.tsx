import React from "react";
import Chart from "react-apexcharts";

interface RadialBarChartProps {
  title?: string;
}

const RadialBarChart: React.FC<RadialBarChartProps> = ({
  title = "Completion Status",
}) => {
  const options: ApexCharts.ApexOptions = {
    chart: {
      id: "radial-bar",
      type: "radialBar",
    },
    plotOptions: {
        
      radialBar: {
        startAngle: -90,
    endAngle: 90,
        hollow: {
          size: "40%", // size of inner hole
        },
        dataLabels: {
          name: {
            fontSize: "16px",
          },
          value: {
            fontSize: "14px",
            formatter: (val) => `${val}%`, // format value as percentage
          },
        },
      },
    },
    colors: ["#3b82f6", "#10b981", "#f59e0b"], // blue, green, amber
    labels: ["Tasks Completed", "In Progress", "Pending"], // appears below
    legend: {
      show: true,
      position: "bottom",
    },
    title: {
      text: title,
      align: "left",
      style: { fontSize: "16px", color: "#374151" },
    },
  };

  // each value corresponds to one label
  const series = [75, 50, 25];

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <Chart options={options} series={series} type="radialBar" height={350} />
    </div>
  );
};

export default RadialBarChart;
