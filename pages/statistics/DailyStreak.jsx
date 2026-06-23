import { useState } from "react";

const DailyStreak = ({ data = {} }) => {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Get highlighted dates for current month/year
  const key = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}`;
  const highlightedDates = data[key] || [];

  // Days in current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // First day of month (for starting position)
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  const goPrevious = () => {
    if (currentMonth === 0) {
      setCurrentYear(currentYear - 1);
      setCurrentMonth(11);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const goNext = () => {
    if (
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    ) {
      return;
    }

    if (currentMonth === 11) {
      setCurrentYear(currentYear + 1);
      setCurrentMonth(0);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  return (
    <>
      {/* Month Navigation */}
      <div className="month-header">
        <button onClick={goPrevious}>←</button>

        <h2>
          {monthNames[currentMonth]} {currentYear}
        </h2>

        <button
          onClick={goNext}
          disabled={
            currentMonth === today.getMonth() &&
            currentYear === today.getFullYear()
          }
          style={{
            opacity:
              currentMonth === today.getMonth() &&
              currentYear === today.getFullYear()
                ? 0.3
                : 1,
          }}
        >
          →
        </button>
      </div>

      {/* Weekly Days */}
      <div className="weeklyDays">
        {weekDays.map((day) => (
          <div key={day} className="day-name">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Heatmap */}
      <div className="calendar-grid">
        {Array.from({ length: firstDayIndex }).map((_, i) => (
          <div key={`e-${i}`} className="empty"></div>
        ))}

        {Array.from({ length: daysInMonth }).map((_, dayIndex) => {
          const day = dayIndex + 1;
          const isHighlighted = highlightedDates.includes(day);

          return (
            <div
              key={day}
              className="day-box"
              style={{
                backgroundColor: isHighlighted ? "#B19CD9" : "#F3EDF7",
              }}
            >
              {day}
            </div>
          );
        })}
      </div>

      <style jsx>{`
        /* TOP STREAK DISPLAY */

        .num {
          font-size: 30px;
          font-weight: bold;
          margin-top: 10px;
        }

        .day-streak {
          font-size: 22px;
          margin-top: 5px;
        }

        .month-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .month-header h2 {
          font-size: 22px;
          font-weight: bold;
        }

        .month-header button {
          padding: 3px 5px;
          font-size: 20px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          background: rgba(156, 137, 184, 50);
        }

        .weeklyDays {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 8px;
          margin-top: 10px;
        }

        .day-name {
          width: 25px;
          height: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-weight: 600;
          color: #555;
        }

        .calendar-grid {
          margin-top: 5px;
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 10px;
        }

        .day-box {
          width: 30px;
          height: 30px;
          background: #eee;
          border-radius: 8px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 16px;
          font-weight: 600;
        }

        .empty {
          width: 30px;
          height: 30px;
        }

        @media (max-width: 600px) {
          .calendar-grid {
            grid-template-columns: repeat(7, minmax(28px, 1fr));
            gap: 4px;
            max-width: 100%;
          }

          .weeklyDays {
            grid-template-columns: repeat(7, minmax(28px, 1fr));
            gap: 4px;
            margin-top: 6px;
          }
          .day-box,
          .day-name,
          .empty {
            width: 100%;
            aspect-ratio: 1 / 1;
            font-size: 12px;
            border-radius: 6px;
          }
        }
      `}</style>
    </>
  );
};

export default DailyStreak;
