import { useMediaQuery } from "react-responsive";

const TasksProgressBar = ({ counts = { notStarted: 0, inProgress: 0, completed: 0 }, loading }) => {
  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });

  const total = counts.notStarted + counts.inProgress + counts.completed;

  if (loading)
    return (
      <p style={{ padding: "1em", textAlign: "center" }}>Loading tasks...</p>
    );
  if (total === 0)
    return (
      <p style={{ padding: "1em", textAlign: "center", color: "#666" }}>
        No tasks available
      </p>
    );

  return (
    <>
      <div className="container">
        <div className="header">
          <h1 className="heading">Tasks Overview</h1>
        </div>

        <div className="bar">
          <div
            className="barSegment notStartedBar"
            style={{ width: `${(counts.notStarted / total) * 100}%` }}
          ></div>
          <div
            className="barSegment ongoingBar"
            style={{ width: `${(counts.inProgress / total) * 100}%` }}
          ></div>
          <div
            className="barSegment completedBar"
            style={{ width: `${(counts.completed / total) * 100}%` }}
          ></div>
        </div>

        <div className="description">
          <div className="circle circleNotStarted"></div>
          <p className="pTags">Not Started</p>
          <div className="circle circleOngoing"></div>
          <p className="pTags">In Progress</p>
          <div className="circle circleCompleted"></div>
          <p className="pTags">Completed</p>
        </div>
      </div>

      <style jsx>{`
        .container {
          border: 1px solid #6d6d6d;
          border-radius: 10px;
          height: 168px;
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
          .heading {
            font-size: 1.1em;
          }
        }
      `}</style>
    </>
  );
};

export default TasksProgressBar;
