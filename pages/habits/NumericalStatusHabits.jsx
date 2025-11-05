import { useMediaQuery } from "react-responsive";

const NumericalStatusHabits = ({
  notStarted,
  ongoing,
  completed,
  totalHabits,
}) => {
  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });
  return (
    <>
      <div className="container">
        {isMobile && <h1>Habit</h1>}
        <div className="grid-container">
          <div className="grid-item">
            <p>Not Started</p>
            <p>{notStarted}5</p>
          </div>
          <div className="grid-item">
            <p>Ongoing</p>
            <p>{ongoing}4</p>
          </div>
          <div className="grid-item">
            <p>Completed</p>
            <p>{completed}4</p>
          </div>
          <div className="grid-item">
            <p>Total Habits</p>
            <p>{totalHabits}3</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .container {
          border: 1px solid #6d6d6d;
          border-radius: 10px;
          padding: 1em;
          margin: 1em;
        }

        .grid-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: 2em 0;
          overflow-x: hidden;
        }

        .grid-item {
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

export default NumericalStatusHabits;
