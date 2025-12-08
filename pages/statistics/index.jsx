import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

import MainNavbar from "../../components/MainNavbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faBars } from "@fortawesome/free-solid-svg-icons";
import { useMediaQuery } from "react-responsive";
import logo from "../../assets/logo.png";
import Image from "next/image";
import DoughnutChart from "./DoughnutChart";
import WeeklyDataChart from "./WeeklyDataChart";
import DailyStreak from "./DailyStreak";

// Register Chart.js components
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

const UserStatistics = () => {
  // ====== STATIC DATA (for now) ======
  const tasks = [
    { id: 1, taskName: "Finish project report" },
    { id: 2, taskName: "Attend team meeting" },
  ];

  const habits = [
    { id: 1, habitName: "Morning Exercise" },
    { id: 2, habitName: "Read for 30 minutes" },
  ];

  const workSessions = [
    { id: 1, workSessionName: "Client Meeting" },
    { id: 2, workSessionName: "Design Review" },
  ];

  const friendsData = [
    { id: 1, name: "Tony", focus: 570 },
    { id: 2, name: "Max", focus: 340 },
    { id: 3, name: "James", focus: 600 },
  ];

  const streak = 32; // still static for now

  // For CATEGORY chart (still using static arrays)
  const totalHabitsForChart = habits.length;
  const totalTasksForChart = tasks.length;
  const totalWorkSessionsForChart = workSessions.length;

  const habitsWeeklyData = [2, 1, 2, 4, 2, 2, 1];
  const tasksWeeklyData = [3, 2, 1, 3, 7, 3, 1];
  const workSessionsWeeklyData = [5, 6, 3, 1, 2, 6, 1];

  const monthlyData = {
    "2025-09": [2, 5, 10, 15, 22],
    "2025-10": [1, 6, 12, 18, 25],
    "2025-11": [3, 7, 14, 21, 28],
  };

  // ====== REAL DATA FOR TASK PROGRESS BAR ======
  const [progressCompletedTasks, setProgressCompletedTasks] = useState(0);
  const [progressTotalTasks, setProgressTotalTasks] = useState(0);

  useEffect(() => {
    const loadTaskProgress = async () => {
      // As per your lead: use "jwt"
      const token = localStorage.getItem("jwt");
      const userDocumentId = localStorage.getItem("userDocumentId"); // should be user.documentId

      if (!token || !userDocumentId) {
        console.error("No token or userDocumentId found in localStorage.");
        return;
      }

      try {
        // tasks.js list handler: /api/tasks?userDocumentId=<user.documentId>
        const res = await fetch(
          `/api/tasks?userDocumentId=${encodeURIComponent(userDocumentId)}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          console.error("Error fetching tasks for progress bar:", data);
          return;
        }

        console.log("Tasks response for progress bar:", data);

        // data is Strapi-style: { data: [...] , meta: {...} }
        // but each element in data.data is already a flat task object (no attributes)
        const tasksFromApi = Array.isArray(data.data) ? data.data : [];

        // DEBUG: see each task object
        tasksFromApi.forEach((task) => {
          console.log("Task item for progress:", task);
        });

        const total = tasksFromApi.length;

        // Count tasks as completed if their entryStatus includes "complete" (case-insensitive)
        // OR if they have a boolean completed=true
        const completed = tasksFromApi.filter((task) => {
          const status = String(task.entryStatus || "")
            .trim()
            .toLowerCase();
          const boolCompleted = Boolean(task.completed);
          return boolCompleted || status.includes("complete");
        }).length;

        setProgressTotalTasks(total);
        setProgressCompletedTasks(completed);
      } catch (err) {
        console.error("Error loading task progress:", err);
      }
    };

    loadTaskProgress();
  }, []);

  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });
  const [activeChart, setActiveChart] = useState("category");

  const progressData = {
    labels: ["Progress"],
    datasets: [
      {
        label: "",
        data: [progressCompletedTasks], // Completed
        backgroundColor: "#9C89B8",
        borderRadius: {
          topLeft: 20,
          bottomLeft: 20,
          topRight: 0,
          bottomRight: 0,
        },
        borderSkipped: false,
        barThickness: 30,
      },
      {
        label: "",
        data: [progressTotalTasks - progressCompletedTasks], // Remaining
        backgroundColor: "#F0E6EF",
        borderRadius: {
          topRight: 20,
          bottomRight: 20,
          topLeft: 0,
          bottomLeft: 0,
        },
        borderSkipped: false,
        barThickness: 30,
      },
    ],
  };

  const progressOptions = {
    indexAxis: "y",
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    scales: {
      x: { stacked: true, display: false },
      y: { stacked: true, display: false },
    },
    maintainAspectRatio: false,
  };

  return (
    <>
      <div className="empty-page-layout">
        <div className="navbar-placeholder">
          <MainNavbar />
        </div>
        <div className="mobile-navbar">
          <div className="logo">
            <Image src={logo} alt="Logo" width={35} height={35} />
          </div>

          <div className="navBarIcon">
            <FontAwesomeIcon icon={faBars} />
          </div>
        </div>

        <div className="content">
          <div className="topButtons">
            <button
              className={`top-buttons ${
                activeChart === "streak" ? "active" : ""
              }`}
              onClick={() => setActiveChart("streak")}
            >
              Daily Streak
            </button>

            <button
              className={`top-buttons ${
                activeChart === "category" ? "active" : ""
              }`}
              onClick={() => setActiveChart("category")}
            >
              Category Chart
            </button>

            <button
              className={`top-buttons ${
                activeChart === "weekly" ? "active" : ""
              }`}
              onClick={() => setActiveChart("weekly")}
            >
              Weekly Task Overview
            </button>
          </div>

          <div className="container1">
            <div className="chart">
              {activeChart === "category" && (
                <DoughnutChart
                  totalHabits={totalHabitsForChart}
                  totalTasks={totalTasksForChart}
                  totalWorkSessions={totalWorkSessionsForChart}
                />
              )}

              {activeChart === "weekly" && (
                <WeeklyDataChart
                  habitsWeeklyData={habitsWeeklyData}
                  tasksWeeklyData={tasksWeeklyData}
                  workSessionsWeeklyData={workSessionsWeeklyData}
                />
              )}

              {activeChart === "streak" && <DailyStreak data={monthlyData} />}
            </div>

            <div className="chartContent">
              <h1>Categories</h1>
              <div className="contentList">
                <div className="list">
                  <h3>Tasks</h3>
                  <ul>
                    {tasks.map((task) => (
                      <li key={task.id}>{task.taskName}</li>
                    ))}
                  </ul>
                  <h3>Habits</h3>
                  <ul>
                    {habits.map((habit) => (
                      <li key={habit.id}>{habit.habitName}</li>
                    ))}
                  </ul>
                </div>
                <div className="percentage">
                  <h3>Work Session</h3>
                  <ul>
                    {workSessions.map((session) => (
                      <li key={session.id}>{session.workSessionName}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="container2">
            <div className="streak">
              <p className="streak-num">{streak}</p>
              <p className="day-streak">Day Streak!</p>
              <div className="font-awesome-tag">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  style={{
                    color: "rgba(156,137, 184, 50)",
                    height: "50px",
                    width: "50px",
                    backgroundColor: "#302640",
                    borderRadius: "50%",
                  }}
                />
              </div>
            </div>

            <div className="friend-stats">
              <h1 className="heading-h1">Friend Stats</h1>
              {friendsData.map((friend) => (
                <div className="friend-data" key={friend.id}>
                  <p className="friend-name">{friend.name}</p>
                  <p className="friend-focus">{friend.focus} Focus</p>
                </div>
              ))}
            </div>

            <div className="task-progress">
              <h1 className="heading-h1">Task Progress</h1>

              <div className="progress-bar">
                <Bar data={progressData} options={progressOptions} />
              </div>

              <div className="progress-bar-data">
                <p>
                  {progressCompletedTasks}/{progressTotalTasks} Tasks
                </p>
                <p>Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>



      <style jsx>{`
        .empty-page-layout {
          display: flex;
          flex-direction: row;
          background-color: #ededed;
        }

        .navbar-placeholder {
          flex: 0 0 auto;
        }

        .mobile-navbar {
          display: none;
        }

        .content {
          flex: 1;
          display: flex;
          flex-direction: column;
          height: 100%;
          margin-left: 20px;
          margin-right: 20px;
        }

        .topButtons {
          display: flex;
          margin-top: 3em;
          margin-left: auto;
          background-color: #ededed;
        }

        .top-buttons {
          padding: 0.7em;
          width: 15em;
          background-color: #9c89b8;
          border-top-left-radius: 5px;
          border-top-right-radius: 5px;
          color: white;
          border: none;
          cursor: pointer;
          margin-left: 10px;
        }

        .top-buttons.active {
          background-color: #6e5a8c !important;
        }

        .container1 {
          flex: 1;
          width: 100%;
          background-color: #fff;
          margin-bottom: 1.5em;
          border-radius: 5px;
          border-top-right-radius: 0px;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          padding: 1em 5em;
          gap: 5em;
          min-height: 350px;
        }

        .container2 {
          flex: 1;
          width: 100%;
          background-color: #fff;
          margin-bottom: 3em;
          border-radius: 5px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          padding-top: 1.5em;
          min-height: 350px;
        }

        .chart {
          height: 300px;
          min-width: 400px;
          position: relative;
        }

        .chartContent {
          margin-top: 1em;
          background-color: #fdfbfd;
          max-height: fit-content;
          padding: 1em 3em;
          border-radius: 10px;
          border: 1px solid #f0e6ef;
        }

        .contentList {
          display: grid;
          gap: 5em;
          grid-template-columns: repeat(2, 1fr);
        }

        .streak {
          justify-content: center;
          text-align: center;
        }

        .streak-num {
          font-size: 36px;
          font-weight: bold;
        }

        .day-streak {
          font-size: 25px;
        }

        .friend-data {
          display: flex;
          justify-content: center;
          padding: 0.4em 1.5em;
          border: 1px solid #f0e6ef;
          border-radius: 20px;
          margin-bottom: 1em;
        }

        .friend-name {
          margin-right: auto;
        }

        .progress-bar {
          width: 80%;
          height: 30px;
          margin: auto;
          border-radius: 20px;
        }

        .progress-bar-data {
          display: flex;
          flex-direction: column;
          align-items: center;
          font-size: 15px;
          margin-top: 10px;
        }

        .progress-bar-data p {
          margin: 2px 0;
        }

        .task-progress {
          padding: 0 1em;
        }

        .heading-h1 {
          margin-bottom: 0.5em;
        }

        h1 {
          font-size: 25px;
          font-weight: 500;
          text-align: center;
          color: #546fc6;
        }
        h3 {
          font-size: 15px;
          color: #546fc6;
          margin: 1em 0;
        }
        ul {
          font-size: 10px;
          list-style: disc;
          margin-top: inherit;
        }

        .percentage {
          margin: auto 0;
        }

        .percentageValue {
          font-size: 50px;
          color: #002aaf;
        }

        @media (max-width: 768px) {
          .empty-page-layout {
            flex-direction: column;
          }

          .navbar-placeholder {
            display: none;
          }

          .mobile-navbar {
            display: flex;
            background-color: #fff;
            font-size: 1.5em;
            padding: 0.7em 1em;
            align-items: center;
          }

          .navBarIcon {
            margin-left: auto;
          }

          .content {
            margin: 0 10px;
            padding-bottom: 2rem;
          }

          .topButtons {
            margin-top: 1rem;
            width: 100%;
            display: flex;
            gap: 5px;
            padding: 0;
          }

          .top-buttons {
            width: 33%;
            padding: 0.6em 0.4em;
            font-size: 0.8rem;
            margin: 0;
            border-radius: 5px;
          }

          .container1 {
            width: 100%;
            padding: 1.2em 1em;
            margin-top: 1.2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1.2rem;
            border-radius: 10px;
          }

          .chart {
            min-width: unset;
            max-width: 250px;
            height: 250px;
          }

          .chartContent {
            width: 100%;
            padding: 1em 1.2em;
            border-radius: 10px;
          }

          .contentList {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .container2 {
            padding: 1.5rem 1rem;
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 2rem;
            border-radius: 10px;
          }

          .streak {
            text-align: center;
          }

          .streak-num {
            font-size: 40px;
          }

          .day-streak {
            font-size: 20px;
          }

          .friend-stats {
            width: 100%;
          }

          .friend-data {
            display: flex;
            padding: 0.7em 1em;
            margin-bottom: 1em;
            border-radius: 15px;
          }

          .friend-name {
            font-size: 1rem;
          }

          .friend-focus {
            font-size: 0.9rem;
            margin-left: auto;
          }

          .task-progress {
            width: 100%;
            text-align: center;
          }

          .progress-bar {
            width: 85%;
            height: 25px;
            margin: 1rem auto;
          }

          .progress-bar-data p {
            font-size: 0.85rem;
          }

          h1 {
            font-size: 22px;
          }

          h3 {
            font-size: 16px;
          }

          ul {
            font-size: 12px;
          }
        }
      `}</style>
    </>
  );
};

export default UserStatistics;