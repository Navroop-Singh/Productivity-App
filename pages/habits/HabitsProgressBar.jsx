import { useMediaQuery } from "react-responsive";

const HabitsProgressBar = ({ daily = 0, weekly = 0, monthly = 0 } = {}) => {
  const total = daily + weekly + monthly;
  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });

  return (
    <>
      <div className="container">
        <div className="header">
          <h1 className="heading">Habits Overview</h1>
        </div>

        <div className="bar">
          <div
            className="barSegment dailyBar"
            style={{ width: `${(daily / total) * 100}%` }}
          ></div>
          <div
            className="barSegment weeklyBar"
            style={{ width: `${(weekly / total) * 100}%` }}
          ></div>
          <div
            className="barSegment monthlyBar"
            style={{ width: `${(monthly / total) * 100}%` }}
          ></div>
        </div>

        <div className="description">
          <div className="circle circleDaily"></div>
          <p className="pTags">Daily</p>

          <div className="circle circleWeekly"></div>
          <p className="pTags">Weekly</p>

          <div className="circle circleMonthly"></div>
          <p className="pTags">Monthly</p>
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

        .dailyBar {
          background-color: #989797;
        }

        .weeklyBar {
          background-color: #ac6c13;
        }

        .monthlyBar {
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

        .circleDaily {
          background-color: #989797;
        }
        .circleWeekly {
          background-color: #ac6c13;
        }
        .circleMonthly {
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

export default HabitsProgressBar;
