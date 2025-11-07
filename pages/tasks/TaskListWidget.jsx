import React, { useState } from "react";
import { useMediaQuery } from "react-responsive";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClipboard,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";

const TaskListWidget = ({ tasks }) => {
  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });
  tasks = [
    {
      id: 1,
      name: "Prepare Presentation",
      status: "Ongoing",
      deadline: "2024-10-15",
    },
    {
      id: 2,
      name: "Submit Report",
      status: "Completed",
      deadline: "2024-09-30",
    },
  ]; // Sample tasks data

  const options = [
        { value: "Not Started", label: "Not Started", color:"#d5d5d5" },
        { value: "In Progress", label: "In Progress", color:"#e5c7ff" },
        { value: "Completed", label: "Completed", color:"#b7d7a8" },
        { value: "On Hold", label: "On Hold", color:"#ffbc78" },
    ];

  const [tasksData, setTasks] = useState(tasks);

  const toggleStatus = (taskId) => {
    const taskToUpdate = tasksData.find((task) => task.id === taskId);
    if (taskToUpdate) {
      taskToUpdate.status =
        taskToUpdate.status === "Completed" ? "In Progress" : "Completed";
      setTasks([...tasksData]);
    }
  };

  const updateStatus = (taskId, newStatus) => {
    const taskToUpdate = tasksData.find((task) => task.id === taskId);
    if (taskToUpdate) {
      taskToUpdate.status = newStatus;
      setTasks([...tasksData]);
    }
  };

  return (
    <>
      <div className="container">
        {isMobile && <h1>Tasks Info</h1>}
        <ul className="header-ul">
          <li className="header-li">Tasks</li>
          <li className="header-li status">Status</li>
          {isMobile ? (
            <li className="header-li status">Deadline</li>
          ) : (
            <li className="header-li status">Mark Completed</li>
          )}
        </ul>

        {tasksData.map((task) => (
          <ul className="list-ul" key={task.id}>
            <li className="list-li">{task.name}</li>
            <li className="list-li status">
              <select
                value={task.status}
                onChange={(e) => updateStatus(task.id, e.target.value)}
                className="status-dropdown"
                style={{
                  backgroundColor: options.find(
                    (option) => option.value === task.status
                  ).color,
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
            {isMobile ? (
              <li className="list-li status">{task.deadline}</li>
            ) : (
              <li className="list-li status">
                <FontAwesomeIcon
                  icon={
                    task.status === "Completed" ? faClipboardCheck : faClipboard
                  }
                  style={{
                    cursor: "pointer",
                    color: task.status === "Completed" ? "#b7d7a8" : "#d5d5d5",
                    height: "20px",
                  }}
                  onClick={() => {
                    toggleStatus(task.id);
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

        .status {
          max-width: 30%;
          text-align: center;
        }

        @media (max-width: 758px) {
          .container {
            padding: 0.5em;
            margin: 0.5em;
            border: 0.5px solid #6d6d6d;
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

          .status {
            max-width: 25%;
          }
        }
      `}</style>
    </>
  );
};

export default TaskListWidget;
