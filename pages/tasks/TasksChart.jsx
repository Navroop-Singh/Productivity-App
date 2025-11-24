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

        <div className="chart-container">
          <div className="chart">
            {chartType === "pie" ? (
              <PieChart
                data={chartData}
                options={{
                  maintainAspectRatio: false,
                  responsive: true,
                }}
              />
            ) : (
              <BarChart
                data={chartData}
                options={{
                  maintainAspectRatio: false,
                  responsive: true,
                }}
              />
            )}
          </div>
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
          align-items: center;
          height: 40px;
        }

        .heading {
          padding: 1em;
          font-size: 16px;
        }

        .dropdown {
          background-color: #989797;
          color: white;
          border: none;
          padding: 6px 10px;
          border-top-right-radius: 9px;
          cursor: pointer;
          height: 100%;
        }

        {/* Added Container to fix the height issue  */}
        
        .chart-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 180px; 
          width: 100%;
          margin-bottom: 15px;
        }

        .chart {
          width: 100%;
          max-width: 350px;
          height: 100%;
        }

        .description {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
        }

        .circle {
          width: 12px; 
          height: 12px;
          border-radius: 100%;
          margin: 8px;
        }

        .pTags {
          margin-right: 20px;
          font-size: 13px;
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
            gap: 5px;
          }

          .chart-container {
            height: 150px; 
          }

          .chart {
            max-width: 250px;
          }
        }
      `}</style>
    </>
  );
};

export default TasksChart;
