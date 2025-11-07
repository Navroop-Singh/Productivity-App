import { useState } from "react";
import { useMediaQuery } from "react-responsive";
import PieChart from "../../components/PieChart";
import BarChart from "../../components/BarChart";

const TasksChart = (dataNumbers) => {
  // Task progress data
  dataNumbers = {
    notStarted: 70,
    ongoing: 300,
    completed: 40,
  };

  // Chart view state
  const [chartType, setChartType] = useState("pie");

  // Responsive check
  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });

  // Chart dataset
  const chartData = {
    labels: ["Not Started", "Ongoing", "Completed"],
    datasets: [
      {
        label: "Tasks Progress",
        data: [
          dataNumbers.notStarted,
          dataNumbers.ongoing,
          dataNumbers.completed,
        ],
        backgroundColor: ["#989797", "#ac6c13", "#00a83b"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <>
      <div className="container">
        <div className="header">
          <h1 className="heading">Tasks Overview</h1>

          <select
            className="dropdown"
            value={chartType}
            onChange={(e) => setChartType(e.target.value)}
          >
            <option value="pie">Pie Chart</option>
            <option value="bar">Bar Graph</option>
          </select>
        </div>

        <div className="chart">
          {chartType === "pie" ? (
            <PieChart data={chartData} />
          ) : (
            <BarChart data={chartData} />
          )}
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
          background-color: #989797;
          color: white;
          border: none;
          padding: 6px 10px;
          border-top-right-radius: 9px;
          cursor: pointer;
          height: max-content;
        }

        .chart {
          width: 100%;
          max-width: 400px;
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

          .chart {
            max-width: 250px;
            padding: 10px;
          }
        }
      `}</style>
    </>
  );
};

export default TasksChart;
