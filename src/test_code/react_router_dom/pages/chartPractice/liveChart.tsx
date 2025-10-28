import React from "react";
import Chart from "react-apexcharts";

const LiveChart: React.FC = () => {
  const options: ApexCharts.ApexOptions = {
    chart: {
      id: "sales-chart", // unique ID
      toolbar: { show: true },
    },
    xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May"] },
  };

  const series = [
    { name: "Sales", data: [30, 40, 45, 50, 49] },
  ];

  return (
    <div className="bg-white rounded-2xl shadow shadow-gray-400 p-4">
      <Chart options={options} series={series} type="line" height={350} />
    </div>
  );
};

export default LiveChart;
