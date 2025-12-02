import React, { useState } from 'react';
import Image from 'next/image';
import MainNavbar from './MainNavbar';
import WorkGraph from './WorkGraph';
import BarWorkChart from './BarWorkChart';
import LineWorkChart from './LineWorkChart';
import LoggedSessions from './LoggedSessions';
import logo from '../assets/logo.png';
import hamburger from '../assets/hamburger.png';

const WorkTimeline = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBarChart, setShowBarChart] = useState(true); // true = Bar, false = Line

  // Mock data for charts
  const durationData = [5, 3, 7, 1, 2, 6, 1];
  const focusScoreData = [5, 3, 7, 1, 2, 6, 1];

  return (
    <div className="worktimeline">
      {/* Mobile Top Bar */}
      <div className="mobile-topbar">
        <div className="mobile-logo">
          <Image src={logo} alt="Logo" width={45} height={45} />
          <span className="mobile-title">Pancake</span>
        </div>
        <div className="hamburger-icon" onClick={() => setMenuOpen(!menuOpen)}>
          <Image src={hamburger} alt="Menu" width={26} height={26} />
        </div>
      </div>

      {/* Overlay for mobile */}
      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}

      {/* Sidebar / Navbar */}
      <div className={`navbar ${menuOpen ? 'mobile-open' : ''}`}>
        <MainNavbar />
      </div>

      {/* Main content */}
      <div className="main-content">
        {/* Desktop WorkGraph */}
        <div className="graph-section desktop-graph">
          <WorkGraph />
        </div>

        {/* Stacked charts for 1025px–1424px */}
        <div className="graph-section responsive-graphs">
          <div className="stacked-chart">
            <BarWorkChart data={durationData} />
          </div>
          <div className="stacked-chart">
            <LineWorkChart data={focusScoreData} />
          </div>
        </div>

        {/* Mobile charts with toggle (<768px) */}
        <div className="graph-section mobile-graph">
          <div className="mobile-chart-container">
            <div className="mobile-chart-header">
              <h2>Work Session Timeline</h2>
              <div className="toggle-container">
                <button
                  className={`toggle-btn ${showBarChart ? 'active' : ''}`}
                  onClick={() => setShowBarChart(true)}
                >
                  Bar
                </button>
                <button
                  className={`toggle-btn ${!showBarChart ? 'active' : ''}`}
                  onClick={() => setShowBarChart(false)}
                >
                  Line
                </button>
              </div>
            </div>
            <div className="chart-wrapper">
              {showBarChart ? (
                <BarWorkChart data={durationData} />
              ) : (
                <LineWorkChart data={focusScoreData} />
              )}
            </div>
          </div>
        </div>

        {/* Logged Sessions */}
        <div className="sessions-container">
          <div className="logged-sessions-wrapper">
            <LoggedSessions />
          </div>
        </div>
      </div>

      <style jsx>{`
        .worktimeline {
          display: flex;
          min-height: 100vh;
          background-color: #ededed;
          position: relative;
        }

        /* Mobile Top Bar - Hidden on desktop */
        .mobile-topbar {
          display: none;
        }

        .overlay {
          display: none;
        }

        .navbar {
          flex: 0 0 260px;
          background: white;
          position: relative;
        }

        .main-content {
          flex: 1;
          padding: 30px;
          display: flex;
          flex-direction: column;
        }

        .graph-section {
          width: 100%;
          margin-bottom: 10px;
        }

        .desktop-graph {
          display: block;
        }

        .mobile-graph {
          display: none;
        }

        .responsive-graphs {
          display: none;
        }

        .stacked-chart {
          background: white;
          border-radius: 12px;
          box-shadow: 0px 4px 15px rgba(0,0,0,0.06);
          padding: 20px;
          width: 100%;
        }

        .sessions-container {
          display: flex;
          gap: 30px;
          width: 100%;
          flex: 1;
        }

        .logged-sessions-wrapper {
          flex: 1;
          background: #ededed;
          padding: 0px;
        }

        /* Mobile chart specific styles */
        .mobile-chart-container {
          background: white;
          border-radius: 12px;
          box-shadow: 0px 4px 15px rgba(0,0,0,0.06);
          padding: 20px;
        }

        .mobile-chart-header {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-bottom: 20px;
        }

        .mobile-chart-header h2 {
          color: #292875;
          font-family: "Roboto", sans-serif;
          font-size: 20px;
          font-weight: bold;
          margin: 0;
        }

        .toggle-container {
          display: flex;
          gap: 10px;
          background: #f5f5f5;
          padding: 4px;
          border-radius: 8px;
          width: fit-content;
        }

        .toggle-btn {
          padding: 8px 20px;
          border: none;
          background: transparent;
          color: #666;
          font-size: 14px;
          font-family: "Roboto", sans-serif;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          white-space: nowrap;
        }

        .toggle-btn:hover {
          background: #e0e0e0;
        }

        .toggle-btn.active {
          background: #292875;
          color: white;
        }

        .chart-wrapper {
          width: 100%;
        }

        /* ---------- 1025px–1424px: stacked charts, hide desktop WorkGraph ---------- */
        @media (min-width: 1025px) and (max-width: 1424px) {
          .desktop-graph {
            display: none;
          }

          .responsive-graphs {
            display: flex;
            flex-direction: column;
            gap: 20px;
            width: 100%;
            max-width: 1100px;
            margin: 0 auto;
          }

          .navbar {
            position: relative;
            width: 240px;
            flex-shrink: 0;
            border-right: 1px solid #e6e6e6;
          }

          .sessions-container {
            width: 100%;
            justify-content: center;
          }

          .logged-sessions-wrapper {
            width: 100%;
            max-width: 1100px;
            background: #ededed;
            padding: 0;
          }

          .main-content {
            padding: 24px;
            margin-top: 0;
          }

          .mobile-topbar {
            display: none;
          }

          .overlay {
            display: none !important;
          }

          .mobile-graph {
            display: none;
          }
        }

        /* ---------- Mobile layout (<872px) ---------- */
        @media (max-width: 872px) {
          .worktimeline {
            flex-direction: column;
          }

          .mobile-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            background: #fff;
            height: 70px;
            padding: 0 20px;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
            position: fixed;
            top: 0;
            left: 0;
            z-index: 1001;
          }

          .mobile-logo {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .mobile-title {
            font-size: 20px;
            font-weight: 600;
            color: #302640;
            font-family: "Roboto", sans-serif;
          }

          .hamburger-icon {
            display: flex;
            align-items: center;
            cursor: pointer;
            padding: 8px;
            transition: background-color 0.2s;
            border-radius: 8px;
          }

          .hamburger-icon:hover {
            background: #f5f5f5;
          }

          .navbar {
            position: fixed;
            top: 0;
            left: 0;
            width: 280px;
            height: 100vh;
            transform: translateX(-100%);
            transition: transform 0.3s ease;
            z-index: 1000;
            flex: 0 0 auto;
          }

          .navbar.mobile-open {
            transform: translateX(0);
          }

          .overlay {
            display: block;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 999;
          }

          .main-content {
            padding: 20px;
            margin-top: 70px;
            width: 100%;
          }

          .desktop-graph {
            display: none;
          }

          .responsive-graphs {
            display: none;
          }

          .mobile-graph {
            display: block;
          }

          .sessions-container {
            flex-direction: column;
            gap: 15px;
          }

          .mobile-chart-container {
            padding: 16px;
          }

          .mobile-chart-header h2 {
            font-size: 18px;
          }
        }

        @media (max-width: 480px) {
          .main-content {
            padding: 10px;
            margin-top: 70px;
          }

          .graph-section {
            margin-bottom: 10px;
          }

          .sessions-container {
            gap: 10px;
          }

          .navbar {
            width: 260px;
          }

          .mobile-chart-container {
            padding: 12px;
          }

          .toggle-btn {
            padding: 6px 16px;
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  );
};

export default WorkTimeline;