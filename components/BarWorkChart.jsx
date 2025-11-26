
import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale, 
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const BarWorkChart = ({ data }) => {
  const chartData = {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [
      {
        label: 'Hours',
        data: data || [0, 0, 0, 0, 0, 0, 0],
        backgroundColor: '#292875',
        borderColor: '#292875',
        borderWidth: 0, 
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 9,
        ticks: {
          stepSize: 1,
        },
        title: {
          display: true,
          text: 'Hours'
        },
        grid: {
          display: false, 
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="chart-container">
      <Bar data={chartData} options={options} />
      <style jsx>{`
        .chart-container {
          padding: 0; // Remove padding since parent container has it
          margin: 0; // Remove margin since parent container handles spacing
        }
      `}</style>
    </div>
  );
};

export default BarWorkChart;