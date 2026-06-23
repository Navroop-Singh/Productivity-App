import { useMediaQuery } from "react-responsive";

const NumericalStatusHabits = ({ daily = 0, weekly = 0, monthly = 0, total = 0 } = {}) => {
  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });

  return (
    <>
      <div className="container">
        {isMobile && <h1>Habit</h1>}

        <div className="grid-container">
          <div className="grid-item">
            <p>Daily</p>
            <p>{daily}</p>
          </div>

          <div className="grid-item">
            <p>Weekly</p>
            <p>{weekly}</p>
          </div>

          <div className="grid-item">
            <p>Monthly</p>
            <p>{monthly}</p>
          </div>

          <div className="grid-item">
            <p>Total Habits</p>
            <p>{total}</p>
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

export default NumericalStatusHabits;
