import React from "react";
import Image from "next/image";
import { useRouter } from "next/router";

import logo from "../assets/logo.png";
import dashboard from "../assets/dashboard.png";
import tasks from "../assets/tasks.png";
import work_sessions from "../assets/work_sessions.png";
import friends from "../assets/friends.png";
import user_statistics from "../assets/user_statistics.png";
import settings from "../assets/settings.png";
import arrow from "../assets/arrow.png";

const MainNavbar = () => {
    const router = useRouter();
    const isActive = (path) => router.pathname === path;


    return (
        <div className="navbar">
        <div className="header">
            <Image src={logo} alt="Logo" width={50} height={50} className="logo" />
            <div className="text_container">
            <h1 className="title">Pancake</h1>
            <p className="title_subheading">Task Management</p>
            </div>
        </div>
        <div className="tabs">
            <ul className="nav-links">
            <li>
                <div
                className={`nav-item ${isActive("/task-dashboard") ? "active" : ""}`}
                onClick={() => router.push("/task-dashboard")}
                >
                <div className="active-indicator" />
                <Image
                    src={dashboard}
                    alt="Dashboard Icon"
                    width={20}
                    height={20}
                    className="icon"
                />
                <a href="task-dashboard">Dashboard</a>
                <Image
                    src={arrow}
                    alt="Arrow Icon"
                    width={10}
                    height={10}
                    className="arrow"
                />
                </div>
            </li>
            <li>
                <div className={`nav-item ${isActive("/tasks") ? "active" : ""}`}
                 onClick={() => router.push("/tasks")}>
                <div className="active-indicator" />
                <Image
                    src={tasks}
                    alt="Tasks Icon"
                    width={20}
                    height={20}
                    className="icon"
                />
                <a href="tasks">Tasks and Habits</a>
                <Image
                    src={arrow}
                    alt="Arrow Icon"
                    width={10}
                    height={10}
                    className="arrow"
                />
                </div>
            </li>
            <li>
                <div className={`nav-item ${isActive("/session") ? "active" : ""}`}
                 onClick={() => router.push("session")}>
                <div className="active-indicator" />
                <Image
                    src={work_sessions}
                    alt="Work Sessions Icon"
                    width={20}
                    height={20}
                    className="icon"
                />
                <a href="session">Work Sessions</a>
                <Image
                    src={arrow}
                    alt="Arrow Icon"
                    width={10}
                    height={10}
                    className="arrow"
                />
                </div>
            </li>
    
            <li>
                <div className={`nav-item ${isActive("/statistics") ? "active" : ""}`} 
                onClick={() => router.push("/statistics")}>
                <div className="active-indicator" />
                <Image
                    src={user_statistics}
                    alt="User Statistics Icon"
                    width={20}
                    height={20}
                    className="icon"
                />
                <a href="/statistics">User Statistics</a>
                <Image
                    src={arrow}
                    alt="Arrow Icon"
                    width={10}
                    height={10}
                    className="arrow"
                />
                </div>
            </li>
            <li>
                <div className={`nav-item ${isActive("/settings") ? "active" : ""}`} 
                onClick={() => router.push("/settings")}>
                <div className="active-indicator" />
                <Image
                    src={settings}
                    alt="Settings Icon"
                    width={20}
                    height={20}
                    className="icon"
                />
                <a href="/settings">Settings</a>
                <Image
                    src={arrow}
                    alt="Arrow Icon"
                    width={10}
                    height={10}
                    className="arrow"
                />
                </div>
            </li>
            </ul>
        </div>

            <style jsx>{`
                .navbar {
                    display: flex;
                    align-items: flex-start;
                    position: static;
                    left: 0;
                    top: 0;
                    height: 100vh;
                    width: 260px;
                    background-color: #fff;
                    box-shadow: 2px 0 5px rgba(0,0,0,0.1);
                    flex-direction: column;
                    padding: 20px 10px;
                    color: white;
                    border-radius : 0 10px 10px 0;
                }
                .header {
                    display: flex;
                    align-items: center;
                    margin-bottom: 30px;
                }
                .logo {
                    margin-right: 10px;
                    border-radius: 5px;
                }
                .title {
                    color: black;
                    font-size: 24px;
                    margin-right: 20px;
                }
                .title_subheading {
                    color: gray;
                    font-size: 12px;
                    margin-top: -5px;
                }
                .text_container {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                }
                .tabs {
                    flex-grow: 1;
                }
                .nav-links {
                    list-style: none;
                    align-items: flex-start;
                    display: flex;
                    flex-direction: column;
                    padding: 0;
                    margin: 0;
                    gap: 30px;
                }
                .active-indicator{
                    width: 5px;
                    height: 40px;
                    background-color: #0a07ff;
                    border-radius: 0 3px 3px 0;
                    margin-right: 10px;
                    visibility: hidden;
                }
                .nav-item {
                    display: flex;
                    align-items: center;
                    width: 240px;
                    gap: 5px;
                    padding: 5px;
                    cursor: pointer;
                    position: relative;
                }
                .nav-item :global(.arrow){
                    position: absolute;
                    right: 10px;
                    opacity: 0;
                    transition: opacity 0.3s;
                    pointer-events: none;
                    visibility: hidden;
                }
                .nav-item a {
                    flex-grow: 1;
                    color: black;
                    text-decoration: none;
                    font-size: 16px;
                    transition: color 0.3s;
                }
                .nav-item.active {
                    background-color: #cbcaff;
                    border-radius: 3px;
                }

                .nav-item.active a {
                    color: #0a07ff;
                }

                .nav-item.active .active-indicator {
                    visibility: visible;
                }

                .nav-item.active :global(.arrow) {
                    opacity: 1;
                    visibility: visible;
                }
                .nav-item:hover {
                    background-color: #cbcaff;
                    border-radius: 3px;
                    padding: 5px;
                }
                .nav-item:hover a {
                    color: #0a07ff;
                }
                .nav-item:hover .active-indicator {
                    visibility: visible;
                }
                .nav-item:hover :global(.arrow) {
                    opacity: 1;
                    visibility: visible;
                }
                .icon {
                    border-radius: 3px;
                }
        `}</style>
        </div>
    );
};

export default MainNavbar;
