import { useMediaQuery } from "react-responsive";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";

// Register chart.js components and plugin
ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

const TasksPieChart = (dataNumbers) => {
  dataNumbers = {
    notStarted: 20,
    ongoing: 30,
    completed: 10,
  };

  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });

  const data = {
    labels: ["Not Started", "Ongoing", "Completed"],
    datasets: [
      {
        label: "Habits Progress",
        data: [
          dataNumbers.notStarted,
          dataNumbers.ongoing,
          dataNumbers.completed,
        ],
        backgroundColor: ["#989797", "#ac6c13", "#00a83b"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        display: false, // remove legend above chart
      },
      datalabels: {
        color: "white",
        formatter: (value, context) => {
          const total = context.chart.data.datasets[0].data.reduce(
            (acc, val) => acc + val,
            0
          );
          const percentage = ((value / total) * 100).toFixed(0);
          return percentage + "%"; // add % sign
        },
        font: {
          weight: "bold",
          size: 14,
        },
      },
    },
  };

  return (
    <>
      <div className="container">
        <div className="header">
          <h1 className="heading">Tasks Overview</h1>

          {/* Dropdown Button */}
          <select className="dropdown">
            <option>Pie Chart</option>
            {/* <option>Option 2</option> */}
          </select>
        </div>

        {/* Pie Chart */}
        <div className="pieChart">
          <Pie data={data} options={options} />
        </div>

        <div className="description">
          <div className="circle circleNotStarted"></div>
          <p className="pTags">Not Started</p>

          <div className="circle circleOngoing"></div>
          <p className="pTags">Ongoing</p>

          <div className="circle circleCompleted"></div>
          <p className="pTags">Completed</p>
        </div>
      </div>

      <style jsx>{`
        .container {
          border: 1px solid #6d6d6d;
          border-radius: 10px;
          margin: 1em;
        }

        .header {
          display: flex;
          justify-content: space-between;
        }
        .heading {
          padding: 1em;
        }

        .dropdown {
          background-color: #989797; /* same as not started */
          color: white;
          border: none;
          padding: 6px 10px;
          border-top-right-radius: 9px;
          cursor: pointer;
          height: max-content;
        }

        .pieChart {
          width: 100%;
          max-width: 300px;
          margin: 0 auto 20px auto;
          padding: 20px;
        }

        .description {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .circle {
          width: 15px;
          height: 15px;
          border-radius: 100%;
          margin: 10px;
        }

        .pTags {
          margin-right: 30px;
        }

        .circleNotStarted {
          background-color: #989797;
        }
        .circleOngoing {
          background-color: #ac6c13;
        }
        .circleCompleted {
          background-color: #00a83b;
        }

        @media (max-width: 768px) {
          .circle {
            width: 10px;
            height: 10px;
            margin: 5px;
          }

          .heading {
            display: none;
          }

          .dropdown {
            border-top-right-radius: 0;
            border-top-left-radius: 9px;
          }

          .pTags {
            font-size: 12px;
            margin-right: 10px;
          }

          .description {
            flex-wrap: wrap;
            gap: 5px;
          }

          .pieChart {
            max-width: 250px;
            padding: 10px;
          }
        }
      `}</style>
    </>
  );
};

export default TasksPieChart;
