import React from "react";
import ApexCharts from "apexcharts";

const UpdateButton: React.FC = () => {
  const handleUpdate = () => {
    ApexCharts.exec("sales-chart", "updateSeries", [
      {
        name: "Sales",
        data: [20, 30, 60, 80, 100], // new data
      },
    ]);
  };

  return (
    <button
      onClick={handleUpdate}
      className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
    >
      Update Chart Data
    </button>
  );
};

export default UpdateButton;
