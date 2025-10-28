import React from "react";
import Chart from "react-apexcharts";
import MultiLineChart from "./multiLineChart";
import LiveChart from "./liveChart";
import UpdateButton from "../../components/UpdateChartButton";

interface LineChartProps {
  title?: string;
}

export const LineCharts = () => {
  // Chart data & configuration
  const options: ApexCharts.ApexOptions = {
    chart: {
      id: "basic-line",
      toolbar: {
        show: false, // hides download & zoom icons
      },
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    },
    colors: ["cyan"], // Tailwind blue-500
    stroke: {
      curve: "straight", // makes line curved
      width: 3,
    },
    title: {
      text: "Line Chart",
      align: "center",
      style: {
        fontSize: "16px",
        color: "green", // Tailwind gray-700
      },
    },
    grid: {
      borderColor: "lightGray", // Tailwind gray-200
    },
    legend:{
        show:true
    }
  };

  const series = [
    {
      name: "Sales",
      data: [30,69 ,40, 35, 50, 49,],
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow p-[20px] overflow-auto h-[430px] w-full gap-[20px] ">
      <Chart options={options } series={series} type="line" height={300} />
      <MultiLineChart title="Multi line Chart"/>
      <div className="flex flex-col gap-[20px] m-[20px]">
        <LiveChart />
        <UpdateButton/>
      </div>
    </div>
  );
};


