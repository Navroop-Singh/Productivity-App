import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import MainNavbar from "./MainNavbar";
import ManageWidget from "./ManageWidget";
import TaskListWidget from "@/pages/tasks/TaskListWidget";
import TasksProgressBar from "@/pages/tasks/TasksProgressBar";
import TasksChart from "@/pages/tasks/TasksChart";
import NumericalStatusTasks from "@/pages/tasks/NumericalStatusTasks";

const TaskPageLayout = () => {
  const [timeRange, setTimeRange] = useState("Last 30 days");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const router = useRouter();

  const [allTasks, setAllTasks] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [widgets, setWidgets] = useState({
    Graph: false,
    "Recent Tasks": false,
    "Progress Bar": false,
    "Task Counts": false,
  });

  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    const saved = localStorage.getItem("taskWidgets");
    if (saved) setWidgets(JSON.parse(saved));
  }, [isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem("taskWidgets", JSON.stringify(widgets));
  }, [widgets, isHydrated]);

  const cap = (s) =>
    s
      .split(" ")
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join(" ");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("jwt");
        const userDocumentId = localStorage.getItem("userDocumentId");

        if (!token || !userDocumentId) return;

        const res = await fetch(`/api/tasks?userDocumentId=${userDocumentId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) throw new Error("Failed to fetch tasks");

        const json = await res.json();

        const formattedTasks = (json.data || []).map((t) => {
          const raw = t.entryStatus?.toLowerCase() || "not started";
          return {
            id: t.documentId,
            name: t.taskName,
            status: cap(raw),
            entryStatus: cap(raw),
            deadline: t.deadline || "N/A",
            createdAt: t.createdAt,
          };
        });

        setAllTasks(formattedTasks);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const getStartDate = () => {
    const now = new Date();
    const start = new Date();

    switch (timeRange) {
      case "1 day ago":
        start.setDate(now.getDate() - 1);
        break;
      case "Last week":
        start.setDate(now.getDate() - 7);
        break;
      case "Last 30 days":
        start.setDate(now.getDate() - 30);
        break;
      case "Last 3 months":
        start.setMonth(now.getMonth() - 3);
        break;
      case "Last year":
        start.setFullYear(now.getFullYear() - 1);
        break;
      default:
        return null;
    }

    return start;
  };

  useEffect(() => {
    if (!allTasks.length) return;

    const startDate = getStartDate();

    if (!startDate) {
      setTasks(allTasks);
      return;
    }

    const filtered = allTasks.filter((task) => {
      if (!task.createdAt) return false;
      return new Date(task.createdAt) >= startDate;
    });

    setTasks(filtered);
  }, [timeRange, allTasks]);

  const counts = tasks.reduce(
    (acc, task) => {
      const s = task.status?.toLowerCase();
      if (s === "not started") acc.notStarted++;
      else if (s === "in progress") acc.inProgress++;
      else if (s === "completed") acc.completed++;
      return acc;
    },
    { notStarted: 0, inProgress: 0, completed: 0 }
  );

  const timeOptions = [
    "1 day ago",
    "Last week",
    "Last 30 days",
    "Last 3 months",
    "Last year",
  ];

  const handleTimeRangeSelect = (option) => {
    setTimeRange(option);
    setIsDropdownOpen(false);
  };

  if (!isHydrated) {
    return <div style={{ background: "#ededed", height: "100vh" }} />;
  }

  return (
    <div className="empty-page-layout">
      <div className="navbar-placeholder">
        <MainNavbar />
      </div>

      <div className="main-content">
        <div className="header">
          <div className="topButtons">
            <div className="toggleBtn">
              <input type="checkbox" id="check" defaultChecked={false} />
              <label
                htmlFor="check"
                className="button"
                onClick={() => router.push("/habit-dashboard")}
              ></label>
              <span id="tglHabits">Habits</span>
            </div>

            <div className="action-btns">
              <ManageWidget widgets={widgets} setWidgets={setWidgets} />
            </div>
          </div>
        </div>

        <div className="content-wrapper">
          <div className="content-placeholder">
            <div className="dropdown-section">
              <div className="time-range-dropdown">
                <button
                  className="dropdown-trigger"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  {timeRange}
                  <span className="dropdown-arrow">▼</span>
                </button>
                {isDropdownOpen && (
                  <div className="dropdown-menu">
                    {timeOptions.map((option) => (
                      <div
                        key={option}
                        className={`dropdown-item ${
                          timeRange === option ? "selected" : ""
                        }`}
                        onClick={() => handleTimeRangeSelect(option)}
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="widgets-grid">
              {widgets.Graph && (
                <div className="Pie-chart">
                  <TasksChart counts={counts} loading={loading} />
                </div>
              )}

              {widgets["Recent Tasks"] && (
                <div className="task-status">
                  <TaskListWidget
                    tasks={tasks}
                    setTasks={setTasks}
                    loading={loading}
                  />
                </div>
              )}

              {widgets["Progress Bar"] && (
                <div className="task-overview">
                  <TasksProgressBar counts={counts} loading={loading} />
                </div>
              )}

              {widgets["Task Counts"] && (
                <div className="numerical-status">
                  <NumericalStatusTasks counts={counts} loading={loading} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .empty-page-layout {
          display: flex;
          flex-direction: row;
          height: 100vh;
          background-color: #ededed;
        }
        .navbar-placeholder {
          flex: 0 0 auto;
        }
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          background-color: #ededed;
          overflow-y: auto;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background-color: #ededed;
          border-bottom: 1px solid #e9ecef;
          flex-wrap: wrap;
          gap: 1rem;
          flex-shrink: 0;
        }
        .habit-toggle {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .toggle-icon {
          color: #2b7fff;
          font-size: 1.8rem;
        }
        .habit-toggle h2 {
          margin: 0;
          color: black;
          font-size: 18px;
          font-weight: 600;
        }
        #check {
          display: none;
        }
        input:checked + .button {
          background-color: #2b7fff;
        }
        input:checked + .button::before {
          transform: translateX(1em);
        }
        .button {
          background-color: #d2d2d2;
          width: 2em;
          height: 1em;
          border-radius: 20px;
          cursor: pointer;
          position: relative;
          transition: 0.2s;
          margin-right: 0.5em;
        }
        .button::before {
          position: absolute;
          content: "";
          background-color: #fff;
          width: 0.9em;
          height: 0.9em;
          border-radius: 100px;
          margin: 0.05em;
          transition: 0.2s;
        }
        .filter-manage {
          display: flex;
          gap: 1rem;
        }
        .sortFilterCreate {
          border: none;
          border-radius: 10px;
          margin-left: 1em;
          padding: 0.3em 1em;
          background-color: #2b7fff;
        }
        .topButtons {
          display: flex;
          flex-flow: wrap;
          margin-top: 1em;
          background-color: #ffffff;
          padding: 0.3em 0.3em;
          gap: 1em;
          align-items: center;
          width: 100%;
          border-radius: 8px;
          justify-content: center;
        }
        .topBtns {
          background-color: white;
        }
        .toggleBtn {
          margin-left: 0.2em;
          white-space: nowrap;
          margin-right: auto;
          border-radius: 10px;
          display: flex;
          background-color: #fff;
          align-items: center;
        }
        .action-btns {
          display: flex;
          gap: 1rem;
        }
        .content-wrapper {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          overflow: auto;
          padding: 2rem;
        }
        .content-placeholder {
          background-color: white;
          border-radius: 8px;
          padding: 2rem;
          width: 100%;
          max-width: 1600px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          display: flex;
          flex-direction: column;
          min-height: 600px;
        }
        .dropdown-section {
          display: flex;
          justify-content: flex-end;
          margin-bottom: 2rem;
        }
        .time-range-dropdown {
          position: relative;
          display: inline-block;
        }
        .dropdown-trigger {
          background-color: #989797;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          padding: 8px 16px;
          font-size: 14px;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
        }
        .dropdown-trigger:hover {
          border-color: #2b7fff;
        }
        .dropdown-arrow {
          font-size: 10px;
          color: #6b7280;
        }
        .dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          background-color: white;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          z-index: 1000;
          margin-top: 4px;
          min-width: 140px;
        }
        .dropdown-item {
          padding: 10px 16px;
          font-size: 14px;
          color: #374151;
          cursor: pointer;
          border-bottom: 1px solid #f3f4f6;
        }
        .dropdown-item:last-child {
          border-bottom: none;
        }
        .dropdown-item:hover {
          background-color: #f3f4f6;
        }
        .dropdown-item.selected {
          background-color: #2b7fff;
          color: white;
        }
        .widgets-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-auto-rows: min-content;
          gap: 2rem;
          align-items: start;
          width: 100%;
          margin-top: 1rem;
        }
        @media (max-width: 1200px) {
          .widgets-grid {
            grid-template-columns: 1fr;
          }
          .content-wrapper {
            padding: 1.5rem;
          }
        }
        @media (max-width: 768px) {
          .header {
            flex-direction: column;
            align-items: flex-start;
          }
          .action-btns {
            width: 100%;
            justify-content: flex-start;
          }
          .content-placeholder {
            padding: 1.5rem;
          }
          .widgets-grid {
            gap: 1.5rem;
          }
        }
        @media (max-width: 480px) {
          .dropdown-trigger {
            font-size: 12px;
            padding: 6px 12px;
          }
          .habit-toggle h2 {
            font-size: 16px;
          }
          .content-placeholder {
            padding: 1rem;
          }
          .widgets-grid {
            gap: 1rem;
          }
        }
        :global(.header .action-btns button) {
          background-color: #2b7fff;
          color: white;
          border: none;
          border-radius: 6px;
          padding: 5px 10px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-right: 1em;
        }
        :global(.header .action-btns button:hover) {
          background-color: #1a6fe0;
          transform: translateY(-1px);
        }
      `}</style>
    </div>
  );
};

export default TaskPageLayout;
