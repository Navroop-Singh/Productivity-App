// HabitPageLayout.jsx
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import MainNavbar from "./MainNavbar";
import FilterDashboard from "./FilterDashboard";
import ManageWidget from "./ManageWidget";

import HabitListWidget from "@/pages/habits/HabitListWidget";
import HabitsProgressBar from "@/pages/habits/HabitsProgressBar";
import HabitsChart from "@/pages/habits/HabitsChart";
import NumericalStatusHabits from "@/pages/habits/NumericalStatusHabits";

const HabitPageLayout = () => {
  const [timeRange, setTimeRange] = useState("Last 30 days");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const router = useRouter();

  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  // Widgets state (persisted in localStorage)
  const [widgets, setWidgets] = useState({
    Graph: false,
    "Recent Habits": false,
    "Progress Bar": false,
    "Habit Counts": false,
  });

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

  // Load saved widgets from localStorage
  useEffect(() => {
    const savedWidgets = localStorage.getItem("habitWidgets");
    if (savedWidgets) setWidgets(JSON.parse(savedWidgets));
  }, []);

  // Save widgets whenever updated
  useEffect(() => {
    localStorage.setItem("habitWidgets", JSON.stringify(widgets));
  }, [widgets]);

  // Load saved habits from localStorage (to avoid empty widget on refresh)
  useEffect(() => {
    const savedHabits = localStorage.getItem("habits");
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
      setLoading(false);
    }
  }, []);

  // Fetch habits from API
  useEffect(() => {
    const fetchHabits = async () => {
      try {
        const token = localStorage.getItem("jwt");
        const userDocumentId = localStorage.getItem("userDocumentId");

        if (!token || !userDocumentId) return;

        const res = await fetch(
          `/api/habits?userDocumentId=${userDocumentId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (!res.ok) throw new Error("Failed to fetch habits");

        const json = await res.json();

        const formattedHabits = (json.data || []).map((h) => ({
          id: h.documentId,
          name: h.habitName,
          status: h.entryStatus?.toLowerCase() || "not started",
          cycle: h.habitCycle, // Daily / Weekly / Monthly
          target: h.habitTarget || 0,
          progress: h.habitProgress || 0,
        }));

        setHabits(formattedHabits);
        localStorage.setItem("habits", JSON.stringify(formattedHabits)); // persist
      } catch (err) {
        console.error("Error fetching habits:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHabits();
  }, []);

  // summary calculation
  const summary = habits.reduce(
    (acc, h) => {
      if (h.cycle === "Daily") acc.daily++;
      else if (h.cycle === "Weekly") acc.weekly++;
      else if (h.cycle === "Monthly") acc.monthly++;
      return acc;
    },
    { daily: 0, weekly: 0, monthly: 0 }
  );

  summary.total = habits.length;

  return (
    <div className="habit-page-layout">
      {/* NAVBAR */}
      <div className="navbar-placeholder">
        <MainNavbar />
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <div className="header">
          <div className="topButtons">
            <div className="toggleBtn">
              <input type="checkbox" id="check" defaultChecked={true} />
              <label
                htmlFor="check"
                className="button"
                onClick={() => router.push("/task-dashboard")}
              ></label>
              <span id="tglHabits">Habits</span>
            </div>

            <div className="action-btns">
              <FilterDashboard />
              <ManageWidget widgets={widgets} setWidgets={setWidgets} />
            </div>
          </div>
        </div>

        <div className="content-wrapper">
          <div className="content-placeholder">
            {/* TIME RANGE DROPDOWN */}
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

            {/* WIDGETS GRID */}
            <div className="widgets-grid">
              {widgets.Graph && (
                <div className="Pie-chart">
                  <HabitsChart
                    daily={summary.daily}
                    weekly={summary.weekly}
                    monthly={summary.monthly}
                    loading={loading}
                  />
                </div>
              )}

              {widgets["Recent Habits"] && !loading && habits.length > 0 && (
                <div className="habit-list">
                  <HabitListWidget
                    habits={habits.slice(-3)}
                    setHabits={setHabits}
                    loading={loading}
                  />
                </div>
              )}

              {widgets["Progress Bar"] && (
                <div className="habit-overview">
                  <HabitsProgressBar
                    daily={summary.daily}
                    weekly={summary.weekly}
                    monthly={summary.monthly}
                    loading={loading}
                  />
                </div>
              )}

              {widgets["Habit Counts"] && (
                <div className="numerical-status">
                  <NumericalStatusHabits
                    daily={summary.daily}
                    weekly={summary.weekly}
                    monthly={summary.monthly}
                    total={summary.total}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .habit-page-layout {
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
          min-height: 0;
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

export default HabitPageLayout;
