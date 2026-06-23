import React, { useState, useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClipboard,
  faClipboardCheck,
  faPlusCircle,
  faMinusCircle,
  faRefresh,
} from "@fortawesome/free-solid-svg-icons";

const HabitListWidget = ({ habits = [], onHabitUpdate }) => {
  const [habitsData, setHabits] = useState(habits);

  useEffect(() => setHabits(habits), [habits]);

  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });
  const options = ["Daily", "Weekly", "Monthly"];

  const updateHabit = async (updatedHabit) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === updatedHabit.id ? updatedHabit : h))
    );
    if (onHabitUpdate) onHabitUpdate(updatedHabit);

    // Persist to Strapi
    const token = localStorage.getItem("jwt");
    const userDocumentId = localStorage.getItem("userDocumentId");
    try {
      await fetch("/api/habits", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          documentId: updatedHabit.id,
          habit_name: updatedHabit.name,
          habit_target: updatedHabit.target,
          habit_cycle: updatedHabit.cycle,
          habit_progress: updatedHabit.progress,
          userDocumentId,
        }),
      });
    } catch (err) {
      console.error("Failed to update habit in Strapi", err);
    }

    // Update localStorage
    const savedHabits = JSON.parse(localStorage.getItem("habits") || "[]");
    const newSaved = savedHabits.map((h) =>
      h.id === updatedHabit.id ? updatedHabit : h
    );
    localStorage.setItem("habits", JSON.stringify(newSaved));
  };

  const changeCycle = (habitId, newCycle) => {
    const habit = habitsData.find((h) => h.id === habitId);
    if (!habit) return;
    updateHabit({ ...habit, cycle: newCycle });
  };

  const changeProgress = (habitId, delta) => {
    const habit = habitsData.find((h) => h.id === habitId);
    if (!habit) return;
    const newProgress = Math.max(0, habit.progress + delta);
    const status = newProgress >= habit.target ? "Completed" : "In Progress";
    updateHabit({ ...habit, progress: newProgress, status });
  };

  const resetProgress = (habitId) => {
    const habit = habitsData.find((h) => h.id === habitId);
    if (!habit) return;
    updateHabit({ ...habit, progress: 0, status: "In Progress" });
  };

  const toggleStatus = (habitId) => {
    const habit = habitsData.find((h) => h.id === habitId);
    if (!habit) return;
    const newStatus =
      habit.status === "Completed" ? "In Progress" : "Completed";
    updateHabit({ ...habit, status: newStatus });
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
                  className="cycle-select"
                  value={habit.cycle}
                  onChange={(e) => changeCycle(habit.id, e.target.value)}
                >
                  {options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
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
                    onClick={() => changeProgress(habit.id, 1)}
                    style={{
                      cursor: "pointer",
                      marginLeft: 5,
                      color: "#7a7a7a",
                    }}
                  />
                  <FontAwesomeIcon
                    icon={faMinusCircle}
                    onClick={() => changeProgress(habit.id, -1)}
                    style={{
                      cursor: "pointer",
                      marginLeft: 5,
                      color: "#7a7a7a",
                    }}
                  />
                  <FontAwesomeIcon
                    icon={faRefresh}
                    onClick={() => resetProgress(habit.id)}
                    style={{
                      cursor: "pointer",
                      marginLeft: 5,
                      color: "#7a7a7a",
                    }}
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
          height: 274px;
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
          min-width: fit-content;
        }

        .cycle-select {
          background-color: #9e9e9e;
          color: #ffffff;
          border: none;
          border-radius: 4px;
          padding: 6px 10px 6px 10px;
          appearance: none;
          cursor: pointer;
          font-size: 14px;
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
