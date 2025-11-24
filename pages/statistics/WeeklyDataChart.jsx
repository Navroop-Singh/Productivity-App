import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const WeeklyDataChart = ({
  habitsWeeklyData,
  tasksWeeklyData,
  workSessionsWeeklyData,
}) => {
  const data = {
    labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        label: "Habits",
        data: habitsWeeklyData,
        backgroundColor: "#EE6666",
      },
      {
        label: "Tasks",
        data: tasksWeeklyData,
        backgroundColor: "#FAC859",
      },
      {
        label: "Work Sessions",
        data: workSessionsWeeklyData,
        backgroundColor: "#546FC6",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // ⭐ Fill full container height
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
        grid: { borderDash: [4, 4] },
      },
      x: {
        ticks: {
          font: { size: 13 }, // ⭐ cleaner label visibility
        },
        grid: { display: false },
      },
    },
  };

  return <Bar data={data} options={options} />;
};

export default WeeklyDataChart;
