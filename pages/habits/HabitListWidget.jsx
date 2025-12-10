import React, { useState } from "react";
import { useMediaQuery } from "react-responsive";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClipboard,
  faClipboardCheck,
  faPlusCircle,
  faMinusCircle,
  faRefresh,
} from "@fortawesome/free-solid-svg-icons";

const HabitListWidget = ({ habits }) => {
  const [habitsData, setHabits] = useState(habits);

  const options = [
    { value: "Daily", label: "Daily" },
    { value: "Weekly", label: "Weekly" },
    { value: "Monthly", label: "Monthly" },
  ];

  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });

  const toggleStatus = (habitId) => {
    const updated = habitsData.map((h) =>
      h.id === habitId
        ? { ...h, status: h.status === "Completed" ? "Ongoing" : "Completed" }
        : h
    );
    setHabits(updated);
  };

  const updateCycle = (habitId, newCycle) => {
    const updated = habitsData.map((h) =>
      h.id === habitId ? { ...h, cycle: newCycle } : h
    );
    setHabits(updated);
  };

  const increaseProgress = (habitId) => {
    const updated = habitsData.map((h) => {
      if (h.id === habitId) {
        const newProgress = Number(h.progress) + 1;
        return {
          ...h,
          progress: newProgress,
          status: newProgress >= h.target ? "Completed" : "Ongoing",
        };
      }
      return h;
    });
    setHabits(updated);
  };

  const decreaseProgress = (habitId) => {
    const updated = habitsData.map((h) => {
      if (h.id === habitId) {
        const newProgress = Math.max(0, Number(h.progress) - 1);
        return {
          ...h,
          progress: newProgress,
          status: newProgress < h.target ? "Ongoing" : h.status,
        };
      }
      return h;
    });
    setHabits(updated);
  };

  const resetProgress = (habitId) => {
    const updated = habitsData.map((h) =>
      h.id === habitId ? { ...h, progress: 0, status: "Ongoing" } : h
    );
    setHabits(updated);
  };

  return (
    <>
      <div className="container">
        {isMobile && <h1>Habits Info</h1>}

        <ul className="header-ul">
          <li className="header-li">Habits</li>
          <li className="header-li item">Target</li>
          {!isMobile && <li className="header-li item">Habit Cycle</li>}
          <li className="header-li item">Progress</li>
          {!isMobile && <li className="header-li item">Mark Completed</li>}
        </ul>

        {habitsData.map((habit) => (
          <ul className="list-ul" key={habit.id}>
            <li className="list-li">{habit.name}</li>
            <li className="list-li item">{habit.target}</li>

            {!isMobile && (
              <li className="list-li item">
                <select
                  value={habit.cycle}
                  onChange={(e) => updateCycle(habit.id, e.target.value)}
                  className="status-dropdown"
                >
                  {options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </li>
            )}

            <li className="list-li item">
              {habit.progress}
              {!isMobile && (
                <>
                  <FontAwesomeIcon
                    icon={faPlusCircle}
                    style={{ cursor: "pointer", marginLeft: 5 }}
                    onClick={() => increaseProgress(habit.id)}
                  />
                  <FontAwesomeIcon
                    icon={faMinusCircle}
                    style={{ cursor: "pointer", marginLeft: 5 }}
                    onClick={() => decreaseProgress(habit.id)}
                  />
                  <FontAwesomeIcon
                    icon={faRefresh}
                    style={{ cursor: "pointer", marginLeft: 5 }}
                    onClick={() => resetProgress(habit.id)}
                  />
                </>
              )}
            </li>

            {!isMobile && (
              <li className="list-li item">
                <FontAwesomeIcon
                  icon={
                    habit.status === "Completed"
                      ? faClipboardCheck
                      : faClipboard
                  }
                  style={{
                    cursor: "pointer",
                    color: habit.status === "Completed" ? "green" : "gray",
                  }}
                  onClick={() => toggleStatus(habit.id)}
                />
              </li>
            )}
          </ul>
        ))}
      </div>

      <style jsx>{`
        .container {
          border: 1px solid #6d6d6d;
          border-radius: 10px;
          padding: 1em;
        }
        .header-ul,
        .list-ul {
          list-style: none;
          display: flex;
          padding: 1em;
          color: #000000;
        }

        .header-li,
        .list-li {
          flex: 1;
        }

        .header-li {
          color: #222222;
          font-size: 13px;
        }

        .item {
          max-width: 30%;
          text-align: center;
        }

        @media (max-width: 758px) {
          .container {
            padding: 0.5em;
            margin: 0.5em;
            border: 1px solid #6d6d6d;
          }

          .header-li {
            font-size: 9px;
          }

          .list-li {
            font-size: 11px;
          }

          .header-ul,
          .list-ul {
            list-style: none;
            display: flex;
            padding: 0.5em;
            align-items: center;
          }

          .header-li,
          .list-li {
            flex: 1;
            display: flex;
            text-align: center;
            font-size: 11px;
          }

          .header-li {
            font-size: 9px;
            font-weight: 500;
            text-align: left;
          }

          .list-li {
            text-align: left;
            margin-left: 5px;
          }

          .item {
            max-width: 25%;
          }
        }
      `}</style>
    </>
  );
};

export default HabitListWidget;
