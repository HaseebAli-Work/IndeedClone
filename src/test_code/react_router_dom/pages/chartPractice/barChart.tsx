import React, { useState } from "react";
import Chart from "react-apexcharts";
import CustomBlueButton from "../../../../components/customBlueButton";
import { data } from "react-router-dom";

interface BarChartProps {
  title?: string;
}

export const BarChart = () => {

  const [value,setValue]=useState([44, 55, 41, 64, 22]);

  const options: ApexCharts.ApexOptions = {
    chart: {
      id: "basic-bar",
      toolbar: { show: false },
    },
    xaxis: {
      categories: ["A", " B", " C", "D", "E"],
    },
    colors: ["#10b981"], // Tailwind green-500
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: "45%",
      },
    },
    title: {
      text: 'Bar Chart',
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
      name: "Revenue",
      //data: [44, 55, 41, 64, 22],
        data:value
    },
  ];

  function changeValues(){
        setValue([20,47,10,50,30,70,29,37])
  }
  function resetValues(){
    setValue([44, 55, 41, 64, 22])
  }

  return (
    <div className="bg-white rounded-2xl shadow p-4 gap-[30px] ">
      <Chart options={options} series={series} type="bar" height={350} />
      <div className="flex gap-[20px]">
        
            <CustomBlueButton onClick={()=>{changeValues()}}>
                Change series value
            </CustomBlueButton>
            
            <CustomBlueButton onClick={()=>{resetValues()}}>
                Reset series value
            </CustomBlueButton>
        
      </div>
    </div>
  );
};


