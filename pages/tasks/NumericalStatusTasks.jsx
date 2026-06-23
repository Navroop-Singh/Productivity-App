import { useMediaQuery } from "react-responsive";

const NumericalStatusTasks = ({ counts = { notStarted: 0, inProgress: 0, completed: 0 }, loading }) => {
  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });

  const totalTasks = counts.notStarted + counts.inProgress + counts.completed;

  if (loading)
    return (
      <p style={{ padding: "1em", textAlign: "center" }}>Loading tasks...</p>
    );
  if (totalTasks === 0)
    return (
      <p style={{ padding: "1em", textAlign: "center", color: "#666" }}>
        No tasks available
      </p>
    );

  return (
    <>
      <div className="container">
        {isMobile && <h1>Tasks</h1>}
        <div className="grid-container">
          <div className="grid-item">
            <p>Not Started</p>
            <p>{counts.notStarted}</p>
          </div>
          <div className="grid-item">
            <p>In Progress</p>
            <p>{counts.inProgress}</p>
          </div>
          <div className="grid-item">
            <p>Completed</p>
            <p>{counts.completed}</p>
          </div>
          <div className="grid-item">
            <p>Total Tasks</p>
            <p>{totalTasks}</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .container {
          border: 1px solid #6d6d6d;
          border-radius: 10px;
          padding: 1em;
        }
        .grid-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: 2em 0;
          overflow-x: hidden;
        }
        .grid-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          padding: 1.5px;
        }
        @media (max-width: 758px) {
          .grid-container {
            font-size: 10px;
          }
        }
      `}</style>
    </>
  );
};

export default NumericalStatusTasks;
