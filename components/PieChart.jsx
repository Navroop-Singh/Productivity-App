import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

const PieChart = ({ data }) => {
  if (!data || !data.datasets || !data.datasets[0]) {
    return <p style={{ textAlign: "center" }}>No chart data available</p>;
  }

  const options = {
    plugins: {
      legend: {
        display: false,
      },
      datalabels: {
        color: "white",
        formatter: (value, context) => {
          const dataset = context.chart.data.datasets[0];
          const total = dataset.data.reduce((acc, val) => acc + val, 0);
          const percentage = ((value / total) * 100).toFixed(0);
          return percentage + "%";
        },
        font: {
          weight: "bold",
          size: 14,
        },
      },
    },
  };

  return <Pie data={data} options={options} />;
};

export default PieChart;
