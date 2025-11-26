
import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'; 

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const LineWorkChart = ({ data }) => {
  const chartData = {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [
      {
        label: 'Focus Score',
        data: data || [0, 0, 0, 0, 0, 0, 0],
        borderColor: '#292875',
        backgroundColor: '#292875',
        borderWidth: 1, 
        borderRadius: true,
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
          text: 'Score'
        }
      },
      x: {
        grid: {
          display: false,
        },
        offset: true, 
      },
    },
    layout: {
      padding: {
        left: 10, 
        right: 10,
      }
    }
  };

  return (
    <div className="chart-container">
      <Line data={chartData} options={options} />
      <style jsx>{`
        .chart-container {
          background: #fff;
        }
      `}</style>
    </div>
  );
};

export default LineWorkChart;