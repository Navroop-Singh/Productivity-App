import React, { useState } from "react";
import MainNavbar from "./MainNavbar";
import FilterDashboard from "./FilterDashboard";
import ManageWidget from "./ManageWidget";
import HabitListWidget from "@/pages/habits/HabitListWidget";
import HabitsChart from "@/pages/habits/HabitsChart";
import HabitsProgressBar from "@/pages/habits/HabitsProgressBar";
import NumericalStatusHabits from "@/pages/habits/NumericalStatusHabits";
import { faToggleOn } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const HabitPageLayout = ({ children }) => {
    const [timeRange, setTimeRange] = useState("Last 30 days");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const timeOptions = [
        "1 day ago",
        "Last week",
        "Last 30 days",
        "Last 3 months",
        "Last year"
    ];

    const handleTimeRangeSelect = (option) => {
        setTimeRange(option);
        setIsDropdownOpen(false);
    };

    return (
        <div className="habit-page-layout">
            <div className="navbar-placeholder">
                <MainNavbar />
            </div>

            <div className="main-content">
                <div className="header">
                    <div className="habit-toggle">
                        <FontAwesomeIcon icon={faToggleOn} className="toggle-icon" />
                        <h2> Habits </h2>
                    </div>
                    <div className="action-btns">
                        <FilterDashboard />
                        <ManageWidget />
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
                                                className={`dropdown-item ${timeRange === option ? "selected" : ""}`}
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
                            <div className="Pie-chart">
                                <HabitsChart />
                            </div>
                            <div className="task-status">
                                <HabitListWidget />
                            </div>
                            <div className="task-overview">
                                <HabitsProgressBar />
                            </div>
                            <div className="numerical-status">
                                <NumericalStatusHabits />
                            </div>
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

                .action-btns {
                    display: flex;
                    gap: 1rem;
                }

                .content-wrapper {
                    flex: 1;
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
                    height: auto;
                    min-height: fit-content;
                }

                .dropdown-section {
                    display: flex;
                    justify-content: flex-end;
                    margin-bottom: 2rem;
                    margin-right: -2rem;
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
                    background-color: #989797;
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

                .widgets-grid > * {
                    min-height: 0;
                }

                /* ===== Responsive Design ===== */

                @media (max-width: 1200px) {
                    .widgets-grid {
                        grid-template-columns: 1fr;
                    }
                    .dropdown-section {
                        margin-right: 0;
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
                    .dropdown-section {
                        justify-content: flex-start;
                        margin-right: 0;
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
                    padding: 10px 20px;
                    font-size: 14px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s ease;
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
