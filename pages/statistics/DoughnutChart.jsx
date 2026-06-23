import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

const DoughnutChart = ({ totalHabits = 0, totalTasks = 0, totalWorkSessions = 0 } = {}) => {
  // Donut chart data
  const data = {
    labels: ["Habits", "Tasks", "Work Sessions"],
    datasets: [
      {
        // label: "Activity Breakdown",
        data: [totalHabits, totalTasks, totalWorkSessions],
        backgroundColor: ["#EE6666", "#FAC859", "#546FC6"],
        borderWidth: 0,
        cutout: "40%",
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        labels: {
          color: "#333",
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        enabled: true,
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <>
      <Doughnut data={data} options={options} />
    </>
  );
};

export default DoughnutChart;
