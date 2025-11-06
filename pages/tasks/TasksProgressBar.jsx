import { useMediaQuery } from "react-responsive";

const TasksProgressBar = (dataNumbers) => {
  dataNumbers = {
    notStarted: 20,
    ongoing: 30,
    completed: 10,
  };

  const total =
    dataNumbers.notStarted + dataNumbers.ongoing + dataNumbers.completed;

  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });
  return (
    <>
      <div className="container">
        <div className="header">
          <h1 className="heading">Tasks Overview</h1>
        </div>

        {/* Progress Bar */}
        <div className="bar">
          <div
            className="barSegment notStartedBar"
            style={{ width: `${(dataNumbers.notStarted / total) * 100}%` }}
          ></div>
          <div
            className="barSegment ongoingBar"
            style={{ width: `${(dataNumbers.ongoing / total) * 100}%` }}
          ></div>
          <div
            className="barSegment completedBar"
            style={{ width: `${(dataNumbers.completed / total) * 100}%` }}
          ></div>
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

        .heading {
          padding: 1em;
        }

        .bar {
          display: flex;
          height: 20px;
          border-radius: 10px;
          overflow: hidden;
          background-color: #e0e0e0;
          margin: 10px;
        }

        .barSegment {
          height: 100%;
        }

        .notStartedBar {
          background-color: #989797;
        }

        .ongoingBar {
          background-color: #ac6c13;
        }

        .completedBar {
          background-color: #00a83b;
        }

        .description {
          display: flex;
          align-items: center;
          padding: 10px;
        }

        .circle {
          width: 15px;
          height: 15px;
          background-color: blue;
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

          .pTags {
            font-size: 12px;
            margin-right: 10px;
          }

          .header {
            font-size: 1.1em;
          }
        }
      `}</style>
    </>
  );
};

export default TasksProgressBar;
