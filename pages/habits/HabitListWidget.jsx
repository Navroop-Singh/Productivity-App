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
  habits = [
    {
      id: 1,
      name: "Prepare Presentation",
      status: "ongoing",
      target: "20",
      cycle: "daily",
      progress: "11",
    },
    {
      id: 2,
      name: "Submit Report",
      status: "completed",
      target: "30",
      cycle: "weekly",
      progress: "14",
    },
  ]; // Sample tasks data

  const options = [
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
  ];

  const [habitsData, setHabits] = useState(habits);
  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });

  const toggleStatus = (habitId) => {
    const habitToUpdate = habitsData.find((habit) => habit.id === habitId);
    if (habitToUpdate) {
      habitToUpdate.status =
        habitToUpdate.status === "completed" ? "ongoing" : "completed";
      setHabits([...habitsData]);
    }
  };

  const updateCycle = (habitId, newCycle) => {
    const habitToUpdate = habitsData.find((habit) => habit.id === habitId);
    if (habitToUpdate) {
      habitToUpdate.cycle = newCycle;
      setHabits([...habitsData]);
    }
  };

  // Increase progress
  const increaseProgress = (habitId) => {
    const habitToUpdate = habitsData.find((habit) => habit.id === habitId);
    if (habitToUpdate) {
      const currentProgress = Number(habitToUpdate.progress);
      const target = Number(habitToUpdate.target);

      if (currentProgress < target) {
        habitToUpdate.progress = currentProgress + 1;

        // mark completed if target reached
        if (habitToUpdate.progress === target) {
          habitToUpdate.status = "completed";
        }
      }

      setHabits([...habitsData]);
    }
  };

  // Decrease progress
  const decreaseProgress = (habitId) => {
    const habitToUpdate = habitsData.find((habit) => habit.id === habitId);
    if (habitToUpdate) {
      const newProgress = Math.max(0, Number(habitToUpdate.progress) - 1);
      habitToUpdate.progress = newProgress;

      // If progress less than target, mark as ongoing
      if (newProgress < Number(habitToUpdate.target)) {
        habitToUpdate.status = "ongoing";
      }

      setHabits([...habitsData]);
    }
  };

  const resetProgress = (habitId) => {
    const habitToUpdate = habitsData.find((habit) => habit.id === habitId);
    if (habitToUpdate) {
      habitToUpdate.progress = 0;
      habitToUpdate.status = "ongoing";
      setHabits([...habitsData]);
    }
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
                  style={{
                    backgroundColor: "gray",
                    color: "white",
                    padding: isMobile ? "1px 2.5px" : "2px 5px",
                    fontSize: isMobile ? "6px" : "12px",
                    textAlign: "center",
                    cursor: "pointer",
                  }}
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
                <FontAwesomeIcon
                  icon={faPlusCircle}
                  style={{
                    cursor:
                      Number(habit.progress) >= Number(habit.target)
                        ? "not-allowed"
                        : "pointer",
                    color:
                      Number(habit.progress) >= Number(habit.target)
                        ? "lightgray"
                        : "gray",
                    padding: "0 3px",
                  }}
                  onClick={() => {
                    if (Number(habit.progress) < Number(habit.target)) {
                      increaseProgress(habit.id);
                    }
                  }}
                />
              )}
              {!isMobile && (
                <FontAwesomeIcon
                  icon={faMinusCircle}
                  style={{
                    cursor: "pointer",
                    color: "gray",
                    padding: "0 3px",
                  }}
                  onClick={() => {
                    decreaseProgress(habit.id);
                  }}
                />
              )}
              {!isMobile && (
                <FontAwesomeIcon
                  icon={faRefresh}
                  style={{
                    cursor: "pointer",
                    color: "gray",
                    padding: "0 3px",
                  }}
                  onClick={() => {
                    resetProgress(habit.id);
                  }}
                />
              )}
            </li>
            {!isMobile && (
              <li className="list-li item">
                <FontAwesomeIcon
                  icon={
                    habit.status === "completed"
                      ? faClipboardCheck
                      : faClipboard
                  }
                  style={{
                    cursor: "pointer",
                    color: habit.status === "completed" ? "green" : "gray",
                    height: "20px",
                  }}
                  onClick={() => {
                    toggleStatus(habit.id);
                  }}
                />
              </li>
            )}
          </ul>
        ))}
      </div>

      <style jsx>{`
        .container {
          border: 2px solid #6d6d6d;
          border-radius: 10px;
          margin: 1em;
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
