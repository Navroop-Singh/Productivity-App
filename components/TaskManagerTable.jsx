"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faToggleOff, faSearch, faSort, faPlus, faSliders } from "@fortawesome/free-solid-svg-icons"

export default function TaskManagerTable() {
  return (
    <>
      <div className="header">
        {/* Habit toggle button + Title */}
        <div className="left-section">
          <FontAwesomeIcon icon={faToggleOff} className="toggle-icon" />
          <h2 className="title">Habits</h2>
        </div>

        {/* Search Bar */}
        <div className="search-container">
          <FontAwesomeIcon icon={faSearch} className="search-icon" />
          <input type="text" placeholder="Search here...." className="search-input" />
        </div>

        {/* Icons */}
        <div className="icon-group">
          <div className="icon-box">
            <FontAwesomeIcon icon={faSort} />
          </div>
          <div className="icon-box">
            <FontAwesomeIcon icon={faPlus} />
          </div>
          <div className="icon-box">
            <FontAwesomeIcon icon={faSliders} />
          </div>
        </div>
      </div>

      <style jsx>{`
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 20px;
          background-color: #ffffff;
          border-bottom: 1px solid #eee;
          font-family: 'Roboto', sans-serif;
        }

        .left-section {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .left-section :global(.toggle-icon) {
          color: #2b7fff;
          font-size: 20px;
          cursor: pointer;
        }

        .title {
          font-size: 22px;
          font-weight: 700;
          color: #000000;
          margin: 0;
        }

        .search-container {
          flex: 1;
          display: flex;
          justify-content: center;
          position: relative;
        }

        .search-container :global(.search-icon) {
          position: absolute;
          left: calc(20% + 12px);
          top: 50%;
          transform: translateY(-50%);
          color: #9d9d9d;
          font-size: 14px;
          pointer-events: none;
        }

        .search-input {
          width: 60%;
          padding: 8px 14px 8px 36px;
          border-radius: 10px;
          background-color: #fff;
          color: #111;
          border: 1px solid #9d9d9d;
          font-size: 14px;
          outline: none;
        }

        .icon-group {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .icon-box {
          background-color: #2b7fff;
          color: #ffffff;
          border-radius: 6px;
          padding: 8px;
          cursor: pointer;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
        }
      `}</style>
    </>
  )
}
